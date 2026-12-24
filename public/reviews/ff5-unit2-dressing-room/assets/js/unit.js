/* The Dressing Room, Family and Friends 5 Unit 2 “It’s show time!” (Student Book pages 18–25).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/stage.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Note: the Student Book text this page was built from is a rough scan. The story on page 18 could not be read,
   so Lesson 1 tells a short story of our own around the unit's theme and grammar; check it against the book. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras (tag = the card's colour) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#46101f", accent1: "#f2b134", accent2: "#1c6e73", accent3: "#f08a6c", accent4: "#6b2e8a", paper: "#fbf3ea", ink: "#1d1420" };

  /* ---------- Lesson 1 story (our own retelling: the book's page 18 was unreadable in the scan) ---------- */
  const story = {
    title: "Getting ready for the show", titleVi: "Chuẩn bị cho buổi diễn", right: ["Kate", "Libby"],
    panels: [
      { image: img("story-1"), alt: "Fin holds a clipboard in the school hall; Ed looks worried and holds a script", lines: [
        ["Fin", "Our play is tonight! Have you all learned your lines?", "Vở kịch diễn tối nay rồi! Các em đã thuộc lời thoại hết chưa?"],
        ["Ed", "I haven’t learned my lines yet!", "Em vẫn chưa thuộc lời thoại!"]] },
      { image: img("story-2"), alt: "Libby holds up a finished costume on a hanger; Kate claps", lines: [
        ["Kate", "Have you finished the costumes, Libby?", "Libby ơi, bạn may xong trang phục chưa?"],
        ["Libby", "Yes! I’ve just finished them.", "Rồi! Mình vừa may xong."]] },
      { image: img("story-3"), alt: "Ed reads his script in front of a mirror with lights; Kate helps him", lines: [
        ["Ed", "Where’s my script?", "Kịch bản của mình đâu rồi?"],
        ["Kate", "It’s here. Let’s read your lines together.", "Đây này. Mình cùng đọc lời thoại của bạn nhé."]] },
      { image: img("story-4"), alt: "Fin peeks through the red curtain at a full hall", lines: [
        ["Fin", "The audience is here. It’s show time!", "Khán giả đến rồi. Đến giờ biểu diễn!"],
        ["Ed", "I’m nervous, but I’m excited, too.", "Em hồi hộp, nhưng em cũng háo hức nữa."]] },
      { image: img("story-5"), alt: "On stage, Ed stops and looks lost; Kate whispers to him from behind a tree on the set", lines: [
        ["Kate", "Psst, Ed! Your line is “Where is the diamond?”", "Suỵt, Ed! Câu của bạn là “Viên kim cương ở đâu?”"],
        ["Ed", "Where is the diamond?", "Viên kim cương ở đâu?"]] },
      { image: img("story-6"), alt: "The friends bow on stage while the audience claps", lines: [
        ["Ed", "That was amazing! I’ve never been in a play before.", "Tuyệt quá! Trước đây mình chưa từng diễn kịch."],
        ["Libby", "Well done, Ed! You were great!", "Giỏi lắm, Ed! Bạn diễn hay lắm!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Story (page 18) ---------- */
    {
      id: "1", title: "Getting ready for the show", titleVi: "Chuẩn bị cho buổi diễn", sub: "The club’s play is tonight, and Ed hasn’t learned his lines yet!", subVi: "Tối nay câu lạc bộ diễn kịch, mà Ed vẫn chưa thuộc lời thoại!",
      stop: img("story-4"), page: 18,
      words: [
        w("Have you learned your lines?", "Em thuộc lời thoại chưa?", "story-1", "Our play is tonight! Have you all learned your lines?", "Tối nay diễn rồi! Các em thuộc lời thoại chưa?", { scene: true, tag: "talk" }),
        w("I haven’t … yet.", "Mình vẫn chưa …", "story-1", "I haven’t learned my lines yet!", "Mình vẫn chưa thuộc lời thoại!", { scene: true, tag: "talk", say: "I haven’t learned my lines yet!" }),
        w("I’ve just finished them.", "Mình vừa làm xong.", "story-2", "Yes! I’ve just finished them.", "Rồi! Mình vừa may xong.", { scene: true, tag: "talk" }),
        w("It’s show time!", "Đến giờ biểu diễn!", "story-4", "The audience is here. It’s show time!", "Khán giả đến rồi. Đến giờ biểu diễn!", { scene: true, tag: "stage" }),
        w("I’m nervous.", "Mình hồi hộp.", "story-4", "I’m nervous, but I’m excited, too.", "Mình hồi hộp, nhưng cũng háo hức.", { scene: true, tag: "feel" }),
        w("I’ve never been in a play before.", "Trước đây mình chưa từng diễn kịch.", "story-6", "That was amazing! I’ve never been in a play before.", "Tuyệt quá! Trước đây mình chưa từng diễn kịch.", { scene: true, tag: "feel" }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Done? · Xong chưa?", title: "Ask if something is done", titleVi: "Hỏi việc đã xong chưa", formula: "Have + you + done + it?",
          en: "Ask with Have you … ?", vi: "Hỏi bằng Have you … ?", image: img("story-1"),
          examples: [["Have you learned your lines?", "Em thuộc lời thoại chưa?"], ["Have you finished the costumes?", "Bạn may xong trang phục chưa?"]] },
        { step: "Step 2 · Not yet · Chưa", title: "Say it isn’t done", titleVi: "Nói việc chưa xong", formula: "I + haven’t + done + it + yet",
          en: "Say haven’t … yet.", vi: "Nói haven’t … yet (chưa).", image: img("story-3"),
          examples: [["I haven’t learned my lines yet!", "Mình vẫn chưa thuộc lời thoại!"]] },
        { step: "Step 3 · Just · Vừa", title: "Say it is done now", titleVi: "Nói việc vừa xong", formula: "I’ve + just + done + it",
          en: "Use just for a moment ago.", vi: "Dùng just: vừa mới làm xong.", image: img("story-2"),
          examples: [["Yes! I’ve just finished them.", "Rồi! Mình vừa may xong."]] },
        { step: "Step 4 · Feelings · Cảm xúc", title: "Say how you feel", titleVi: "Nói cảm xúc", formula: "I’m + nervous, + but + I’m + excited",
          en: "Use but for two different feelings.", vi: "Dùng but để nối hai cảm xúc khác nhau.", image: img("story-4"),
          examples: [["I’m nervous, but I’m excited, too.", "Mình hồi hộp, nhưng cũng háo hức."], ["It’s show time!", "Đến giờ biểu diễn!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Done?", build: [["[be:Have]", "đã … chưa"], ["[who:you]", "em"], ["[key:learned]", "học thuộc"], ["[plain:your lines]?", "lời thoại"]], vi: "Em thuộc lời thoại chưa?" },
        { step: 1, image: img("story-2"), top: "Ask Libby", line: "[be:Have] [who:you] [key:finished] [plain:the costumes]?", vi: "Bạn may xong trang phục chưa?" },
        { step: 2, image: img("story-1"), top: "Not yet", build: [["[who:I]", "mình"], ["[be:haven’t]", "chưa"], ["[key:learned]", "thuộc"], ["[plain:my lines]", "lời thoại"], ["[ask:yet]!", "(vẫn chưa)"]], vi: "Mình vẫn chưa thuộc lời thoại!" },
        { step: 3, image: img("story-2"), top: "Just now", build: [["[who:I|be:’ve]", "mình đã"], ["[ask:just]", "vừa"], ["[key:finished]", "làm xong"], ["[plain:them].", "chúng"]], vi: "Mình vừa may xong." },
        { step: 4, image: img("story-4"), top: "Two feelings", line: "[who:I|be:’m] [key:nervous], [plain:but] [who:I|be:’m] [key:excited].", vi: "Mình hồi hộp, nhưng cũng háo hức." },
        { step: 4, image: img("story-4"), top: "Curtain up!", line: "[who:It|be:’s] [key:show time]!", vi: "Đến giờ biểu diễn!" },
        { step: 1, image: img("story-3"), ask: { q: "[be:Has] [who:Ed] [key:learned] [plain:his lines]?", a: "[plain:No,] [who:he] [be:hasn’t]. [plain:Not] [ask:yet]!" }, vi: "Ed thuộc lời thoại chưa?", aVi: "Chưa. Cậu ấy vẫn chưa thuộc!" },
        { step: 3, image: img("story-2"), ask: { q: "[be:Has] [who:Libby] [key:finished] [plain:the costumes]?", a: "[plain:Yes!] [who:She|be:’s] [ask:just] [key:finished] [plain:them]." }, vi: "Libby may xong trang phục chưa?", aVi: "Rồi! Bạn ấy vừa may xong." },
      ] },
      story,
      oops: { wrong: "I haven’t yet learned my lines.", right: "I haven’t learned my lines yet.", tip: "yet goes at the end of the sentence.", tipVi: "yet đứng ở cuối câu." },
    },

    /* ---------- Lesson 2 · Words and silent letters (page 19) ---------- */
    {
      id: "2", title: "Backstage words", titleVi: "Từ vựng hậu trường", sub: "Eight theater words, and letters we don’t say", subVi: "Tám từ về sân khấu, và những chữ cái không đọc",
      stop: img("stage"), page: 19, cols: 4,
      words: [
        w("a play", "vở kịch", "play", "Our class is putting on a play.", "Lớp mình đang dựng một vở kịch.", { tag: "stage" }),
        w("the stage", "sân khấu", "stage", "The actors are on the stage.", "Các diễn viên đang ở trên sân khấu.", { tag: "stage" }),
        w("the audience", "khán giả", "audience", "The audience sat up very straight.", "Khán giả ngồi thẳng lưng.", { tag: "people" }),
        w("a costume", "trang phục biểu diễn", "costume", "Libby has made a costume for the play.", "Libby đã may một bộ trang phục cho vở kịch.", { tag: "things" }),
        w("the script", "kịch bản", "script", "You have to learn the script before the show.", "Em phải học kịch bản trước buổi diễn.", { tag: "things" }),
        w("the set", "cảnh trí sân khấu", "set", "Ed has built the set: a house and a tree.", "Ed đã dựng cảnh trí: một ngôi nhà và một cái cây.", { tag: "stage" }),
        w("lines", "lời thoại", "lines", "Kate knows all her lines.", "Kate thuộc hết lời thoại của mình.", { tag: "things" }),
        w("the stage lights", "đèn sân khấu", "stage-lights", "The stage lights are so bright!", "Đèn sân khấu sáng quá!", { tag: "stage" }),
      ],
      phonics: {
        title: "Silent letters", titleVi: "Chữ cái câm (không đọc)",
        note: "Some words have letters we don’t say. Tap a word to hear it.", noteVi: "Có những từ có chữ cái mà ta không đọc. Chạm vào từ để nghe.",
        book: ["I already knew my words!", "The audience sat up very straight."],
        bookVi: ["Mình đã thuộc lời thoại rồi!", "Khán giả ngồi thẳng lưng."],
        words: [["knew", "k", "đã biết", "knew"], ["straight", "gh", "thẳng", "straight"], ["write", "w", "viết", "write"], ["climb", "b", "leo", "climb"], ["listen", "t", "nghe", "listen"], ["half", "l", "một nửa", "half"]],
      },
      grammar: { title: "Letters we don’t say", titleVi: "Những chữ cái không đọc", steps: [
        { step: "Step 1 · kn · wr", title: "Silent k and w", titleVi: "Chữ k và w câm", formula: "kn → n · wr → r",
          arrows: [["knew", "(k)new", "Chữ k đứng trước n không đọc."], ["write", "(w)rite", "Chữ w đứng trước r không đọc."]],
          en: "Don’t say the k in kn, or the w in wr.", vi: "Không đọc k trong kn, không đọc w trong wr.", image: img("script"),
          examples: [["I already knew my words!", "Mình đã thuộc lời thoại rồi!"], ["Write your name on the script.", "Viết tên em lên kịch bản."]] },
        { step: "Step 2 · gh", title: "Silent gh", titleVi: "Chữ gh câm", formula: "straight · night · bright",
          arrows: [["straight", "strai(gh)t", "gh đứng trước t không đọc."], ["bright", "bri(gh)t", "Đọc giống “brait”."]],
          en: "In -ght words, we don’t say gh.", vi: "Trong các từ có -ght, không đọc gh.", image: img("audience"),
          examples: [["The audience sat up very straight.", "Khán giả ngồi thẳng lưng."], ["The stage lights are so bright!", "Đèn sân khấu sáng quá!"]] },
        { step: "Step 3 · b · t · l", title: "More silent letters", titleVi: "Thêm chữ câm", formula: "climb · listen · half",
          arrows: [["climb", "clim(b)", "b sau m ở cuối từ không đọc."], ["listen", "lis(t)en", "t trong -sten không đọc."], ["half", "ha(l)f", "l trong half không đọc."]],
          en: "Look for the letter you can’t hear.", vi: "Tìm chữ cái mà em không nghe thấy.", image: img("set"),
          examples: [["Ed can climb the tree on the set.", "Ed có thể leo lên cái cây trên sân khấu."], ["Listen to the audience!", "Nghe khán giả kìa!"]] },
        { step: "Step 4 · Theater words · Từ sân khấu", title: "Use the new words", titleVi: "Dùng từ mới", formula: "The + actors + are on + the stage",
          arrows: [["stage", "on the stage", "Đứng trên sân khấu → on the stage."], ["lines", "learn your lines", "Học lời thoại → learn your lines."]],
          en: "Use the words in a sentence.", vi: "Dùng từ mới trong câu.", image: img("stage"),
          examples: [["The actors are on the stage.", "Các diễn viên đang ở trên sân khấu."], ["Kate knows all her lines.", "Kate thuộc hết lời thoại."]] },
      ], slides: [
        { step: 1, top: "Silent k", pair: ["knew", "(k)new"], vi: "Không đọc chữ k.", say: "knew. knew." },
        { step: 1, top: "Silent w", pair: ["write", "(w)rite"], vi: "Không đọc chữ w.", say: "write. write." },
        { step: 1, image: img("script"), top: "In a sentence", line: "[who:I] [ask:already] [key:knew] [plain:my words]!", vi: "Mình đã thuộc lời thoại rồi!" },
        { step: 2, top: "Silent gh", pair: ["straight", "strai(gh)t"], vi: "Không đọc gh.", say: "straight. straight." },
        { step: 2, image: img("audience"), build: [["[who:The audience]", "khán giả"], ["[be:sat up]", "ngồi"], ["[plain:very]", "rất"], ["[key:straight].", "thẳng"]], vi: "Khán giả ngồi thẳng lưng." },
        { step: 2, image: img("stage-lights"), line: "[who:The stage lights] [be:are] [plain:so] [key:bright]!", vi: "Đèn sân khấu sáng quá!" },
        { step: 3, top: "b, t, l", line: "[key:clim|plain:b] [key:lis|plain:t|key:en] [key:ha|plain:l|key:f]", vi: "climb · listen · half: chữ màu nhạt không đọc" },
        { step: 3, image: img("set"), line: "[who:Ed] [be:can] [key:climb] [plain:the tree].", vi: "Ed có thể leo lên cái cây." },
        { step: 4, image: img("stage"), build: [["[who:The actors]", "các diễn viên"], ["[be:are]", "đang"], ["[key:on the stage].", "trên sân khấu"]], vi: "Các diễn viên đang ở trên sân khấu." },
        { step: 4, image: img("lines"), line: "[who:Kate] [be:knows] [plain:all her] [key:lines].", vi: "Kate thuộc hết lời thoại." },
        { step: 2, image: img("audience"), ask: { q: "[plain:straight]: [ask:which letters] [be:are] [key:silent]?", a: "[key:g] [plain:and] [key:h]." }, vi: "straight có chữ nào câm?", aVi: "Chữ g và h." },
        { step: 4, image: img("costume"), ask: { q: "[ask:What] [be:do] [who:actors] [key:wear]?", a: "[who:They] [be:wear] [key:costumes]." }, vi: "Diễn viên mặc gì?", aVi: "Họ mặc trang phục biểu diễn." },
      ] },
      oops: { wrong: "I knew my lines. (say: k-new)", right: "I knew my lines.", tip: "Say knew like new: the k is silent.", tipVi: "Đọc knew giống new: chữ k không đọc." },
    },

    /* ---------- Lesson 3 · Simple past and present perfect (page 20) ---------- */
    {
      id: "3", title: "Then or ever?", titleVi: "Lúc đó hay từng?", sub: "Simple past and present perfect", subVi: "Quá khứ đơn và hiện tại hoàn thành",
      stop: img("museum"), page: 20,
      words: [
        w("visit a museum", "tham quan bảo tàng", "museum", "I visited the museum three days ago.", "Mình đã tham quan bảo tàng ba ngày trước.", { tag: "time" }),
        w("live in a house", "sống trong một ngôi nhà", "house", "I’ve lived in this house for four years.", "Mình đã sống trong ngôi nhà này được bốn năm.", { tag: "time" }),
        w("be in a play", "tham gia một vở kịch", "be-in-play", "Have you ever been in a play?", "Bạn đã từng diễn kịch chưa?", { tag: "stage" }),
        w("make a costume", "may trang phục", "make-costume", "I made a costume last weekend.", "Cuối tuần trước mình đã may một bộ trang phục.", { tag: "things" }),
        w("paint the set", "vẽ cảnh trí", "paint-set", "We painted the set yesterday.", "Hôm qua chúng mình đã vẽ cảnh trí.", { tag: "stage" }),
        w("watch a show", "xem một buổi diễn", "watch-show", "I’ve watched this show twice.", "Mình đã xem buổi diễn này hai lần.", { tag: "people" }),
      ],
      grammar: { title: "Simple past or present perfect?", titleVi: "Quá khứ đơn hay hiện tại hoàn thành?", steps: [
        { step: "Step 1 · Then · Lúc đó", title: "Simple past: a finished time", titleVi: "Quá khứ đơn: thời gian đã qua", formula: "I + verb-ed + time word",
          arrows: [["visit", "visited", "Việc đã xong trong quá khứ → động từ thêm -ed."], ["make", "made", "Động từ bất quy tắc: make → made."], ["three days ago", "visited … three days ago", "Có mốc thời gian đã qua → quá khứ đơn."]],
          en: "Use the simple past with yesterday, last week, three days ago.", vi: "Dùng quá khứ đơn với yesterday, last week, three days ago.", image: img("museum"),
          examples: [["I visited the museum three days ago.", "Mình đã tham quan bảo tàng ba ngày trước."], ["We painted the set yesterday.", "Hôm qua chúng mình đã vẽ cảnh trí."]] },
        { step: "Step 2 · Ever · Từng", title: "Present perfect: in your life", titleVi: "Hiện tại hoàn thành: trong đời", formula: "I + have + past participle",
          arrows: [["be", "have been", "Kinh nghiệm, không nói khi nào → have + V3."], ["watch", "have watched", "Động từ có quy tắc: V3 = V-ed."], ["I have", "I’ve", "Viết tắt: I have → I’ve."]],
          en: "No time word? Use the present perfect.", vi: "Không có thời điểm cụ thể → dùng hiện tại hoàn thành.", image: img("be-in-play"),
          examples: [["I’ve been in a play.", "Mình đã từng diễn kịch."], ["I’ve watched this show twice.", "Mình đã xem buổi diễn này hai lần."]] },
        { step: "Step 3 · Still true · Vẫn đúng", title: "Present perfect: still true now", titleVi: "Hiện tại hoàn thành: vẫn còn đúng", formula: "I’ve + lived + here + for / since + time",
          arrows: [["live", "’ve lived", "Bắt đầu trong quá khứ, bây giờ vẫn còn → have + V3."], ["four years", "for four years", "Khoảng thời gian → for."], ["2022", "since 2022", "Mốc thời gian → since."]],
          en: "It started in the past and it is true now.", vi: "Bắt đầu trong quá khứ và bây giờ vẫn còn.", image: img("house"),
          examples: [["I’ve lived in this house for four years.", "Mình đã sống trong ngôi nhà này được bốn năm."]] },
        { step: "Step 4 · Ask · Hỏi", title: "Ever? Then when?", titleVi: "Từng chưa? Rồi khi nào?", formula: "Have you ever + V3? → When did you + verb?",
          arrows: [["You’ve been in a play.", "Have you ever been in a play?", "Hỏi kinh nghiệm → Have you ever + V3?"], ["Yes, I have.", "When did you do it?", "Hỏi thời điểm → chuyển sang quá khứ đơn."]],
          en: "Ask with ever, then ask when with did.", vi: "Hỏi bằng ever, rồi hỏi khi nào bằng did.", image: img("be-in-play"),
          examples: [["Have you ever been in a play?", "Bạn đã từng diễn kịch chưa?"], ["Yes, I have. I was in a play last year.", "Rồi. Mình diễn kịch năm ngoái."]] },
      ], slides: [
        { step: 1, image: img("museum"), top: "A finished time", build: [["[who:I]", "mình"], ["[key:visited]", "đã tham quan"], ["[plain:the museum]", "bảo tàng"], ["[ask:three days ago].", "ba ngày trước"]], vi: "Mình đã tham quan bảo tàng ba ngày trước." },
        { step: 1, top: "Time words", line: "[ask:yesterday] [ask:last week]", line2: "[ask:three days ago] [ask:in 2020]", vi: "Những từ này đi với quá khứ đơn." },
        { step: 1, image: img("paint-set"), line: "[who:We] [key:painted] [plain:the set] [ask:yesterday].", vi: "Hôm qua chúng mình đã vẽ cảnh trí." },
        { step: 2, image: img("be-in-play"), top: "In my life", build: [["[who:I|be:’ve]", "mình đã"], ["[key:been]", "từng"], ["[plain:in a play].", "diễn kịch"]], vi: "Mình đã từng diễn kịch." },
        { step: 2, top: "Short form", pair: ["I have", "I’ve"], vi: "I’ve là cách viết ngắn của I have.", say: "I have. I’ve." },
        { step: 2, bad: "I’ve been in a play last year.", line: "[who:I] [key:was] [plain:in a play] [ask:last year].", vi: "Có last year → dùng quá khứ đơn." },
        { step: 3, image: img("house"), top: "Still true", build: [["[who:I|be:’ve]", "mình đã"], ["[key:lived]", "sống"], ["[plain:in this house]", "trong ngôi nhà này"], ["[ask:for] [plain:four years].", "được bốn năm"]], vi: "Mình sống ở đây được bốn năm rồi." },
        { step: 3, top: "for or since?", line: "[ask:for] [plain:four years]", line2: "[ask:since] [plain:2022]", vi: "for + khoảng thời gian · since + mốc" },
        { step: 4, image: img("be-in-play"), top: "Ask", build: [["[be:Have]", "đã … chưa"], ["[who:you]", "bạn"], ["[ask:ever]", "từng"], ["[key:been]", "tham gia"], ["[plain:in a play]?", "một vở kịch"]], vi: "Bạn đã từng diễn kịch chưa?" },
        { step: 4, image: img("be-in-play"), top: "Then when?", line: "[ask:When] [be:were] [who:you] [plain:in a play]?", line2: "[ask:Last year].", vi: "Bạn diễn kịch khi nào? Năm ngoái." },
        { step: 1, image: img("make-costume"), ask: { q: "[who:I] [key:make / made] [plain:a costume] [ask:last weekend].", a: "[who:I] [key:made] [plain:a costume] [ask:last weekend]." }, vi: "Chọn đúng động từ.", aVi: "Cuối tuần trước mình đã may một bộ trang phục." },
        { step: 2, image: img("watch-show"), ask: { q: "[be:Have] [who:you] [ask:ever] [key:watched] [plain:a play]?", a: "[plain:Yes,] [who:I] [be:have]. / [plain:No,] [who:I] [be:haven’t]." }, vi: "Bạn đã từng xem kịch chưa?", aVi: "Rồi. / Chưa." },
      ] },
      builder: {
        how: "Pick a show job and ever or when, then tap a line to hear it.", howVi: "Chọn một việc và ever hay when, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Show jobs", labelVi: "Việc chuẩn bị", options: [
            { label: "be in a play", image: img("be-in-play") }, { label: "make a costume", image: img("make-costume") },
            { label: "paint the set", image: img("paint-set") }, { label: "watch a show", image: img("watch-show") }] },
          { label: "Ever or when?", labelVi: "Từng chưa hay khi nào?", options: [{ label: "Ever?" }, { label: "When?" }] },
        ],
        rows: [
          ["been in a play", "was in a play", "be in a play", "diễn kịch", "last year", "năm ngoái"],
          ["made a costume", "made a costume", "make a costume", "may trang phục", "last weekend", "cuối tuần trước"],
          ["painted the set", "painted the set", "paint the set", "vẽ cảnh trí", "yesterday", "hôm qua"],
          ["watched a show", "watched a show", "watch a show", "xem một buổi diễn", "two days ago", "hai ngày trước"],
        ].flatMap(([pp, past, base, v, when, whenVi], i) => {
          const [ppVerb, ...ppRest] = pp.split(" "), [pastVerb, ...pastRest] = past.split(" ");
          const baseVerb = base.split(" ")[0], baseRest = base.split(" ").slice(1).join(" ");
          return [
            { pick: [i, 0], q: `[be:Have] [who:you] [ask:ever] [key:${ppVerb}] [plain:${ppRest.join(" ")}]?`, a: "[plain:Yes,] [who:I] [be:have].", qVi: `Bạn đã từng ${v} chưa?`, aVi: "Rồi, mình từng làm rồi." },
            { pick: [i, 1], q: `[ask:When] [be:did] [who:you] [key:${baseVerb}] [plain:${baseRest}]?`, a: `[who:I] [key:${pastVerb}] [plain:${pastRest.join(" ")}] [ask:${when}].`, qVi: `Bạn ${v} khi nào?`, aVi: `Mình ${v} ${whenVi}.` },
          ];
        }),
        legend: [["ask", "ever / when / time"], ["be", "have / did"], ["who", "you / I"], ["key", "the verb"]],
      },
      oops: { wrong: "I’ve visited the museum three days ago.", right: "I visited the museum three days ago.", tip: "three days ago is a finished time: use the simple past.", tipVi: "three days ago là thời điểm đã qua → dùng quá khứ đơn." },
    },

    /* ---------- Lesson 4 · already, yet, just, before (page 21) ---------- */
    {
      id: "4", title: "Already or yet?", titleVi: "Rồi hay chưa?", sub: "Present perfect with already, yet, just and before", subVi: "Hiện tại hoàn thành với already, yet, just và before",
      stop: img("write-play"), page: 21,
      words: [
        w("write a play", "viết một vở kịch", "write-play", "My friends and I have written a play.", "Mình và các bạn đã viết một vở kịch.", { tag: "things" }),
        w("perform", "biểu diễn", "perform", "We’ve decided to perform it for our school.", "Chúng mình đã quyết định diễn cho cả trường xem.", { tag: "stage" }),
        w("build the set", "dựng cảnh trí", "build-set", "I’ve already built the set.", "Mình đã dựng xong cảnh trí rồi.", { tag: "stage" }),
        w("finish the costumes", "may xong trang phục", "finish-costumes", "Karen has just finished the costumes.", "Karen vừa may xong trang phục.", { tag: "things" }),
        w("learn the script", "học thuộc kịch bản", "learn-script", "I haven’t learned the script yet.", "Mình vẫn chưa học thuộc kịch bản.", { tag: "things" }),
        w("nervous", "hồi hộp, lo lắng", "nervous", "I’m a bit nervous, but I’m excited, too.", "Mình hơi hồi hộp, nhưng cũng háo hức.", { tag: "feel" }),
        w("excited", "háo hức", "excited", "I can’t wait! I’m so excited.", "Mình nóng lòng quá! Mình háo hức lắm.", { tag: "feel" }),
        w("a famous person", "người nổi tiếng", "famous-person", "Amy has met a famous person before.", "Trước đây Amy đã từng gặp người nổi tiếng.", { tag: "people" }),
      ],
      grammar: { title: "already, just, yet, before", titleVi: "already, just, yet, before", steps: [
        { step: "Step 1 · already · rồi", title: "already: done, maybe early", titleVi: "already: đã xong rồi", formula: "I + have + already + V3",
          arrows: [["I’ve built the set.", "I’ve already built the set.", "already đứng giữa have và động từ."], ["build", "built", "V3 của build là built."]],
          en: "already goes between have and the verb.", vi: "already đứng giữa have và động từ.", image: img("build-set"),
          examples: [["I’ve already built the set.", "Mình đã dựng xong cảnh trí rồi."]] },
        { step: "Step 2 · just · vừa", title: "just: a moment ago", titleVi: "just: vừa mới", formula: "She + has + just + V3",
          arrows: [["Karen has finished.", "Karen has just finished.", "just đứng giữa has và động từ."], ["She has", "She’s", "Viết tắt: she has → she’s."]],
          en: "just goes between has and the verb too.", vi: "just cũng đứng giữa has và động từ.", image: img("finish-costumes"),
          examples: [["Karen has just finished the costumes.", "Karen vừa may xong trang phục."]] },
        { step: "Step 3 · yet · chưa", title: "yet: not done (or done?)", titleVi: "yet: chưa xong (hay xong chưa?)", formula: "I + haven’t + V3 + yet · Have + you + V3 + yet?",
          arrows: [["I’ve learned the script.", "I haven’t learned the script yet.", "Câu phủ định: yet ở cuối câu."], ["You’ve learned it.", "Have you learned it yet?", "Câu hỏi: yet cũng ở cuối câu."]],
          en: "yet goes at the end, in negatives and questions.", vi: "yet đứng cuối câu phủ định và câu hỏi.", image: img("learn-script"),
          examples: [["I haven’t learned the script yet.", "Mình vẫn chưa học thuộc kịch bản."], ["Have you learned your lines yet?", "Bạn thuộc lời thoại chưa?"]] },
        { step: "Step 4 · before · trước đây", title: "before and never: in your life", titleVi: "before và never: trong đời", formula: "I + haven’t + been + in a play + before",
          arrows: [["I haven’t been in a play.", "… in a play before.", "before đứng ở cuối câu."], ["haven’t … before", "’ve never … before", "never = chưa bao giờ."]],
          en: "before goes at the end of the sentence.", vi: "before đứng ở cuối câu.", image: img("famous-person"),
          examples: [["I haven’t been in a play before.", "Trước đây mình chưa từng diễn kịch."], ["Amy has met a famous person before.", "Trước đây Amy đã từng gặp người nổi tiếng."]] },
      ], slides: [
        { step: 1, image: img("build-set"), top: "already", build: [["[who:I|be:’ve]", "mình đã"], ["[ask:already]", "rồi"], ["[key:built]", "dựng"], ["[plain:the set].", "cảnh trí"]], vi: "Mình đã dựng xong cảnh trí rồi." },
        { step: 1, top: "Where does it go?", line: "[be:have] [ask:already] [key:built]", vi: "have + already + V3" },
        { step: 2, image: img("finish-costumes"), top: "just", build: [["[who:Karen]", "Karen"], ["[be:has]", "đã"], ["[ask:just]", "vừa"], ["[key:finished]", "làm xong"], ["[plain:the costumes].", "trang phục"]], vi: "Karen vừa may xong trang phục." },
        { step: 2, top: "Short form", pair: ["she has", "she’s"], vi: "she’s = she has (trong câu hiện tại hoàn thành)", say: "she has. she’s." },
        { step: 3, image: img("learn-script"), top: "Not yet", build: [["[who:I]", "mình"], ["[be:haven’t]", "chưa"], ["[key:learned]", "học thuộc"], ["[plain:the script]", "kịch bản"], ["[ask:yet].", "(vẫn chưa)"]], vi: "Mình vẫn chưa học thuộc kịch bản." },
        { step: 3, image: img("lines"), top: "Done yet?", line: "[be:Have] [who:you] [key:learned] [plain:your lines] [ask:yet]?", vi: "Bạn thuộc lời thoại chưa?" },
        { step: 3, bad: "You haven’t eaten your breakfast already.", line: "[who:You] [be:haven’t] [key:eaten] [plain:your breakfast] [ask:yet].", vi: "Câu phủ định → dùng yet." },
        { step: 4, image: img("be-in-play"), top: "before", build: [["[who:I]", "mình"], ["[be:haven’t]", "chưa"], ["[key:been]", "từng"], ["[plain:in a play]", "diễn kịch"], ["[ask:before].", "trước đây"]], vi: "Trước đây mình chưa từng diễn kịch." },
        { step: 4, image: img("famous-person"), line: "[who:Amy] [be:has] [key:met] [plain:a famous person] [ask:before].", vi: "Trước đây Amy đã từng gặp người nổi tiếng." },
        { step: 2, image: img("excited"), ask: { q: "[who:I|be:’ve] [ask:just / yet] [key:heard] [plain:some exciting news].", a: "[who:I|be:’ve] [ask:just] [key:heard] [plain:some exciting news]." }, vi: "just hay yet?", aVi: "Mình vừa nghe một tin rất thú vị." },
        { step: 3, image: img("perform"), ask: { q: "[who:Cat] [be:hasn’t] [key:traveled] [plain:by plane] [ask:yet / already].", a: "[who:Cat] [be:hasn’t] [key:traveled] [plain:by plane] [ask:yet]." }, vi: "yet hay already?", aVi: "Cat vẫn chưa đi máy bay." },
      ] },
      builder: {
        how: "Pick a show job and done or not done, then tap a line to hear it.", howVi: "Chọn một việc và đã xong hay chưa, rồi chạm vào câu để nghe.",
        pickers: [
          { label: "Show jobs", labelVi: "Việc chuẩn bị", options: [
            { label: "build the set", image: img("build-set") }, { label: "finish the costumes", image: img("finish-costumes") },
            { label: "learn the script", image: img("learn-script") }, { label: "write the play", image: img("write-play") }] },
          { label: "Done?", labelVi: "Xong chưa?", options: [{ label: "Done ✓" }, { label: "Not yet ✗" }] },
        ],
        rows: [
          ["built", "the set", "dựng cảnh trí"], ["finished", "the costumes", "may trang phục"],
          ["learned", "the script", "học thuộc kịch bản"], ["written", "the play", "viết vở kịch"],
        ].flatMap(([v3, thing, vi], i) => [
          { pick: [i, 0], q: `[be:Have] [who:they] [key:${v3}] [plain:${thing}] [ask:yet]?`, a: `[plain:Yes!] [who:They|be:’ve] [ask:already] [key:${v3}] [plain:${thing}].`, qVi: `Các bạn ấy ${vi} xong chưa?`, aVi: `Rồi! Các bạn ấy ${vi} xong rồi.` },
          { pick: [i, 1], q: `[be:Have] [who:they] [key:${v3}] [plain:${thing}] [ask:yet]?`, a: `[plain:No,] [who:they] [be:haven’t] [key:${v3}] [plain:${thing}] [ask:yet].`, qVi: `Các bạn ấy ${vi} xong chưa?`, aVi: `Chưa, các bạn ấy vẫn chưa ${vi} xong.` },
        ]),
        legend: [["ask", "already / yet"], ["be", "have / haven’t"], ["who", "they"], ["key", "past participle"]],
      },
      oops: { wrong: "Have you learned your lines already yet?", right: "Have you learned your lines yet?", tip: "In a question, yet goes at the end.", tipVi: "Trong câu hỏi, yet đứng ở cuối." },
    },

    /* ---------- Lesson 5 · Reading: The Crown Diamond, a play script (page 22) ---------- */
    {
      id: "5", title: "The Crown Diamond", titleVi: "Viên kim cương Vương miện", sub: "A play script: Sherlock Holmes and the stolen diamond", subVi: "Kịch bản: Sherlock Holmes và viên kim cương bị đánh cắp",
      stop: img("holmes"), page: 22,
      words: [
        w("a detective", "thám tử", "holmes", "Sherlock Holmes is a detective.", "Sherlock Holmes là một thám tử.", { tag: "people" }),
        w("a diamond", "viên kim cương", "diamond", "Holmes is looking for a diamond.", "Holmes đang tìm một viên kim cương.", { tag: "things" }),
        w("a robbery", "vụ cướp", "robbery", "It was stolen in the robbery last week.", "Nó bị đánh cắp trong vụ cướp tuần trước.", { tag: "things" }),
        w("a curtain", "rèm cửa", "curtain", "Watson pulls back the curtain.", "Watson kéo tấm rèm ra.", { tag: "stage" }),
        w("a model", "hình nộm, mô hình", "model", "There is a model of Holmes in the chair.", "Có một hình nộm của Holmes trên ghế.", { tag: "things" }),
        w("a notebook", "cuốn sổ tay", "notebook", "Watson writes the name in his notebook.", "Watson viết cái tên vào sổ tay.", { tag: "things" }),
        w("a doorbell", "chuông cửa", "doorbell", "A doorbell rings. Who is it?", "Chuông cửa reo. Ai vậy?", { tag: "things" }),
        w("dangerous", "nguy hiểm", "dangerous", "This is dangerous. I’ll stay with you.", "Việc này nguy hiểm. Mình sẽ ở lại với cậu.", { tag: "feel" }),
      ],
      script: {
        title: "The Crown Diamond", titleVi: "Viên kim cương Vương miện", by: "by Sir Arthur Conan Doyle", source: "A play script, Student Book page 22 (shortened). Read the full scene in the book.",
        cast: [["Sherlock Holmes", "a detective", "thám tử", "holmes"], ["Dr. Watson", "Holmes’s friend", "bạn của Holmes", "watson"], ["Billy", "Holmes’s helper", "người giúp việc của Holmes", "billy"],
          ["Sebastian Moran", "a criminal", "kẻ phạm tội", "moran"], ["Sam Merton", "Moran’s friend", "bạn của Moran", "merton"]],
        scene: "Scene 1: A room with a large window. Holmes is looking for a diamond.", sceneVi: "Cảnh 1: Một căn phòng có cửa sổ lớn. Holmes đang tìm một viên kim cương.",
        lines: [
          ["Watson", "When will Holmes be back, Billy?", "Khi nào Holmes về, Billy?"],
          ["Billy", "I don’t know, sir. He’s very busy. He’s trying to find the Crown Diamond.", "Cháu không biết, thưa ông. Ông ấy rất bận. Ông ấy đang cố tìm viên kim cương Vương miện."],
          ["Watson", "Oh, yes. It was stolen in the robbery last week.", "À phải. Nó bị đánh cắp trong vụ cướp tuần trước."],
          ["", "(Watson pulls back the curtain. A model of Holmes is in the chair.)", "(Watson kéo rèm ra. Một hình nộm của Holmes đang ngồi trên ghế.)"],
          ["Billy", "Holmes wants people to think he’s at home.", "Ông Holmes muốn mọi người nghĩ là ông ấy đang ở nhà."],
          ["Holmes", "A man is trying to attack me, Watson. Sebastian Moran. Write it down!", "Có một kẻ đang định tấn công tôi, Watson. Sebastian Moran. Ghi lại đi!"],
          ["Watson", "Why don’t you tell the police?", "Sao cậu không báo cảnh sát?"],
          ["Holmes", "Because I haven’t found out where the diamond is yet.", "Vì tôi vẫn chưa tìm ra viên kim cương ở đâu."],
          ["", "(A doorbell rings.)", "(Chuông cửa reo.)"],
          ["Watson", "This is dangerous. I’ll stay with you, Holmes.", "Việc này nguy hiểm. Tôi sẽ ở lại với cậu, Holmes."],
          ["Holmes", "No, Watson. Take this note to the police. They will come and arrest Moran.", "Không, Watson. Mang lá thư này đến cảnh sát. Họ sẽ đến bắt Moran."],
        ],
      },
      grammar: { kind: "talk", title: "Talking about the play", titleVi: "Nói về vở kịch", steps: [
        { step: "Step 1 · Who · Ai", title: "Who are the characters?", titleVi: "Các nhân vật là ai?", formula: "Holmes + is + a detective",
          en: "Say who each character is.", vi: "Nói mỗi nhân vật là ai.", image: img("holmes"),
          examples: [["Sherlock Holmes is a detective.", "Sherlock Holmes là một thám tử."], ["Dr. Watson is Holmes’s friend.", "Bác sĩ Watson là bạn của Holmes."]] },
        { step: "Step 2 · What happened · Chuyện gì", title: "What happened before?", titleVi: "Chuyện gì đã xảy ra?", formula: "It + was stolen + last week",
          en: "Use was stolen for a thing someone took.", vi: "Dùng was stolen: bị ai đó lấy cắp.", image: img("robbery"),
          examples: [["The diamond was stolen in the robbery last week.", "Viên kim cương bị đánh cắp trong vụ cướp tuần trước."]] },
        { step: "Step 3 · Why · Tại sao", title: "Why? Because …", titleVi: "Tại sao? Vì …", formula: "Why + don’t you + verb? → Because + …",
          en: "Answer a why question with because.", vi: "Trả lời câu hỏi why bằng because.", image: img("notebook"),
          examples: [["Why don’t you tell the police?", "Sao cậu không báo cảnh sát?"], ["Because I haven’t found the diamond yet.", "Vì tôi vẫn chưa tìm ra viên kim cương."]] },
        { step: "Step 4 · Next · Tiếp theo", title: "What will happen?", titleVi: "Điều gì sẽ xảy ra?", formula: "They + will + come and arrest + Moran",
          en: "Use will for what you think happens next.", vi: "Dùng will cho điều sẽ xảy ra.", image: img("police"),
          examples: [["They will come and arrest Moran.", "Họ sẽ đến bắt Moran."]] },
      ], slides: [
        { step: 1, image: img("holmes"), top: "Who?", build: [["[who:Holmes]", "Holmes"], ["[be:is]", "là"], ["[key:a detective].", "một thám tử"]], vi: "Holmes là một thám tử." },
        { step: 1, image: img("watson"), line: "[who:Dr. Watson] [be:is] [key:Holmes’s friend].", vi: "Bác sĩ Watson là bạn của Holmes." },
        { step: 2, image: img("robbery"), top: "What happened?", build: [["[who:The diamond]", "viên kim cương"], ["[be:was stolen]", "bị đánh cắp"], ["[ask:last week].", "tuần trước"]], vi: "Viên kim cương bị đánh cắp tuần trước." },
        { step: 2, image: img("model"), top: "A trick", line: "[plain:There] [be:is] [key:a model] [plain:of Holmes] [ask:in the chair].", vi: "Có một hình nộm của Holmes trên ghế." },
        { step: 3, image: img("notebook"), top: "Why?", line: "[ask:Why] [be:don’t] [who:you] [key:tell] [plain:the police]?", vi: "Sao cậu không báo cảnh sát?" },
        { step: 3, image: img("diamond"), build: [["[ask:Because]", "vì"], ["[who:I]", "tôi"], ["[be:haven’t]", "chưa"], ["[key:found]", "tìm ra"], ["[plain:the diamond yet].", "viên kim cương"]], vi: "Vì tôi vẫn chưa tìm ra viên kim cương." },
        { step: 4, image: img("police"), top: "Next", line: "[who:They] [be:will] [key:come and arrest] [plain:Moran].", vi: "Họ sẽ đến bắt Moran." },
        { step: 1, image: img("moran"), ask: { q: "[ask:Who] [be:is] [who:Sebastian Moran]?", a: "[who:He|be:’s] [key:a criminal]." }, vi: "Sebastian Moran là ai?", aVi: "Hắn là một kẻ phạm tội." },
        { step: 2, image: img("model"), ask: { q: "[ask:Why] [be:is] [key:a model] [plain:of Holmes] [plain:in the chair]?", a: "[who:Holmes] [be:wants] [plain:people to think he’s at home]." }, vi: "Sao lại có hình nộm của Holmes trên ghế?", aVi: "Holmes muốn mọi người nghĩ ông ấy đang ở nhà." },
      ] },
      oops: { wrong: "The diamond stole last week.", right: "The diamond was stolen last week.", tip: "Someone took the diamond: it was stolen.", tipVi: "Ai đó lấy viên kim cương: nó bị đánh cắp (was stolen)." },
    },

    /* ---------- Lesson 6 · Listening and speaking: what happens next? (page 23) ---------- */
    {
      id: "6", title: "What happens next?", titleVi: "Chuyện gì xảy ra tiếp?", sub: "Guess the end of the play, then talk about plays and stories", subVi: "Đoán kết thúc vở kịch, rồi nói về kịch và truyện",
      stop: img("police"), page: 23, cols: 3,
      words: [
        w("a police officer", "cảnh sát", "police", "A police officer comes to the house.", "Một cảnh sát đến ngôi nhà.", { tag: "people" }),
        w("arrest", "bắt giữ", "arrest", "The police arrest Moran and Merton.", "Cảnh sát bắt giữ Moran và Merton.", { tag: "people" }),
        w("run away", "bỏ chạy", "run-away", "Maybe they run away!", "Có thể chúng bỏ chạy!", { tag: "people" }),
        w("go to prison", "vào tù", "prison", "Do they go to prison?", "Chúng có phải vào tù không?", { tag: "things" }),
        w("the bedroom", "phòng ngủ", "bedroom", "Holmes goes into the bedroom.", "Holmes đi vào phòng ngủ.", { tag: "stage" }),
        w("take the diamond", "lấy viên kim cương", "take-diamond", "Holmes takes the diamond.", "Holmes lấy viên kim cương.", { tag: "things" }),
      ],
      predict: {
        title: "What do you think happens next?", titleVi: "Em nghĩ chuyện gì xảy ra tiếp theo?",
        ask: "What do you think happens to Moran and Merton?", askVi: "Em nghĩ chuyện gì xảy ra với Moran và Merton?",
        options: [["They run away.", "Chúng bỏ chạy.", "run-away"], ["They go to prison.", "Chúng vào tù.", "prison"], ["The police arrest them.", "Cảnh sát bắt chúng.", "arrest"]],
        events: [["Holmes goes into the bedroom.", "Holmes đi vào phòng ngủ.", "bedroom"], ["Moran and Merton talk about the diamond.", "Moran và Merton bàn về viên kim cương.", "moran"],
          ["Holmes takes the diamond.", "Holmes lấy viên kim cương.", "take-diamond"], ["The police arrest Moran and Merton.", "Cảnh sát bắt Moran và Merton.", "arrest"]],
        source: "Student Book page 23. Listen to the recording in class to check: the order here follows Conan Doyle’s play and may not match the book’s audio exactly.",
      },
      grammar: { kind: "talk", title: "Ask and answer", titleVi: "Hỏi và trả lời", steps: [
        { step: "Step 1 · Guess · Đoán", title: "Say what you think", titleVi: "Nói điều em nghĩ", formula: "I think + they + verb",
          en: "Start with I think … to guess.", vi: "Bắt đầu bằng I think … để đoán.", image: img("run-away"),
          examples: [["I think they run away.", "Mình nghĩ chúng bỏ chạy."], ["I think the police arrest them.", "Mình nghĩ cảnh sát bắt chúng."]] },
        { step: "Step 2 · Ever · Từng", title: "Have you ever …?", titleVi: "Bạn đã từng … chưa?", formula: "Have you ever + V3? → Yes, I have. / No, I haven’t.",
          en: "Answer with have or haven’t.", vi: "Trả lời bằng have hoặc haven’t.", image: img("detective-story"),
          examples: [["Have you ever read a detective story?", "Bạn đã từng đọc truyện trinh thám chưa?"], ["Yes, I have.", "Rồi, mình đọc rồi."]] },
        { step: "Step 3 · Who · Ai", title: "Who are the characters?", titleVi: "Các nhân vật là ai?", formula: "Who + are + the characters? → a detective, a police officer …",
          en: "Name the people in a story.", vi: "Kể tên các nhân vật trong truyện.", image: img("police"),
          examples: [["Who are the characters?", "Các nhân vật là ai?"], ["A detective and a police officer.", "Một thám tử và một cảnh sát."]] },
      ], slides: [
        { step: 1, image: img("run-away"), top: "Guess!", build: [["[ask:I think]", "mình nghĩ"], ["[who:they]", "chúng"], ["[key:run away].", "bỏ chạy"]], vi: "Mình nghĩ chúng bỏ chạy." },
        { step: 1, image: img("arrest"), line: "[ask:I think] [who:the police] [key:arrest] [plain:them].", vi: "Mình nghĩ cảnh sát bắt chúng." },
        { step: 2, image: img("detective-story"), top: "Ever?", build: [["[be:Have]", "đã … chưa"], ["[who:you]", "bạn"], ["[ask:ever]", "từng"], ["[key:read]", "đọc"], ["[plain:a detective story]?", "truyện trinh thám"]], vi: "Bạn đã từng đọc truyện trinh thám chưa?" },
        { step: 2, top: "Answer", line: "[plain:Yes,] [who:I] [be:have].", line2: "[plain:No,] [who:I] [be:haven’t].", vi: "Rồi. / Chưa." },
        { step: 3, image: img("police"), top: "Who?", line: "[ask:Who] [be:are] [who:the characters]?", vi: "Các nhân vật là ai?" },
        { step: 3, image: img("holmes"), line: "[key:A detective] [plain:and] [key:a police officer].", vi: "Một thám tử và một cảnh sát." },
        { step: 1, image: img("prison"), ask: { q: "[ask:What] [be:do] [who:you] [key:think] [plain:happens to Moran]?", a: "[ask:I think] [who:he] [key:goes] [plain:to prison]." }, vi: "Em nghĩ chuyện gì xảy ra với Moran?", aVi: "Mình nghĩ hắn vào tù." },
        { step: 2, image: img("be-in-play"), ask: { q: "[be:Have] [who:you] [ask:ever] [key:been] [plain:in a play]?", a: "[plain:Yes,] [who:I] [be:have]. / [plain:No,] [who:I] [be:haven’t]." }, vi: "Bạn đã từng diễn kịch chưa?", aVi: "Rồi. / Chưa." },
      ] },
      oops: { wrong: "Have you ever read a detective story? Yes, I did.", right: "Have you ever read a detective story? Yes, I have.", tip: "Answer Have you …? with have or haven’t.", tipVi: "Câu hỏi Have you …? → trả lời bằng have / haven’t." },
    },

    /* ---------- Lesson 7 · Writing: a play script (page 24) ---------- */
    {
      id: "7", title: "Write a play script", titleVi: "Viết kịch bản", sub: "The parts of a play script, and a surprise party", subVi: "Các phần của kịch bản, và một bữa tiệc bất ngờ",
      stop: img("surprise"), page: 24,
      words: [
        w("a play script", "kịch bản", "script", "Emily Collins wrote a play script.", "Emily Collins đã viết một kịch bản.", { tag: "things" }),
        w("characters", "nhân vật", "characters", "First, we give a list of characters.", "Đầu tiên, ta liệt kê các nhân vật.", { tag: "people" }),
        w("a scene", "cảnh (trong kịch)", "living-room", "Scene 1: Katie’s living room.", "Cảnh 1: Phòng khách nhà Katie.", { tag: "stage" }),
        w("stage directions", "chỉ dẫn sân khấu", "stage-directions", "Stage directions tell actors what to do.", "Chỉ dẫn sân khấu cho diễn viên biết phải làm gì.", { tag: "stage" }),
        w("a present", "món quà", "present", "Robbie hides the present behind his back.", "Robbie giấu món quà sau lưng.", { tag: "things" }),
        w("a secret", "bí mật", "secret", "My family is keeping a secret.", "Gia đình mình đang giữ một bí mật.", { tag: "feel" }),
        w("a surprise party", "tiệc bất ngờ", "surprise", "Surprise! Happy birthday, Katie!", "Bất ngờ chưa! Chúc mừng sinh nhật Katie!", { tag: "feel" }),
      ],
      playscript: {
        title: "The Surprise Party", titleVi: "Bữa tiệc bất ngờ", by: "by Emily Collins", source: "A model play script, Student Book page 24 (retold and shortened).",
        cast: [["Katie", "a girl", "một cô bé"], ["Mom", "Katie’s mom", "mẹ của Katie"], ["Dad", "Katie’s dad", "bố của Katie"], ["Robbie", "Katie’s brother", "em trai của Katie"]],
        scene: "Scene 1: Katie’s living room", sceneVi: "Cảnh 1: Phòng khách nhà Katie",
        lines: [
          ["Katie", "Where is everyone?", "Mọi người đâu cả rồi?"],
          ["", "(Dad comes in quickly.)", "(Bố bước vào thật nhanh.)"],
          ["Katie", "Hello, Dad. Who’s in the kitchen?", "Chào bố. Ai ở trong bếp vậy ạ?"],
          ["Dad", "No one! The kitchen is empty.", "Không có ai cả! Bếp trống trơn."],
          ["Katie", "No, it isn’t. I’ve just seen Robbie.", "Không phải đâu. Con vừa thấy Robbie mà."],
          ["", "(Robbie sees Katie and hides a present behind his back.)", "(Robbie thấy Katie và giấu món quà sau lưng.)"],
          ["Robbie", "Nothing! There’s nothing here!", "Không có gì! Ở đây chẳng có gì cả!"],
          ["Katie", "My family is keeping a secret.", "Gia đình mình đang giữ bí mật gì đó."],
          ["All", "SURPRISE! HAPPY BIRTHDAY, KATIE!", "BẤT NGỜ CHƯA! CHÚC MỪNG SINH NHẬT KATIE!"],
        ],
        order: ["The Surprise Party, by Emily Collins", "Characters: Katie, Mom, Dad, Robbie", "Scene 1: Katie’s living room",
          "Katie: Where is everyone?", "(Dad comes in quickly.)", "Katie: Hello, Dad. Who’s in the kitchen?"],
      },
      grammar: { kind: "talk", title: "Writing a play script", titleVi: "Viết một kịch bản", steps: [
        { step: "Step 1 · Characters · Nhân vật", title: "List the characters", titleVi: "Liệt kê nhân vật", formula: "Characters: + name, + name …",
          en: "Write who is in the play, at the top.", vi: "Viết những ai có trong vở kịch, ở đầu trang.", image: img("characters"),
          examples: [["Characters: Katie, Mom, Dad and Robbie.", "Nhân vật: Katie, mẹ, bố và Robbie."]] },
        { step: "Step 2 · Scene · Cảnh", title: "Say where the scene is", titleVi: "Nói cảnh ở đâu", formula: "Scene 1: + the place",
          en: "Say where the scene happens.", vi: "Nói cảnh diễn ra ở đâu.", image: img("living-room"),
          examples: [["Scene 1: Katie’s living room.", "Cảnh 1: Phòng khách nhà Katie."], ["Scene 2: The street outside Fred’s house.", "Cảnh 2: Con phố trước nhà Fred."]] },
        { step: "Step 3 · Lines · Lời thoại", title: "Name, then the words", titleVi: "Tên, rồi lời nói", formula: "Name: + what they say",
          en: "No speech marks: just the name and a colon.", vi: "Không dùng dấu ngoặc kép: chỉ tên và dấu hai chấm.", image: img("living-room"),
          examples: [["Katie: Where is everyone?", "Katie: Mọi người đâu cả rồi?"]] },
        { step: "Step 4 · Directions · Chỉ dẫn", title: "Stage directions in brackets", titleVi: "Chỉ dẫn sân khấu trong ngoặc", formula: "( + what they do + )",
          en: "Put what people do in brackets.", vi: "Đặt việc nhân vật làm trong ngoặc đơn.", image: img("stage-directions"),
          examples: [["(Dad comes in quickly.)", "(Bố bước vào thật nhanh.)"], ["(Robbie hides the present.)", "(Robbie giấu món quà.)"]] },
      ], slides: [
        { step: 1, image: img("characters"), top: "Who is in it?", build: [["[ask:Characters]:", "nhân vật"], ["[who:Katie],", "Katie"], ["[who:Mom],", "mẹ"], ["[who:Dad] [plain:and] [who:Robbie]", "bố và Robbie"]], vi: "Nhân vật: Katie, mẹ, bố và Robbie" },
        { step: 2, image: img("living-room"), top: "Where?", build: [["[ask:Scene 1]:", "cảnh 1"], ["[key:Katie’s living room]", "phòng khách nhà Katie"]], vi: "Cảnh 1: Phòng khách nhà Katie" },
        { step: 3, image: img("living-room"), top: "Name: words", line: "[who:Katie]: [plain:Where is everyone?]", vi: "Katie: Mọi người đâu cả rồi?" },
        { step: 3, bad: "Katie said, “Where is everyone?”", line: "[who:Katie]: [plain:Where is everyone?]", vi: "Trong kịch bản, không dùng dấu ngoặc kép." },
        { step: 4, image: img("stage-directions"), top: "What they do", line: "[key:(Dad comes in quickly.)]", vi: "(Bố bước vào thật nhanh.)" },
        { step: 4, image: img("present"), line: "[key:(Robbie hides the present.)]", vi: "(Robbie giấu món quà.)" },
        { step: 2, image: img("street"), ask: { q: "[ask:Where] [be:is] [who:Scene 2]?", a: "[ask:Scene 2]: [key:the street outside Fred’s house]." }, vi: "Cảnh 2 ở đâu?", aVi: "Cảnh 2: Con phố trước nhà Fred." },
        { step: 4, image: img("surprise"), ask: { q: "[plain:Mom hugs Katie.] [ask:Line or direction]?", a: "[key:(Mom hugs Katie.)] [plain:A stage direction.]" }, vi: "Đây là lời thoại hay chỉ dẫn sân khấu?", aVi: "Chỉ dẫn sân khấu: đặt trong ngoặc." },
      ] },
      oops: { wrong: "Katie said, “Where is everyone?”", right: "Katie: Where is everyone?", tip: "In a play script, write the name and a colon.", tipVi: "Trong kịch bản, viết tên và dấu hai chấm." },
    },

    /* ---------- Lesson 8 · Song and unit review (page 25) ---------- */
    {
      id: "8", title: "It’s show time!", titleVi: "Đến giờ biểu diễn!", sub: "The song, the show checklist and the unit quiz", subVi: "Bài hát, danh sách chuẩn bị và câu đố ôn tập",
      stop: img("show-time"), page: 25, cols: 4,
      words: [
        w("put on a costume", "mặc trang phục", "put-on-costume", "Have you put on your costume?", "Bạn mặc trang phục chưa?", { tag: "things" }),
        w("learn your lines", "học thuộc lời thoại", "lines", "We’ve learned all our lines.", "Chúng mình đã thuộc hết lời thoại.", { tag: "things" }),
        w("ready", "sẵn sàng", "ready", "We’re ready for our play.", "Chúng mình sẵn sàng cho vở kịch rồi.", { tag: "feel" }),
        w("tonight", "tối nay", "show-time", "The show is tonight!", "Buổi diễn là tối nay!", { tag: "time" }),
        w("bright", "sáng rực", "stage-lights", "The stage lights are so bright.", "Đèn sân khấu sáng rực.", { tag: "stage" }),
        w("clap", "vỗ tay", "clap", "The audience claps and cheers.", "Khán giả vỗ tay và reo hò.", { tag: "people" }),
        w("take a bow", "cúi chào", "bow", "The actors take a bow at the end.", "Cuối buổi, các diễn viên cúi chào.", { tag: "people" }),
        w("the curtain", "màn sân khấu", "curtain-up", "The curtain goes up. It’s show time!", "Màn kéo lên. Đến giờ biểu diễn!", { tag: "stage" }),
      ],
      callsheet: {
        title: "The show checklist", titleVi: "Danh sách chuẩn bị buổi diễn",
        how: "Ask the cast. Tap a job to hear the question, then tick it.", howVi: "Hỏi các diễn viên. Chạm vào việc để nghe câu hỏi, rồi đánh dấu.",
        jobs: [
          ["Have you put on your costume?", "Yes, I have. I’ve put it on.", "Bạn mặc trang phục chưa?", "put-on-costume"],
          ["Have you learned your lines?", "Yes, I have. I know them all.", "Bạn thuộc lời thoại chưa?", "lines"],
          ["Has Ed built the set?", "Yes, he’s already built it.", "Ed dựng cảnh trí chưa?", "build-set"],
          ["Have they turned on the stage lights?", "Yes, they’ve just turned them on.", "Họ bật đèn sân khấu chưa?", "stage-lights"],
          ["Has the audience come in yet?", "Yes! It’s show time!", "Khán giả vào chưa?", "audience"],
        ],
        song: "Song: “It’s show time!”, Student Book page 25. Sing it with the recording in class.", songVi: "Bài hát “It’s show time!”, Sách học sinh trang 25. Hát theo băng trên lớp.",
      },
      quiz: {
        title: "The unit quiz", titleVi: "Câu đố ôn tập",
        items: [
          ["(noun) the people who watch a play. What is the word?", "the audience"],
          ["Which letter is silent in knew?", "k"],
          ["Correct the sentence: I’ve visited the museum yesterday.", "I visited the museum yesterday."],
          ["Correct the sentence: I haven’t learned the script already.", "I haven’t learned the script yet."],
          ["Put just in the sentence: Karen has finished the costumes.", "Karen has just finished the costumes."],
          ["Who is Sherlock Holmes?", "A detective."],
          ["Why is there a model of Holmes in the chair?", "Holmes wants people to think he’s at home."],
          ["Answer: Have you ever been in a play?", "Yes, I have. / No, I haven’t."],
          ["How do we write what people do in a play script?", "In brackets: stage directions."],
          ["(noun) the clothes an actor wears in a play. What is the word?", "a costume"],
        ],
      },
      grammar: { title: "Fix the sentence", titleVi: "Sửa câu", steps: [
        { step: "Step 1 · Past or perfect", title: "A finished time → simple past", titleVi: "Có thời điểm → quá khứ đơn", formula: "I + verb-ed + yesterday",
          arrows: [["I’ve visited … yesterday", "I visited … yesterday", "yesterday là thời gian đã qua → quá khứ đơn."], ["I’ve been in a play.", "(no time word)", "Không có thời điểm → giữ hiện tại hoàn thành."]],
          en: "yesterday needs the simple past.", vi: "yesterday đi với quá khứ đơn.", image: img("museum"),
          examples: [["I visited the museum yesterday.", "Hôm qua mình đã tham quan bảo tàng."]] },
        { step: "Step 2 · yet or already", title: "Negatives take yet", titleVi: "Câu phủ định dùng yet", formula: "I + haven’t + V3 + yet",
          arrows: [["haven’t … already", "haven’t … yet", "Câu phủ định → yet."], ["Have you … already?", "Have you … yet?", "Câu hỏi thường dùng yet."]],
          en: "Use yet in negatives and questions.", vi: "Dùng yet trong câu phủ định và câu hỏi.", image: img("learn-script"),
          examples: [["I haven’t learned the script yet.", "Mình vẫn chưa học thuộc kịch bản."]] },
        { step: "Step 3 · just", title: "just goes before the verb", titleVi: "just đứng trước động từ", formula: "has + just + V3",
          arrows: [["has finished", "has just finished", "just chen giữa has và V3."]],
          en: "Put just between has and the verb.", vi: "Đặt just giữa has và động từ.", image: img("finish-costumes"),
          examples: [["Karen has just finished the costumes.", "Karen vừa may xong trang phục."]] },
        { step: "Step 4 · Short answers", title: "Have you …? → I have.", titleVi: "Have you …? → I have.", formula: "Have you ever + V3? → Yes, I have. / No, I haven’t.",
          arrows: [["Yes, I did.", "Yes, I have.", "Câu hỏi với have → trả lời với have."], ["No, I didn’t.", "No, I haven’t.", "Phủ định: haven’t."]],
          en: "Answer with the word in the question.", vi: "Trả lời bằng trợ động từ trong câu hỏi.", image: img("be-in-play"),
          examples: [["Have you ever been in a play? Yes, I have.", "Bạn đã từng diễn kịch chưa? Rồi."]] },
      ], slides: [
        { step: 1, bad: "I’ve visited the museum yesterday.", line: "[who:I] [key:visited] [plain:the museum] [ask:yesterday].", vi: "Hôm qua mình đã tham quan bảo tàng." },
        { step: 1, top: "No time word", line: "[who:I|be:’ve] [key:been] [plain:in a play].", vi: "Mình đã từng diễn kịch." },
        { step: 2, bad: "I haven’t learned the script already.", line: "[who:I] [be:haven’t] [key:learned] [plain:the script] [ask:yet].", vi: "Mình vẫn chưa học thuộc kịch bản." },
        { step: 3, bad: "Karen has finished just the costumes.", build: [["[who:Karen]", "Karen"], ["[be:has]", "đã"], ["[ask:just]", "vừa"], ["[key:finished]", "làm xong"], ["[plain:the costumes].", "trang phục"]], vi: "Karen vừa may xong trang phục." },
        { step: 4, bad: "Have you ever been in a play? Yes, I did.", line: "[plain:Yes,] [who:I] [be:have].", vi: "Rồi, mình từng diễn rồi." },
        { step: 2, image: img("lines"), ask: { q: "[be:Have] [who:you] [key:learned] [plain:your lines] [ask:yet / already]?", a: "[be:Have] [who:you] [key:learned] [plain:your lines] [ask:yet]?" }, vi: "yet hay already?", aVi: "Bạn thuộc lời thoại chưa?" },
        { step: 1, image: img("paint-set"), ask: { q: "[who:We] [key:painted / have painted] [plain:the set] [ask:last week].", a: "[who:We] [key:painted] [plain:the set] [ask:last week]." }, vi: "Chọn thì đúng.", aVi: "Tuần trước chúng mình đã vẽ cảnh trí." },
      ] },
      oops: { wrong: "Have you finished yet the costumes?", right: "Have you finished the costumes yet?", tip: "yet goes at the very end of the question.", tipVi: "yet đứng ở cuối cùng của câu hỏi." },
    },
  ];

  /* questions: 9 or 10 per lesson plus a mixed set */
  const Q = [];
  const mc = (id, lesson, prompt, options, extra = {}) => Q.push({ id, lesson, mode: "mc", prompt, answer: options[0], options, ...extra });
  const tf = (id, lesson, prompt, yes, extra = {}) => Q.push({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: yes ? "True" : "False", ...extra });
  const blank = (id, lesson, prompt, answer, accept = [], extra = {}) => Q.push({ id, lesson, mode: "blank", prompt, answer, accept: [...new Set([answer, answer.replace(/’/g, "'"), ...accept])], ...extra });
  const scramble = (id, lesson, answer, extra = {}) => Q.push({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  mc("l1-01", "1", "When is the club’s play?", ["tonight", "last week", "next year"], { image: img("story-1"), hint: "Read what Fin says first." });
  mc("l1-02", "1", "Who hasn’t learned his lines yet?", ["Ed", "Fin", "Libby"], { image: img("story-1"), hint: "Look at panel 1." });
  mc("l1-03", "1", "What has Libby just finished?", ["the costumes", "the set", "the script"], { image: img("story-2"), hint: "Look at panel 2." });
  tf("l1-04", "1", "Kate helps Ed with his lines.", true, { image: img("story-3"), hint: "They read the lines together." });
  tf("l1-05", "1", "The audience isn’t there yet when Fin says “It’s show time!”", false, { image: img("story-4"), hint: "“The audience is here.”" });
  tf("l1-06", "1", "Ed has been in a play before.", false, { image: img("story-6"), hint: "He says, “I’ve never been in a play before.”" });
  mc("l1-07", "1", "How does Ed feel before the show?", ["nervous and excited", "bored and tired", "angry"], { image: img("story-4"), hint: "Read panel 4." });
  mc("l1-08", "1", "Who whispers Ed’s line to him?", ["Kate", "Fin", "the audience"], { image: img("story-5"), hint: "Look at panel 5." });
  scramble("l1-09", "1", "I haven’t learned my lines yet!", { hint: "yet goes at the end." });

  mc("l2-01", "2", "The people who watch a play are the ___.", ["audience", "stage", "script"], { image: img("audience"), hint: "They sit and watch." });
  mc("l2-02", "2", "The actors stand on the ___.", ["stage", "audience", "lines"], { image: img("stage"), hint: "The place for the play." });
  mc("l2-03", "2", "Libby has made a ___ for the play.", ["costume", "stage", "audience"], { image: img("costume"), hint: "Clothes for the actors." });
  mc("l2-04", "2", "You have to learn the ___ before the show.", ["script", "set", "stage lights"], { image: img("script"), hint: "The words of the play." });
  tf("l2-05", "2", "The set is the house, the trees and the things on the stage.", true, { image: img("set"), hint: "Ed built it." });
  mc("l2-06", "2", "Which letter is silent in knew?", ["k", "n", "w"], { hint: "Say it: new." });
  mc("l2-07", "2", "Which letters are silent in straight?", ["gh", "st", "ai"], { image: img("audience"), hint: "Say it: strait." });
  mc("l2-08", "2", "Which letter is silent in write?", ["w", "r", "t"], { hint: "Say it: rite." });
  blank("l2-09", "2", "Kate knows all her ___. (the words she says in the play)", "lines", [], { image: img("lines"), hint: "l _ _ _ s" });
  blank("l2-10", "2", "The stage ___ are so bright! (they light the stage)", "lights", [], { image: img("stage-lights"), hint: "l _ _ _ _ s" });

  mc("l3-01", "3", "I ___ the museum three days ago.", ["visited", "have visited", "visit"], { image: img("museum"), hint: "three days ago is a finished time." });
  mc("l3-02", "3", "I ___ in this house for four years.", ["’ve lived", "lived", "live"], { image: img("house"), hint: "It is still true now." });
  mc("l3-03", "3", "We ___ the set yesterday.", ["painted", "have painted", "paint"], { image: img("paint-set"), hint: "yesterday is a finished time." });
  mc("l3-04", "3", "Have you ever been in a play?", ["Yes, I have.", "Yes, I did.", "Yes, I was."], { image: img("be-in-play"), hint: "Answer with have." });
  mc("l3-05", "3", "When ___ you make the costume?", ["did", "have", "are"], { image: img("make-costume"), hint: "A question about when: simple past." });
  tf("l3-06", "3", "“I’ve been in a play last year.” is right.", false, { hint: "last year needs the simple past." });
  tf("l3-07", "3", "We use the present perfect when there is no time word.", true, { hint: "I’ve been in a play." });
  blank("l3-08", "3", "I ___ a costume last weekend. (make)", "made", [], { image: img("make-costume"), hint: "make → made" });
  blank("l3-09", "3", "I’ve ___ this show twice. (watch)", "watched", [], { image: img("watch-show"), hint: "watch → watched" });
  scramble("l3-10", "3", "Have you ever been in a play?", { image: img("be-in-play"), hint: "Start with Have." });

  mc("l4-01", "4", "I’ve ___ built the set.", ["already", "yet", "before"], { image: img("build-set"), hint: "It goes between have and the verb." });
  mc("l4-02", "4", "I haven’t learned the script ___.", ["yet", "already", "just"], { image: img("learn-script"), hint: "A negative sentence." });
  mc("l4-03", "4", "Karen has ___ finished the costumes. She did it a moment ago.", ["just", "yet", "before"], { image: img("finish-costumes"), hint: "A moment ago." });
  mc("l4-04", "4", "I haven’t been in a play ___.", ["before", "already", "just"], { image: img("be-in-play"), hint: "It goes at the end." });
  mc("l4-05", "4", "Have you eaten your breakfast ___?", ["yet", "before", "just"], { hint: "A question." });
  tf("l4-06", "4", "Amy has met a famous person before.", true, { image: img("famous-person"), hint: "Read the sentence again." });
  mc("l4-07", "4", "How does the writer feel about the play?", ["a bit nervous, but excited", "bored", "angry"], { image: img("nervous"), hint: "“I’m a bit nervous, but I’m excited, too.”" });
  blank("l4-08", "4", "Cat hasn’t traveled by plane ___.", "yet", [], { hint: "A negative sentence." });
  blank("l4-09", "4", "Billy and I have ___ watched the movie. (we did it early)", "already", [], { hint: "a l _ _ _ _ y" });
  scramble("l4-10", "4", "Karen has just finished the costumes.", { image: img("finish-costumes"), hint: "just goes before finished." });

  mc("l5-01", "5", "Who is Sherlock Holmes?", ["a detective", "a criminal", "a police officer"], { image: img("holmes"), hint: "Read the list of characters." });
  mc("l5-02", "5", "What is Holmes looking for?", ["a diamond", "a notebook", "a model"], { image: img("diamond"), hint: "The Crown …" });
  mc("l5-03", "5", "When was the diamond stolen?", ["last week", "yesterday", "last year"], { image: img("robbery"), hint: "Read Watson’s second line." });
  tf("l5-04", "5", "There is a model of Watson by the window.", false, { image: img("model"), hint: "It is a model of Holmes." });
  tf("l5-05", "5", "Holmes wants Watson to take a note to the police.", true, { image: img("notebook"), hint: "Read Holmes’s last line." });
  mc("l5-06", "5", "Who is trying to attack Holmes?", ["Sebastian Moran", "Billy", "Dr. Watson"], { image: img("moran"), hint: "Holmes says the name." });
  mc("l5-07", "5", "Why doesn’t Holmes tell the police?", ["He hasn’t found the diamond yet.", "He is busy.", "He doesn’t like the police."], { passage: "Holmes: Because I haven’t found out where the diamond is yet.", hint: "Read Holmes’s answer." });
  tf("l5-08", "5", "Watson thinks it is dangerous.", true, { hint: "“This is dangerous.”" });
  mc("l5-09", "5", "Who is Sam Merton?", ["Moran’s friend", "Holmes’s friend", "a police officer"], { image: img("merton"), hint: "Read the list of characters." });
  scramble("l5-10", "5", "The diamond was stolen last week.", { image: img("robbery"), hint: "Start with The diamond." });

  mc("l6-01", "6", "Who comes to arrest Moran?", ["the police", "Billy", "Watson’s friend"], { image: img("police"), hint: "Holmes sends a note to them." });
  mc("l6-02", "6", "Holmes goes into the ___.", ["bedroom", "kitchen", "garden"], { image: img("bedroom"), hint: "Look at the picture." });
  mc("l6-03", "6", "Have you ever read a detective story?", ["Yes, I have.", "Yes, I do.", "Yes, I am."], { image: img("detective-story"), hint: "Answer with have." });
  mc("l6-04", "6", "Start a guess with ___.", ["I think", "I has", "I am think"], { hint: "I think they run away." });
  tf("l6-05", "6", "“Run away” means to stay in the room.", false, { image: img("run-away"), hint: "They leave fast." });
  tf("l6-06", "6", "In the end, Holmes takes the diamond.", true, { image: img("take-diamond"), hint: "Check with the recording in class." });
  mc("l6-07", "6", "What happens to Moran and Merton in the end?", ["The police arrest them.", "They find the diamond.", "They become detectives."], { image: img("arrest"), hint: "Holmes sent the note to the police." });
  blank("l6-08", "6", "Bad people sometimes go to ___. (a place with locked doors)", "prison", [], { image: img("prison"), hint: "p _ _ _ _ n" });
  scramble("l6-09", "6", "I think the police arrest them.", { image: img("arrest"), hint: "Start with I think." });

  mc("l7-01", "7", "At the top of a play script, we give a list of ___.", ["characters", "presents", "secrets"], { image: img("characters"), hint: "The people in the play." });
  mc("l7-02", "7", "Where is Scene 1?", ["Katie’s living room", "the street", "the kitchen"], { image: img("living-room"), hint: "Read the scene line." });
  mc("l7-03", "7", "Which is a stage direction?", ["(Dad comes in quickly.)", "Katie: Where is everyone?", "The Surprise Party"], { image: img("stage-directions"), hint: "It is in brackets." });
  tf("l7-04", "7", "In a play script, we use speech marks (“ ”).", false, { hint: "Name, colon, then the words." });
  tf("l7-05", "7", "Robbie hides a present.", true, { image: img("present"), hint: "Read the stage direction." });
  mc("l7-06", "7", "What is the family’s secret?", ["a surprise party for Katie", "a new house", "a lost dog"], { image: img("surprise"), hint: "Read the last line." });
  mc("l7-07", "7", "Who wrote “The Surprise Party”?", ["Emily Collins", "Katie", "Arthur Conan Doyle"], { hint: "Read the title line." });
  mc("l7-08", "7", "Which line is written the play-script way?", ["Katie: Where is everyone?", "Katie said, “Where is everyone?”", "“Where is everyone?” Katie"], { hint: "Name, colon, then the words." });
  scramble("l7-09", "7", "My family is keeping a secret.", { image: img("secret"), hint: "Start with My family." });

  mc("l8-01", "8", "Have you put on your costume?", ["Yes, I have.", "Yes, I did.", "Yes, I put."], { image: img("put-on-costume"), hint: "Answer with have." });
  mc("l8-02", "8", "At the end of the show, the actors take a ___.", ["bow", "costume", "script"], { image: img("bow"), hint: "They bend forward to say thank you." });
  mc("l8-03", "8", "The audience ___ at the end.", ["claps", "sleeps", "cries"], { image: img("clap"), hint: "Hands together." });
  tf("l8-04", "8", "“The curtain goes up” means the show starts.", true, { image: img("curtain-up"), hint: "Then we can see the stage." });
  mc("l8-05", "8", "I ___ the museum yesterday.", ["visited", "’ve visited", "visit"], { image: img("museum"), hint: "yesterday is a finished time." });
  mc("l8-06", "8", "I haven’t learned the script ___.", ["yet", "already", "just"], { image: img("learn-script"), hint: "A negative sentence." });
  mc("l8-07", "8", "Which letter is silent in climb?", ["b", "m", "c"], { hint: "Say it: clime." });
  blank("l8-08", "8", "We’re ___ for our play! (we can start now)", "ready", [], { image: img("ready"), hint: "r _ _ _ y" });
  scramble("l8-09", "8", "Have you finished the costumes yet?", { image: img("finish-costumes"), hint: "yet goes at the end." });

  mc("mx-01", "mix", "The detective in the play is ___.", ["Sherlock Holmes", "Sam Merton", "Billy"], { image: img("holmes") });
  mc("mx-02", "mix", "We ___ the play last Friday.", ["performed", "have performed", "perform"], { image: img("perform"), hint: "last Friday is a finished time." });
  tf("mx-03", "mix", "Stage directions go in brackets.", true, { image: img("stage-directions") });
  mc("mx-04", "mix", "Which word has a silent letter?", ["listen", "stage", "play"], { hint: "Which letter can’t you hear?" });
  mc("mx-05", "mix", "Ed has ___ been in a play before.", ["never", "yet", "just"], { image: img("story-6"), hint: "It means not at any time." });

  const collectIds = [["2", 0], ["2", 1], ["2", 2], ["2", 3], ["2", 4], ["2", 7], ["4", 2], ["5", 0], ["5", 1], ["6", 0], ["8", 5], ["8", 6]];
  const L = (id) => lessons.find((x) => x.id === id);

  window.PEA_UNIT = {
    meta: { id: "ff5-unit2-dressing-room", title: "The Dressing Room", titleWords: ["The", "Dressing", "Room"], course: "Family and Friends 5 · Unit 2", home: "../../Family-and-Friends.html#book-5" },
    design: {
      concept: "backstage at the club’s school play: the child gets the show ready in the dressing room, one call per lesson, from the first rehearsal to the curtain going up",
      navigation: "a row of dressing-room doors with a gold star on each, one per lesson; the star fills as the lesson’s words are heard; then the mirror, the prop box and the intermission games",
      signature: "word cards tucked into the frame of a make-up mirror; grammar on typed script pages with cue cards; the big review turns on the bulbs round the mirror one by one until the curtain goes up",
      fonts: ["Playfair Display", "Mulish", "Mali"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["mirror bulbs", "velvet curtain", "dressing-room doors with stars", "typed script pages", "cue cards"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A school stage seen from the side, red velvet curtains half open, the friends in costume getting ready by a make-up mirror with round bulbs",
      line: "Go backstage, get the show ready and turn on every mirror light.", lineVi: "Vào hậu trường, chuẩn bị buổi diễn và bật sáng mọi bóng đèn quanh gương.", start: "Open door 1", focus: "50% 40%" },
    guide: { name: "Libby", image: img("libby"), alt: "Libby holding a costume on a hanger and a script",
      hello: "Hi, I’m Libby! I’ve just finished the costumes. Now help me get the show ready!", helloVi: "Chào, mình là Libby! Mình vừa may xong trang phục. Giờ giúp mình chuẩn bị buổi diễn nhé!" },
    lessons,
    final: {
      intro: "Twelve bulbs round the dressing-room mirror are still off. Answer a question to turn each one on, then the curtain goes up.",
      introVi: "Mười hai bóng đèn quanh gương vẫn còn tắt. Trả lời đúng để bật từng bóng, rồi màn sẽ kéo lên.",
      summary: [
        { lesson: "Getting ready for the show", lessonVi: "Chuẩn bị cho buổi diễn", cue: "Have you learned your lines?", cueVi: "Em thuộc lời thoại chưa?", reply: "I haven’t learned my lines yet!", replyVi: "Mình vẫn chưa thuộc lời thoại!", key: "Have you …? · haven’t … yet", keyVi: "Have you …? · haven’t … yet (chưa)" },
        { lesson: "Backstage words", lessonVi: "Từ vựng hậu trường", cue: "Who watches the play?", cueVi: "Ai xem vở kịch?", reply: "The audience sat up very straight.", replyVi: "Khán giả ngồi thẳng lưng.", key: "silent letters: knew, straight", keyVi: "chữ câm: knew, straight" },
        { lesson: "Then or ever?", lessonVi: "Lúc đó hay từng?", cue: "Have you ever been in a play?", cueVi: "Bạn đã từng diễn kịch chưa?", reply: "Yes, I have. I was in a play last year.", replyVi: "Rồi. Mình diễn kịch năm ngoái.", key: "ever → have + V3 · when → simple past", keyVi: "ever → hiện tại hoàn thành · when → quá khứ đơn" },
        { lesson: "Already or yet?", lessonVi: "Rồi hay chưa?", cue: "Has Karen finished the costumes?", cueVi: "Karen may xong trang phục chưa?", reply: "Yes, she’s just finished them.", replyVi: "Rồi, bạn ấy vừa may xong.", key: "already / just before the verb · yet at the end", keyVi: "already / just trước động từ · yet ở cuối" },
        { lesson: "The Crown Diamond", lessonVi: "Viên kim cương Vương miện", cue: "Who is Sherlock Holmes?", cueVi: "Sherlock Holmes là ai?", reply: "He’s a detective. He’s looking for a diamond.", replyVi: "Ông ấy là thám tử. Ông ấy đang tìm một viên kim cương.", key: "was stolen · because", keyVi: "was stolen (bị đánh cắp) · because" },
        { lesson: "What happens next?", lessonVi: "Chuyện gì xảy ra tiếp?", cue: "What do you think happens next?", cueVi: "Em nghĩ chuyện gì xảy ra tiếp?", reply: "I think the police arrest them.", replyVi: "Mình nghĩ cảnh sát bắt chúng.", key: "I think … · Yes, I have.", keyVi: "I think … · Yes, I have." },
        { lesson: "Write a play script", lessonVi: "Viết kịch bản", cue: "How do you write a line?", cueVi: "Viết một câu thoại thế nào?", reply: "Katie: Where is everyone?", replyVi: "Katie: Mọi người đâu cả rồi?", key: "Name: words · (stage directions)", keyVi: "Tên: lời nói · (chỉ dẫn sân khấu)" },
        { lesson: "It’s show time!", lessonVi: "Đến giờ biểu diễn!", cue: "Have you put on your costume?", cueVi: "Bạn mặc trang phục chưa?", reply: "Yes, I have. We’re ready!", replyVi: "Rồi. Chúng mình sẵn sàng rồi!", key: "yet at the end of a question", keyVi: "yet ở cuối câu hỏi" },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
      stop: img("mirror"),
    },
    collect: {
      lock: "bulbs",
      items: collectIds.map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image, tag: x.tag }; }),
      board: "{n} of {total} mirror lights on", boardVi: "Đã bật {n}/{total} bóng đèn",
      got: "A light is on: {word}!", gotVi: "Đã bật đèn: {vi}!",
      all: "Every light is on. Curtain up!", allVi: "Mọi bóng đèn đã sáng. Kéo màn lên nào!",
      some: "Keep going: more lights to turn on.", someVi: "Tiếp tục nào: còn bóng đèn chưa bật.",
      again: "Turn the lights off and play again", againVi: "Tắt đèn và chơi lại",
      how: "Answer the question. A right answer turns on the next light.",
      finish: "The show is ready!", cheerAll: "Star of the show!", cheerSome: "Nearly ready!",
    },
    questions: Q,
  };
})();
