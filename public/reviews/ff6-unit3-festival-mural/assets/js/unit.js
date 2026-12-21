/* The Festival Mural, Family and Friends 6 Unit 3 “It’s festival time!” (Student Book pages 28–35).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/mural.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (fest = the food festival it belongs to) */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#3a1410", accent1: "#f7a531", accent2: "#a3332a", accent3: "#8fd0b8", accent4: "#3b4f9a", paper: "#f7efe3", ink: "#2a1712" };

  const story = {
    title: "Kate’s pictures", titleVi: "Tranh của Kate", right: ["Kate", "Tom"],
    panels: [
      { image: img("story-1"), alt: "Fin, the club leader, waves to the children in the club room; Libby looks around for Kate", lines: [
        ["Fin", "Right, you all have your ideas ready. Who wants to start?", "Nào, các em đều đã chuẩn bị ý tưởng. Ai muốn bắt đầu nào?"],
        ["Libby", "Where’s Kate? Has she done the pictures yet?", "Kate đâu rồi? Bạn ấy vẽ tranh xong chưa?"],
        ["Ed", "I don’t know! She hasn’t told me!", "Mình không biết! Bạn ấy chưa nói với mình!"]] },
      { image: img("story-2"), alt: "Kate runs into the room with a pile of drawings; Tom points at her", lines: [
        ["Libby", "Oh no! We need Kate’s pictures.", "Ôi không! Chúng ta cần tranh của Kate."],
        ["Tom", "Look! Here she is!", "Nhìn kìa! Bạn ấy đây rồi!"]] },
      { image: img("story-3"), alt: "Kate shows drawings of tall buildings; Libby looks surprised", lines: [
        ["Libby", "But these aren’t sports! They’re buildings!", "Nhưng đây đâu phải thể thao! Toàn là tòa nhà!"],
        ["Kate", "I couldn’t draw sports. So, I used a ruler to draw buildings! It was easy!", "Mình không vẽ được thể thao. Nên mình dùng thước kẻ để vẽ tòa nhà! Dễ lắm!"]] },
      { image: img("story-4"), alt: "Kate holds up a drawing of a very tall skyscraper and a drawing of two tall towers", lines: [
        ["Kate", "We’re going to paint famous buildings from around the world. This is the Empire State Building in New York and these towers are in Malaysia.", "Chúng ta sẽ vẽ những tòa nhà nổi tiếng khắp thế giới. Đây là tòa nhà Empire State ở New York, còn hai tòa tháp này ở Malaysia."]] },
      { image: img("story-5"), alt: "Fin claps; the children smile and hold up their ideas", lines: [
        ["Fin", "Well done! These are all great ideas! Next week, we’ll paint the murals and have a celebration!", "Giỏi lắm! Ý tưởng nào cũng hay! Tuần sau, chúng ta sẽ vẽ tranh tường và tổ chức một bữa tiệc!"],
        ["Fin", "The theme is … “Around the world!” Please bring some traditional food from around the world!", "Chủ đề là … “Vòng quanh thế giới!” Các em hãy mang món ăn truyền thống từ khắp thế giới nhé!"]] },
      { image: img("story-6"), alt: "The friends eat food from many countries in front of their finished wall painting of famous buildings", lines: [
        ["Ed", "Our wall looks amazing!", "Bức tường của chúng ta trông tuyệt quá!"],
        ["Libby", "It’s the best!", "Đẹp nhất luôn!"],
        ["Tom", "That was a smart idea, Kate.", "Ý tưởng đó thông minh lắm, Kate."]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 28) ---------- */
    {
      id: "1", title: "Kate’s pictures", titleVi: "Tranh của Kate", sub: "What does Kate draw?", subVi: "Kate vẽ gì?",
      stop: img("story-4"), page: 28,
      words: [
        w("Who wants to start?", "Ai muốn bắt đầu?", "story-1", "Fin asks, “Who wants to start?”", "Thầy Fin hỏi: “Ai muốn bắt đầu nào?”", { scene: true }),
        w("Here she is!", "Bạn ấy đây rồi!", "story-2", "Look! Here she is!", "Nhìn kìa! Bạn ấy đây rồi!", { scene: true }),
        w("I used a ruler.", "Mình đã dùng thước kẻ.", "story-3", "I couldn’t draw sports, so I used a ruler to draw buildings.", "Mình không vẽ được thể thao, nên mình dùng thước kẻ để vẽ tòa nhà.", { scene: true }),
        w("famous buildings", "những tòa nhà nổi tiếng", "story-4", "We’re going to paint famous buildings from around the world.", "Chúng ta sẽ vẽ những tòa nhà nổi tiếng khắp thế giới.", { scene: true }),
        w("Well done!", "Giỏi lắm!", "story-5", "Well done! These are all great ideas!", "Giỏi lắm! Ý tưởng nào cũng hay!", { scene: true }),
        w("Our wall looks amazing!", "Bức tường trông tuyệt quá!", "story-6", "Our wall looks amazing! It’s the best!", "Bức tường của chúng ta trông tuyệt quá! Đẹp nhất luôn!", { scene: true }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Who? · Ai?", title: "Ask who wants to go first", titleVi: "Hỏi ai muốn làm trước", formula: "Who + wants to + verb?",
          arrows: [["Who want to start?", "Who wants to start?", "Who hỏi về một người → wants (có s).", "Who takes wants, with s.", "fix"]],
          en: "Ask the group with Who wants to …?", vi: "Hỏi cả nhóm bằng Who wants to …?", image: img("story-1"),
          examples: [["Who wants to start?", "Ai muốn bắt đầu nào?"]] },
        { step: "Step 2 · Yet? · Chưa?", title: "Ask if a job is done", titleVi: "Hỏi việc đã xong chưa", formula: "Has + she + done + the pictures + yet?",
          arrows: [["She has done the pictures.", "Has she done the pictures yet?", "Câu hỏi: đưa Has lên đầu, yet ở cuối.", "Question: Has first, yet at the end.", "change"],
            ["Has she did the pictures yet?", "Has she done the pictures yet?", "Sau has dùng done.", "After has, use done.", "fix"]],
          en: "Has … yet? asks if something is done.", vi: "Has … yet? hỏi việc gì đó đã xong chưa.", image: img("story-1"),
          examples: [["Has she done the pictures yet?", "Bạn ấy vẽ tranh xong chưa?"], ["She hasn’t told me!", "Bạn ấy chưa nói với mình!"]] },
        { step: "Step 3 · Plan · Kế hoạch", title: "Tell a plan", titleVi: "Nói về kế hoạch", formula: "We’re + going to + verb",
          arrows: [["We paint buildings.", "We’re going to paint buildings.", "Kế hoạch → going to + động từ.", "A plan: going to + verb.", "change"],
            ["We’re going to painting.", "We’re going to paint.", "Sau going to: động từ nguyên mẫu.", "After going to, use the base verb.", "fix"]],
          en: "Use going to for a plan.", vi: "Dùng going to để nói kế hoạch.", image: img("story-4"),
          examples: [["We’re going to paint famous buildings.", "Chúng ta sẽ vẽ những tòa nhà nổi tiếng."]] },
        { step: "Step 4 · Praise · Khen", title: "Say well done", titleVi: "Khen bạn", formula: "Well done! / That was + a smart idea.",
          arrows: [["Your idea is good.", "That was a smart idea!", "Khen một ý tưởng hay.", "Praise a good idea.", "change"]],
          en: "Say something kind about good work.", vi: "Nói lời khen khi bạn làm tốt.", image: img("story-6"),
          examples: [["Well done! These are all great ideas!", "Giỏi lắm! Ý tưởng nào cũng hay!"], ["That was a smart idea, Kate.", "Ý tưởng đó thông minh lắm, Kate."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Who?", build: [["[ask:Who]", "ai"], ["[be:wants]", "muốn"], ["[key:to start]?", "bắt đầu"]], vi: "Ai muốn bắt đầu nào?" },
        { step: 1, bad: "Who want to start?", line: "[ask:Who] [be:wants] [key:to start]?", vi: "Who + wants (có s)." },
        { step: 2, image: img("story-1"), top: "Done yet?", build: [["[be:Has]", "đã … chưa"], ["[who:she]", "bạn ấy"], ["[plain:done the pictures]", "vẽ tranh xong"], ["[key:yet]?", "chưa"]], vi: "Bạn ấy vẽ tranh xong chưa?" },
        { step: 2, image: img("story-2"), top: "Not yet", line: "[who:She] [be:hasn’t] [key:told] [plain:me]!", vi: "Bạn ấy chưa nói với mình!" },
        { step: 3, image: img("story-4"), top: "A plan", build: [["[who:We|be:’re]", "chúng ta"], ["[key:going to paint]", "sẽ vẽ"], ["[plain:famous buildings].", "những tòa nhà nổi tiếng"]], vi: "Chúng ta sẽ vẽ những tòa nhà nổi tiếng." },
        { step: 3, bad: "We’re going to painting.", line: "[who:We|be:’re] [key:going to paint].", vi: "Sau going to: động từ nguyên mẫu." },
        { step: 4, image: img("story-5"), top: "Well done!", line: "[key:Well done!]", line2: "[plain:These are all] [key:great ideas]!", vi: "Giỏi lắm! Ý tưởng nào cũng hay!" },
        { step: 4, image: img("story-6"), top: "Smart!", build: [["[who:That]", "đó"], ["[be:was]", "là"], ["[key:a smart idea],", "một ý tưởng thông minh"], ["[plain:Kate].", "Kate"]], vi: "Ý tưởng đó thông minh lắm, Kate." },
        { step: 2, image: img("story-3"), ask: { q: "[be:Has] [who:Kate] [plain:drawn sports]?", a: "[plain:No,] [who:she] [be:hasn’t]. [who:She] [key:drew buildings]." }, vi: "Kate đã vẽ thể thao chưa?", aVi: "Chưa. Bạn ấy vẽ tòa nhà." },
        { step: 3, image: img("story-5"), ask: { q: "[ask:What] [be:are] [who:they] [key:going to do] [plain:next week]?", a: "[who:They|be:’re] [key:going to paint] [plain:the murals]." }, vi: "Tuần sau các bạn sẽ làm gì?", aVi: "Các bạn sẽ vẽ tranh tường." },
      ] },
      story,
      oops: { right: "Find another way!", rightVi: "Hãy tìm cách khác!", tip: "Kate couldn’t draw sports, so she used a ruler to draw buildings.", tipVi: "Kate không vẽ được thể thao, nên bạn ấy dùng thước kẻ để vẽ tòa nhà." },
    },

    /* ---------- Lesson 2 · Words (page 29) ---------- */
    {
      id: "2", title: "Festival words", titleVi: "Từ vựng lễ hội", sub: "Eight adjectives, and nouns with -ous", subVi: "Tám tính từ, và danh từ thêm -ous",
      stop: img("bright"), page: 29, cols: 4,
      words: [
        w("amazing", "tuyệt vời", "amazing", "The festival was amazing. We all had a great time.", "Lễ hội thật tuyệt vời. Ai cũng rất vui.", { mood: "good" }),
        w("awful", "tệ, dở tệ", "awful", "The music was awful. No one liked it.", "Nhạc dở tệ. Không ai thích cả.", { mood: "bad" }),
        w("bright", "rực rỡ", "bright", "I wore a bright red costume to the carnival.", "Mình mặc bộ đồ đỏ rực đến lễ hội hóa trang.", { mood: "look" }),
        w("delicious", "ngon", "delicious", "These pancakes are delicious. Can I have some more, please?", "Bánh kếp ngon quá. Cho mình thêm nhé?", { mood: "good" }),
        w("deserted", "vắng tanh", "deserted", "The streets were deserted because there was an important basketball game on.", "Đường phố vắng tanh vì đang có trận bóng rổ quan trọng.", { mood: "look" }),
        w("disgusting", "ghê, kinh khủng", "disgusting", "I’m sorry, but this rice tastes disgusting. I can’t eat it.", "Xin lỗi, cơm này vị ghê quá. Mình không ăn được.", { mood: "bad" }),
        w("original", "độc đáo", "original", "The costumes are really original. I’ve never seen anything like them before.", "Trang phục thật độc đáo. Mình chưa từng thấy cái nào như vậy.", { mood: "good" }),
        w("traditional", "truyền thống", "traditional", "Everybody wore traditional clothes from their different countries.", "Mọi người mặc trang phục truyền thống của nước mình.", { mood: "look" }),
      ],
      ous: [
        ["danger", "dangerous", "nguy hiểm"], ["poison", "poisonous", "có độc"], ["hazard", "hazardous", "gây nguy hại"],
        ["fame", "famous", "nổi tiếng"], ["adventure", "adventurous", "thích phiêu lưu"], ["fury", "furious", "giận dữ"],
      ],
      grammar: { title: "Words that describe", titleVi: "Từ để miêu tả", steps: [
        { step: "Step 1 · Strong · Mạnh", title: "Very good or very bad", titleVi: "Rất tốt hay rất tệ", formula: "It + was / tastes + adjective",
          arrows: [["The festival was very good.", "The festival was amazing.", "amazing = rất tốt.", "amazing means very good.", "change"],
            ["This rice tastes delicious. I can’t eat it.", "This rice tastes disgusting. I can’t eat it.", "Không ăn được → disgusting (rất dở).", "You can’t eat it? It’s disgusting.", "fix"]],
          en: "Use a strong word for very good or very bad.", vi: "Dùng từ mạnh cho rất tốt hoặc rất tệ.", images: [img("delicious"), img("disgusting")],
          examples: [["The festival was amazing.", "Lễ hội thật tuyệt vời."], ["The music was awful. No one liked it.", "Nhạc dở tệ. Không ai thích cả."]] },
        { step: "Step 2 · -ous · Thêm -ous", title: "Noun + ous", titleVi: "Danh từ + ous", formula: "noun + ous → adjective",
          arrows: [["danger", "dangerous", "Danh từ + ous → tính từ.", "Add ous to make an adjective.", "change"],
            ["poison", "poisonous", "poison + ous.", "poison + ous.", "change"],
            ["Fireworks can be danger.", "Fireworks can be dangerous.", "Sau be cần tính từ: dangerous.", "After be, use the adjective.", "fix"]],
          en: "Add -ous to some nouns to make adjectives.", vi: "Thêm -ous vào một số danh từ để tạo tính từ.", image: img("dangerous"),
          examples: [["Fireworks can be dangerous, so be careful.", "Pháo hoa có thể nguy hiểm, nên hãy cẩn thận."]] },
        { step: "Step 3 · -e · Bỏ e", title: "Drop the e", titleVi: "Bỏ chữ e", formula: "noun – e + ous",
          arrows: [["fame", "famous", "Bỏ e rồi thêm ous.", "Drop the e, then add ous.", "change"],
            ["adventure", "adventurous", "Bỏ e rồi thêm ous.", "Drop the e, then add ous.", "change"],
            ["fameous", "famous", "Đừng giữ chữ e.", "Don’t keep the e.", "fix"]],
          en: "When the noun ends in -e, take away the e.", vi: "Danh từ tận cùng bằng -e thì bỏ e rồi thêm -ous.", image: img("famous"),
          examples: [["My brother’s really adventurous. He loves traveling.", "Anh mình rất thích phiêu lưu. Anh ấy mê đi du lịch."]] },
        { step: "Step 4 · -y · Đổi y", title: "Change y to i", titleVi: "Đổi y thành i", formula: "noun – y + i + ous",
          arrows: [["fury", "furious", "Đổi y thành i rồi thêm ous.", "Change y to i, then add ous.", "change"],
            ["My mom was fury.", "My mom was furious.", "Sau was cần tính từ: furious.", "After was, use the adjective.", "fix"]],
          en: "When the noun ends in -y, change y to i.", vi: "Danh từ tận cùng bằng -y thì đổi y thành i rồi thêm -ous.", image: img("furious"),
          examples: [["My mom was furious when I broke the window.", "Mẹ mình rất giận khi mình làm vỡ cửa sổ."]] },
      ], slides: [
        { step: 1, images: [img("amazing"), img("awful")], top: "Good or bad?", line: "[key:amazing] [plain:=] [plain:very good]", line2: "[key:awful] [plain:=] [plain:very bad]", vi: "amazing = rất tốt · awful = rất tệ" },
        { step: 1, image: img("delicious"), build: [["[who:These pancakes]", "những chiếc bánh kếp này"], ["[be:are]", "thì"], ["[key:delicious]!", "ngon"]], vi: "Bánh kếp này ngon quá!" },
        { step: 1, image: img("disgusting"), top: "Can’t eat it", line: "[who:This rice] [be:tastes] [key:disgusting].", vi: "Cơm này vị ghê quá." },
        { step: 2, pair: ["danger", "dangerous"], vi: "sự nguy hiểm → nguy hiểm", say: "danger. dangerous." },
        { step: 2, image: img("dangerous"), build: [["[who:Fireworks]", "pháo hoa"], ["[be:can be]", "có thể"], ["[plain:danger|key:ous].", "nguy hiểm"]], vi: "Pháo hoa có thể nguy hiểm." },
        { step: 2, bad: "Fireworks can be danger.", line: "[who:Fireworks] [be:can be] [plain:danger|key:ous].", vi: "Sau be cần tính từ." },
        { step: 3, pair: ["fame", "famous"], vi: "Bỏ e: fame → famous", say: "fame. famous." },
        { step: 3, image: img("famous"), top: "Drop the e", line: "[plain:adventur|key:ous]", vi: "adventure → adventurous (bỏ e)" },
        { step: 4, pair: ["fury", "furious"], vi: "Đổi y thành i: fury → furious", say: "fury. furious." },
        { step: 4, image: img("furious"), build: [["[who:My mom]", "mẹ mình"], ["[be:was]", "đã"], ["[plain:fur|key:ious]", "rất giận"], ["[plain:when I broke the window].", "khi mình làm vỡ cửa sổ"]], vi: "Mẹ mình rất giận khi mình làm vỡ cửa sổ." },
        { step: 2, ask: { q: "[plain:poison] → ?", a: "[plain:poison|key:ous]" }, vi: "poison thành tính từ là gì?", aVi: "có độc" },
        { step: 4, image: img("wet-floor"), ask: { q: "[who:The wet floor] [be:is] [plain:… (hazard)]", a: "[who:The wet floor] [be:is] [plain:hazard|key:ous]." }, vi: "Sàn ướt thì …", aVi: "Sàn ướt rất nguy hiểm." },
      ] },
      oops: { wrong: "Fireworks can be danger.", right: "Fireworks can be dangerous.", tip: "After be, use the adjective: danger + ous.", tipVi: "Sau be cần tính từ: danger + ous." },
    },

    /* ---------- Lesson 3 · Present perfect: since, for, already, just, yet, before (page 30) ---------- */
    {
      id: "3", title: "Live from the festival", titleVi: "Tường thuật từ lễ hội", sub: "since, for, already, just, yet, before", subVi: "Thì hiện tại hoàn thành với since, for, already, just, yet, before",
      stop: img("reporter"), page: 30,
      words: [
        w("a reporter", "phóng viên", "reporter", "The reporter has been here since nine o’clock this morning.", "Cô phóng viên đã ở đây từ chín giờ sáng."),
        w("a parade", "cuộc diễu hành", "parade", "The parade has already finished.", "Cuộc diễu hành đã kết thúc rồi."),
        w("food stalls", "quầy đồ ăn", "food-stalls", "There are food stalls everywhere.", "Khắp nơi đều có quầy đồ ăn."),
        w("pancakes", "bánh kếp", "pancakes", "I’ve just eaten some delicious pancakes.", "Mình vừa ăn mấy chiếc bánh kếp rất ngon."),
        w("fireworks", "pháo hoa", "fireworks", "I haven’t seen any fireworks yet.", "Mình chưa xem pháo hoa."),
        w("live in France", "sống ở Pháp", "emma-france", "Emma has lived in France for four months.", "Emma đã sống ở Pháp được bốn tháng."),
      ],
      report: {
        title: "News: live from the festival", titleVi: "Bản tin: trực tiếp từ lễ hội", source: "Student Book page 30 (track 27)", image: img("reporter"),
        lines: [
          ["The festival has been going on for two days now and there are still thousands of people in the streets.", "Lễ hội đã diễn ra được hai ngày và trên phố vẫn còn hàng nghìn người."],
          ["I’ve been here since nine o’clock this morning and it’s been great!", "Tôi đã ở đây từ chín giờ sáng và thật tuyệt!"],
          ["The parade has already finished.", "Cuộc diễu hành đã kết thúc rồi."],
          ["There are food stalls everywhere and I’ve just eaten some delicious pancakes.", "Khắp nơi có quầy đồ ăn và tôi vừa ăn mấy chiếc bánh kếp rất ngon."],
          ["I haven’t seen any fireworks yet. They’re going to be on later tonight.", "Tôi chưa xem pháo hoa. Tối nay mới bắn pháo hoa."],
        ],
      },
      grammar: { title: "Present perfect", titleVi: "Thì hiện tại hoàn thành", steps: [
        { step: "Step 1 · since · Từ khi", title: "since + a starting time", titleVi: "since + mốc thời gian", formula: "have / has + past participle + since + time",
          arrows: [["nine o’clock", "since nine o’clock", "Mốc thời gian → since.", "A starting time: use since.", "change"],
            ["I’ve been here for nine o’clock.", "I’ve been here since nine o’clock.", "nine o’clock là mốc → since.", "A clock time takes since.", "fix"],
            ["I am here since nine o’clock.", "I’ve been here since nine o’clock.", "Từ lúc đó đến giờ → have been.", "From then until now: have been.", "fix"]],
          en: "since + when it started: 2 p.m., last Saturday, May.", vi: "since + mốc bắt đầu: 2 giờ chiều, thứ Bảy tuần trước, tháng Năm.", image: img("reporter"),
          examples: [["I’ve been here since nine o’clock this morning.", "Tôi đã ở đây từ chín giờ sáng."], ["She’s had her necklace since June.", "Cô ấy có chiếc vòng cổ từ tháng Sáu."]] },
        { step: "Step 2 · for · Trong", title: "for + how long", titleVi: "for + khoảng thời gian", formula: "have / has + past participle + for + how long",
          arrows: [["two days", "for two days", "Khoảng thời gian → for.", "A length of time: use for.", "change"],
            ["I’ve known Jon since three years.", "I’ve known Jon for three years.", "three years là khoảng thời gian → for.", "Three years is a length: use for.", "fix"]],
          en: "for + a period of time: a week, two hours, a day.", vi: "for + khoảng thời gian: một tuần, hai giờ, một ngày.", image: img("emma-france"),
          examples: [["The festival has been going on for two days.", "Lễ hội đã diễn ra được hai ngày."], ["Emma has lived in France for four months.", "Emma đã sống ở Pháp được bốn tháng."]] },
        { step: "Step 3 · already / just · Rồi / Vừa", title: "already and just", titleVi: "already và just", formula: "have / has + already / just + past participle",
          arrows: [["The parade has finished.", "The parade has already finished.", "already (rồi) đứng giữa has và động từ.", "already goes between has and the verb.", "change"],
            ["I’ve eaten pancakes.", "I’ve just eaten pancakes.", "just = vừa mới.", "just means a moment ago.", "change"],
            ["I’ve eaten just pancakes.", "I’ve just eaten pancakes.", "just đứng trước động từ.", "just goes before the verb.", "fix"]],
          en: "already and just go before the verb.", vi: "already và just đứng trước động từ.", images: [img("parade"), img("pancakes")],
          examples: [["The parade has already finished.", "Cuộc diễu hành đã kết thúc rồi."], ["I’ve just eaten some delicious pancakes.", "Mình vừa ăn mấy chiếc bánh kếp rất ngon."]] },
        { step: "Step 4 · yet / before · Chưa / Trước đây", title: "yet and before go last", titleVi: "yet và before đứng cuối", formula: "haven’t + past participle + yet · have never + past participle + before",
          arrows: [["I’ve seen the fireworks.", "I haven’t seen the fireworks yet.", "Phủ định hoặc câu hỏi → yet ở cuối.", "No, or a question: yet goes at the end.", "change"],
            ["Have you yet had dinner?", "Have you had dinner yet?", "yet đứng cuối câu.", "yet goes at the end.", "fix"],
            ["I’ve never been to a festival.", "I’ve never been to a festival before.", "never … before = chưa từng.", "never … before: not once until now.", "change"]],
          en: "yet and before go at the end of the sentence.", vi: "yet và before đứng ở cuối câu.", image: img("fireworks"),
          examples: [["I haven’t seen any fireworks yet.", "Mình chưa xem pháo hoa."], ["I’ve never been to a festival before.", "Trước đây mình chưa từng đi lễ hội."]] },
      ], slides: [
        { step: 1, image: img("reporter"), top: "since", build: [["[who:I|be:’ve]", "tôi đã"], ["[plain:been here]", "ở đây"], ["[key:since]", "từ"], ["[plain:nine o’clock].", "chín giờ"]], vi: "Tôi đã ở đây từ chín giờ." },
        { step: 1, top: "since + a start", line: "[key:since] [plain:2 p.m.] [key:since] [plain:May]", line2: "[key:since] [plain:last Saturday]", vi: "since + mốc bắt đầu" },
        { step: 1, bad: "I’ve been here for nine o’clock.", line: "[who:I|be:’ve] [plain:been here] [key:since] [plain:nine o’clock].", vi: "Mốc giờ → since." },
        { step: 2, image: img("emma-france"), top: "for", build: [["[who:She|be:’s]", "cô ấy đã"], ["[plain:lived in France]", "sống ở Pháp"], ["[key:for]", "được"], ["[plain:four months].", "bốn tháng"]], vi: "Cô ấy đã sống ở Pháp được bốn tháng." },
        { step: 2, top: "for + how long", line: "[key:for] [plain:a week] [key:for] [plain:two hours]", vi: "for + khoảng thời gian" },
        { step: 3, image: img("parade"), top: "already", build: [["[who:The parade]", "cuộc diễu hành"], ["[be:has]", "đã"], ["[key:already]", "rồi"], ["[plain:finished].", "kết thúc"]], vi: "Cuộc diễu hành đã kết thúc rồi." },
        { step: 3, image: img("pancakes"), top: "just", line: "[who:I|be:’ve] [key:just] [plain:eaten pancakes].", vi: "Mình vừa ăn bánh kếp." },
        { step: 4, image: img("fireworks"), top: "yet", build: [["[who:I]", "mình"], ["[be:haven’t]", "chưa"], ["[plain:seen the fireworks]", "xem pháo hoa"], ["[key:yet].", "(chưa)"]], vi: "Mình chưa xem pháo hoa." },
        { step: 4, bad: "Have you yet had dinner?", line: "[be:Have] [who:you] [plain:had dinner] [key:yet]?", vi: "yet đứng cuối câu." },
        { step: 4, top: "before", line: "[who:I|be:’ve] [plain:never been to a festival] [key:before].", vi: "Trước đây mình chưa từng đi lễ hội." },
        { step: 2, image: img("emma-france"), ask: { q: "[plain:She plays the guitar.] [key:two years]", a: "[who:She|be:’s] [plain:played the guitar] [key:for] [plain:two years]." }, vi: "Since hay for? (hai năm)", aVi: "Cô ấy đã chơi guitar được hai năm." },
        { step: 1, ask: { q: "[plain:She knows her friend.] [key:2011]", a: "[who:She|be:’s] [plain:known her friend] [key:since] [plain:2011]." }, vi: "Since hay for? (năm 2011)", aVi: "Cô ấy quen bạn mình từ năm 2011." },
        { step: 4, image: img("food-stalls"), ask: { q: "[be:Have] [who:you] [plain:tried the food] [key:…]?", a: "[be:Have] [who:you] [plain:tried the food] [key:yet]?" }, vi: "already hay yet?", aVi: "Bạn đã ăn thử đồ ăn chưa?" },
      ] },
      builder: {
        how: "Pick a festival thing and an answer, then tap a line to hear it.", howVi: "Chọn một hoạt động và câu trả lời, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a thing to do", labelVi: "Chọn hoạt động", options: [
            { label: "see the parade", image: img("parade") }, { label: "eat pancakes", image: img("pancakes") },
            { label: "see the fireworks", image: img("fireworks") }, { label: "visit the food stalls", image: img("food-stalls") }] },
          { label: "Have you done it?", labelVi: "Em làm chưa?", options: [{ label: "Yes" }, { label: "Not yet" }] },
        ],
        rows: [
          ["seen the parade", "it", "xem diễu hành"],
          ["eaten pancakes", "them", "ăn bánh kếp"],
          ["seen the fireworks", "them", "xem pháo hoa"],
          ["visited the food stalls", "them", "ghé quầy đồ ăn"],
        ].flatMap(([done, it, v], i) => {
          const verb = done.split(" ")[0];
          return [
            { pick: [i, 0], q: `[be:Have] [who:you] [plain:${done}] [key:yet]?`, a: `[plain:Yes,] [who:I|be:’ve] [key:already] [plain:${verb} ${it}].`, qVi: `Bạn đã ${v} chưa?`, aVi: `Rồi, mình ${v} rồi.` },
            { pick: [i, 1], q: `[be:Have] [who:you] [plain:${done}] [key:yet]?`, a: `[plain:No,] [who:I] [be:haven’t] [plain:${verb} ${it}] [key:yet].`, qVi: `Bạn đã ${v} chưa?`, aVi: `Chưa, mình chưa ${v}.` },
          ];
        }),
        legend: [["be", "have / haven’t"], ["who", "who"], ["key", "already / yet"], ["plain", "the rest"]],
      },
      oops: { wrong: "I’ve been here for nine o’clock.", right: "I’ve been here since nine o’clock.", tip: "since + a starting time; for + how long.", tipVi: "since + mốc thời gian; for + khoảng thời gian." },
    },

    /* ---------- Lesson 4 · Simple past and present perfect (page 31) ---------- */
    {
      id: "4", title: "The Future parade", titleVi: "Diễu hành “Tương lai”", sub: "Simple past or present perfect?", subVi: "Quá khứ đơn hay hiện tại hoàn thành?",
      stop: img("costume"), page: 31,
      words: [
        w("a costume", "trang phục hóa trang", "costume", "I’ve made my costume!", "Mình làm xong trang phục rồi!"),
        w("the theme", "chủ đề", "future-parade", "This year, the theme is “The Future.”", "Năm nay, chủ đề là “Tương lai”."),
        w("a basketball game", "trận bóng rổ", "basketball-game", "Has he ever been to a basketball game?", "Bạn ấy đã từng đi xem bóng rổ chưa?"),
        w("New York", "thành phố New York", "new-york", "I’ve been to New York three times in my life.", "Mình đã đến New York ba lần rồi."),
        w("Brazil", "nước Brazil", "brazil", "We visited Brazil last summer.", "Hè năm ngoái chúng mình đã đến Brazil."),
        w("Chinese food", "món ăn Trung Quốc", "chinese-food", "I’ve eaten Chinese food.", "Mình đã ăn món Trung Quốc rồi."),
      ],
      story: {
        title: "Professor and Chip go to the parade", titleVi: "Giáo sư và Chip đi xem diễu hành", right: ["Chip"],
        panels: [
          { image: img("chip-1"), alt: "The Professor reads a newspaper about a parade; his little robot Chip looks at it", lines: [
            ["Professor", "Look at this parade! Everyone has to wear a costume. This year, the theme is “The Future.”", "Xem cuộc diễu hành này! Ai cũng phải mặc đồ hóa trang. Năm nay chủ đề là “Tương lai”."],
            ["Chip", "I went there last year. It was fun!", "Năm ngoái mình đã đến đó. Vui lắm!"]] },
          { image: img("chip-2"), alt: "The Professor puts on a big robot costume; Chip laughs", lines: [
            ["Professor", "I’ve made my costume!", "Ta làm xong trang phục rồi!"],
            ["Chip", "I don’t need a costume!", "Mình không cần đồ hóa trang!"]] },
          { image: img("chip-3"), alt: "At the parade, people in future costumes admire Chip", lines: [
            ["Girl", "Wow! Your costume is great!", "Ồ! Trang phục của bạn đẹp quá!"],
            ["Chip", "Thanks! Professor made it!", "Cảm ơn! Giáo sư làm đấy!"]] },
        ],
      },
      grammar: { title: "Simple past or present perfect?", titleVi: "Quá khứ đơn hay hiện tại hoàn thành?", steps: [
        { step: "Step 1 · Past · Quá khứ", title: "Finished, and we say when", titleVi: "Đã xong, có nói lúc nào", formula: "past verb + a past time",
          arrows: [["I go there.", "I went there last year.", "Đã xong, có thời gian → quá khứ đơn.", "Finished, with a time: simple past.", "change"],
            ["I’ve been to Mexico last year.", "I went to Mexico last year.", "Có last year → quá khứ đơn.", "With last year, use the simple past.", "fix"]],
          en: "Use the simple past when you say when.", vi: "Dùng quá khứ đơn khi nói rõ lúc nào.", image: img("chip-1"),
          examples: [["I went there last year. It was fun!", "Năm ngoái mình đã đến đó. Vui lắm!"], ["We visited Brazil last summer.", "Hè năm ngoái chúng mình đã đến Brazil."]] },
        { step: "Step 2 · Now · Bây giờ", title: "Done, and it matters now", titleVi: "Đã xong, quan trọng lúc này", formula: "have / has + past participle",
          arrows: [["I made my costume.", "I’ve made my costume!", "Không nói lúc nào, quan trọng bây giờ → have + V3.", "No time, important now: have + past participle.", "change"],
            ["I’ve make my costume.", "I’ve made my costume.", "Sau have dùng made.", "After have, use made, not make.", "fix"]],
          en: "Use the present perfect when you don’t say when.", vi: "Dùng hiện tại hoàn thành khi không nói lúc nào.", image: img("costume"),
          examples: [["I’ve made my costume!", "Ta làm xong trang phục rồi!"], ["I’ve been to New York three times in my life.", "Mình đã đến New York ba lần rồi."]] },
        { step: "Step 3 · ever? · Đã từng?", title: "Ask with ever", titleVi: "Hỏi với ever", formula: "Has + he + ever + past participle? → Yes, he has. / No, he hasn’t.",
          arrows: [["He has seen fireworks.", "Has he ever seen fireworks?", "Câu hỏi: Has lên đầu, thêm ever.", "Question: Has first, then ever.", "change"],
            ["Yes, he saw.", "Yes, he has.", "Trả lời ngắn dùng has.", "Short answer: Yes, he has.", "fix"]],
          en: "ever means at any time in your life.", vi: "ever nghĩa là đã từng, bất cứ lúc nào.", image: img("fireworks"),
          examples: [["Has he ever seen fireworks? Yes, he has.", "Bạn ấy đã từng xem pháo hoa chưa? Rồi."]] },
        { step: "Step 4 · When? · Khi nào?", title: "When? Use the past", titleVi: "Khi nào? Dùng quá khứ", formula: "When + did + he + verb? → He + past verb + time ago",
          arrows: [["When has he seen them?", "When did he see them?", "Hỏi khi nào → dùng did.", "When? asks about the past: use did.", "fix"],
            ["two months", "two months ago", "ago = cách đây.", "ago means before now.", "change"]],
          en: "A question with When takes the simple past.", vi: "Câu hỏi When dùng quá khứ đơn.", image: img("basketball-game"),
          examples: [["When did he see them? He saw them two months ago.", "Bạn ấy xem khi nào? Bạn ấy xem cách đây hai tháng."]] },
      ], slides: [
        { step: 1, image: img("chip-1"), top: "When? Last year", build: [["[who:I]", "mình"], ["[key:went]", "đã đến"], ["[plain:there]", "đó"], ["[ask:last year].", "năm ngoái"]], vi: "Năm ngoái mình đã đến đó." },
        { step: 1, bad: "I’ve been to Mexico last year.", line: "[who:I] [key:went] [plain:to Mexico] [ask:last year].", vi: "Có last year → quá khứ đơn." },
        { step: 2, image: img("costume"), top: "Done now", build: [["[who:I|be:’ve]", "ta đã"], ["[key:made]", "làm xong"], ["[plain:my costume]!", "trang phục"]], vi: "Ta làm xong trang phục rồi!" },
        { step: 2, pair: ["I’ve", "I have"], vi: "I’ve = I have", say: "I’ve. I have." },
        { step: 2, images: [img("chip-1"), img("costume")], line: "[who:I] [key:went] [plain:there] [ask:last year].", line2: "[who:I|be:’ve] [key:made] [plain:my costume].", vi: "Có thời gian → quá khứ. Không có → have + V3." },
        { step: 3, image: img("fireworks"), top: "Ever?", build: [["[be:Has]", "đã … chưa"], ["[who:he]", "bạn ấy"], ["[key:ever]", "từng"], ["[plain:seen fireworks]?", "xem pháo hoa"]], vi: "Bạn ấy đã từng xem pháo hoa chưa?" },
        { step: 3, top: "Answer", line: "[plain:Yes,] [who:he] [be:has].", line2: "[plain:No,] [who:he] [be:hasn’t].", vi: "Rồi. / Chưa." },
        { step: 4, image: img("fireworks"), top: "When?", build: [["[ask:When]", "khi nào"], ["[be:did]", "đã"], ["[who:he]", "bạn ấy"], ["[key:see] [plain:them]?", "xem chúng"]], vi: "Bạn ấy xem khi nào?" },
        { step: 4, top: "… ago", line: "[who:He] [key:saw] [plain:them] [ask:two months ago].", vi: "Bạn ấy xem cách đây hai tháng." },
        { step: 3, image: img("new-york"), ask: { q: "[be:Has] [who:Ben] [key:ever] [plain:been to New York]?", a: "[plain:No,] [who:he] [be:hasn’t]." }, vi: "Ben đã từng đến New York chưa?", aVi: "Chưa, bạn ấy chưa đến." },
        { step: 4, image: img("basketball-game"), ask: { q: "[ask:When] [be:did] [who:Jon] [key:go] [plain:to a basketball game]?", a: "[who:He] [key:went] [ask:last Saturday]." }, vi: "Jon đi xem bóng rổ khi nào?", aVi: "Bạn ấy đi vào thứ Bảy tuần trước." },
      ] },
      builder: {
        how: "Pick a friend and a thing from the chart, then tap a line to hear it.", howVi: "Chọn một bạn và một việc trong bảng, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a friend", labelVi: "Chọn một bạn", options: [{ label: "Tim" }, { label: "Ben" }, { label: "Jon" }, { label: "Fred" }] },
          { label: "Pick a thing", labelVi: "Chọn việc", options: [
            { label: "fireworks", image: img("fireworks") }, { label: "a basketball game", image: img("basketball-game") }, { label: "New York", image: img("new-york") }] },
        ],
        rows: (() => {
          const WHEN = { "two months ago": "cách đây hai tháng", "three weeks ago": "cách đây ba tuần", "last Saturday": "thứ Bảy tuần trước", "last summer": "hè năm ngoái", "three years ago": "cách đây ba năm", "two weeks ago": "cách đây hai tuần" };
          const TABLE = [["Tim", ["two months ago", null, "last summer"]], ["Ben", ["three weeks ago", "last Saturday", null]], ["Jon", ["two months ago", "last Saturday", "three years ago"]], ["Fred", [null, "two weeks ago", "last summer"]]];
          const THING = [
            ["seen fireworks", "saw them", "xem pháo hoa", "fireworks"],
            ["been to a basketball game", "went to one", "đi xem bóng rổ", "basketball-game"],
            ["been to New York", "went there", "đến New York", "new-york"],
          ];
          return TABLE.flatMap(([name, row], i) => THING.map(([pp, past, v, pic], j) => ({
            pick: [i, j], image: img(pic),
            q: `[be:Has] [who:${name}] [key:ever] [plain:${pp}]?`,
            a: row[j] ? `[plain:Yes,] [who:he] [be:has]. [who:He] [key:${past.split(" ")[0]}] [plain:${past.split(" ").slice(1).join(" ")}] [ask:${row[j]}].` : "[plain:No,] [who:he] [be:hasn’t].",
            qVi: `${name} đã từng ${v} chưa?`,
            aVi: row[j] ? `Rồi. Bạn ấy ${v} ${WHEN[row[j]]}.` : `Chưa, bạn ấy chưa ${v}.`,
          })));
        })(),
        legend: [["be", "has / hasn’t"], ["who", "who"], ["key", "ever / the past verb"], ["ask", "when"], ["plain", "the rest"]],
      },
      oops: { wrong: "I’ve been to Mexico last year.", right: "I went to Mexico last year.", tip: "A finished time (last year, ago) → the simple past.", tipVi: "Có thời gian đã qua (last year, ago) → dùng quá khứ đơn." },
    },

    /* ---------- Lesson 5 · Reading: a travel article (page 32) ---------- */
    {
      id: "5", title: "Top food festivals", titleVi: "Những lễ hội ẩm thực hàng đầu", sub: "Read a travel article", subVi: "Đọc một bài báo du lịch",
      stop: img("moon-cakes"), page: 32,
      words: [
        w("kimchi", "kim chi", "kimchi", "Kimchi is a traditional dish made with onions, garlic, peppers and other vegetables.", "Kim chi là món truyền thống làm từ hành, tỏi, ớt và rau khác.", { fest: "kimchi" }),
        w("garlic ice cream", "kem tỏi", "garlic-ice-cream", "At the Gilroy Garlic Festival, people eat garlic ice cream.", "Ở Lễ hội Tỏi Gilroy, mọi người ăn kem tỏi.", { fest: "garlic" }),
        w("garlic fries", "khoai tây chiên tỏi", "garlic-fries", "They eat lots of things made with garlic, including garlic fries.", "Họ ăn nhiều món làm từ tỏi, như khoai tây chiên tỏi.", { fest: "garlic" }),
        w("moon cakes", "bánh trung thu", "moon-cakes", "Moon cakes are round, sweet cakes and they are very popular.", "Bánh trung thu tròn, ngọt và rất được yêu thích.", { fest: "moon" }),
        w("lanterns", "đèn lồng", "lanterns", "People carry lanterns at the Moon Festival.", "Mọi người rước đèn lồng ở Tết Trung thu.", { fest: "moon" }),
        w("traditional dancing", "múa truyền thống", "traditional-dancing", "People watch traditional dancing at the festival.", "Mọi người xem múa truyền thống ở lễ hội.", { fest: "moon" }),
      ],
      reading: {
        title: "Top Food Festivals", titleVi: "Những lễ hội ẩm thực hàng đầu", source: "A travel article, Student Book page 32 (shortened)",
        intro: ["Going to festivals is always fun, but going to festivals that have delicious food is even better!", "Đi lễ hội lúc nào cũng vui, nhưng lễ hội có đồ ăn ngon còn vui hơn!"],
        festivals: [
          { name: "The Kimchi Festival", fest: "kimchi", image: img("kimchi-festival"),
            chart: [["Korea", "Hàn Quốc"], ["October", "tháng Mười"], ["five days", "năm ngày"], ["kimchi", "kim chi"]],
            en: "If you like food, you’ll love the Kimchi Festival. It takes place in October every year in Gwangju in Korea. It lasts for five days. Kimchi is a traditional dish made with onions, garlic, peppers and other vegetables. It is very spicy, but it can be sweet, too. Visitors can taste different kinds of kimchi.",
            vi: "Nếu thích ẩm thực, bạn sẽ mê Lễ hội Kim chi. Lễ hội diễn ra vào tháng Mười hằng năm ở Gwangju, Hàn Quốc, kéo dài năm ngày. Kim chi là món truyền thống làm từ hành, tỏi, ớt và rau khác. Món này rất cay nhưng cũng có thể ngọt. Du khách được nếm nhiều loại kim chi." },
          { name: "The Gilroy Garlic Festival", fest: "garlic", image: img("garlic-festival"),
            chart: [["the U.S.A.", "nước Mỹ"], ["July", "tháng Bảy"], ["a weekend", "một dịp cuối tuần"], ["garlic", "tỏi"]],
            en: "The Gilroy Garlic Festival is one of the largest food festivals in the U.S.A. It takes place every year in Gilroy, California, on the last weekend in July. People eat lots of things made with garlic, including garlic ice cream and garlic fries. There are also garlic cooking demonstrations, music, and dancing.",
            vi: "Lễ hội Tỏi Gilroy là một trong những lễ hội ẩm thực lớn nhất nước Mỹ, diễn ra hằng năm ở Gilroy, California, vào cuối tuần cuối cùng của tháng Bảy. Mọi người ăn nhiều món làm từ tỏi, như kem tỏi và khoai tây chiên tỏi. Còn có các buổi trình diễn nấu ăn, âm nhạc và khiêu vũ." },
          { name: "The Moon Festival", fest: "moon", image: img("moon-festival"),
            chart: [["China", "Trung Quốc"], ["September / October", "tháng Chín / tháng Mười"], ["three days", "ba ngày"], ["moon cakes", "bánh trung thu"]],
            en: "People celebrate the Moon Festival in different parts of Asia, including China. It takes place every year in September or October. It lasts for three days and people celebrate the end of the summer harvest. The traditional food is moon cakes. These are round, sweet cakes with different fillings. People also carry lanterns and watch traditional dancing.",
            vi: "Tết Trung thu được tổ chức ở nhiều nơi tại châu Á, trong đó có Trung Quốc, vào tháng Chín hoặc tháng Mười hằng năm. Lễ hội kéo dài ba ngày để mừng kết thúc mùa thu hoạch. Món truyền thống là bánh trung thu: bánh tròn, ngọt, có nhiều loại nhân. Mọi người còn rước đèn lồng và xem múa truyền thống." },
        ],
        rows: [["Country?", "Nước nào?"], ["When?", "Khi nào?"], ["How long?", "Bao lâu?"], ["Special food?", "Món đặc biệt?"]],
      },
      grammar: { kind: "talk", title: "Talking about a festival", titleVi: "Nói về một lễ hội", steps: [
        { step: "Step 1 · When? · Khi nào?", title: "When and where", titleVi: "Khi nào và ở đâu", formula: "It + takes place + in + month / place",
          arrows: [["It take place in October.", "It takes place in October.", "It → takes (thêm s).", "With it, add s: takes.", "fix"]],
          en: "takes place means happens.", vi: "takes place nghĩa là diễn ra.", image: img("kimchi-festival"),
          examples: [["It takes place in October every year in Korea.", "Lễ hội diễn ra vào tháng Mười hằng năm ở Hàn Quốc."]] },
        { step: "Step 2 · How long? · Bao lâu?", title: "How long it lasts", titleVi: "Kéo dài bao lâu", formula: "It + lasts + for + time",
          arrows: [["five days", "It lasts for five days.", "Bao lâu → lasts for + thời gian.", "How long? It lasts for …", "change"]],
          en: "lasts for tells how long.", vi: "lasts for cho biết kéo dài bao lâu.", image: img("moon-festival"),
          examples: [["It lasts for three days.", "Lễ hội kéo dài ba ngày."]] },
        { step: "Step 3 · Do · Làm gì", title: "What people do", titleVi: "Mọi người làm gì", formula: "People + eat / carry / watch + things",
          arrows: [["People carries lanterns.", "People carry lanterns.", "People là số nhiều → carry.", "People is plural: carry, no s.", "fix"]],
          en: "Say what people do there.", vi: "Nói mọi người làm gì ở đó.", image: img("lanterns"),
          examples: [["People carry lanterns and watch traditional dancing.", "Mọi người rước đèn và xem múa truyền thống."]] },
        { step: "Step 4 · Food · Món ăn", title: "Describe the food", titleVi: "Miêu tả món ăn", formula: "It + is + very + adjective",
          arrows: [["Kimchi is spicy.", "It is very spicy, but it can be sweet, too.", "Thêm very và but để nói rõ hơn.", "Add very and but to say more.", "change"]],
          en: "Use adjectives to describe food.", vi: "Dùng tính từ để miêu tả món ăn.", image: img("kimchi"),
          examples: [["It is very spicy, but it can be sweet, too.", "Món này rất cay nhưng cũng có thể ngọt."], ["Moon cakes are round, sweet cakes.", "Bánh trung thu là bánh tròn, ngọt."]] },
      ], slides: [
        { step: 1, image: img("kimchi-festival"), top: "When?", build: [["[who:It]", "lễ hội"], ["[be:takes place]", "diễn ra"], ["[key:in October]", "vào tháng Mười"], ["[plain:in Korea].", "ở Hàn Quốc"]], vi: "Lễ hội diễn ra vào tháng Mười ở Hàn Quốc." },
        { step: 1, bad: "It take place in July.", line: "[who:It] [be:takes place] [key:in July].", vi: "It → takes." },
        { step: 2, image: img("moon-festival"), top: "How long?", build: [["[who:It]", "lễ hội"], ["[be:lasts]", "kéo dài"], ["[key:for three days].", "ba ngày"]], vi: "Lễ hội kéo dài ba ngày." },
        { step: 3, image: img("lanterns"), top: "People …", line: "[who:People] [be:carry] [key:lanterns].", vi: "Mọi người rước đèn lồng." },
        { step: 3, image: img("garlic-ice-cream"), line: "[who:They] [be:eat] [key:garlic ice cream].", vi: "Họ ăn kem tỏi." },
        { step: 4, image: img("kimchi"), top: "The food", build: [["[who:It] [be:is]", "nó"], ["[key:very spicy],", "rất cay"], ["[plain:but it can be] [key:sweet], [plain:too].", "nhưng cũng có thể ngọt"]], vi: "Món này rất cay nhưng cũng có thể ngọt." },
        { step: 2, image: img("kimchi-festival"), ask: { q: "[ask:How long] [be:does] [who:the Kimchi Festival] [key:last]?", a: "[who:It] [be:lasts] [key:for five days]." }, vi: "Lễ hội Kim chi kéo dài bao lâu?", aVi: "Lễ hội kéo dài năm ngày." },
        { step: 1, image: img("garlic-festival"), ask: { q: "[ask:When] [be:does] [who:the Garlic Festival] [key:take place]?", a: "[who:It] [be:takes place] [key:in July]." }, vi: "Lễ hội Tỏi diễn ra khi nào?", aVi: "Vào tháng Bảy." },
      ] },
      oops: { wrong: "The festival take place in July.", right: "The festival takes place in July.", tip: "One festival → takes, lasts.", tipVi: "Một lễ hội → takes, lasts (thêm s)." },
    },

    /* ---------- Lesson 6 · Words in context, listening, speaking (page 33) ---------- */
    {
      id: "6", title: "Taste and celebrate", titleVi: "Nếm thử và ăn mừng", sub: "Words from the article, then ask and answer", subVi: "Từ trong bài đọc, rồi hỏi và trả lời",
      stop: img("harvest"), page: 33, cols: 4,
      words: [
        w("last", "kéo dài", "last", "The exam doesn’t last long. It’s only an hour.", "Bài thi không kéo dài lâu. Chỉ một tiếng thôi.", { fest: "kimchi" }),
        w("celebrate", "ăn mừng, tổ chức", "celebrate", "I always celebrate my birthday with a party.", "Mình luôn tổ chức sinh nhật bằng một bữa tiệc."),
        w("harvest", "mùa thu hoạch", "harvest", "We have lots of fruit and vegetables at harvest time.", "Mùa thu hoạch chúng mình có rất nhiều rau quả.", { fest: "moon" }),
        w("garlic", "tỏi", "garlic", "Some people put garlic into tomato sauce to give it a better taste.", "Một số người cho tỏi vào sốt cà chua cho ngon hơn.", { fest: "garlic" }),
        w("spicy", "cay", "spicy", "My dad likes really hot and spicy food.", "Bố mình thích đồ ăn thật cay.", { fest: "kimchi" }),
        w("demonstration", "buổi trình diễn, làm mẫu", "demonstration", "Our science teacher gives us a demonstration when we do experiments.", "Thầy cô khoa học làm mẫu khi chúng mình làm thí nghiệm.", { fest: "garlic" }),
        w("filling", "nhân (bánh)", "filling", "My favorite sandwich filling is strawberry jelly.", "Nhân bánh mì kẹp mình thích nhất là mứt dâu.", { fest: "moon" }),
        w("sweet", "ngọt", "sweet", "I love sweet things like chocolate and ice cream.", "Mình thích đồ ngọt như sô-cô-la và kem.", { fest: "moon" }),
      ],
      listening: {
        title: "A rice festival in France", titleVi: "Lễ hội lúa gạo ở Pháp", image: img("rice-festival"), source: "Listening, Student Book page 33 (track 30)",
        facts: [["What food?", "rice", "Món gì?", "gạo, cơm"], ["Where?", "France", "Ở đâu?", "nước Pháp"], ["In the streets", "people ride horses", "Trên phố", "mọi người cưỡi ngựa"]],
        listen: "Listen to track 30 in class: when is the festival, how long does it last, and what can you buy?",
        listenVi: "Nghe bài 30 trên lớp: lễ hội diễn ra khi nào, kéo dài bao lâu và có thể mua gì?",
      },
      grammar: { kind: "talk", title: "Ask and answer", titleVi: "Hỏi và trả lời", steps: [
        { step: "Step 1 · Where? · Ở đâu?", title: "A place you’d like to go", titleVi: "Nơi em muốn đến", formula: "Which of the places + would you like to go to? → I’d like to go to + place.",
          arrows: [["I like to go to Korea.", "I’d like to go to Korea.", "Nói mong muốn → I’d like to.", "For a wish, say I’d like to.", "fix"]],
          en: "I’d like to means I want to, politely.", vi: "I’d like to nghĩa là mình muốn (lịch sự).", image: img("kimchi-festival"),
          examples: [["Which of the places would you like to go to?", "Bạn muốn đến nơi nào?"], ["I’d like to go to South Korea.", "Mình muốn đến Hàn Quốc."]] },
        { step: "Step 2 · Eat · Ăn", title: "Food you’d like to eat", titleVi: "Món em muốn ăn", formula: "I’d like to eat + the + food",
          arrows: [["I’d like eat the moon cakes.", "I’d like to eat the moon cakes.", "Nhớ có to sau like.", "Don’t forget to after like.", "fix"]],
          en: "Name the food you want to try.", vi: "Nói món em muốn thử.", image: img("moon-cakes"),
          examples: [["Which food from the festivals would you like to eat?", "Bạn muốn ăn món nào ở các lễ hội?"], ["I’d like to eat the moon cakes.", "Mình muốn ăn bánh trung thu."]] },
        { step: "Step 3 · Another · Lễ hội khác", title: "Another food festival", titleVi: "Một lễ hội ẩm thực khác", formula: "A + food + festival",
          arrows: [["pizza", "A pizza festival.", "Tên món + festival.", "Food word + festival.", "change"]],
          en: "Put the food before festival.", vi: "Đặt tên món ăn trước festival.", image: img("celebrate"),
          examples: [["What other kind of food festival would you like to go to?", "Bạn còn muốn đi lễ hội ẩm thực nào khác?"], ["A cake festival.", "Một lễ hội bánh ngọt."]] },
        { step: "Step 4 · Why? · Vì sao?", title: "Give a reason", titleVi: "Nêu lý do", formula: "Because + I like + kind of food",
          arrows: [["Because I like sweet.", "Because I like sweet food.", "Thêm food sau sweet.", "Say sweet food, not just sweet.", "fix"]],
          en: "Answer Why? with Because.", vi: "Trả lời Why? bằng Because.", image: img("sweet"),
          examples: [["Why? Because I like sweet food.", "Vì sao? Vì mình thích đồ ngọt."]] },
      ], slides: [
        { step: 1, image: img("kimchi-festival"), top: "Where?", build: [["[who:I|be:’d like]", "mình muốn"], ["[key:to go to]", "đến"], ["[plain:South Korea].", "Hàn Quốc"]], vi: "Mình muốn đến Hàn Quốc." },
        { step: 1, pair: ["I’d like", "I would like"], vi: "I’d = I would", say: "I’d like. I would like." },
        { step: 2, image: img("moon-cakes"), top: "Eat", build: [["[who:I|be:’d like]", "mình muốn"], ["[key:to eat]", "ăn"], ["[plain:the moon cakes].", "bánh trung thu"]], vi: "Mình muốn ăn bánh trung thu." },
        { step: 2, bad: "I’d like eat the moon cakes.", line: "[who:I|be:’d like] [key:to eat] [plain:the moon cakes].", vi: "like + to + động từ." },
        { step: 3, image: img("celebrate"), top: "Another one", line: "[plain:A] [key:pizza] [plain:festival].", line2: "[plain:A] [key:cake] [plain:festival].", vi: "Lễ hội pizza. Lễ hội bánh ngọt." },
        { step: 4, image: img("sweet"), top: "Why?", build: [["[ask:Because]", "vì"], ["[who:I] [be:like]", "mình thích"], ["[key:sweet food].", "đồ ngọt"]], vi: "Vì mình thích đồ ngọt." },
        { step: 4, ask: { q: "[ask:Why?] [plain:(healthy food)]", a: "[ask:Because] [who:I] [be:like] [key:healthy food]." }, vi: "Vì sao? (đồ ăn lành mạnh)", aVi: "Vì mình thích đồ ăn lành mạnh." },
        { step: 2, image: img("garlic-ice-cream"), ask: { q: "[ask:Which food] [be:would] [who:you] [key:like to eat]?", a: "[who:I|be:’d like] [key:to eat] [plain:the garlic ice cream]." }, vi: "Bạn muốn ăn món nào?", aVi: "Mình muốn ăn kem tỏi." },
      ] },
      builder: {
        how: "Pick a festival food and a reason, then tap a line to hear it.", howVi: "Chọn một món ăn và lý do, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a food", labelVi: "Chọn món", options: [
            { label: "kimchi", image: img("kimchi") }, { label: "garlic ice cream", image: img("garlic-ice-cream") },
            { label: "moon cakes", image: img("moon-cakes") }, { label: "rice with fish", image: img("rice-festival") }] },
          { label: "Why?", labelVi: "Vì sao?", options: [{ label: "sweet food" }, { label: "unusual food" }, { label: "healthy food" }, { label: "traditional food" }] },
        ],
        rows: [["kimchi", "kim chi"], ["garlic ice cream", "kem tỏi"], ["moon cakes", "bánh trung thu"], ["rice with fish", "cơm với cá"]].flatMap(([f, fv], i) =>
          [["sweet food", "đồ ngọt"], ["unusual food", "món lạ"], ["healthy food", "đồ ăn lành mạnh"], ["traditional food", "món truyền thống"]].map(([r, rv], j) => ({
            pick: [i, j],
            q: "[ask:Which food] [be:would] [who:you] [key:like to eat]?",
            a: `[who:I|be:’d like] [key:to eat] [plain:the ${f}] [ask:because] [who:I] [be:like] [key:${r}].`,
            qVi: "Bạn muốn ăn món nào ở các lễ hội?", aVi: `Mình muốn ăn ${fv} vì mình thích ${rv}.`,
          }))),
        legend: [["ask", "which / because"], ["be", "would / like"], ["who", "who"], ["key", "to eat / the reason"], ["plain", "the food"]],
      },
      oops: { wrong: "I’d like eat the moon cakes.", right: "I’d like to eat the moon cakes.", tip: "I’d like + to + verb.", tipVi: "I’d like + to + động từ." },
    },

    /* ---------- Lesson 7 · Writing: a letter (page 34) ---------- */
    {
      id: "7", title: "Danny’s letter", titleVi: "Lá thư của Danny", sub: "Write a thank-you letter", subVi: "Viết thư cảm ơn",
      stop: img("thank-you-letter"), page: 34,
      words: [
        w("a thank-you letter", "thư cảm ơn", "thank-you-letter", "Danny writes a thank-you letter to Joe.", "Danny viết thư cảm ơn gửi Joe.", { zoom: [50, 35, 2] }),
        w("an invitation", "thư mời", "invitation", "I have sent you an invitation to my birthday party.", "Mình đã gửi bạn thư mời dự tiệc sinh nhật.", { zoom: [50, 30, 2.2] }),
        w("a letter of complaint", "thư phàn nàn", "complaint", "We write a letter of complaint when something is wrong.", "Chúng ta viết thư phàn nàn khi có điều gì không ổn.", { zoom: [52, 40, 2] }),
        w("the address", "địa chỉ", "address", "We write the address at the top, on the right.", "Chúng ta viết địa chỉ ở trên cùng, bên phải.", { zoom: [67, 35, 2.1] }),
        w("the date", "ngày tháng", "date", "We write the date under the address.", "Chúng ta viết ngày tháng dưới địa chỉ.", { zoom: [65, 55, 2.2] }),
        w("Best wishes", "Thân chúc", "best-wishes", "We finish a letter with “Best wishes” or “From.”", "Chúng ta kết thư bằng “Best wishes” hoặc “From”.", { zoom: [42, 68, 2.2] }),
      ],
      letter: {
        from: "Danny", photo: img("garlic-festival"),
        address: ["3a / 4th Floor", "Fo Tan Road,", "Hong Kong"], date: "Monday August 2nd",
        greeting: "Dear Joe",
        paras: [
          ["Thank you so much for inviting me to the Gilroy Garlic Festival. It was so interesting to see all the different food. My favorite part of the festival was the cooking demonstration when we learned how to make garlic ice cream! I made it for my mom and dad when I came back to Hong Kong. I also loved the garlic fries. They were delicious!",
            "Cảm ơn bạn rất nhiều vì đã mời mình đến Lễ hội Tỏi Gilroy. Được xem đủ các món ăn thật thú vị. Phần mình thích nhất là buổi trình diễn nấu ăn, khi chúng mình học làm kem tỏi! Mình đã làm món đó cho bố mẹ khi về Hồng Kông. Mình cũng rất thích khoai tây chiên tỏi. Ngon tuyệt!"],
          ["I really enjoyed being in California. It was great to stay in that amazing, big, new hotel. I would love to visit you in the U.S.A. again and see some more places.",
            "Mình rất vui khi ở California. Được ở khách sạn mới, to và tuyệt vời đó thật thích. Mình rất muốn lại sang Mỹ thăm bạn và đi thêm nhiều nơi."],
          ["I have sent you a picture I took at the garlic festival so we always remember it!", "Mình gửi bạn một tấm ảnh mình chụp ở lễ hội tỏi để chúng mình luôn nhớ về nó!"],
        ],
        closing: "Best wishes,",
        notes: [
          ["We start a letter with “Dear” and the person’s name.", "Thư bắt đầu bằng “Dear” và tên người nhận."],
          ["We write the address at the top, on the right, and the date under it.", "Địa chỉ viết ở trên cùng bên phải, ngày tháng viết bên dưới."],
          ["First we say why we are writing: what we are thanking them for.", "Đầu tiên nói lý do viết thư: cảm ơn về điều gì."],
          ["If we send something, like a photo, we say why we’ve sent it.", "Nếu gửi kèm thứ gì, như ảnh, thì nói lý do gửi."],
          ["Two or more adjectives go in this order: opinion, size, age, color.", "Nhiều tính từ thì theo thứ tự: ý kiến, kích thước, tuổi, màu sắc."],
          ["We finish a letter with “Best wishes” or “From.”", "Kết thư bằng “Best wishes” hoặc “From”."],
        ],
      },
      grammar: { title: "Writing a letter", titleVi: "Viết một lá thư", steps: [
        { step: "Step 1 · Start · Mở đầu", title: "Start with Dear", titleVi: "Mở đầu bằng Dear", formula: "Dear + name,",
          arrows: [["Hello Joe", "Dear Joe,", "Thư bắt đầu bằng Dear + tên.", "Start a letter with Dear + name.", "change"]],
          en: "Write Dear and the person’s name.", vi: "Viết Dear và tên người nhận.", image: img("thank-you-letter"),
          examples: [["Dear Joe,", "Joe thân mến,"]] },
        { step: "Step 2 · Why · Lý do", title: "Say why you’re writing", titleVi: "Nói lý do viết thư", formula: "Thank you so much + for + verb-ing",
          arrows: [["Thank you for invite me.", "Thank you for inviting me.", "Sau for: động từ thêm ing.", "After for, add ing to the verb.", "fix"],
            ["Thank you for the festival.", "Thank you so much for inviting me to the festival.", "Nói rõ cảm ơn điều gì.", "Say exactly what you thank them for.", "change"]],
          en: "Say what you are thanking them for.", vi: "Nói rõ em cảm ơn về điều gì.", image: img("garlic-festival"),
          examples: [["Thank you so much for inviting me to the Gilroy Garlic Festival.", "Cảm ơn bạn rất nhiều vì đã mời mình đến Lễ hội Tỏi Gilroy."]] },
        { step: "Step 3 · Order · Thứ tự", title: "Adjectives in order", titleVi: "Thứ tự tính từ", formula: "opinion + size + age + color + noun",
          arrows: [["a big, amazing, new hotel", "an amazing, big, new hotel", "Ý kiến đứng trước kích thước.", "Opinion comes before size.", "fix"],
            ["She had black, lovely, long hair.", "She had lovely, long, black hair.", "Ý kiến → kích thước → màu.", "Opinion, then size, then color.", "fix"],
            ["fireworks", "amazing, huge, red fireworks", "Ý kiến, kích thước, màu.", "Opinion, size, color.", "change"]],
          en: "Opinion, size, age, then color.", vi: "Ý kiến, kích thước, tuổi, rồi màu sắc.", image: img("hotel"),
          examples: [["It was great to stay in that amazing, big, new hotel.", "Được ở khách sạn mới, to và tuyệt vời đó thật thích."], ["They were really amazing, huge, red fireworks.", "Đó là những chùm pháo hoa đỏ, to và tuyệt đẹp."]] },
        { step: "Step 4 · End · Kết thư", title: "Finish the letter", titleVi: "Kết thư", formula: "Best wishes, / From, + name",
          arrows: [["Bye, Danny", "Best wishes, Danny", "Kết thư: Best wishes hoặc From.", "End with Best wishes or From.", "change"]],
          en: "Finish with Best wishes or From, then your name.", vi: "Kết thư bằng Best wishes hoặc From, rồi ký tên.", image: img("best-wishes"),
          examples: [["Best wishes, Danny", "Thân chúc, Danny"], ["From, Michelle", "Michelle"]] },
      ], slides: [
        { step: 1, image: img("thank-you-letter"), top: "Start", line: "[key:Dear] [plain:Joe],", vi: "Joe thân mến," },
        { step: 2, image: img("garlic-festival"), top: "Why?", build: [["[key:Thank you so much]", "cảm ơn rất nhiều"], ["[ask:for]", "vì"], ["[be:inviting]", "đã mời"], ["[plain:me to the festival].", "mình đến lễ hội"]], vi: "Cảm ơn bạn rất nhiều vì đã mời mình đến lễ hội." },
        { step: 2, bad: "Thank you for invite me.", line: "[key:Thank you] [ask:for] [be:inviting] [plain:me].", vi: "for + động từ -ing" },
        { step: 3, top: "The order", line: "[key:opinion] [ask:size] [who:age] [be:color]", vi: "ý kiến → kích thước → tuổi → màu" },
        { step: 3, image: img("hotel"), build: [["[plain:an] [key:amazing],", "tuyệt vời"], ["[ask:big],", "to"], ["[who:new]", "mới"], ["[plain:hotel]", "khách sạn"]], vi: "một khách sạn mới, to và tuyệt vời" },
        { step: 3, bad: "She had black, lovely, long hair.", line: "[who:She] [plain:had] [key:lovely,] [ask:long,] [be:black] [plain:hair].", vi: "Ý kiến → kích thước → màu." },
        { step: 4, image: img("best-wishes"), top: "End", line: "[key:Best wishes],", line2: "[plain:Danny]", vi: "Thân chúc, Danny" },
        { step: 3, image: img("fireworks"), ask: { q: "[plain:fireworks:] [be:red] [key:amazing] [ask:huge]", a: "[key:amazing,] [ask:huge,] [be:red] [plain:fireworks]" }, vi: "Sắp xếp các tính từ.", aVi: "những chùm pháo hoa đỏ, to, tuyệt đẹp" },
        { step: 4, ask: { q: "[plain:From, Andy] [key:Start or End?]", a: "[key:End.]" }, vi: "Ở đầu hay cuối thư?", aVi: "Ở cuối thư." },
      ] },
      builder: {
        how: "Pick three adjectives, then tap the sentence to hear them in the right order.", howVi: "Chọn ba tính từ, rồi chạm vào câu để nghe đúng thứ tự.",
        pickers: [
          { label: "Opinion", labelVi: "Ý kiến", options: [{ label: "amazing" }, { label: "beautiful" }] },
          { label: "Size", labelVi: "Kích thước", options: [{ label: "big" }, { label: "small" }] },
          { label: "Age", labelVi: "Tuổi", options: [{ label: "new" }, { label: "old" }] },
        ],
        rows: (() => {
          const O = [["amazing", "an", "tuyệt vời"], ["beautiful", "a", "rất đẹp"]], S = [["big", "to"], ["small", "nhỏ"]], A = [["new", "mới"], ["old", "cũ"]];
          const out = [];
          O.forEach(([o, art, ov], i) => S.forEach(([s, sv], j) => A.forEach(([a, av], k) => out.push({
            pick: [i, j, k], image: img("hotel"),
            q: `[who:It] [be:was] [plain:${art}] [key:${o},] [ask:${s},] [who:${a}] [plain:hotel].`,
            qVi: `Đó là một khách sạn ${av}, ${sv} và ${ov}.`,
          }))));
          return out;
        })(),
        legend: [["key", "opinion"], ["ask", "size"], ["who", "age"], ["plain", "the thing"]],
      },
      oops: { wrong: "She had black, lovely, long hair.", right: "She had lovely, long, black hair.", tip: "Opinion, size, age, then color.", tipVi: "Ý kiến, kích thước, tuổi, rồi màu sắc." },
    },

    /* ---------- Lesson 8 · Review and the song (page 35) ---------- */
    {
      id: "8", title: "Time to celebrate!", titleVi: "Đến giờ ăn mừng!", sub: "The unit quiz, then sing", subVi: "Đố vui cả bài, rồi hát",
      stop: img("street-party"), page: 35, cols: 4,
      words: [
        w("out in the street", "ra đường", "street-party", "It’s time to celebrate. People are out in the street.", "Đến giờ ăn mừng rồi. Mọi người đổ ra đường."),
        w("a band", "ban nhạc", "band", "They’re dancing to the music of the bands.", "Mọi người nhảy theo nhạc của các ban nhạc."),
        w("fireworks", "pháo hoa", "fireworks", "Fireworks are up in the sky.", "Pháo hoa bay lên bầu trời."),
        w("bright colors", "màu sắc rực rỡ", "red-gold-green", "In pretty bright colors of red, gold, and green.", "Màu sắc rực rỡ: đỏ, vàng và xanh lá."),
        w("cakes and treats", "bánh và đồ ăn vặt", "treats", "They’re buying food to eat: cakes and treats.", "Các bạn mua đồ ăn: bánh và đồ ăn vặt."),
        w("deserted", "vắng tanh", "deserted", "It’s all over now. The streets are deserted again.", "Giờ đã xong rồi. Đường phố lại vắng tanh."),
        w("good night", "chúc ngủ ngon", "good-night", "They’re smiling and yawning and saying good night.", "Mọi người mỉm cười, ngáp và chúc nhau ngủ ngon."),
        w("a ruler", "thước kẻ", "ruler", "Kate used a ruler to draw the buildings.", "Kate dùng thước kẻ để vẽ tòa nhà."),
      ],
      quiz: [
        ["(adj) tasting very good. What is the word?", "delicious", "(tính từ) có vị rất ngon. Đó là từ gì?"],
        ["What does Kate use to draw the pictures in the story?", "a ruler", "Kate dùng gì để vẽ tranh trong truyện?"],
        ["Make the word into an adjective: danger", "dangerous", "Đổi thành tính từ: danger"],
        ["Correct the sentence: I’ve known Jon since three years.", "I’ve known Jon for three years.", "Sửa câu sai."],
        ["Correct the sentence: I’ve been to Mexico last year.", "I went to Mexico last year.", "Sửa câu sai."],
        ["Correct the sentence: Have you yet had dinner?", "Have you had dinner yet?", "Sửa câu sai."],
        ["Where does the Gilroy Garlic Festival take place?", "in Gilroy, California, in the U.S.A.", "Lễ hội Tỏi Gilroy diễn ra ở đâu?"],
        ["(noun) a vegetable in the onion family with a strong taste and smell. What is the word?", "garlic", "(danh từ) một loại rau họ hành, vị và mùi rất mạnh. Đó là từ gì?"],
        ["Start or end of a letter? From, Andy", "the end", "Ở đầu hay cuối thư? From, Andy"],
        ["Correct the sentence: She had black, lovely, long hair.", "She had lovely, long, black hair.", "Sửa câu sai."],
      ],
      song: {
        title: "Time to celebrate!", titleVi: "Đến giờ ăn mừng!", source: "Song, Student Book page 35 (track 31). Sing the whole song from the book in class.",
        lines: [
          ["It’s time to celebrate, people are out in the ___.", "street", "street-party"],
          ["They’re laughing and dancing and clapping their hands.", null, "band"],
          ["It’s time to celebrate, fireworks are up in the sky.", null, "fireworks"],
          ["In pretty ___ colors of red, gold, and green.", "bright", "red-gold-green"],
          ["It’s time to celebrate, children have come out for fun.", null, "treats"],
          ["It’s all over now. The streets are ___ again.", "deserted", "deserted"],
          ["They’re smiling and yawning and saying ___.", "good night", "good-night"],
        ].map(([line, answer, pic]) => ({ line, answer, image: img(pic) })),
      },
      grammar: { title: "Fix the sentence", titleVi: "Sửa câu sai", steps: [
        { step: "Step 1 · since / for", title: "since or for?", titleVi: "since hay for?", formula: "since + a starting time · for + how long",
          arrows: [["I’ve known Jon since three years.", "I’ve known Jon for three years.", "three years: khoảng thời gian → for.", "Three years is how long: use for.", "fix"],
            ["last Saturday", "since last Saturday", "Mốc thời gian → since.", "A starting time: use since.", "change"]],
          en: "since when it started; for how long.", vi: "since + lúc bắt đầu; for + bao lâu.", image: img("emma-france"),
          examples: [["I’ve known Jon for three years.", "Mình quen Jon được ba năm."]] },
        { step: "Step 2 · yet", title: "yet goes last", titleVi: "yet đứng cuối", formula: "Have + you + past participle + … + yet?",
          arrows: [["Have you yet had dinner?", "Have you had dinner yet?", "yet đứng cuối câu.", "yet goes at the end.", "fix"]],
          en: "Put yet at the end of the question.", vi: "Đặt yet ở cuối câu hỏi.", image: img("pancakes"),
          examples: [["Have you had dinner yet?", "Bạn ăn tối chưa?"]] },
        { step: "Step 3 · Past · Quá khứ", title: "A finished time? Use the past", titleVi: "Thời gian đã qua? Dùng quá khứ", formula: "past verb + last year / ago",
          arrows: [["I’ve been to Mexico last year.", "I went to Mexico last year.", "Có last year → quá khứ đơn.", "With last year, use the simple past.", "fix"]],
          en: "last year, ago, yesterday: use the simple past.", vi: "last year, ago, yesterday: dùng quá khứ đơn.", image: img("brazil"),
          examples: [["I went to Mexico last year.", "Năm ngoái mình đã đến Mexico."]] },
        { step: "Step 4 · Adjectives · Tính từ", title: "Make and order adjectives", titleVi: "Tạo và sắp xếp tính từ", formula: "noun + ous · opinion + size + color",
          arrows: [["danger", "dangerous", "Danh từ + ous → tính từ.", "Add ous to make an adjective.", "change"],
            ["She had black, lovely, long hair.", "She had lovely, long, black hair.", "Ý kiến → kích thước → màu.", "Opinion, then size, then color.", "fix"]],
          en: "Add -ous; put opinion first and color last.", vi: "Thêm -ous; ý kiến đứng đầu, màu sắc đứng cuối.", image: img("dangerous"),
          examples: [["She had lovely, long, black hair.", "Cô ấy có mái tóc đen, dài, rất đẹp."]] },
      ], slides: [
        { step: 1, bad: "I’ve known Jon since three years.", line: "[who:I|be:’ve] [plain:known Jon] [key:for] [plain:three years].", vi: "Khoảng thời gian → for." },
        { step: 1, top: "since or for?", line: "[key:since] [plain:last Saturday]", line2: "[key:for] [plain:three years]", vi: "since + mốc · for + khoảng" },
        { step: 2, bad: "Have you yet had dinner?", line: "[be:Have] [who:you] [plain:had dinner] [key:yet]?", vi: "yet đứng cuối câu." },
        { step: 3, bad: "I’ve been to Mexico last year.", line: "[who:I] [key:went] [plain:to Mexico] [ask:last year].", vi: "Có last year → quá khứ đơn." },
        { step: 3, image: img("brazil"), build: [["[who:We]", "chúng mình"], ["[key:visited]", "đã đến"], ["[plain:Brazil]", "Brazil"], ["[ask:last summer].", "hè năm ngoái"]], vi: "Hè năm ngoái chúng mình đã đến Brazil." },
        { step: 4, pair: ["danger", "dangerous"], vi: "danger + ous", say: "danger. dangerous." },
        { step: 4, bad: "She had black, lovely, long hair.", line: "[who:She] [plain:had] [key:lovely,] [ask:long,] [be:black] [plain:hair].", vi: "Ý kiến → kích thước → màu." },
        { step: 1, ask: { q: "[who:I|be:’ve] [plain:been here] [key:…] [plain:two hours].", a: "[who:I|be:’ve] [plain:been here] [key:for] [plain:two hours]." }, vi: "since hay for?", aVi: "Mình đã ở đây được hai tiếng." },
        { step: 3, image: img("chinese-food"), ask: { q: "[who:I] [plain:(have) lunch] [ask:at one o’clock].", a: "[who:I] [key:had] [plain:lunch] [ask:at one o’clock]." }, vi: "Quá khứ hay hiện tại hoàn thành?", aVi: "Mình đã ăn trưa lúc một giờ." },
      ] },
      oops: { wrong: "I’ve been to Mexico last year.", right: "I went to Mexico last year.", tip: "last year, ago, yesterday → the simple past.", tipVi: "last year, ago, yesterday → dùng quá khứ đơn." },
    },
  ];

  /* questions: 8 to 10 per lesson plus a mixed set */
  const Q = [];
  const mc = (id, lesson, prompt, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer: options[0], options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept = [], extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: [...new Set([answer, answer.replace(/’/g, "'"), ...accept])], ...extra });
  const scramble = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  mc("l1-01", "1", "What does Kate draw?", ["famous buildings", "sports", "food"], { image: img("story-4"), hint: "Look at her pictures." });
  mc("l1-02", "1", "What does Kate use to draw the buildings?", ["a ruler", "a camera", "a computer"], { image: img("story-3"), hint: "It helps you draw straight lines." });
  mc("l1-03", "1", "What is the theme of the celebration?", ["Around the world", "The Future", "Sports"], { image: img("story-5"), hint: "Read what Fin says." });
  mc("l1-04", "1", "Where are the towers in Kate’s picture?", ["in Malaysia", "in New York", "in Brazil"], { passage: "Kate: This is the Empire State Building in New York and these towers are in Malaysia.", hint: "Read Kate’s line." });
  tf("l1-05", "1", "Kate arrives early at the club.", false, { image: img("story-2"), hint: "Libby asks, “Where’s Kate?”" });
  tf("l1-06", "1", "Kate has told Ed about the pictures.", false, { hint: "Ed says, “She hasn’t told me!”" });
  tf("l1-07", "1", "Kate has changed their idea.", true, { image: img("story-3"), hint: "Buildings, not sports." });
  tf("l1-08", "1", "The wall doesn’t look good.", false, { image: img("story-6"), hint: "Ed says it looks amazing." });
  blank("l1-09", "1", "We’re going to ___ famous buildings. (paint)", "paint", [], { hint: "After going to, use the base verb.", speak: "We’re going to paint famous buildings." });
  scramble("l1-10", "1", "Who wants to start?", { hint: "Start with Who." });

  mc("l2-01", "2", "These pancakes are ___. Can I have some more, please?", ["delicious", "deserted", "awful"], { image: img("delicious"), hint: "You want more!" });
  mc("l2-02", "2", "The music was ___. No one liked it.", ["awful", "bright", "amazing"], { image: img("awful"), hint: "No one liked it." });
  mc("l2-03", "2", "The streets were ___ because there was an important basketball game on.", ["deserted", "bright", "traditional"], { image: img("deserted"), hint: "No one is there." });
  mc("l2-04", "2", "The costumes are really ___. I’ve never seen anything like them before.", ["original", "disgusting", "deserted"], { image: img("original"), hint: "New and different." });
  mc("l2-05", "2", "Everybody wore ___ clothes from their different countries.", ["traditional", "deserted", "awful"], { image: img("traditional"), hint: "Done in the same way for a long time." });
  tf("l2-06", "2", "This costume is bright.", true, { image: img("bright"), hint: "Look at the strong red." });
  tf("l2-07", "2", "This food looks delicious.", false, { image: img("disgusting"), hint: "Look at the face." });
  mc("l2-08", "2", "Fireworks can be ___, so be careful when you’re near them.", ["dangerous", "danger", "dangerus"], { image: img("dangerous"), hint: "danger + ous" });
  blank("l2-09", "2", "My mom was ___ when I broke the window. (fury)", "furious", [], { image: img("furious"), hint: "Change y to i, then add ous." });
  blank("l2-10", "2", "My brother’s really ___. He loves traveling to different places. (adventure)", "adventurous", [], { hint: "Drop the e, then add ous." });

  mc("l3-01", "3", "I’ve been here ___ nine o’clock this morning.", ["since", "for", "yet"], { image: img("reporter"), hint: "nine o’clock is a starting time." });
  mc("l3-02", "3", "The festival has been going on ___ two days.", ["for", "since", "already"], { image: img("parade"), hint: "two days is how long." });
  mc("l3-03", "3", "I haven’t been to a festival like this ___.", ["before", "already", "just"], { hint: "never / not … before" });
  mc("l3-04", "3", "He hasn’t cleaned his room ___, so he can’t go out.", ["yet", "already", "since"], { hint: "A negative sentence." });
  mc("l3-05", "3", "I don’t want a sandwich, thank you. I’ve ___ had lunch.", ["just", "yet", "before"], { image: img("pancakes"), hint: "A moment ago." });
  mc("l3-06", "3", "We’ve ___ seen the fireworks. They were great.", ["already", "yet", "for"], { image: img("fireworks"), hint: "A positive sentence: already." });
  tf("l3-07", "3", "The reporter has already seen the fireworks.", false, { image: img("fireworks"), passage: "I haven’t seen any fireworks yet. They’re going to be on later tonight.", hint: "Read the last lines." });
  tf("l3-08", "3", "The parade has already finished.", true, { image: img("parade"), hint: "Read the report." });
  blank("l3-09", "3", "Emma has known her friend ___ 2011.", "since", [], { image: img("emma-france"), hint: "2011 is a starting time." });
  scramble("l3-10", "3", "She’s lived in France for four months.", { image: img("emma-france"), hint: "Start with She’s." });

  mc("l4-01", "4", "I ___ to the festival yesterday. It was great!", ["went", "have gone", "go"], { hint: "yesterday is a finished time." });
  mc("l4-02", "4", "I ___ to New York three times in my life.", ["have been", "went", "go"], { image: img("new-york"), hint: "No finished time: present perfect." });
  mc("l4-03", "4", "We ___ Brazil last summer.", ["visited", "have visited", "visit"], { image: img("brazil"), hint: "last summer is a finished time." });
  mc("l4-04", "4", "Has Tim ever seen fireworks? — Yes, he ___.", ["has", "did", "saw"], { image: img("fireworks"), hint: "Answer with has." });
  mc("l4-05", "4", "When ___ he see them?", ["did", "has", "does"], { hint: "When? Use the simple past." });
  tf("l4-06", "4", "“I’ve made my costume!” is the present perfect.", true, { image: img("costume"), hint: "have + made" });
  tf("l4-07", "4", "Fred has seen fireworks.", false, { passage: "Fred: fireworks ✗, a basketball game ✓ (two weeks ago), New York ✓ (last summer)", hint: "Look at the cross." });
  tf("l4-08", "4", "Chip went to the parade last year.", true, { image: img("chip-1"), hint: "“I went there last year.”" });
  blank("l4-09", "4", "I ___ my lunch at one o’clock. (have)", "had", [], { hint: "at one o’clock is a finished time." });
  scramble("l4-10", "4", "He saw them two months ago.", { image: img("fireworks"), hint: "Start with He." });

  const article = "The Kimchi Festival takes place in October in Korea and lasts for five days. The Gilroy Garlic Festival is in July in the U.S.A., on a weekend. The Moon Festival is in September or October in China and lasts for three days.";
  mc("l5-01", "5", "Where is the Gilroy Garlic Festival?", ["in the U.S.A.", "in Korea", "in China"], { image: img("garlic-festival"), hint: "Gilroy is in California." });
  mc("l5-02", "5", "When is the Kimchi Festival?", ["in October", "in July", "in May"], { passage: article, hint: "Read the first sentence." });
  mc("l5-03", "5", "How long does the Moon Festival last?", ["three days", "five days", "a weekend"], { image: img("moon-festival"), passage: article, hint: "Find the Moon Festival." });
  mc("l5-04", "5", "What is the special food at the Moon Festival?", ["moon cakes", "kimchi", "garlic fries"], { image: img("moon-cakes"), hint: "Round, sweet cakes." });
  mc("l5-05", "5", "What do people carry at the Moon Festival?", ["lanterns", "garlic", "pancakes"], { image: img("lanterns"), hint: "They give light." });
  tf("l5-06", "5", "Kimchi is very spicy, but it can be sweet, too.", true, { image: img("kimchi"), hint: "Read paragraph 1." });
  tf("l5-07", "5", "You can eat garlic ice cream at the Kimchi Festival.", false, { image: img("garlic-ice-cream"), hint: "Which festival is about garlic?" });
  tf("l5-08", "5", "The Moon Festival celebrates the end of the summer harvest.", true, { image: img("moon-festival"), hint: "Read paragraph 3." });
  blank("l5-09", "5", "The Kimchi Festival ___ for five days. (last)", "lasts", [], { hint: "It → lasts." });
  scramble("l5-10", "5", "It takes place in October.", { image: img("kimchi-festival"), hint: "Start with It." });

  mc("l6-01", "6", "Our science teacher gives us a ___ when we do experiments.", ["demonstration", "harvest", "filling"], { image: img("demonstration"), hint: "The teacher shows how." });
  mc("l6-02", "6", "My favorite sandwich ___ is strawberry jelly.", ["filling", "garlic", "harvest"], { image: img("filling"), hint: "What is inside the sandwich?" });
  mc("l6-03", "6", "We have lots of fruit and vegetables at ___ time.", ["harvest", "spicy", "last"], { image: img("harvest"), hint: "Farmers pick the food." });
  mc("l6-04", "6", "My dad likes really hot and ___ food.", ["spicy", "sweet", "deserted"], { image: img("spicy"), hint: "hot and …" });
  mc("l6-05", "6", "The exam doesn’t ___ long. It’s only an hour.", ["last", "celebrate", "taste"], { image: img("last"), hint: "How long does it go on?" });
  tf("l6-06", "6", "This is garlic.", true, { image: img("garlic"), hint: "A white vegetable in the onion family." });
  tf("l6-07", "6", "Chocolate and ice cream are spicy things.", false, { image: img("sweet"), hint: "They are sweet." });
  tf("l6-08", "6", "The rice festival takes place in France.", true, { image: img("rice-festival"), hint: "The listening, track 30." });
  blank("l6-09", "6", "I always ___ my birthday with a party.", "celebrate", [], { image: img("celebrate"), hint: "Have a party for a special day." });
  scramble("l6-10", "6", "I’d like to eat the moon cakes.", { image: img("moon-cakes"), hint: "Start with I’d." });

  mc("l7-01", "7", "What type of letter is Danny’s letter?", ["a thank-you letter", "an invitation", "a letter of complaint"], { image: img("thank-you-letter"), hint: "“Thank you so much for …”" });
  mc("l7-02", "7", "What festival did Danny go to?", ["the Gilroy Garlic Festival", "the Kimchi Festival", "the Moon Festival"], { image: img("garlic-festival"), hint: "Read the first line." });
  mc("l7-03", "7", "What was Danny’s favorite part of the festival?", ["the cooking demonstration", "the fireworks", "the parade"], { hint: "He learned to make garlic ice cream." });
  mc("l7-04", "7", "Where do we write the address?", ["at the top, on the right", "at the bottom", "under the name"], { image: img("address"), hint: "Look at Danny’s letter." });
  mc("l7-05", "7", "It was great to stay in that ___ hotel.", ["amazing, big, new", "big, new, amazing", "new, amazing, big"], { image: img("hotel"), hint: "Opinion, size, age." });
  tf("l7-06", "7", "We write the date under the address.", true, { image: img("date"), hint: "Look at the notes." });
  tf("l7-07", "7", "We start a letter with “Best wishes.”", false, { image: img("best-wishes"), hint: "We start with “Dear”." });
  tf("l7-08", "7", "Danny has sent Joe a picture.", true, { hint: "“I have sent you a picture …”" });
  blank("l7-09", "7", "Thank you for ___ me to the festival. (invite)", "inviting", [], { hint: "After for, add ing." });
  scramble("l7-10", "7", "They were amazing, huge, red fireworks.", { image: img("fireworks"), hint: "Opinion, size, color." });

  mc("l8-01", "8", "(adj) tasting very good. What is the word?", ["delicious", "deserted", "disgusting"], { image: img("delicious"), hint: "Pancakes can be …" });
  mc("l8-02", "8", "Make the word into an adjective: danger", ["dangerous", "dangerious", "dangerful"], { hint: "danger + ous" });
  mc("l8-03", "8", "Correct the sentence: I’ve known Jon ___ three years.", ["for", "since", "yet"], { hint: "three years is how long." });
  mc("l8-04", "8", "Correct the sentence: I ___ to Mexico last year.", ["went", "have been", "go"], { hint: "last year is a finished time." });
  mc("l8-05", "8", "Which sentence is correct?", ["Have you had dinner yet?", "Have you yet had dinner?", "Have you had yet dinner?"], { hint: "yet goes at the end." });
  mc("l8-06", "8", "(noun) a vegetable in the onion family with a strong taste and smell.", ["garlic", "kimchi", "filling"], { image: img("garlic"), hint: "It’s in garlic ice cream." });
  mc("l8-07", "8", "Which is correct?", ["She had lovely, long, black hair.", "She had black, lovely, long hair.", "She had long, black, lovely hair."], { hint: "Opinion, size, color." });
  tf("l8-08", "8", "“From, Andy” goes at the start of a letter.", false, { image: img("best-wishes"), hint: "It goes at the end." });
  blank("l8-09", "8", "It’s time to celebrate, people are out in the ___.", "street", [], { image: img("street-party"), hint: "The song, line 1." });
  blank("l8-10", "8", "It’s all over now. The streets are ___ again.", "deserted", [], { image: img("deserted"), hint: "Empty, with no one there." });

  mc("mx-01", "mix", "Which festival has moon cakes?", ["the Moon Festival", "the Kimchi Festival", "the Gilroy Garlic Festival"], { image: img("moon-cakes"), hint: "Look at the name." });
  mc("mx-02", "mix", "Kate has ___ finished the pictures.", ["already", "yet", "since"], { image: img("story-3"), hint: "A positive sentence." });
  mc("mx-03", "mix", "The music was so ___! Everyone danced.", ["amazing", "awful", "deserted"], { image: img("band"), hint: "Everyone liked it." });
  tf("mx-04", "mix", "The friends paint famous buildings on the wall.", true, { image: img("story-6"), hint: "The story, panel 6." });
  mc("mx-05", "mix", "Has Jon ever been to New York? — Yes, he ___.", ["has", "did", "is"], { image: img("new-york"), hint: "Answer with has." });
  scramble("mx-06", "mix", "The festival has been going on for two days.", { image: img("parade"), hint: "Start with The festival." });

  const L = (id) => lessons.find((x) => x.id === id);
  const collectIds = [["2", 0], ["2", 2], ["2", 7], ["3", 1], ["3", 3], ["3", 4], ["4", 0], ["5", 0], ["5", 3], ["5", 4], ["6", 3], ["8", 1]];

  window.PEA_UNIT = {
    meta: { id: "ff6-unit3-festival-mural", title: "The Festival Mural", titleWords: ["Festival", "Mural"], course: "Family and Friends 6 · Unit 3", home: "../../Family-and-Friends.html#book-6" },
    design: {
      concept: "the club’s “Around the world” mural: a plaster wall the child paints in, one festival panel per lesson, from pencil sketch to full colour",
      navigation: "a string of festival bunting flags across the wall, one flag per lesson, then the mural, the question pots and the games",
      signature: "word tiles start as pencil sketches and are painted in colour once heard; stencil boards for grammar; a mural whose sketched tiles fill with paint as the child answers",
      fonts: ["Rowdies", "Lexend", "Mali"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["plaster wall", "painter’s tape", "paint swatches", "bunting flags", "brush strokes"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Kate and her friends painting a big wall mural of famous buildings from around the world, with a table of festival food in front",
      line: "Paint eight festival panels and finish the club’s mural with Kate.", lineVi: "Tô tám mảng tranh lễ hội và cùng Kate hoàn thành bức tranh tường của câu lạc bộ.", start: "Pick up a brush", focus: "50% 45%" },
    guide: { name: "Kate", image: img("kate"), alt: "Kate holding a paintbrush and a ruler",
      hello: "Hi, I’m Kate! I couldn’t draw sports, so we’re painting the world. Will you help me paint the wall?", helloVi: "Chào, mình là Kate! Mình không vẽ được thể thao nên chúng mình vẽ cả thế giới. Bạn giúp mình tô bức tường nhé?" },
    lessons,
    final: {
      intro: "The mural still has twelve pencil sketches. Answer a question to paint each one.",
      introVi: "Bức tranh tường còn mười hai hình phác thảo bằng bút chì. Trả lời đúng để tô màu từng hình.",
      summary: [
        { lesson: "Kate’s pictures", lessonVi: "Tranh của Kate", cue: "Has she done the pictures yet?", cueVi: "Bạn ấy vẽ tranh xong chưa?", reply: "We’re going to paint famous buildings.", replyVi: "Chúng ta sẽ vẽ những tòa nhà nổi tiếng.", key: "Has … yet? · going to + verb", keyVi: "Has … yet? · going to + động từ" },
        { lesson: "Festival words", lessonVi: "Từ vựng lễ hội", cue: "How was the festival?", cueVi: "Lễ hội thế nào?", reply: "It was amazing! Fireworks can be dangerous.", replyVi: "Tuyệt vời! Pháo hoa có thể nguy hiểm.", key: "danger → dangerous · fame → famous · fury → furious", keyVi: "thêm -ous · bỏ e · đổi y thành i" },
        { lesson: "Live from the festival", lessonVi: "Tường thuật từ lễ hội", cue: "How long have you been here?", cueVi: "Bạn ở đây bao lâu rồi?", reply: "I’ve been here since nine o’clock.", replyVi: "Mình ở đây từ chín giờ.", key: "since + time · for + how long · already / just / yet", keyVi: "since + mốc · for + khoảng · already / just / yet" },
        { lesson: "The Future parade", lessonVi: "Diễu hành “Tương lai”", cue: "Has he ever seen fireworks?", cueVi: "Bạn ấy từng xem pháo hoa chưa?", reply: "Yes, he has. He saw them two months ago.", replyVi: "Rồi. Bạn ấy xem cách đây hai tháng.", key: "no time → have + done · a time → past", keyVi: "không nói lúc nào → have + V3 · có thời gian → quá khứ" },
        { lesson: "Top food festivals", lessonVi: "Lễ hội ẩm thực", cue: "When does the Kimchi Festival take place?", cueVi: "Lễ hội Kim chi diễn ra khi nào?", reply: "It takes place in October. It lasts for five days.", replyVi: "Vào tháng Mười, kéo dài năm ngày.", key: "takes place · lasts for", keyVi: "takes place (diễn ra) · lasts for (kéo dài)" },
        { lesson: "Taste and celebrate", lessonVi: "Nếm thử và ăn mừng", cue: "Which food would you like to eat?", cueVi: "Bạn muốn ăn món nào?", reply: "I’d like to eat the moon cakes because I like sweet food.", replyVi: "Mình muốn ăn bánh trung thu vì mình thích đồ ngọt.", key: "I’d like to + verb · Because …", keyVi: "I’d like to + động từ · Because …" },
        { lesson: "Danny’s letter", lessonVi: "Lá thư của Danny", cue: "How do you start and end a letter?", cueVi: "Mở đầu và kết thư thế nào?", reply: "Dear Joe, … Best wishes, Danny", replyVi: "Joe thân mến, … Thân chúc, Danny", key: "opinion, size, age, color", keyVi: "ý kiến, kích thước, tuổi, màu" },
        { lesson: "Time to celebrate!", lessonVi: "Đến giờ ăn mừng!", cue: "Correct it: I’ve been to Mexico last year.", cueVi: "Sửa câu: I’ve been to Mexico last year.", reply: "I went to Mexico last year.", replyVi: "Năm ngoái mình đã đến Mexico.", key: "last year → the simple past", keyVi: "last year → quá khứ đơn" },
      ],
      stories: [
        { title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) },
        { title: lessons[3].story.title, titleVi: lessons[3].story.titleVi, right: lessons[3].story.right, lines: lessons[3].story.panels.flatMap((p) => p.lines) },
      ],
      stop: img("hero"),
    },
    collect: {
      lock: "sketch",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} tiles painted", boardVi: "Đã tô {n}/{total} ô",
      got: "Painted! {word} is on the wall.", gotVi: "Đã tô màu: {vi}!",
      all: "The mural is finished! Our wall looks amazing!", allVi: "Bức tranh tường đã xong! Bức tường trông tuyệt quá!",
      some: "Keep painting: more sketches to fill.", someVi: "Tô tiếp nào: còn hình chưa có màu.",
      again: "Paint the wall again", againVi: "Tô lại từ đầu",
      how: "Answer the question. A right answer paints the next sketch.",
      finish: "The mural is finished!", cheerAll: "What an artist!", cheerSome: "Nice painting!",
    },
    questions: Q,
  };
})();
