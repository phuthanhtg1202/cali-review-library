/* Festival Lantern Street, Family and Friends 6 Unit 3 “It’s festival time!” (Student Book pages 28–35).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/lanterns.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word poster: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the poster's colour) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#123c3a", accent1: "#ffb627", accent2: "#1d7d60", accent3: "#e2412f", accent4: "#c43a72", paper: "#fff6e3", ink: "#1c1a17" };

  const story = {
    title: "Around the world!", titleVi: "Vòng quanh thế giới!", right: ["Kate", "Tom"],
    panels: [
      { image: img("story-1"), alt: "Fin stands in front of the art club; Libby and Ed look around for Kate", lines: [
        ["Fin", "Right, you all have your ideas ready. Who wants to start?", "Được rồi, các em đã có ý tưởng. Ai muốn bắt đầu nào?"],
        ["Libby", "Where’s Kate? Has she done the pictures yet?", "Kate đâu rồi? Bạn ấy vẽ xong tranh chưa?"],
        ["Ed", "I don’t know! She hasn’t told me!", "Mình không biết! Bạn ấy chưa nói với mình!"]] },
      { image: img("story-2"), alt: "Kate runs into the room with a roll of pictures; Tom points at her", lines: [
        ["Libby", "Oh no! We need Kate’s pictures.", "Ôi không! Chúng ta cần tranh của Kate."],
        ["Tom", "Look! Here she is!", "Nhìn kìa! Bạn ấy đây rồi!"]] },
      { image: img("story-3"), alt: "Kate holds up drawings of tall buildings; Libby looks surprised", lines: [
        ["Libby", "But these aren’t sports! They’re buildings!", "Nhưng đây đâu phải thể thao! Đây là các tòa nhà!"],
        ["Kate", "I couldn’t draw sports. So, I used a ruler to draw buildings! It was easy!", "Mình không vẽ được thể thao. Nên mình dùng thước kẻ để vẽ các tòa nhà! Dễ lắm!"]] },
      { image: img("story-4"), alt: "Kate shows the club her pictures of a tall tower and two twin towers", lines: [
        ["Kate", "We’re going to paint famous buildings from around the world. This is the Empire State Building in New York and these towers are in Malaysia.", "Chúng ta sẽ vẽ các tòa nhà nổi tiếng thế giới. Đây là tòa nhà Empire State ở New York, còn đây là tháp đôi ở Malaysia."]] },
      { image: img("story-5"), alt: "Fin claps; the club cheers", lines: [
        ["Fin", "Well done! These are all great ideas! Next week, we’ll paint the murals and have a celebration!", "Giỏi lắm! Ý tưởng nào cũng hay! Tuần sau, chúng ta sẽ vẽ tranh tường và tổ chức ăn mừng!"],
        ["Fin", "The theme is … “Around the world!” Please bring some traditional food from around the world!", "Chủ đề là… “Vòng quanh thế giới!” Các em mang món ăn truyền thống của các nước nhé!"]] },
      { image: img("story-6"), alt: "The friends eat food in front of their finished mural of famous buildings", lines: [
        ["Ed", "Our wall looks amazing!", "Bức tường của chúng ta trông tuyệt quá!"],
        ["Libby", "It’s the best!", "Đẹp nhất luôn!"],
        ["Tom", "That was a smart idea, Kate.", "Ý tưởng thông minh đấy, Kate."]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 28) ---------- */
    {
      id: "1", title: "The mural plan", titleVi: "Kế hoạch vẽ tranh tường", sub: "Kate is late, and her pictures aren’t sports!", subVi: "Kate đến muộn, và tranh của bạn ấy không phải thể thao!",
      stop: img("story-4"), page: 28,
      words: [
        w("Has she done … yet?", "Bạn ấy đã … chưa?", "story-1", "Has she done the pictures yet?", "Bạn ấy vẽ xong tranh chưa?", { scene: true, tag: "story", say: "Has she done the pictures yet?" }),
        w("Here she is!", "Bạn ấy đây rồi!", "story-2", "Look! Here she is!", "Nhìn kìa! Bạn ấy đây rồi!", { scene: true, tag: "story" }),
        w("a ruler", "cái thước kẻ", "story-3", "I used a ruler to draw buildings!", "Mình dùng thước kẻ để vẽ các tòa nhà!", { scene: true, tag: "story" }),
        w("famous buildings", "các tòa nhà nổi tiếng", "story-4", "We’re going to paint famous buildings from around the world.", "Chúng ta sẽ vẽ các tòa nhà nổi tiếng trên thế giới.", { scene: true, tag: "place" }),
        w("traditional food", "món ăn truyền thống", "story-5", "Please bring some traditional food from around the world!", "Các em mang món ăn truyền thống của các nước nhé!", { scene: true, tag: "food" }),
        w("a mural", "tranh tường", "story-6", "Our wall looks amazing!", "Bức tường của chúng ta trông tuyệt quá!", { scene: true, tag: "party" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Yet? · Chưa?", title: "Ask if something is done", titleVi: "Hỏi việc đã xong chưa", formula: "Has + she + done + the pictures + yet?",
          en: "Ask with Has … yet? at the end.", vi: "Hỏi bằng Has … yet? (đặt yet ở cuối).", image: img("story-1"),
          examples: [["Has she done the pictures yet?", "Bạn ấy vẽ xong tranh chưa?"], ["She hasn’t told me!", "Bạn ấy chưa nói với mình!"]] },
        { step: "Step 2 · Here! · Đây rồi!", title: "Someone arrives", titleVi: "Có người đến", formula: "Look! + Here + she + is!",
          en: "Say Here she is! when a person comes.", vi: "Nói Here she is! khi ai đó vừa tới.", image: img("story-2"),
          examples: [["Look! Here she is!", "Nhìn kìa! Bạn ấy đây rồi!"]] },
        { step: "Step 3 · Plan · Kế hoạch", title: "Say the plan", titleVi: "Nói kế hoạch", formula: "We’re going to + paint + famous buildings",
          en: "Use going to for a plan.", vi: "Dùng going to cho một kế hoạch.", image: img("story-4"),
          examples: [["We’re going to paint famous buildings.", "Chúng ta sẽ vẽ các tòa nhà nổi tiếng."]] },
        { step: "Step 4 · Praise · Khen", title: "Say something kind", titleVi: "Nói lời khen", formula: "Well done! / That was + a smart idea!",
          en: "Praise a friend’s good idea.", vi: "Khen ý tưởng hay của bạn.", image: img("story-6"),
          examples: [["Well done! These are all great ideas!", "Giỏi lắm! Ý tưởng nào cũng hay!"], ["That was a smart idea, Kate.", "Ý tưởng thông minh đấy, Kate."]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Done yet?", build: [["[be:Has]", "đã … chưa"], ["[who:she]", "bạn ấy"], ["[key:done]", "làm xong"], ["[plain:the pictures]", "tranh"], ["[ask:yet]?", "chưa"]], vi: "Bạn ấy vẽ xong tranh chưa?" },
        { step: 1, image: img("story-1"), top: "Not yet", line: "[who:She] [be:hasn’t] [key:told] [plain:me]!", vi: "Bạn ấy chưa nói với mình!" },
        { step: 2, image: img("story-2"), top: "She’s here!", build: [["[plain:Look!]", "nhìn kìa"], ["[ask:Here]", "đây"], ["[who:she] [be:is]!", "bạn ấy rồi"]], vi: "Nhìn kìa! Bạn ấy đây rồi!" },
        { step: 3, image: img("story-4"), top: "The plan", build: [["[who:We|be:’re going to]", "chúng ta sẽ"], ["[key:paint]", "vẽ"], ["[plain:famous buildings].", "các tòa nhà nổi tiếng"]], vi: "Chúng ta sẽ vẽ các tòa nhà nổi tiếng." },
        { step: 3, image: img("story-3"), top: "How?", line: "[who:I] [be:used] [key:a ruler].", vi: "Mình đã dùng thước kẻ." },
        { step: 4, image: img("story-5"), top: "Well done!", line: "[key:Well done!] [plain:Great ideas!]", vi: "Giỏi lắm! Ý tưởng hay!" },
        { step: 4, image: img("story-6"), top: "A smart idea", line: "[who:That] [be:was] [plain:a] [key:smart idea]!", vi: "Ý tưởng thông minh đấy!" },
        { step: 1, image: img("story-1"), ask: { q: "[be:Has] [who:she] [key:done] [plain:the pictures] [ask:yet]?", a: "[plain:Yes!] [who:She] [be:has]." }, vi: "Bạn ấy vẽ xong tranh chưa?", aVi: "Rồi! Bạn ấy vẽ xong rồi." },
        { step: 3, image: img("story-5"), ask: { q: "[ask:What] [be:are] [who:they] [key:going to] [plain:paint]?", a: "[plain:Famous buildings!]" }, vi: "Họ sẽ vẽ gì?", aVi: "Các tòa nhà nổi tiếng!" },
      ] },
      story,
      oops: { wrong: "Has she done the pictures already?", right: "Has she done the pictures yet?", tip: "In a question, yet goes at the end.", tipVi: "Trong câu hỏi, yet đứng ở cuối." },
    },

    /* ---------- Lesson 2 · Words (page 29) ---------- */
    {
      id: "2", title: "Festival words", titleVi: "Từ vựng lễ hội", sub: "Eight adjectives, and nouns that become adjectives with -ous", subVi: "Tám tính từ, và danh từ thêm -ous thành tính từ",
      stop: img("bright"), page: 29, cols: 4,
      words: [
        w("amazing", "tuyệt vời", "amazing", "The festival was amazing. We all had a great time.", "Lễ hội thật tuyệt. Ai cũng vui.", { tag: "feel" }),
        w("awful", "rất tệ", "awful", "The music was awful. No one liked it.", "Nhạc dở tệ. Chẳng ai thích.", { tag: "feel" }),
        w("bright", "rực rỡ (màu sắc)", "bright", "I wore a bright red costume to the carnival.", "Mình mặc bộ trang phục đỏ rực đến lễ hội.", { tag: "party" }),
        w("delicious", "ngon", "delicious", "These pancakes are delicious. Can I have some more?", "Bánh kếp này ngon quá. Cho mình thêm nhé?", { tag: "food" }),
        w("deserted", "vắng tanh", "deserted", "The streets were deserted because of a big basketball game.", "Đường phố vắng tanh vì có trận bóng rổ lớn.", { tag: "place" }),
        w("disgusting", "kinh khủng, ghê", "disgusting", "I’m sorry, but this rice tastes disgusting.", "Xin lỗi, nhưng cơm này dở kinh khủng.", { tag: "food" }),
        w("original", "độc đáo, mới lạ", "original", "The costumes are really original. I’ve never seen anything like them.", "Trang phục rất độc đáo. Mình chưa từng thấy cái nào như vậy.", { tag: "party" }),
        w("traditional", "truyền thống", "traditional", "Everybody wore traditional clothes from their countries.", "Mọi người mặc trang phục truyền thống của nước mình.", { tag: "party" }),
      ],
      grammar: { title: "Describing words", titleVi: "Từ miêu tả", steps: [
        { step: "Step 1 · Good or bad · Tốt hay xấu", title: "Say what it was like", titleVi: "Nói nó thế nào", formula: "The festival + was + amazing / awful",
          en: "Put the adjective after was or is.", vi: "Đặt tính từ sau was hoặc is.", image: img("amazing"),
          examples: [["The festival was amazing.", "Lễ hội thật tuyệt."], ["The music was awful.", "Nhạc dở tệ."]] },
        { step: "Step 2 · Before a noun · Trước danh từ", title: "Adjective + noun", titleVi: "Tính từ + danh từ", formula: "a + bright + costume",
          en: "Or put the adjective before the noun.", vi: "Hoặc đặt tính từ trước danh từ.", image: img("bright"),
          examples: [["I wore a bright red costume.", "Mình mặc bộ trang phục đỏ rực."], ["They wore traditional clothes.", "Họ mặc trang phục truyền thống."]] },
        { step: "Step 3 · -ous", title: "noun + -ous → adjective", titleVi: "danh từ + -ous → tính từ", formula: "danger + ous → dangerous",
          en: "Add -ous to danger, poison and hazard.", vi: "Thêm -ous vào danger, poison và hazard.", image: img("dangerous"),
          examples: [["Fireworks can be dangerous.", "Pháo hoa có thể nguy hiểm."]] },
        { step: "Step 4 · -e and -y", title: "Change the ending first", titleVi: "Đổi đuôi trước", formula: "fury → furi + ous",
          en: "Drop -e, or change -y to -i, then add -ous.", vi: "Bỏ -e, hoặc đổi -y thành -i, rồi thêm -ous.", image: img("furious"),
          examples: [["My mom was furious when I broke the window.", "Mẹ mình giận dữ khi mình làm vỡ cửa sổ."], ["My brother is really adventurous.", "Anh mình rất thích phiêu lưu."]] },
      ], slides: [
        { step: 1, image: img("amazing"), top: "Good!", build: [["[who:The festival]", "lễ hội"], ["[be:was]", "thì"], ["[key:amazing].", "tuyệt vời"]], vi: "Lễ hội thật tuyệt." },
        { step: 1, image: img("awful"), top: "Bad!", build: [["[who:The music]", "nhạc"], ["[be:was]", "thì"], ["[key:awful].", "rất tệ"]], vi: "Nhạc dở tệ." },
        { step: 1, images: [img("delicious"), img("disgusting")], top: "Yum or yuck?", line: "[be:is] [key:delicious]", line2: "[be:is] [key:disgusting]", vi: "ngon · dở kinh khủng" },
        { step: 2, image: img("bright"), top: "Before the noun", build: [["[plain:a]", "một"], ["[key:bright]", "rực rỡ"], ["[plain:costume]", "bộ trang phục"]], vi: "một bộ trang phục rực rỡ" },
        { step: 2, image: img("traditional"), line: "[who:They] [be:wore] [key:traditional] [plain:clothes].", vi: "Họ mặc trang phục truyền thống." },
        { step: 3, pair: ["danger", "dangerous"], vi: "sự nguy hiểm → nguy hiểm", say: "danger. dangerous." },
        { step: 3, image: img("dangerous"), build: [["[who:Fireworks]", "pháo hoa"], ["[be:can be]", "có thể"], ["[key:danger|plain:ous].", "nguy hiểm"]], vi: "Pháo hoa có thể nguy hiểm." },
        { step: 3, top: "Three -ous words", line: "[plain:danger|key:ous] [plain:poison|key:ous] [plain:hazard|key:ous]", vi: "nguy hiểm · có độc · rủi ro" },
        { step: 4, pair: ["fame", "famous"], vi: "danh tiếng → nổi tiếng (bỏ -e)", say: "fame. famous." },
        { step: 4, pair: ["fury", "furious"], vi: "cơn giận → giận dữ (-y thành -i)", say: "fury. furious." },
        { step: 4, bad: "My mom was fury.", line: "[who:My mom] [be:was] [key:furi|plain:ous].", vi: "Sau was, dùng tính từ: furious." },
        { step: 3, ask: { q: "[plain:poison] → ?", a: "[plain:poison|key:ous]" }, vi: "poison thành tính từ là gì?", aVi: "có độc" },
        { step: 4, image: img("adventurous"), ask: { q: "[plain:adventure] → ?", a: "[plain:adventur|key:ous]" }, vi: "Bỏ -e rồi thêm -ous.", aVi: "thích phiêu lưu" },
      ] },
      builder: {
        how: "Pick a thing at the festival and good or bad, then tap a sentence to hear it.", howVi: "Chọn một thứ ở lễ hội và tốt hay tệ, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "At the festival", labelVi: "Ở lễ hội", options: [
            { label: "the food", image: img("delicious") }, { label: "the music", image: img("awful") },
            { label: "the costumes", image: img("original") }, { label: "the streets", image: img("deserted") }] },
          { label: "Good or bad?", labelVi: "Tốt hay tệ?", options: [{ label: "Good" }, { label: "Bad" }] },
        ],
        rows: [
          ["the food", "Món ăn", "delicious", "ngon", "disgusting", "dở kinh khủng"],
          ["the music", "Âm nhạc", "amazing", "tuyệt vời", "awful", "dở tệ"],
          ["the costumes", "Trang phục", "original", "độc đáo", "awful", "xấu tệ"],
          ["the streets", "Đường phố", "bright", "rực rỡ", "deserted", "vắng tanh"],
        ].flatMap(([t, tv, good, gv, bad, bv], i) => [
          { pick: [i, 0], q: `[ask:What] [be:was] [who:${t}] [plain:like]?`, a: `[who:${t[0].toUpperCase() + t.slice(1)}] [be:was] [key:${good}]!`, qVi: `${tv} thế nào?`, aVi: `${tv} ${gv}!` },
          { pick: [i, 1], q: `[ask:What] [be:was] [who:${t}] [plain:like]?`, a: `[who:${t[0].toUpperCase() + t.slice(1)}] [be:was] [key:${bad}].`, qVi: `${tv} thế nào?`, aVi: `${tv} ${bv}.` },
        ]).map((r) => ({ ...r, a: r.a.replace("[who:The costumes] [be:was]", "[who:The costumes] [be:were]").replace("[who:The streets] [be:was]", "[who:The streets] [be:were]"),
          q: r.q.replace("[be:was] [who:the costumes]", "[be:were] [who:the costumes]").replace("[be:was] [who:the streets]", "[be:were] [who:the streets]") })),
        legend: [["ask", "What … like?"], ["be", "was / were"], ["who", "the thing"], ["key", "the adjective"]],
      },
      oops: { wrong: "Fireworks can be danger.", right: "Fireworks can be dangerous.", tip: "danger is a noun; dangerous is the adjective.", tipVi: "danger là danh từ; dangerous mới là tính từ." },
    },

    /* ---------- Lesson 3 · Present perfect: since, for, already, just, yet, before (page 30) ---------- */
    {
      id: "3", title: "Live from the festival", titleVi: "Tường thuật từ lễ hội", sub: "Present perfect with since, for, already, just, yet and before", subVi: "Thì hiện tại hoàn thành với since, for, already, just, yet và before",
      stop: img("reporter"), page: 30,
      words: [
        w("a reporter", "phóng viên", "reporter", "The reporter has been here since nine o’clock.", "Phóng viên đã ở đây từ chín giờ sáng.", { tag: "story" }),
        w("a parade", "cuộc diễu hành", "parade", "The parade has already finished.", "Cuộc diễu hành đã kết thúc rồi.", { tag: "party" }),
        w("a food stall", "quầy đồ ăn", "food-stall", "There are food stalls everywhere.", "Khắp nơi đều có quầy đồ ăn.", { tag: "food" }),
        w("pancakes", "bánh kếp", "pancakes", "I’ve just eaten some delicious pancakes.", "Mình vừa ăn mấy cái bánh kếp rất ngon.", { tag: "food" }),
        w("fireworks", "pháo hoa", "fireworks", "I haven’t seen any fireworks yet.", "Mình chưa xem pháo hoa.", { tag: "party" }),
        w("thousands of people", "hàng nghìn người", "crowd", "There are still thousands of people in the streets.", "Vẫn còn hàng nghìn người trên phố.", { tag: "place" }),
      ],
      grammar: { title: "Present perfect: time words", titleVi: "Hiện tại hoàn thành: từ chỉ thời gian", steps: [
        { step: "Step 1 · since · từ khi", title: "since + a point in time", titleVi: "since + mốc thời gian", formula: "I’ve + been + here + since + nine o’clock",
          en: "since + a time or a date: 2:00 p.m., last Saturday, May.", vi: "since + một mốc: 2 giờ chiều, thứ Bảy trước, tháng Năm.", image: img("reporter"),
          examples: [["I’ve been here since nine o’clock this morning.", "Mình ở đây từ chín giờ sáng nay."]] },
        { step: "Step 2 · for · trong", title: "for + a period of time", titleVi: "for + một khoảng thời gian", formula: "The festival + has been going on + for + two days",
          en: "for + how long: a week, two hours, a day.", vi: "for + bao lâu: một tuần, hai tiếng, một ngày.", image: img("crowd"),
          examples: [["The festival has been going on for two days.", "Lễ hội đã diễn ra được hai ngày."]] },
        { step: "Step 3 · already, just · rồi, vừa", title: "already and just", titleVi: "already và just", formula: "The parade + has + already / just + finished",
          en: "already and just go between has and the verb.", vi: "already và just đứng giữa has và động từ.", image: img("parade"),
          examples: [["The parade has already finished.", "Cuộc diễu hành đã kết thúc rồi."], ["I’ve just eaten some delicious pancakes.", "Mình vừa ăn bánh kếp rất ngon."]] },
        { step: "Step 4 · yet, before · chưa, trước đây", title: "yet and before at the end", titleVi: "yet và before ở cuối câu", formula: "I + haven’t seen + any fireworks + yet",
          en: "yet and before go at the end of the sentence.", vi: "yet và before đứng ở cuối câu.", image: img("fireworks"),
          examples: [["I haven’t seen any fireworks yet.", "Mình chưa xem pháo hoa."], ["I’ve never been to a festival before.", "Trước đây mình chưa từng đi lễ hội."]] },
      ], slides: [
        { step: 1, image: img("reporter"), top: "since + a time", build: [["[who:I|be:’ve]", "mình đã"], ["[key:been]", "ở"], ["[plain:here]", "đây"], ["[ask:since] [plain:nine o’clock].", "từ chín giờ"]], vi: "Mình ở đây từ chín giờ." },
        { step: 1, top: "since + …", line: "[ask:since] [plain:2:00 p.m.]", line2: "[ask:since] [plain:last Saturday]", vi: "since + mốc thời gian" },
        { step: 2, image: img("crowd"), top: "for + how long", build: [["[who:The festival]", "lễ hội"], ["[be:has been going on]", "đã diễn ra"], ["[ask:for] [plain:two days].", "được hai ngày"]], vi: "Lễ hội đã diễn ra được hai ngày." },
        { step: 2, top: "for + …", line: "[ask:for] [plain:a week]", line2: "[ask:for] [plain:two hours]", vi: "for + khoảng thời gian" },
        { step: 2, bad: "She’s lived in France since four months.", line: "[who:She|be:’s] [key:lived] [plain:in France] [ask:for] [plain:four months].", vi: "four months là khoảng thời gian → for." },
        { step: 3, image: img("parade"), top: "already", build: [["[who:The parade]", "cuộc diễu hành"], ["[be:has]", "đã"], ["[ask:already]", "rồi"], ["[key:finished].", "kết thúc"]], vi: "Cuộc diễu hành đã kết thúc rồi." },
        { step: 3, image: img("pancakes"), top: "just", build: [["[who:I|be:’ve]", "mình"], ["[ask:just]", "vừa"], ["[key:eaten]", "ăn"], ["[plain:some pancakes].", "bánh kếp"]], vi: "Mình vừa ăn bánh kếp." },
        { step: 4, image: img("fireworks"), top: "yet", build: [["[who:I]", "mình"], ["[be:haven’t]", "chưa"], ["[key:seen]", "xem"], ["[plain:any fireworks]", "pháo hoa"], ["[ask:yet].", "(chưa)"]], vi: "Mình chưa xem pháo hoa." },
        { step: 4, top: "Have you … yet?", line: "[be:Have] [who:you] [key:tried] [plain:the food] [ask:yet]?", vi: "Bạn đã ăn thử đồ ăn chưa?" },
        { step: 4, image: img("food-stall"), top: "before", line: "[who:I|be:’ve] [plain:never] [key:been] [plain:to a festival] [ask:before].", vi: "Trước đây mình chưa từng đi lễ hội." },
        { step: 1, image: img("emma-necklace"), ask: { q: "[who:She|be:’s] [key:had] [plain:her necklace] [ask:since / for] [plain:June].", a: "[who:She|be:’s] [key:had] [plain:her necklace] [ask:since] [plain:June]." }, vi: "since hay for?", aVi: "Cô ấy có chiếc vòng cổ từ tháng Sáu." },
        { step: 2, image: img("emma-guitar"), ask: { q: "[who:She|be:’s] [key:played] [plain:the guitar] [ask:since / for] [plain:two years].", a: "[who:She|be:’s] [key:played] [plain:the guitar] [ask:for] [plain:two years]." }, vi: "since hay for?", aVi: "Cô ấy chơi ghi-ta được hai năm." },
        { step: 3, ask: { q: "[who:We|be:’ve] [key:seen] [plain:the fireworks] [ask:already / yet].", a: "[who:We|be:’ve] [ask:already] [key:seen] [plain:the fireworks]." }, vi: "already hay yet?", aVi: "Chúng mình đã xem pháo hoa rồi." },
      ] },
      builder: {
        how: "Pick something about Emma, then tap a sentence to hear it. Is it since or for?", howVi: "Chọn một điều về Emma, rồi chạm vào câu để nghe. Dùng since hay for?",
        pickers: [
          { label: "Emma in France", labelVi: "Emma ở Pháp", options: [
            { label: "live in France", image: img("emma-france") }, { label: "her necklace", image: img("emma-necklace") },
            { label: "her friend", image: img("emma-friend") }, { label: "the café", image: img("emma-cafe") }, { label: "the guitar", image: img("emma-guitar") }] },
        ],
        rows: [
          { pick: [0], q: "[ask:How long] [be:has] [who:Emma] [key:lived] [plain:in France]?", a: "[who:She|be:’s] [key:lived] [plain:in France] [ask:for] [plain:four months].", qVi: "Emma sống ở Pháp bao lâu rồi?", aVi: "Cô ấy sống ở Pháp được bốn tháng." },
          { pick: [1], q: "[ask:How long] [be:has] [who:Emma] [key:had] [plain:her necklace]?", a: "[who:She|be:’s] [key:had] [plain:her necklace] [ask:since] [plain:June].", qVi: "Emma có chiếc vòng cổ bao lâu rồi?", aVi: "Cô ấy có nó từ tháng Sáu." },
          { pick: [2], q: "[ask:How long] [be:has] [who:Emma] [key:known] [plain:her friend]?", a: "[who:She|be:’s] [key:known] [plain:her friend] [ask:since] [plain:2011].", qVi: "Emma quen bạn ấy bao lâu rồi?", aVi: "Cô ấy quen bạn ấy từ năm 2011." },
          { pick: [3], q: "[ask:How long] [be:has] [who:Emma] [key:been] [plain:in the café]?", a: "[who:She|be:’s] [key:been] [plain:in the café] [ask:since] [plain:ten o’clock].", qVi: "Emma ở quán cà phê bao lâu rồi?", aVi: "Cô ấy ở quán từ mười giờ." },
          { pick: [4], q: "[ask:How long] [be:has] [who:Emma] [key:played] [plain:the guitar]?", a: "[who:She|be:’s] [key:played] [plain:the guitar] [ask:for] [plain:two years].", qVi: "Emma chơi ghi-ta bao lâu rồi?", aVi: "Cô ấy chơi ghi-ta được hai năm." },
        ],
        legend: [["ask", "since / for"], ["be", "has / ’s"], ["key", "past participle"], ["who", "Emma / she"]],
      },
      oops: { wrong: "I’ve been here for nine o’clock.", right: "I’ve been here since nine o’clock.", tip: "since + a time; for + how long.", tipVi: "since + mốc thời gian; for + khoảng thời gian." },
    },

    /* ---------- Lesson 4 · Simple past and present perfect (page 31) ---------- */
    {
      id: "4", title: "The future parade", titleVi: "Cuộc diễu hành tương lai", sub: "Simple past or present perfect?", subVi: "Quá khứ đơn hay hiện tại hoàn thành?",
      stop: img("costume"), page: 31,
      words: [
        w("a costume", "bộ trang phục hóa trang", "costume", "I’ve made my costume!", "Mình đã làm xong trang phục rồi!", { tag: "party" }),
        w("the future", "tương lai", "future", "This year, the theme is “The Future.”", "Năm nay, chủ đề là “Tương lai”.", { tag: "story" }),
        w("a basketball game", "trận bóng rổ", "basketball", "Has he ever been to a basketball game?", "Cậu ấy đã từng đi xem bóng rổ chưa?", { tag: "party" }),
        w("New York", "thành phố New York", "new-york", "He went to New York last summer.", "Cậu ấy đến New York vào mùa hè năm ngoái.", { tag: "place" }),
        w("last summer", "mùa hè năm ngoái", "last-summer", "I visited Brazil last summer.", "Mình đến Brazil vào mùa hè năm ngoái.", { tag: "time" }),
        w("two months ago", "hai tháng trước", "months-ago", "He saw the fireworks two months ago.", "Cậu ấy xem pháo hoa hai tháng trước.", { tag: "time" }),
      ],
      grammar: { title: "Simple past or present perfect", titleVi: "Quá khứ đơn hay hiện tại hoàn thành", steps: [
        { step: "Step 1 · Finished · Đã xong", title: "Simple past: we say when", titleVi: "Quá khứ đơn: nói rõ khi nào", formula: "I + went + there + last year",
          en: "The action finished. We often say when.", vi: "Hành động đã xong. Thường nói rõ khi nào.", image: img("last-summer"),
          examples: [["I went there last year. It was fun!", "Năm ngoái mình đã đến đó. Vui lắm!"]] },
        { step: "Step 2 · Now · Bây giờ", title: "Present perfect: important now", titleVi: "Hiện tại hoàn thành: quan trọng lúc này", formula: "I + ’ve made + my costume",
          en: "It happened before, and it matters now. No time word.", vi: "Đã xảy ra, và quan trọng lúc này. Không nói thời điểm.", image: img("costume"),
          examples: [["I’ve made my costume!", "Mình đã làm xong trang phục rồi!"]] },
        { step: "Step 3 · ever · đã từng", title: "Has he ever …?", titleVi: "Cậu ấy đã từng … chưa?", formula: "Has + he + ever + seen + fireworks? → Yes, he has. / No, he hasn’t.",
          en: "Ask about life experience with ever.", vi: "Hỏi về trải nghiệm bằng ever.", image: img("fireworks"),
          examples: [["Has he ever seen fireworks?", "Cậu ấy đã từng xem pháo hoa chưa?"], ["Yes, he has.", "Rồi, cậu ấy xem rồi."]] },
        { step: "Step 4 · When? · Khi nào?", title: "When did he …?", titleVi: "Cậu ấy … khi nào?", formula: "When + did + he + see + them? → He + saw + them + two months ago",
          en: "Ask When? with the simple past.", vi: "Hỏi When? thì dùng quá khứ đơn.", image: img("months-ago"),
          examples: [["When did he see them?", "Cậu ấy xem khi nào?"], ["He saw them two months ago.", "Cậu ấy xem hai tháng trước."]] },
      ], slides: [
        { step: 1, image: img("last-summer"), top: "Finished", build: [["[who:I]", "mình"], ["[key:went]", "đã đến"], ["[plain:there]", "đó"], ["[ask:last year].", "năm ngoái"]], vi: "Năm ngoái mình đã đến đó." },
        { step: 1, top: "Time words", line: "[ask:yesterday] · [ask:last summer]", line2: "[ask:two months ago] · [ask:in 2020]", vi: "hôm qua · hè năm ngoái · hai tháng trước · năm 2020" },
        { step: 2, image: img("costume"), top: "Important now", build: [["[who:I|be:’ve]", "mình đã"], ["[key:made]", "làm xong"], ["[plain:my costume]!", "trang phục"]], vi: "Mình đã làm xong trang phục!" },
        { step: 2, bad: "I’ve visited Brazil last summer.", line: "[who:I] [key:visited] [plain:Brazil] [ask:last summer].", vi: "Có last summer → quá khứ đơn." },
        { step: 3, image: img("fireworks"), top: "Ever?", build: [["[be:Has]", "đã từng"], ["[who:he]", "cậu ấy"], ["[ask:ever]", "bao giờ"], ["[key:seen]", "xem"], ["[plain:fireworks]?", "pháo hoa"]], vi: "Cậu ấy đã từng xem pháo hoa chưa?" },
        { step: 3, top: "Short answers", line: "[plain:Yes,] [who:he] [be:has].", line2: "[plain:No,] [who:he] [be:hasn’t].", vi: "Rồi. / Chưa." },
        { step: 4, image: img("months-ago"), top: "When?", build: [["[ask:When]", "khi nào"], ["[be:did]", "đã"], ["[who:he]", "cậu ấy"], ["[key:see]", "xem"], ["[plain:them]?", "chúng"]], vi: "Cậu ấy xem khi nào?" },
        { step: 4, image: img("months-ago"), line: "[who:He] [key:saw] [plain:them] [ask:two months ago].", vi: "Cậu ấy xem hai tháng trước." },
        { step: 3, image: img("new-york"), ask: { q: "[be:Has] [who:Ben] [ask:ever] [key:been] [plain:to New York]?", a: "[plain:No,] [who:he] [be:hasn’t]." }, vi: "Ben đã từng đến New York chưa?", aVi: "Chưa, cậu ấy chưa đến." },
        { step: 4, image: img("basketball"), ask: { q: "[ask:When] [be:did] [who:Fred] [key:go] [plain:to a basketball game]?", a: "[who:He] [key:went] [ask:two weeks ago]." }, vi: "Fred đi xem bóng rổ khi nào?", aVi: "Cậu ấy đi hai tuần trước." },
      ] },
      builder: {
        how: "Pick a friend and a thing, then tap a sentence to hear it.", howVi: "Chọn một bạn và một hoạt động, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Who?", labelVi: "Ai?", options: [{ label: "Tim" }, { label: "Ben" }, { label: "Jon" }, { label: "Fred" }] },
          { label: "What?", labelVi: "Cái gì?", options: [
            { label: "fireworks", image: img("fireworks") }, { label: "a basketball game", image: img("basketball") }, { label: "New York", image: img("new-york") }] },
        ],
        rows: (() => {
          const T = { /* the chart on page 31: when each friend did it, or no */
            Tim: ["two months ago", null, "last summer"], Ben: ["three weeks ago", "last Saturday", null],
            Jon: ["two months ago", "last Saturday", "three years ago"], Fred: [null, "two weeks ago", "last summer"] };
          const V = { "two months ago": "hai tháng trước", "three weeks ago": "ba tuần trước", "last Saturday": "thứ Bảy tuần trước", "last summer": "mùa hè năm ngoái", "three years ago": "ba năm trước", "two weeks ago": "hai tuần trước" };
          const things = [
            ["[key:seen] [plain:fireworks]", "[key:saw] [plain:them]", "xem pháo hoa"],
            ["[key:been] [plain:to a basketball game]", "[key:went] [plain:to one]", "đi xem bóng rổ"],
            ["[key:been] [plain:to New York]", "[key:went] [plain:there]", "đến New York"]];
          return Object.keys(T).flatMap((name, i) => things.map(([pp, past, v], j) => {
            const when = T[name][j];
            return { pick: [i, j], q: `[be:Has] [who:${name}] [ask:ever] ${pp}?`, qVi: `${name} đã từng ${v} chưa?`,
              a: when ? `[plain:Yes,] [who:he] [be:has]. [who:He] ${past} [ask:${when}].` : `[plain:No,] [who:he] [be:hasn’t].`,
              aVi: when ? `Rồi. Cậu ấy ${v} ${V[when]}.` : "Chưa, cậu ấy chưa." };
          }));
        })(),
        legend: [["be", "has / hasn’t"], ["ask", "ever / when"], ["key", "seen · saw"], ["who", "the friend"]],
      },
      oops: { wrong: "I’ve been to Mexico last year.", right: "I went to Mexico last year.", tip: "last year is a finished time: use the simple past.", tipVi: "last year là thời điểm đã qua: dùng quá khứ đơn." },
    },

    /* ---------- Lesson 5 · Reading: Top Food Festivals (page 32) ---------- */
    {
      id: "5", title: "Top food festivals", titleVi: "Những lễ hội ẩm thực hàng đầu", sub: "A travel article: three festivals and their food", subVi: "Bài báo du lịch: ba lễ hội và món ăn của chúng",
      stop: img("moon-cakes"), page: 32,
      words: [
        w("kimchi", "kim chi", "kimchi", "Kimchi is a traditional dish from Korea.", "Kim chi là món ăn truyền thống của Hàn Quốc.", { tag: "food" }),
        w("garlic ice cream", "kem tỏi", "garlic-ice-cream", "At the Gilroy Garlic Festival, you can eat garlic ice cream.", "Ở lễ hội tỏi Gilroy, em có thể ăn kem tỏi.", { tag: "food" }),
        w("garlic fries", "khoai tây chiên tỏi", "garlic-fries", "People eat garlic fries at the festival.", "Mọi người ăn khoai tây chiên tỏi ở lễ hội.", { tag: "food" }),
        w("moon cakes", "bánh trung thu", "moon-cakes", "Moon cakes are round, sweet cakes.", "Bánh trung thu là bánh ngọt hình tròn.", { tag: "food" }),
        w("lanterns", "đèn lồng", "lanterns", "People carry lanterns at the Moon Festival.", "Mọi người rước đèn lồng vào Tết Trung thu.", { tag: "party" }),
        w("a competition", "cuộc thi", "kimchi-contest", "There are also kimchi-making competitions.", "Còn có cả các cuộc thi làm kim chi.", { tag: "party" }),
      ],
      reading: {
        title: "Top Food Festivals", titleVi: "Bài đọc: Những lễ hội ẩm thực hàng đầu", source: "A travel article, Student Book page 32 (shortened)",
        paras: [
          ["If you like food, you’ll love the Kimchi Festival. It takes place in October every year in Gwangju in Korea. It lasts for five days. Kimchi is a traditional dish made with onions, garlic, peppers and other vegetables. It is very spicy, but it can be sweet, too.", "Nếu thích ăn uống, em sẽ mê lễ hội Kim chi. Lễ hội diễn ra vào tháng Mười hằng năm ở Gwangju, Hàn Quốc, kéo dài năm ngày. Kim chi là món truyền thống làm từ hành, tỏi, ớt và rau khác. Nó rất cay, nhưng cũng có thể ngọt.", "kimchi"],
          ["The Gilroy Garlic Festival is one of the largest food festivals in the U.S.A. It happens on the last weekend in July in Gilroy, California. People eat lots of things made with garlic, including garlic ice cream and garlic fries. There are also cooking demonstrations, music and dancing.", "Lễ hội tỏi Gilroy là một trong những lễ hội ẩm thực lớn nhất nước Mỹ. Lễ hội diễn ra vào cuối tuần cuối cùng của tháng Bảy ở Gilroy, California. Mọi người ăn nhiều món làm từ tỏi, kể cả kem tỏi và khoai tây chiên tỏi. Còn có biểu diễn nấu ăn, âm nhạc và nhảy múa.", "garlic-ice-cream"],
          ["People celebrate the Moon Festival in different parts of Asia, including China. It takes place in September or October and lasts for three days. People celebrate the end of the summer harvest. The traditional food is moon cakes: round, sweet cakes with different fillings. People also carry lanterns and watch traditional dancing.", "Người ta đón Tết Trung thu ở nhiều nơi tại châu Á, trong đó có Trung Quốc. Lễ hội diễn ra vào tháng Chín hoặc tháng Mười và kéo dài ba ngày, để mừng kết thúc mùa gặt. Món truyền thống là bánh trung thu: bánh ngọt hình tròn với nhiều loại nhân. Mọi người còn rước đèn lồng và xem múa truyền thống.", "moon-cakes"],
        ].map(([en, vi, pic]) => ({ en, vi, image: img(pic) })),
      },
      chart: {
        title: "Complete the festival chart", titleVi: "Hoàn thành bảng lễ hội",
        festivals: [["The Kimchi Festival", "Lễ hội Kim chi", "kimchi"], ["The Gilroy Garlic Festival", "Lễ hội tỏi Gilroy", "garlic-ice-cream"], ["The Moon Festival", "Tết Trung thu", "moon-cakes"]],
        rows: [
          ["Country?", "Nước nào?", ["Korea", "the U.S.A.", "China"]],
          ["When?", "Khi nào?", ["October", "July", "September / October"]],
          ["How long?", "Bao lâu?", ["five days", "a weekend", "three days"]],
          ["Special food?", "Món đặc biệt?", ["kimchi", "garlic", "moon cakes"]],
        ],
      },
      grammar: { kind: "talk", title: "Talking about a festival", titleVi: "Nói về một lễ hội", steps: [
        { step: "Step 1 · When · Khi nào", title: "When it takes place", titleVi: "Lễ hội diễn ra khi nào", formula: "It + takes place + in October",
          en: "Use takes place + in + the month.", vi: "Dùng takes place + in + tháng.", image: img("kimchi"),
          examples: [["It takes place in October every year.", "Lễ hội diễn ra vào tháng Mười hằng năm."]] },
        { step: "Step 2 · How long · Bao lâu", title: "How long it lasts", titleVi: "Kéo dài bao lâu", formula: "It + lasts + for + five days",
          en: "Use lasts for + a time.", vi: "Dùng lasts for + khoảng thời gian.", image: img("kimchi-contest"),
          examples: [["It lasts for five days.", "Lễ hội kéo dài năm ngày."]] },
        { step: "Step 3 · Food · Món ăn", title: "What people eat", titleVi: "Mọi người ăn gì", formula: "People + eat + moon cakes",
          en: "Say what people eat and do there.", vi: "Nói mọi người ăn gì, làm gì ở đó.", image: img("moon-cakes"),
          examples: [["People eat moon cakes.", "Mọi người ăn bánh trung thu."], ["People carry lanterns.", "Mọi người rước đèn lồng."]] },
        { step: "Step 4 · There are · Có", title: "What else there is", titleVi: "Còn có gì nữa", formula: "There are also + competitions",
          en: "Add more with There are also …", vi: "Kể thêm bằng There are also …", image: img("garlic-fries"),
          examples: [["There are also kimchi-making competitions.", "Còn có cả các cuộc thi làm kim chi."], ["There are also cooking demonstrations.", "Còn có biểu diễn nấu ăn."]] },
      ], slides: [
        { step: 1, image: img("kimchi"), top: "When?", build: [["[who:It]", "lễ hội"], ["[be:takes place]", "diễn ra"], ["[ask:in October].", "vào tháng Mười"]], vi: "Lễ hội diễn ra vào tháng Mười." },
        { step: 1, image: img("garlic-ice-cream"), line: "[who:It] [be:happens] [ask:in July].", vi: "Lễ hội diễn ra vào tháng Bảy." },
        { step: 2, image: img("kimchi-contest"), top: "How long?", build: [["[who:It]", "lễ hội"], ["[be:lasts]", "kéo dài"], ["[ask:for] [plain:five days].", "năm ngày"]], vi: "Lễ hội kéo dài năm ngày." },
        { step: 3, image: img("moon-cakes"), top: "Food", build: [["[who:People]", "mọi người"], ["[be:eat]", "ăn"], ["[key:moon cakes].", "bánh trung thu"]], vi: "Mọi người ăn bánh trung thu." },
        { step: 3, image: img("lanterns"), line: "[who:People] [be:carry] [key:lanterns].", vi: "Mọi người rước đèn lồng." },
        { step: 4, image: img("kimchi-contest"), top: "And …", build: [["[ask:There are also]", "còn có"], ["[key:competitions].", "các cuộc thi"]], vi: "Còn có các cuộc thi." },
        { step: 1, image: img("moon-cakes"), ask: { q: "[ask:When] [be:is] [who:the Moon Festival]?", a: "[ask:In September or October]." }, vi: "Tết Trung thu vào khi nào?", aVi: "Vào tháng Chín hoặc tháng Mười." },
        { step: 2, image: img("garlic-fries"), ask: { q: "[ask:How long] [be:does] [who:the garlic festival] [key:last]?", a: "[who:It] [be:lasts] [ask:for] [plain:a weekend]." }, vi: "Lễ hội tỏi kéo dài bao lâu?", aVi: "Kéo dài một cuối tuần." },
      ] },
      oops: { wrong: "The festival takes place on October.", right: "The festival takes place in October.", tip: "in + a month.", tipVi: "in + tháng." },
    },

    /* ---------- Lesson 6 · Words in context, listening, speaking (page 33) ---------- */
    {
      id: "6", title: "Festival food words", titleVi: "Từ vựng món ăn lễ hội", sub: "Words from the article, then which festival would you like?", subVi: "Từ trong bài đọc, rồi em muốn đi lễ hội nào?",
      stop: img("harvest"), page: 33, cols: 4,
      words: [
        w("last", "kéo dài", "last", "The exam doesn’t last long. It’s only an hour.", "Bài thi không kéo dài lâu. Chỉ một tiếng thôi.", { tag: "time" }),
        w("celebrate", "ăn mừng, kỷ niệm", "celebrate", "I always celebrate my birthday with a party.", "Mình luôn mừng sinh nhật bằng một bữa tiệc.", { tag: "party" }),
        w("harvest", "mùa gặt, thu hoạch", "harvest", "We have lots of fruit and vegetables at harvest time.", "Mùa thu hoạch, nhà mình có rất nhiều rau quả.", { tag: "food" }),
        w("garlic", "tỏi", "garlic", "Some people put garlic into tomato sauce.", "Một số người cho tỏi vào nước sốt cà chua.", { tag: "food" }),
        w("spicy", "cay", "spicy", "My dad likes really hot and spicy food.", "Bố mình thích đồ ăn thật cay.", { tag: "food" }),
        w("demonstration", "buổi trình diễn, làm mẫu", "demonstration", "Our science teacher gives us a demonstration.", "Thầy dạy khoa học làm mẫu cho chúng mình xem.", { tag: "story" }),
        w("filling", "nhân bánh", "filling", "My favorite sandwich filling is strawberry jelly.", "Nhân bánh mì mình thích nhất là mứt dâu.", { tag: "food" }),
        w("sweet", "ngọt", "sweet", "I love sweet things like chocolate and ice cream.", "Mình thích đồ ngọt như sô-cô-la và kem.", { tag: "food" }),
      ],
      listening: {
        title: "The rice festival", titleVi: "Lễ hội lúa gạo", source: "Listening, Student Book page 33 (track 30)",
        image: img("rice-festival"),
        facts: [["Country", "France", "Quốc gia", "Pháp"], ["Special food", "rice dishes", "Món đặc biệt", "các món cơm"], ["In the streets", "people ride horses", "Trên phố", "người ta cưỡi ngựa"]],
        listen: "Listen to track 30 in class to check when the festival is, how long it lasts, and what the streets are like.",
        listenVi: "Nghe bài 30 trên lớp để biết lễ hội diễn ra khi nào, kéo dài bao lâu và đường phố thế nào.",
      },
      grammar: { kind: "talk", title: "Ask and answer", titleVi: "Hỏi và trả lời", steps: [
        { step: "Step 1 · Where? · Ở đâu?", title: "Which place?", titleVi: "Nơi nào?", formula: "Which of the places + would you like + to go to? → I’d like + to go to + Korea",
          en: "Ask which festival a friend wants.", vi: "Hỏi bạn muốn đi lễ hội nào.", image: img("kimchi"),
          examples: [["Which of the places would you like to go to?", "Bạn muốn đến nơi nào?"], ["I’d like to go to South Korea.", "Mình muốn đến Hàn Quốc."]] },
        { step: "Step 2 · Eat · Ăn", title: "Which food?", titleVi: "Món nào?", formula: "I’d like + to eat + the moon cakes",
          en: "Use I’d like to eat + the food.", vi: "Dùng I’d like to eat + món ăn.", image: img("moon-cakes"),
          examples: [["I’d like to eat the moon cakes.", "Mình muốn ăn bánh trung thu."]] },
        { step: "Step 3 · New idea · Ý mới", title: "Another festival", titleVi: "Một lễ hội khác", formula: "A + pizza / cake / fruit + festival",
          en: "Name a food festival you’d like.", vi: "Nói tên một lễ hội ẩm thực em muốn đi.", image: img("cake-festival"),
          examples: [["What other kind of food festival would you like to go to?", "Bạn muốn đi lễ hội ẩm thực nào khác?"], ["A cake festival.", "Lễ hội bánh ngọt."]] },
        { step: "Step 4 · Why? · Vì sao?", title: "Give a reason", titleVi: "Nêu lý do", formula: "Because + I like + sweet food",
          en: "Answer Why? with Because I like …", vi: "Trả lời Why? bằng Because I like …", image: img("sweet"),
          examples: [["Because I like sweet food.", "Vì mình thích đồ ngọt."]] },
      ], slides: [
        { step: 1, image: img("kimchi"), top: "Where?", build: [["[ask:Which of the places]", "nơi nào"], ["[be:would] [who:you] [key:like]", "bạn muốn"], ["[plain:to go to]?", "đến"]], vi: "Bạn muốn đến nơi nào?" },
        { step: 1, image: img("kimchi"), build: [["[who:I|be:’d like]", "mình muốn"], ["[plain:to go to]", "đến"], ["[key:South Korea].", "Hàn Quốc"]], vi: "Mình muốn đến Hàn Quốc." },
        { step: 2, image: img("moon-cakes"), top: "Eat", build: [["[who:I|be:’d like]", "mình muốn"], ["[plain:to eat]", "ăn"], ["[key:the moon cakes].", "bánh trung thu"]], vi: "Mình muốn ăn bánh trung thu." },
        { step: 3, image: img("cake-festival"), top: "A new festival", line: "[plain:A] [key:cake] [plain:festival]!", vi: "Một lễ hội bánh ngọt!" },
        { step: 4, image: img("sweet"), top: "Why?", build: [["[ask:Because]", "vì"], ["[who:I] [be:like]", "mình thích"], ["[key:sweet food].", "đồ ngọt"]], vi: "Vì mình thích đồ ngọt." },
        { step: 4, bad: "I’d like go to France.", line: "[who:I|be:’d like] [plain:to go to] [key:France].", vi: "Sau would like là to + động từ." },
        { step: 2, image: img("garlic-ice-cream"), ask: { q: "[ask:Which food] [be:would] [who:you] [key:like] [plain:to eat]?", a: "[who:I|be:’d like] [plain:to eat] [key:the garlic ice cream]!" }, vi: "Bạn muốn ăn món nào?", aVi: "Mình muốn ăn kem tỏi!" },
      ] },
      builder: {
        how: "Pick a festival, then tap a sentence to hear it.", howVi: "Chọn một lễ hội, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Pick a festival", labelVi: "Chọn lễ hội", options: [
            { label: "South Korea", image: img("kimchi") }, { label: "the U.S.A.", image: img("garlic-ice-cream") },
            { label: "China", image: img("moon-cakes") }, { label: "France", image: img("rice-festival") }] },
          { label: "Ask", labelVi: "Hỏi", options: [{ label: "Where?" }, { label: "What food?" }] },
        ],
        rows: [["South Korea", "Hàn Quốc", "the kimchi", "kim chi"], ["the U.S.A.", "Mỹ", "the garlic ice cream", "kem tỏi"], ["China", "Trung Quốc", "the moon cakes", "bánh trung thu"], ["France", "Pháp", "rice with fish or chicken", "cơm với cá hoặc gà"]].flatMap(([p, pv, f, fv], i) => [
          { pick: [i, 0], q: "[ask:Which of the places] [be:would] [who:you] [key:like] [plain:to go to]?", a: `[who:I|be:’d like] [plain:to go to] [key:${p}].`, qVi: "Bạn muốn đến nơi nào?", aVi: `Mình muốn đến ${pv}.` },
          { pick: [i, 1], q: "[ask:Which food] [be:would] [who:you] [key:like] [plain:to eat]?", a: `[who:I|be:’d like] [plain:to eat] [key:${f}].`, qVi: "Bạn muốn ăn món nào?", aVi: `Mình muốn ăn ${fv}.` },
        ]),
        legend: [["ask", "Which …?"], ["be", "would / ’d like"], ["who", "you / I"], ["key", "the place or food"]],
      },
      oops: { wrong: "I always celebrate my birthday at harvest.", right: "We have lots of fruit at harvest time.", tip: "harvest = when farmers pick the fruit and vegetables.", tipVi: "harvest = mùa thu hoạch rau quả." },
    },

    /* ---------- Lesson 7 · Writing: a letter (page 34) ---------- */
    {
      id: "7", title: "A thank you letter", titleVi: "Thư cảm ơn", sub: "Danny’s letter: the parts of a letter, and adjective order", subVi: "Thư của Danny: các phần của một lá thư, và thứ tự tính từ",
      stop: img("letter"), page: 34,
      words: [
        w("a thank you letter", "thư cảm ơn", "letter", "Danny wrote a thank you letter to Joe.", "Danny viết thư cảm ơn Joe.", { tag: "letter" }),
        w("an invitation", "thư mời", "invitation", "I have sent you an invitation to my birthday party.", "Mình đã gửi bạn thiệp mời dự sinh nhật.", { tag: "letter" }),
        w("a letter of complaint", "thư phàn nàn", "complaint", "We write letters to complain, too.", "Chúng ta cũng viết thư để phàn nàn.", { tag: "letter" }),
        w("the address", "địa chỉ", "address", "We write the address at the top, on the right.", "Ta viết địa chỉ ở trên cùng, bên phải.", { tag: "letter" }),
        w("the date", "ngày tháng", "date", "We write the date under the address.", "Ta viết ngày tháng dưới địa chỉ.", { tag: "time" }),
        w("Best wishes", "Thân mến (lời chào cuối thư)", "best-wishes", "We finish a letter with “Best wishes” or “From.”", "Ta kết thư bằng “Best wishes” hoặc “From”.", { tag: "letter" }),
      ],
      letter: {
        title: "Danny’s letter", titleVi: "Thư của Danny", source: "Student Book page 34",
        image: img("garlic-demo"),
        address: ["3a / 4th Floor", "Fo Tan Road,", "Hong Kong", "Monday August 2nd"],
        parts: [
          { text: "Dear Joe", note: "Start with “Dear” and the name.", noteVi: "Mở đầu bằng “Dear” và tên người nhận." },
          { text: "Thank you so much for inviting me to the Gilroy Garlic Festival. It was so interesting to see all the different food. My favorite part of the festival was the cooking demonstration when we learned how to make garlic ice cream!", note: "Say why you are writing.", noteVi: "Nói lý do em viết thư." },
          { text: "I really enjoyed being in California. It was great to stay in that amazing, big, new hotel.", note: "Adjectives in order: opinion, size, age, color.", noteVi: "Thứ tự tính từ: ý kiến, kích cỡ, tuổi, màu sắc." },
          { text: "I have sent you a picture I took at the garlic festival so we always remember it!", note: "Say why you have sent something.", noteVi: "Nói vì sao em gửi kèm món quà." },
          { text: "Best wishes,\nDanny", note: "Finish with “Best wishes” or “From”.", noteVi: "Kết thư bằng “Best wishes” hoặc “From”." },
        ],
        /* exercise 4: Michelle's letter, in the right order */
        order: ["10 Spring Road, Chicago 60604", "Sunday July 10th", "Dear Alice,",
          "Thank you for inviting me to your town for the Fourth of July festival. It was great! My favorite part of the festival was the picnic.",
          "I also liked the fireworks. They were really amazing, huge, red fireworks.",
          "I have sent you an invitation to my birthday party next weekend. I hope you can come!", "From, Michelle"],
      },
      grammar: { kind: "talk", title: "Writing a letter", titleVi: "Viết một lá thư", steps: [
        { step: "Step 1 · Top · Đầu thư", title: "Address, date, Dear", titleVi: "Địa chỉ, ngày, lời chào", formula: "address → date → Dear + Joe",
          en: "Address and date on the right; then Dear + the name.", vi: "Địa chỉ và ngày ở bên phải; rồi Dear + tên.", image: img("address"),
          examples: [["Dear Joe,", "Joe thân mến,"]] },
        { step: "Step 2 · Why · Lý do", title: "Say thank you", titleVi: "Nói lời cảm ơn", formula: "Thank you + for + inviting me",
          en: "After Thank you for, add -ing.", vi: "Sau Thank you for, động từ thêm -ing.", image: img("letter"),
          examples: [["Thank you so much for inviting me to the festival.", "Cảm ơn bạn rất nhiều vì đã mời mình đến lễ hội."]] },
        { step: "Step 3 · Order · Thứ tự", title: "Two or more adjectives", titleVi: "Hai tính từ trở lên", formula: "opinion + size + age + color + noun",
          en: "Put them in this order: opinion, size, age, color.", vi: "Xếp theo thứ tự: ý kiến, kích cỡ, tuổi, màu sắc.", image: img("hotel"),
          examples: [["that amazing, big, new hotel", "khách sạn mới, to và tuyệt vời ấy"], ["amazing, huge, red fireworks", "pháo hoa đỏ, khổng lồ, tuyệt đẹp"]] },
        { step: "Step 4 · End · Kết thư", title: "Finish the letter", titleVi: "Kết thúc lá thư", formula: "I have sent you + a picture → Best wishes, + Danny",
          en: "Say what you sent, then Best wishes or From.", vi: "Nói em gửi gì, rồi Best wishes hoặc From.", image: img("best-wishes"),
          examples: [["I have sent you a picture.", "Mình đã gửi bạn một bức ảnh."], ["Best wishes, Danny", "Thân mến, Danny"]] },
      ], slides: [
        { step: 1, image: img("address"), top: "Start", build: [["[ask:Dear]", "thân mến"], ["[who:Joe],", "Joe"]], vi: "Joe thân mến," },
        { step: 1, top: "On the right", line: "[plain:the address]", line2: "[key:the date]", vi: "địa chỉ, rồi ngày tháng ở dưới" },
        { step: 2, image: img("letter"), top: "Thank you", build: [["[key:Thank you]", "cảm ơn bạn"], ["[ask:for]", "vì"], ["[be:inviting] [who:me].", "đã mời mình"]], vi: "Cảm ơn bạn vì đã mời mình." },
        { step: 2, bad: "Thank you for invite me.", line: "[key:Thank you] [ask:for] [be:inviting] [who:me].", vi: "Sau for, động từ thêm -ing." },
        { step: 3, image: img("hotel"), top: "Opinion, size, age", build: [["[key:amazing],", "tuyệt vời"], ["[ask:big],", "to"], ["[be:new]", "mới"], ["[plain:hotel]", "khách sạn"]], vi: "khách sạn mới, to và tuyệt vời" },
        { step: 3, image: img("fireworks"), top: "Opinion, size, color", line: "[key:amazing], [ask:huge], [who:red] [plain:fireworks]", vi: "pháo hoa đỏ, khổng lồ, tuyệt đẹp" },
        { step: 3, bad: "She had black, lovely, long hair.", line: "[who:She] [be:had] [key:lovely], [ask:long], [who:black] [plain:hair].", vi: "ý kiến → kích cỡ → màu sắc" },
        { step: 4, image: img("best-wishes"), top: "The end", line: "[key:Best wishes],", line2: "[who:Danny]", vi: "Thân mến, Danny" },
        { step: 3, ask: { q: "[plain:a] [who:red / old / beautiful] [plain:car]", a: "[plain:a] [key:beautiful], [be:old], [who:red] [plain:car]" }, vi: "Xếp lại cho đúng thứ tự.", aVi: "một chiếc xe màu đỏ, cũ, rất đẹp" },
        { step: 4, ask: { q: "[plain:From, Andy:] [ask:Start or End]?", a: "[key:End]." }, vi: "From, Andy ở đầu hay cuối thư?", aVi: "Ở cuối thư." },
      ] },
      oops: { wrong: "She had black, lovely, long hair.", right: "She had lovely, long, black hair.", tip: "Opinion, then size, then color.", tipVi: "Ý kiến, rồi kích cỡ, rồi màu sắc." },
    },

    /* ---------- Lesson 8 · Review and song (page 35) ---------- */
    {
      id: "8", title: "Time to celebrate!", titleVi: "Đến giờ ăn mừng!", sub: "The unit quiz and the song", subVi: "Câu đố ôn tập và bài hát",
      stop: img("song-street"), page: 35, cols: 4,
      words: [
        w("the street", "đường phố", "song-street", "People are out in the street.", "Mọi người đổ ra đường.", { tag: "place" }),
        w("a band", "ban nhạc", "band", "They’re dancing to traditional music and amazing bands.", "Họ nhảy theo nhạc truyền thống và những ban nhạc tuyệt vời.", { tag: "party" }),
        w("clap your hands", "vỗ tay", "clapping", "They’re laughing and dancing and clapping their hands.", "Họ cười, nhảy và vỗ tay.", { tag: "party" }),
        w("red, gold, and green", "đỏ, vàng kim và xanh lá", "colors", "Fireworks in pretty bright colors of red, gold, and green.", "Pháo hoa rực rỡ màu đỏ, vàng kim và xanh lá.", { tag: "party" }),
        w("cakes", "bánh ngọt", "cakes", "They’re buying delicious cakes to eat.", "Các bạn mua bánh ngọt ngon để ăn.", { tag: "food" }),
        w("treats", "món quà vặt", "treats", "Delicious cakes and original treats.", "Bánh ngon và những món quà vặt độc đáo.", { tag: "food" }),
        w("yawning", "ngáp", "yawning", "They’re smiling and yawning and saying good night.", "Họ mỉm cười, ngáp và chúc ngủ ngon.", { tag: "time" }),
        w("good night", "chúc ngủ ngon", "good-night", "Parents are holding their children tight and saying good night.", "Bố mẹ ôm chặt con và chúc ngủ ngon.", { tag: "time" }),
      ],
      song: {
        title: "Time to celebrate!", titleVi: "Đến giờ ăn mừng!", source: "Song, Student Book page 35 (track 31). Check the gaps with the recording in class.",
        lines: [
          { line: "People are out in the ___.", answer: "street", image: img("song-street") },
          { line: "To ___ music and amazing bands.", answer: "traditional", image: img("band") },
          { line: "To traditional music and ___ bands.", answer: "amazing", image: img("clapping") },
          { line: "In pretty ___ colors of red, gold, and green.", answer: "bright", image: img("colors") },
          { line: "___ cakes and original treats.", answer: "Delicious", image: img("cakes") },
          { line: "Delicious cakes and ___ treats.", answer: "original", image: img("treats") },
          { line: "The streets are ___ again.", answer: "deserted", image: img("deserted") },
          { line: "They’re smiling and yawning and saying ___.", answer: "good night", image: img("good-night") },
        ],
      },
      quiz: {
        title: "The unit quiz", titleVi: "Câu đố ôn tập",
        items: [
          ["(adj) tasting very good. What is the word?", "delicious"],
          ["What does Kate use to draw the pictures in the story?", "a ruler"],
          ["Make the word into an adjective: danger", "dangerous"],
          ["Correct the sentence: I’ve known Jon since three years.", "I’ve known Jon for three years."],
          ["Correct the sentence: I’ve been to Mexico last year.", "I went to Mexico last year."],
          ["Correct the sentence: Have you yet had dinner?", "Have you had dinner yet?"],
          ["Where does the Gilroy Garlic Festival take place?", "In Gilroy, California, in the U.S.A."],
          ["(noun) a vegetable in the onion family with a strong taste and smell. What is the word?", "garlic"],
          ["Start or End? “From, Andy”", "End"],
          ["Correct the sentence: She had black, lovely, long hair.", "She had lovely, long, black hair."],
        ],
      },
      grammar: { title: "Fix the sentence", titleVi: "Sửa câu", steps: [
        { step: "Step 1 · since or for", title: "since or for?", titleVi: "since hay for?", formula: "I’ve known Jon + for + three years",
          en: "three years is how long, so use for.", vi: "three years là khoảng thời gian → dùng for.", image: img("emma-friend"),
          examples: [["I’ve known Jon for three years.", "Mình quen Jon được ba năm."]] },
        { step: "Step 2 · Past or perfect", title: "A finished time → simple past", titleVi: "Có thời điểm → quá khứ đơn", formula: "I + went + to Mexico + last year",
          en: "last year needs the simple past.", vi: "last year đi với quá khứ đơn.", image: img("last-summer"),
          examples: [["I went to Mexico last year.", "Năm ngoái mình đã đến Mexico."], ["I’ve been to Mexico.", "Mình từng đến Mexico rồi."]] },
        { step: "Step 3 · yet", title: "yet goes at the end", titleVi: "yet đứng cuối câu", formula: "Have + you + had + dinner + yet?",
          en: "In questions, yet goes at the end.", vi: "Trong câu hỏi, yet đứng ở cuối.", image: img("cakes"),
          examples: [["Have you had dinner yet?", "Bạn ăn tối chưa?"]] },
        { step: "Step 4 · Adjective order", title: "opinion, size, color", titleVi: "ý kiến, kích cỡ, màu sắc", formula: "lovely + long + black + hair",
          en: "Opinion first, then size, then color.", vi: "Ý kiến trước, rồi kích cỡ, rồi màu sắc.", image: img("colors"),
          examples: [["She had lovely, long, black hair.", "Cô ấy có mái tóc đen dài rất đẹp."]] },
      ], slides: [
        { step: 1, bad: "I’ve known Jon since three years.", line: "[who:I|be:’ve] [key:known] [plain:Jon] [ask:for] [plain:three years].", vi: "Mình quen Jon được ba năm." },
        { step: 2, bad: "I’ve been to Mexico last year.", line: "[who:I] [key:went] [plain:to Mexico] [ask:last year].", vi: "Năm ngoái mình đã đến Mexico." },
        { step: 2, top: "No time word", line: "[who:I|be:’ve] [key:been] [plain:to Mexico].", vi: "Mình từng đến Mexico rồi." },
        { step: 3, bad: "Have you yet had dinner?", build: [["[be:Have]", "đã … chưa"], ["[who:you]", "bạn"], ["[key:had]", "ăn"], ["[plain:dinner]", "bữa tối"], ["[ask:yet]?", "chưa"]], vi: "Bạn ăn tối chưa?" },
        { step: 4, bad: "She had black, lovely, long hair.", build: [["[key:lovely],", "rất đẹp"], ["[ask:long],", "dài"], ["[who:black]", "đen"], ["[plain:hair]", "mái tóc"]], vi: "mái tóc đen dài rất đẹp" },
        { step: 1, ask: { q: "[who:We|be:’ve] [key:lived] [plain:here] [ask:since / for] [plain:2019].", a: "[who:We|be:’ve] [key:lived] [plain:here] [ask:since] [plain:2019]." }, vi: "since hay for?", aVi: "Chúng mình sống ở đây từ năm 2019." },
        { step: 3, ask: { q: "[be:Have] [who:you] [key:seen] [plain:the parade] [ask:yet / already]?", a: "[be:Have] [who:you] [key:seen] [plain:the parade] [ask:yet]?" }, vi: "yet hay already?", aVi: "Bạn xem diễu hành chưa?" },
      ] },
      oops: { wrong: "Have you yet had dinner?", right: "Have you had dinner yet?", tip: "yet goes at the end of a question.", tipVi: "yet đứng ở cuối câu hỏi." },
    },
  ];

  const collectIds = [["2", 0], ["2", 2], ["2", 3], ["2", 7], ["3", 1], ["3", 4], ["5", 0], ["5", 3], ["5", 4], ["6", 2], ["6", 4], ["8", 1]];
  const L = (id) => lessons.find((x) => x.id === id);

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "What does Kate draw?", passage: "Libby: But these aren’t sports! They’re buildings! Kate: I couldn’t draw sports. So, I used a ruler to draw buildings! It was easy! Kate: We’re going to paint famous buildings from around the world. This is the Empire State Building in New York and these towers are in Malaysia.", answer: "famous buildings", options: ["famous buildings", "sports", "food"], hint: "Look at her pictures." },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "What does Kate use to draw the buildings?", passage: "Libby: But these aren’t sports! They’re buildings! Kate: I couldn’t draw sports. So, I used a ruler to draw buildings! It was easy!", answer: "a ruler", options: ["a ruler", "a camera", "a computer"], hint: "Read Kate’s line in panel 3." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "What is the theme of the celebration?", passage: "Fin: Well done! These are all great ideas! Next week, we’ll paint the murals and have a celebration! Fin: The theme is … “Around the world!” Please bring some traditional food from around the world!", answer: "Around the world!", options: ["Around the world!", "The Future", "Sports"], hint: "Read what Fin says in panel 5." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "Who is late?", passage: "Fin: Right, you all have your ideas ready. Who wants to start? Libby: Where’s Kate? Has she done the pictures yet? Ed: I don’t know! She hasn’t told me! Libby: Oh no! We need Kate’s pictures. Tom: Look! Here she is!", answer: "Kate", options: ["Kate", "Libby", "Tom"], hint: "Where’s …?" },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "Does Ed know if the pictures are ready?", passage: "Fin: Right, you all have your ideas ready. Who wants to start? Libby: Where’s Kate? Has she done the pictures yet? Ed: I don’t know! She hasn’t told me!", answer: "No, he doesn’t.", options: ["No, he doesn’t.", "Yes, he does.", "No, she doesn’t."], hint: "Read what Ed says." },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "Why did Kate draw buildings?", passage: "Libby: But these aren’t sports! They’re buildings! Kate: I couldn’t draw sports. So, I used a ruler to draw buildings! It was easy!", answer: "She couldn’t draw sports.", options: ["She couldn’t draw sports.", "She didn’t like the club.", "She didn’t have a ruler."], hint: "Read what Kate says." },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What must everyone bring?", passage: "Fin: Well done! These are all great ideas! Next week, we’ll paint the murals and have a celebration! Fin: The theme is … “Around the world!” Please bring some traditional food from around the world!", answer: "traditional food", options: ["traditional food", "a ruler", "a costume"], hint: "Please bring …" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "Where are the twin towers in Kate’s picture?", passage: "Kate: We’re going to paint famous buildings from around the world. This is the Empire State Building in New York and these towers are in Malaysia.", answer: "in Malaysia", options: ["in Malaysia", "in New York", "in France"], hint: "Read Kate’s line." },
    { id: "l1-09", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "Has she done the pictures yet?", words: ["Has", "she", "done", "the", "pictures", "yet?"], hint: "Start with Has." },
    /* lesson 2 */
    { id: "l2-01", lesson: "2", mode: "mc", prompt: "These pancakes taste very good. They are ___.", answer: "delicious", options: ["delicious", "deserted", "awful"], image: "assets/img/delicious.webp", hint: "Tasting very good." },
    { id: "l2-02", lesson: "2", mode: "mc", prompt: "The music was ___. No one liked it.", answer: "awful", options: ["awful", "bright", "original"], image: "assets/img/awful.webp", hint: "Very bad." },
    { id: "l2-03", lesson: "2", mode: "mc", prompt: "The streets were ___ because of an important basketball game.", answer: "deserted", options: ["deserted", "bright", "delicious"], image: "assets/img/deserted.webp", hint: "Empty, with no one there." },
    { id: "l2-04", lesson: "2", mode: "mc", prompt: "I’ve never seen costumes like them. They’re really ___.", answer: "original", options: ["original", "traditional", "disgusting"], image: "assets/img/original.webp", hint: "New and different." },
    { id: "l2-05", lesson: "2", mode: "mc", prompt: "People wore clothes like these long ago. They are ___ clothes.", answer: "traditional", options: ["traditional", "deserted", "awful"], image: "assets/img/traditional.webp" },
    { id: "l2-06", lesson: "2", mode: "mc", prompt: "Fireworks can be ___, so be careful.", answer: "dangerous", options: ["dangerous", "danger", "dangerus"], image: "assets/img/dangerous.webp", hint: "danger + ous." },
    { id: "l2-07", lesson: "2", mode: "mc", prompt: "My mom was ___ when I broke the window.", answer: "furious", options: ["furious", "fury", "furyous"], image: "assets/img/furious.webp", hint: "Change -y to -i, then add -ous." },
    { id: "l2-08", lesson: "2", mode: "blank", prompt: "Everyone knows this singer. She’s very ___. (fame)", answer: "famous", accept: ["famous"] },
    { id: "l2-09", lesson: "2", mode: "blank", prompt: "My brother loves traveling to different places. He’s really ___. (adventure)", answer: "adventurous", accept: ["adventurous"], image: "assets/img/adventurous.webp", hint: "Drop the -e, add -ous." },
    { id: "l2-10", lesson: "2", mode: "blank", prompt: "Don’t eat that plant! It’s ___. (poison)", answer: "poisonous", accept: ["poisonous"] },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "I’ve been here ___ nine o’clock this morning.", answer: "since", options: ["since", "for", "yet"], image: "assets/img/reporter.webp", hint: "nine o’clock is a time." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "The festival has been going on ___ two days.", answer: "for", options: ["for", "since", "already"], image: "assets/img/crowd.webp", hint: "two days is how long." },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "I haven’t been to a festival like this ___.", answer: "before", options: ["before", "already", "just"], hint: "It goes at the end." },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "He hasn’t cleaned his room ___, so he can’t go out.", answer: "yet", options: ["yet", "already", "just"], hint: "A negative sentence." },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "I don’t want a sandwich, thank you. I’ve ___ had lunch.", answer: "just", options: ["just", "yet", "before"], image: "assets/img/pancakes.webp", hint: "A moment ago." },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "Have you tried any of the food ___?", answer: "yet", options: ["yet", "just", "already"], image: "assets/img/food-stall.webp", hint: "A question." },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "The fireworks are later tonight. The reporter hasn’t seen them ___.", answer: "yet", options: ["yet", "already", "just"], image: "assets/img/fireworks.webp" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "Where is the reporter?", answer: "at a festival", options: ["at a festival", "at school", "at home"], image: "assets/img/parade.webp", hint: "Look at the people in the streets." },
    { id: "l3-09", lesson: "3", mode: "blank", prompt: "She’s lived in France ___ four months.", answer: "for", accept: ["for"], image: "assets/img/emma-france.webp", hint: "four months is how long." },
    { id: "l3-10", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "The parade has already finished.", words: ["The", "parade", "has", "already", "finished."], image: "assets/img/parade.webp", hint: "already goes before finished." },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "I ___ to the festival yesterday. It was great!", answer: "went", options: ["went", "have gone", "go"], hint: "yesterday is a finished time." },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "I ___ to New York three times in my life.", answer: "have been", options: ["have been", "went", "go"], image: "assets/img/new-york.webp", hint: "No finished time: in my life." },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "We ___ Brazil last summer.", answer: "visited", options: ["visited", "have visited", "visit"], image: "assets/img/last-summer.webp", hint: "last summer is a finished time." },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "“Has Tim ever seen fireworks?” “___”", answer: "Yes, he has.", options: ["Yes, he has.", "Yes, he did.", "Yes, he saw."], image: "assets/img/fireworks.webp" },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "When did Ben go to a basketball game?", passage: "Ben went to a basketball game last Saturday. Jon went to New York three years ago. Fred went to a basketball game two weeks ago.", answer: "last Saturday", options: ["last Saturday", "two weeks ago", "three years ago"], hint: "Find Ben." },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "Where did Fred go last summer?", passage: "Fred has never seen fireworks. He went to a basketball game two weeks ago. He went to New York last summer.", answer: "New York", options: ["New York", "Brazil", "Chicago"], hint: "Find “last summer”." },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "Why does Professor need a costume?", passage: "Everyone has to wear a costume in the parade. This year, the theme is “The Future.”", answer: "Everyone in the parade wears one.", options: ["Everyone in the parade wears one.", "It is cold.", "Chip made it."], image: "assets/img/costume.webp" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "What is the theme of the parade this year?", answer: "The Future", options: ["The Future", "Around the world", "Sports"], image: "assets/img/future.webp", hint: "Read the first speech bubble." },
    { id: "l4-09", lesson: "4", mode: "blank", prompt: "I ___ my lunch at one o’clock. (have)", answer: "had", accept: ["had"], hint: "at one o’clock is a finished time." },
    { id: "l4-10", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "Has he ever been to New York?", words: ["Has", "he", "ever", "been", "to", "New", "York?"], image: "assets/img/new-york.webp", hint: "Start with Has." },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Which country is the Kimchi Festival in?", passage: "If you like food, you’ll love the Kimchi Festival. It takes place in October every year in Gwangju in Korea. It lasts for five days. Kimchi is a traditional dish made with onions, garlic, peppers and other vegetables. It is very spicy, but it can be sweet, too.", answer: "Korea", options: ["Korea", "China", "the U.S.A."], hint: "Gwangju." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "How long does the Kimchi Festival last?", passage: "If you like food, you’ll love the Kimchi Festival. It takes place in October every year in Gwangju in Korea. It lasts for five days. Kimchi is a traditional dish made with onions, garlic, peppers and other vegetables. It is very spicy, but it can be sweet, too.", answer: "five days", options: ["five days", "three days", "a weekend"], hint: "Read paragraph 1." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "When is the Gilroy Garlic Festival?", passage: "The Gilroy Garlic Festival is one of the largest food festivals in the U.S.A. It happens on the last weekend in July in Gilroy, California. People eat lots of things made with garlic, including garlic ice cream and garlic fries. There are also cooking demonstrations, music and dancing.", answer: "the last weekend in July", options: ["the last weekend in July", "October", "September"], hint: "Read paragraph 2." },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "What is the traditional food of the Moon Festival?", passage: "People celebrate the Moon Festival in different parts of Asia, including China. It takes place in September or October and lasts for three days. People celebrate the end of the summer harvest. The traditional food is moon cakes: round, sweet cakes with different fillings. People also carry lanterns and watch traditional dancing.", answer: "moon cakes", options: ["moon cakes", "kimchi", "garlic fries"], hint: "Read paragraph 3." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What is in kimchi?", passage: "If you like food, you’ll love the Kimchi Festival. It takes place in October every year in Gwangju in Korea. It lasts for five days. Kimchi is a traditional dish made with onions, garlic, peppers and other vegetables. It is very spicy, but it can be sweet, too.", answer: "onions, garlic and peppers", options: ["onions, garlic and peppers", "ice cream and chocolate", "fish and rice"], hint: "made with …" },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "When does the Moon Festival take place?", passage: "People celebrate the Moon Festival in different parts of Asia, including China. It takes place in September or October and lasts for three days. People celebrate the end of the summer harvest. The traditional food is moon cakes: round, sweet cakes with different fillings. People also carry lanterns and watch traditional dancing.", answer: "in September or October", options: ["in September or October", "in July", "in May"], hint: "Read the second sentence." },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What can you watch at the garlic festival?", passage: "The Gilroy Garlic Festival is one of the largest food festivals in the U.S.A. It happens on the last weekend in July in Gilroy, California. People eat lots of things made with garlic, including garlic ice cream and garlic fries. There are also cooking demonstrations, music and dancing.", answer: "cooking demonstrations", options: ["cooking demonstrations", "a horse race", "a basketball game"], hint: "Read the last sentence." },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "What do people carry at the Moon Festival?", passage: "People celebrate the Moon Festival in different parts of Asia, including China. It takes place in September or October and lasts for three days. People celebrate the end of the summer harvest. The traditional food is moon cakes: round, sweet cakes with different fillings. People also carry lanterns and watch traditional dancing.", answer: "lanterns", options: ["lanterns", "flags", "umbrellas"], hint: "Read the last sentence." },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "Moon cakes can have ice cream, chocolate or red-bean paste ___.", answer: "fillings", options: ["fillings", "harvests", "competitions"], hint: "What is inside the cake." },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "My dad likes really hot and ___ food.", answer: "spicy", options: ["spicy", "sweet", "deserted"], image: "assets/img/spicy.webp", hint: "Hot food." },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "I love ___ things like chocolate and ice cream.", answer: "sweet", options: ["sweet", "spicy", "garlic"], image: "assets/img/sweet.webp", hint: "Like sugar." },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "Our science teacher gives us a ___ when we do experiments.", answer: "demonstration", options: ["demonstration", "filling", "harvest"], image: "assets/img/demonstration.webp", hint: "The teacher shows how." },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "The exam doesn’t ___ long. It’s only an hour.", answer: "last", options: ["last", "celebrate", "harvest"], image: "assets/img/last.webp", hint: "Go on for a time." },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "I always ___ my birthday with a party.", answer: "celebrate", options: ["celebrate", "last", "fill"], image: "assets/img/celebrate.webp", hint: "Have a party for it." },
    { id: "l6-06", lesson: "6", mode: "blank", prompt: "In the fall, farmers pick their fruit and vegetables. It’s ___ time. (mùa thu hoạch)", answer: "harvest", image: "assets/img/harvest.webp", accept: ["harvest"] },
    { id: "l6-07", lesson: "6", mode: "blank", prompt: "What’s in your sandwich? My favorite ___ is strawberry jelly. (nhân bánh)", answer: "filling", image: "assets/img/filling.webp", accept: ["filling"] },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "What do people do at this festival?", answer: "They ride horses in the streets.", options: ["They ride horses in the streets.", "They carry lanterns.", "They eat kimchi."], image: "assets/img/rice-festival.webp" },
    { id: "l6-09", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "I’d like to go to China.", words: ["I’d", "like", "to", "go", "to", "China."], image: "assets/img/moon-cakes.webp", hint: "Start with I’d." },
    /* lesson 7 */
    { id: "l7-01", lesson: "7", mode: "mc", prompt: "What type of letter is it?", passage: "Thank you so much for inviting me to the Gilroy Garlic Festival. It was so interesting to see all the different food. My favorite part of the festival was the cooking demonstration when we learned how to make garlic ice cream!", answer: "a thank you letter", options: ["a thank you letter", "an invitation", "a letter of complaint"], hint: "Read the first two words." },
    { id: "l7-02", lesson: "7", mode: "mc", prompt: "What festival did Danny go to?", passage: "Thank you so much for inviting me to the Gilroy Garlic Festival. It was so interesting to see all the different food. My favorite part of the festival was the cooking demonstration when we learned how to make garlic ice cream!", answer: "the Gilroy Garlic Festival", options: ["the Gilroy Garlic Festival", "the Kimchi Festival", "the Moon Festival"], hint: "Read the first line." },
    { id: "l7-03", lesson: "7", mode: "mc", prompt: "What was Danny’s favorite part of the festival?", passage: "Thank you so much for inviting me to the Gilroy Garlic Festival. It was so interesting to see all the different food. My favorite part of the festival was the cooking demonstration when we learned how to make garlic ice cream!", answer: "the cooking demonstration", options: ["the cooking demonstration", "the fireworks", "the picnic"], hint: "He learned how to make garlic ice cream." },
    { id: "l7-04", lesson: "7", mode: "mc", prompt: "Where do we write the address?", answer: "at the top, on the right", options: ["at the top, on the right", "at the bottom", "after Dear"], image: "assets/img/address.webp", hint: "Look at Danny’s letter." },
    { id: "l7-05", lesson: "7", mode: "mc", prompt: "How do we finish a letter?", answer: "Best wishes,", options: ["Best wishes,", "Dear,", "Thank you for"], image: "assets/img/best-wishes.webp", hint: "Or “From,”." },
    { id: "l7-06", lesson: "7", mode: "mc", prompt: "Which is right?", answer: "that amazing, big, new hotel", options: ["that amazing, big, new hotel", "that new, big, amazing hotel", "that big, amazing, new hotel"], image: "assets/img/hotel.webp", hint: "opinion, size, age" },
    { id: "l7-07", lesson: "7", mode: "mc", prompt: "Which is right?", answer: "amazing, huge, red fireworks", options: ["amazing, huge, red fireworks", "red, huge, amazing fireworks", "huge, red, amazing fireworks"], image: "assets/img/fireworks.webp", hint: "opinion, size, color" },
    { id: "l7-08", lesson: "7", mode: "mc", prompt: "Where does the date go?", answer: "under the address", options: ["under the address", "next to “Best wishes”", "at the bottom"], image: "assets/img/date.webp" },
    { id: "l7-09", lesson: "7", mode: "blank", prompt: "Thank you so much for ___ me to the festival. (invite)", answer: "inviting", accept: ["inviting"], hint: "After for, add -ing." },
    /* lesson 8 */
    { id: "l8-01", lesson: "8", mode: "mc", prompt: "These cakes taste very good. They’re ___!", answer: "delicious", options: ["delicious", "deserted", "awful"], image: "assets/img/cakes.webp" },
    { id: "l8-02", lesson: "8", mode: "mc", prompt: "Which sentence is right?", answer: "I’ve known Jon for three years.", options: ["I’ve known Jon for three years.", "I’ve known Jon since three years.", "I know Jon since three years."], hint: "three years is how long." },
    { id: "l8-03", lesson: "8", mode: "mc", prompt: "Which sentence is right?", answer: "I went to Mexico last year.", options: ["I went to Mexico last year.", "I’ve been to Mexico last year.", "I’ve gone to Mexico last year."], hint: "last year is a finished time." },
    { id: "l8-04", lesson: "8", mode: "mc", prompt: "Which sentence is right?", answer: "Have you had dinner yet?", options: ["Have you had dinner yet?", "Have you yet had dinner?", "Have yet you had dinner?"], hint: "yet at the end." },
    { id: "l8-05", lesson: "8", mode: "mc", prompt: "Where does the Gilroy Garlic Festival take place?", passage: "The Gilroy Garlic Festival is one of the largest food festivals in the U.S.A. It happens on the last weekend in July in Gilroy, California. People eat lots of things made with garlic, including garlic ice cream and garlic fries. There are also cooking demonstrations, music and dancing.", answer: "in California, in the U.S.A.", options: ["in California, in the U.S.A.", "in Korea", "in China"], hint: "Gilroy, California." },
    { id: "l8-06", lesson: "8", mode: "mc", prompt: "Where does “From, Andy” go in a letter?", answer: "at the end", options: ["at the end", "at the start"], image: "assets/img/best-wishes.webp" },
    { id: "l8-07", lesson: "8", mode: "blank", prompt: "Red, gold and green are ___ colors. (rực rỡ)", answer: "bright", image: "assets/img/colors.webp", accept: ["bright"] },
    { id: "l8-08", lesson: "8", mode: "blank", prompt: "Everyone has gone home. The streets are ___. (vắng vẻ)", answer: "deserted", image: "assets/img/deserted.webp", accept: ["deserted"] },
    { id: "l8-09", lesson: "8", mode: "mc", prompt: "What colors are the fireworks?", passage: "Fireworks are up in the sky, in pretty bright colors of red, gold, and green.", answer: "red, gold and green", options: ["red, gold and green", "only red", "blue and white"] },
    { id: "l8-10", lesson: "8", mode: "scramble", prompt: "Put the words in order.", answer: "She had lovely, long, black hair.", words: ["She", "had", "lovely,", "long,", "black", "hair."], hint: "opinion, size, color" },
    /* mixed */
    { id: "mx-01", lesson: "mix", mode: "mc", prompt: "Which word means “very good”?", answer: "amazing", options: ["amazing", "awful", "disgusting"], image: "assets/img/amazing.webp", hint: "Lesson 2." },
    { id: "mx-02", lesson: "mix", mode: "mc", prompt: "I’ve lived here ___ 2019.", answer: "since", options: ["since", "for", "yet"], hint: "2019 is a point in time." },
    { id: "mx-03", lesson: "mix", mode: "mc", prompt: "When did you see the parade? I ___ it last Saturday.", answer: "saw", options: ["saw", "have seen", "see"], image: "assets/img/parade.webp", hint: "last Saturday is finished." },
    { id: "mx-04", lesson: "mix", mode: "mc", prompt: "What is on Kate’s mural?", passage: "Kate: We’re going to paint famous buildings from around the world. This is the Empire State Building in New York and these towers are in Malaysia.", answer: "famous buildings", options: ["famous buildings", "sports", "food"], hint: "Read the first sentence." },
    { id: "mx-05", lesson: "mix", mode: "mc", prompt: "What cakes do people eat at the Moon Festival?", answer: "moon cakes", options: ["moon cakes", "pancakes", "cupcakes"], image: "assets/img/moon-cakes.webp" },
    { id: "mx-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "Have you ever been to a festival?", words: ["Have", "you", "ever", "been", "to", "a", "festival?"], image: "assets/img/crowd.webp", hint: "Start with Have." },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff6-unit3-lantern-street", title: "Festival Lantern Street", titleWords: ["Festival", "Lantern", "Street"], course: "Family and Friends 6 · Unit 3", home: "../../Family-and-Friends.html#book-6" },
    design: {
      concept: "a night festival street from the club’s “Around the world!” celebration: the child walks under the lanterns from stall to stall, one stall per lesson",
      navigation: "a string of paper lanterns hung across the top, one per lesson, glowing brighter as its words are heard; then the lantern street, the question stall and the games",
      signature: "word posters pasted on the mural wall; grammar on festival programme boards; the big review lights a street of lanterns one by one and ends in one burst of fireworks",
      fonts: ["Calistoga", "Lexend", "Sriracha"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["paper lanterns", "pasted posters", "festival programme boards", "fireworks"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A night festival street with strings of glowing paper lanterns, food stalls and a mural of famous buildings, with the four friends eating festival food",
      line: "Walk under the lanterns, visit eight stalls and light up the festival.", lineVi: "Đi dưới những chiếc đèn lồng, ghé tám quầy và thắp sáng lễ hội.", start: "Go to stall 1", focus: "50% 40%" },
    guide: { name: "Kate", image: img("kate"), alt: "Kate holding a paper lantern and a paintbrush",
      hello: "Hi, I’m Kate! I couldn’t draw sports, so I drew buildings. Now help me light every lantern on the street!", helloVi: "Chào, mình là Kate! Mình không vẽ được thể thao nên mình vẽ các tòa nhà. Giờ giúp mình thắp sáng mọi đèn lồng trên phố nhé!" },
    lessons,
    final: {
      intro: "Twelve lanterns hang over the street, still dark. Answer a question to light each one, then watch the fireworks.",
      introVi: "Mười hai chiếc đèn lồng còn tối trên phố. Trả lời đúng để thắp từng chiếc, rồi xem pháo hoa.",
      summary: [
        { lesson: "The mural plan", lessonVi: "Kế hoạch vẽ tranh tường", cue: "Has she done the pictures yet?", cueVi: "Bạn ấy vẽ xong tranh chưa?", reply: "Look! Here she is!", replyVi: "Nhìn kìa! Bạn ấy đây rồi!", key: "Has … yet? · going to", keyVi: "Has … yet? · going to (kế hoạch)" },
        { lesson: "Festival words", lessonVi: "Từ vựng lễ hội", cue: "What was the food like?", cueVi: "Món ăn thế nào?", reply: "It was delicious!", replyVi: "Ngon lắm!", key: "noun + -ous → adjective", keyVi: "danh từ + -ous → tính từ" },
        { lesson: "Live from the festival", lessonVi: "Tường thuật từ lễ hội", cue: "How long have you been here?", cueVi: "Bạn ở đây bao lâu rồi?", reply: "I’ve been here since nine o’clock.", replyVi: "Mình ở đây từ chín giờ.", key: "since + time · for + how long", keyVi: "since + mốc · for + khoảng thời gian" },
        { lesson: "The future parade", lessonVi: "Cuộc diễu hành tương lai", cue: "Has he ever seen fireworks?", cueVi: "Cậu ấy từng xem pháo hoa chưa?", reply: "Yes, he has. He saw them two months ago.", replyVi: "Rồi. Cậu ấy xem hai tháng trước.", key: "ever → has · when → saw", keyVi: "ever → hiện tại hoàn thành · when → quá khứ đơn" },
        { lesson: "Top food festivals", lessonVi: "Lễ hội ẩm thực hàng đầu", cue: "When does it take place?", cueVi: "Lễ hội diễn ra khi nào?", reply: "It takes place in October. It lasts for five days.", replyVi: "Vào tháng Mười. Kéo dài năm ngày.", key: "takes place in · lasts for", keyVi: "takes place in · lasts for" },
        { lesson: "Festival food words", lessonVi: "Từ vựng món ăn lễ hội", cue: "Which festival would you like to go to?", cueVi: "Bạn muốn đi lễ hội nào?", reply: "I’d like to go to China. I’d like to eat the moon cakes.", replyVi: "Mình muốn đến Trung Quốc và ăn bánh trung thu.", key: "I’d like to + verb", keyVi: "I’d like to + động từ" },
        { lesson: "A thank you letter", lessonVi: "Thư cảm ơn", cue: "How do you start a letter?", cueVi: "Mở đầu thư thế nào?", reply: "Dear Joe, thank you so much for inviting me.", replyVi: "Joe thân mến, cảm ơn bạn đã mời mình.", key: "opinion, size, age, color", keyVi: "ý kiến, kích cỡ, tuổi, màu sắc" },
        { lesson: "Time to celebrate!", lessonVi: "Đến giờ ăn mừng!", cue: "Have you had dinner yet?", cueVi: "Bạn ăn tối chưa?", reply: "Yes, I have. I had it at six o’clock.", replyVi: "Rồi. Mình ăn lúc sáu giờ.", key: "yet at the end", keyVi: "yet ở cuối câu" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "lantern",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} lanterns lit", boardVi: "Đã thắp {n}/{total} đèn lồng",
      got: "A lantern is lit: {word}!", gotVi: "Đã thắp đèn lồng: {vi}!",
      all: "Every lantern is lit! Fireworks!", allVi: "Mọi đèn lồng đều sáng! Bắn pháo hoa nào!",
      some: "Keep going: more lanterns to light.", someVi: "Tiếp tục nào: còn đèn lồng chưa thắp.",
      again: "Light the street again", againVi: "Thắp lại từ đầu",
      how: "Answer the question. A right answer lights the next lantern.",
      finish: "The whole street is glowing!", cheerAll: "Festival star!", cheerSome: "Nice glow!",
    },
    questions: QUESTIONS,
  };
})();
