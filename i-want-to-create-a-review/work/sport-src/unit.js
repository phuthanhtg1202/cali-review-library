/* Dino Discovery, Everybody Up 1 Unit 5 (The Park).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by this unit's own design, assets/js/journal.js.
   Format: .claude/skills/adventure-review-page/references/content.md */
(() => {
  const img = (name) => `assets/img/${name}`;
  const N = { flower: ["flower", "bông hoa"], tree: ["tree", "cây"], rock: ["rock", "hòn đá"], river: ["river", "dòng sông"], hill: ["hill", "ngọn đồi"], lake: ["lake", "hồ"] };
  const nature = Object.entries(N).map(([k, [word, vi]]) => ({ word, vi, image: img(`nature-${k}.webp`), model: `I can see a ${word}.`, modelVi: `Tôi có thể nhìn thấy ${vi}.` }));
  const A = [["soccer", "play soccer", "chơi bóng đá"], ["rope", "jump rope", "nhảy dây"], ["kite", "fly a kite", "thả diều"], ["bike", "ride a bike", "đi xe đạp"]];
  const activities = A.map(([k, word, vi]) => ({ key: k, word, vi, image: img(`activity-${k === "rope" ? "jump-rope" : k === "kite" ? "fly-kite" : k === "bike" ? "ride-bike" : "soccer"}.webp`), model: `I can ${word}.`, modelVi: `Tôi có thể ${vi}.` }));
  const AN = [["turtle", "a", "con rùa"], ["frog", "a", "con ếch"], ["spider", "a", "con nhện"], ["ant", "an", "con kiến"]];
  const animals = AN.map(([word, art, vi]) => ({ word, art, vi, image: img(`animal-${word}.webp`), model: `Can you see ${art} ${word}?`, modelVi: `Bạn có nhìn thấy ${vi} không?` }));

  /* grammar slides: one small idea per slide, very few words, opened from a field note.
     build: one piece per slide, the new piece lit with what it means, then the whole sentence.
     Format: .claude/skills/adventure-review-page/references/content.md, section "Grammar slides" */
  const SLIDES = {
    l1: [
      { step: 1, image: img("niko-binoculars.png"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:can]", "có thể"], ["[who:you]", "bạn"], ["[key:see]?", "nhìn thấy"]], vi: "Bạn có thể nhìn thấy gì?" },
      { step: 2, image: img("nature-tree.webp"), top: "One thing", line: "[key:a] [plain:tree]", vi: "Một vật: thêm a", say: "a tree" },
      { step: 2, image: img("nature-tree.webp"), build: [["[who:I]", "tôi"], ["[be:can]", "có thể"], ["[key:see]", "nhìn thấy"], ["[plain:a tree].", "một cái cây"]], vi: "Tôi có thể nhìn thấy một cái cây." },
      { step: 3, images: [img("nature-flower.webp"), img("nature-flower.webp"), img("nature-flower.webp")], top: "Many things", line: "[plain:flower] → [plain:flower|key:s]", vi: "Nhiều vật: thêm -s", say: "flower, flowers" },
      { step: 3, line: "[key:a] [plain:flower]", line2: "[plain:flower|key:s]", vi: "Một: a flower. Nhiều: flowers, không có a.", say: "a flower. flowers." },
      { step: 3, images: [img("nature-flower.webp"), img("nature-flower.webp"), img("nature-flower.webp")], bad: "I can see a flowers.", line: "[who:I] [be:can] [key:see] [plain:flower|key:s].", vi: "Nhiều vật thì bỏ a." },
      { step: 3, image: img("nature-rock.webp"), ask: { q: "[ask:What] [be:can] [who:you] [key:see]?", a: "[who:I] [be:can] [key:see] [plain:a rock]." }, vi: "Bạn có thể nhìn thấy gì?", aVi: "Tôi có thể nhìn thấy một hòn đá." },
    ],
    l2: [
      { step: 1, image: img("activity-soccer.webp"), top: "I can do it", line: "[be:can]", vi: "can: có thể, làm được", say: "can" },
      { step: 1, image: img("observe-soccer-can.webp"), build: [["[who:I]", "tôi"], ["[be:can]", "có thể"], ["[key:play soccer].", "chơi bóng đá"]], vi: "Tôi có thể chơi bóng đá." },
      { step: 2, pair: ["can’t", "cannot"], vi: "can’t là cách viết ngắn của cannot", say: "can’t. cannot." },
      { step: 2, image: img("observe-kite-cant.webp"), build: [["[who:I]", "tôi"], ["[be:can’t]", "không thể"], ["[key:fly a kite].", "thả diều"]], vi: "Tôi không thể thả diều." },
      { step: 3, images: [img("observe-bike-can.webp"), img("observe-rope-cant.webp")], line: "[who:I] [be:can] [key:ride a bike].", line2: "[who:I] [be:can’t] [key:jump rope].", vi: "Một điều làm được, một điều chưa làm được." },
      { step: 3, image: img("observe-bike-can.webp"), bad: "I can to ride a bike.", line: "[who:I] [be:can] [key:ride a bike].", vi: "Sau can không có to." },
      { step: 3, image: img("observe-soccer-can.webp"), ask: { q: "[be:Can] [who:you] [key:play soccer]?", a: "[plain:Yes!] [who:I] [be:can] [key:play soccer]." }, vi: "Bạn có thể chơi bóng đá không?", aVi: "Có! Tôi có thể chơi bóng đá." },
      { step: 3, image: img("observe-kite-cant.webp"), ask: { q: "[be:Can] [who:you] [key:fly a kite]?", a: "[plain:No.] [who:I] [be:can’t] [key:fly a kite]." }, vi: "Bạn có thể thả diều không?", aVi: "Không. Tôi không thể thả diều." },
    ],
    l3: [
      { step: 1, image: img("story-kite-stuck.webp"), top: "A problem", build: [["[plain:Oh, no!]", "ôi không"], ["[who:My]", "của con"], ["[key:kite]!", "cái diều"]], vi: "Ôi không! Cái diều của con!" },
      { step: 2, image: img("story-ask-dad.webp"), top: "Ask nicely", build: [["[key:Please]", "làm ơn"], ["[be:help]", "giúp"], ["[who:me].", "con"]], vi: "Làm ơn giúp con." },
      { step: 2, image: img("story-ask-dad.webp"), line: "[plain:Sure.]", vi: "Được chứ.", say: "Sure." },
      { step: 3, image: img("story-dad-helps.webp"), build: [["[key:Thanks],", "cảm ơn"], ["[plain:Dad].", "bố"]], vi: "Cảm ơn bố." },
      { step: 3, image: img("story-dad-helps.webp"), build: [["[who:You’re]", "bạn, bố"], ["[key:welcome].", "không có gì"]], vi: "Không có gì." },
      { step: 3, image: img("story-dad-helps.webp"), ask: { q: "[key:Thanks]!", a: "[who:You’re] [key:welcome]." }, vi: "Cảm ơn!", aVi: "Không có gì." },
      { step: 4, image: img("story-mike-helps.webp"), build: [["[who:I]", "con"], ["[be:can]", "có thể"], ["[key:help]", "giúp"], ["[who:you].", "bố"]], vi: "Con có thể giúp bố." },
    ],
    l4: [
      { step: 1, image: img("animal-turtle.webp"), top: "Ask", build: [["[be:Can]", "có thể"], ["[who:you]", "bạn"], ["[key:see]", "nhìn thấy"], ["[plain:a turtle]?", "một con rùa"]], vi: "Bạn có nhìn thấy con rùa không?" },
      { step: 2, image: img("animal-ant.webp"), line: "[key:a] [plain:turtle]", line2: "[key:an] [plain:ant]", vi: "Trước a, e, i, o, u: dùng an", say: "a turtle. an ant." },
      { step: 2, image: img("animal-ant.webp"), bad: "Can you see a ant?", line: "[be:Can] [who:you] [key:see] [plain:an ant]?", vi: "ant bắt đầu bằng a, nên dùng an." },
      { step: 3, image: img("animal-frog.webp"), top: "I see it", build: [["[plain:Yes],", "có"], ["[who:I]", "tôi"], ["[be:can].", "nhìn thấy được"]], vi: "Có, tôi nhìn thấy." },
      { step: 4, image: img("niko-binoculars.png"), top: "I don’t see it", build: [["[plain:No],", "không"], ["[who:I]", "tôi"], ["[be:can’t].", "không nhìn thấy được"]], vi: "Không, tôi không nhìn thấy." },
      { step: 4, image: img("animal-spider.webp"), ask: { q: "[be:Can] [who:you] [key:see] [plain:a spider]?", a: "[plain:Yes], [who:I] [be:can]." }, vi: "Bạn có nhìn thấy con nhện không?", aVi: "Có, tôi nhìn thấy." },
      { step: 4, image: img("niko-binoculars.png"), ask: { q: "[be:Can] [who:you] [key:see] [plain:an ant]?", a: "[plain:No], [who:I] [be:can’t]." }, vi: "Bạn có nhìn thấy con kiến không?", aVi: "Không, tôi không nhìn thấy." },
    ],
  };

  window.PEA_UNIT = {
    meta: { id: "eu1-unit5-dino-discovery", title: "Dino Discovery", titleWords: ["Dino", "Discovery"], course: "Everybody Up 1, Unit 5" },
    /* this page's own design, recorded so the next unit can choose something different */
    design: {
      concept: "Niko's field journal: the valley photo fills the screen, then a ruled explorer's notebook slides up over it",
      navigation: "notebook index tabs, one per expedition day, plus field review, practice trail and camp games",
      signature: "polaroid word specimens stamped SPOTTED, a binocular viewfinder in the sentence lab, a film-strip story, a field guide that fills in",
      fonts: ["Baloo 2", "Patrick Hand", "Lexend"],
      palette: ["#3a4415", "#f6b93b", "#5a8a28", "#e2673a", "#2f80b5", "#fbf3e1"],
      motifs: ["ruled paper", "washi tape", "footprints", "rubber stamps", "luggage tag"],
    },
    theme: {
      colors: {
        /* a prehistoric valley: olive jungle, fossil amber, fern, volcano orange, lake blue (Zoo is forest green) */
        deep: "#3a4415", accent1: "#f6b93b", accent2: "#5a8a28", accent3: "#e2673a", accent4: "#2f80b5",
        sky: "#e3eff6", paper: "#fbf3e1", ground: "#c4d79a", groundEdge: "#98b45f", path: "#ecd9a8",
      },
    },
    hero: {
      image: img("dino-wilderness.webp"),
      alt: "A sunny dinosaur valley with a tall tree, a lake, a river, a hill and friendly dinosaurs",
      line: "The dinosaur park is full of things to find. Can you find them all?",
      lineVi: "Công viên khủng long có rất nhiều thứ để tìm. Em có tìm được hết không?",
      start: "Open the journal",
    },
    guide: { name: "Niko", image: img("niko-cutout.webp"), alt: "Niko the explorer, walking", face: img("niko-face.webp"), hello: "Hi, I’m Niko! Let’s explore." },

    lessons: [
      {
        id: "1", title: "What can you see?", titleVi: "Em nhìn thấy gì?", sub: "Name the things in the park.", subVi: "Gọi tên những thứ trong công viên",
        stop: img("nature-lake.webp"), words: nature, cols: 3,
        grammar: { steps: [
          { step: "Step 1 · Ask · Hỏi", title: "Ask what someone sees", titleVi: "Hỏi ai đó nhìn thấy gì", formula: "What + can + you + see?", en: "Use this question to ask what someone can see.", vi: "Dùng câu hỏi này khi muốn biết người khác nhìn thấy gì.", image: img("niko-binoculars.png"), fit: true, examples: [["What can you see?", "Bạn có thể nhìn thấy gì?"], ["I can see a lake.", "Tôi có thể nhìn thấy một cái hồ."]] },
          { step: "Step 2 · One · Một vật", title: "Name one thing", titleVi: "Nói về một vật", formula: "I can see + a + tree", en: "Put a before one thing.", vi: "Dùng “a” trước một danh từ số ít.", image: img("nature-tree.webp"), examples: [["I can see a tree.", "Tôi có thể nhìn thấy một cái cây."], ["I can see a rock.", "Tôi có thể nhìn thấy một hòn đá."]] },
          { step: "Step 3 · Many · Nhiều vật", title: "Name more than one", titleVi: "Nói về nhiều vật", formula: "I can see + flowers", en: "For more than one, add -s and drop a.", vi: "Không dùng “a” trước danh từ số nhiều.", images: [img("nature-flower.webp"), img("nature-flower.webp"), img("nature-flower.webp")], examples: [["I can see flowers.", "Tôi có thể nhìn thấy những bông hoa."], ["I can see rocks.", "Tôi có thể nhìn thấy những hòn đá."]] },
        ], slides: SLIDES.l1 },
        builder: {
          how: "Pick a thing and how many, then tap a coloured block to hear it.",
          pickers: [
            { label: "Pick a thing", labelVi: "Chọn một vật", options: nature.map((w) => ({ label: w.word, image: w.image })) },
            { label: "How many?", labelVi: "Bao nhiêu?", options: [{ label: "one" }, { label: "many" }] },
          ],
          rows: nature.flatMap((w, i) => [
            { pick: [i, 0], q: "[ask:What] [be:can] [who:you] [key:see]?", a: `[who:I] [be:can] [key:see] [plain:a ${w.word}].`, qVi: "Bạn có thể nhìn thấy gì?", aVi: `Tôi có thể nhìn thấy ${w.vi}.` },
            { pick: [i, 1], q: "[ask:What] [be:can] [who:you] [key:see]?", a: `[who:I] [be:can] [key:see] [plain:${w.word}s].`, qVi: "Bạn có thể nhìn thấy gì?", aVi: `Tôi có thể nhìn thấy nhiều ${w.vi}.`, count: 3 },
          ]),
          legend: [["ask", "question word"], ["be", "can"], ["who", "who"], ["key", "see"], ["plain", "the thing"]],
        },
        oops: { wrong: "I can see a flowers.", right: "I can see flowers.", tip: "More than one? Drop a.", tipVi: "Nhiều vật thì bỏ “a”." },
      },
      {
        id: "2", title: "I can, I can’t", titleVi: "Em làm được, chưa làm được", sub: "Talk about what you can do.", subVi: "Nói điều em làm được",
        stop: img("activity-soccer.webp"), words: activities, cols: 4,
        grammar: { steps: [
          { step: "Step 1 · Can · Có thể", title: "Talk about an ability", titleVi: "Nói điều mình có thể làm", formula: "I + can + play soccer", en: "Say I can, then the activity.", vi: "Dùng “I can” rồi thêm hoạt động.", image: img("observe-soccer-can.webp"), examples: [["I can play soccer.", "Tôi có thể chơi bóng đá."], ["I can jump rope.", "Tôi có thể nhảy dây."]] },
          { step: "Step 2 · Can’t · Không thể", title: "Talk about an inability", titleVi: "Nói điều mình không thể làm", formula: "I + can’t + fly a kite", en: "Can’t is the short form of cannot.", vi: "“Can’t” là dạng viết tắt của “cannot”.", image: img("observe-kite-cant.webp"), examples: [["I can’t fly a kite.", "Tôi không thể thả diều."], ["I can’t ride a bike.", "Tôi không thể đi xe đạp."]] },
          { step: "Step 3 · Both · Cả hai", title: "Say both ideas", titleVi: "Nói hai ý đối lập", formula: "I can … → I can’t …", en: "Say one thing you can do and one you can’t.", vi: "Nói một điều mình làm được và một điều mình chưa làm được.", images: [img("observe-bike-can.webp"), img("observe-rope-cant.webp")], examples: [["I can ride a bike. I can’t jump rope.", "Tôi có thể đi xe đạp. Tôi không thể nhảy dây."], ["I can fly a kite. I can’t play soccer.", "Tôi có thể thả diều. Tôi không thể chơi bóng đá."]] },
        ], slides: SLIDES.l2 },
        builder: {
          how: "Pick an activity and yes or no, then tap a coloured block to hear it.",
          pickers: [
            { label: "Pick an activity", labelVi: "Chọn hoạt động", options: activities.map((w) => ({ label: w.word, image: w.image })) },
            { label: "Can you?", labelVi: "Em làm được không?", options: [{ label: "Yes" }, { label: "No" }] },
          ],
          rows: activities.flatMap((w, i) => [
            { pick: [i, 0], q: `[be:Can] [who:you] [key:${w.word}]?`, a: `[plain:Yes!] [who:I] [be:can] [key:${w.word}].`, qVi: `Bạn có thể ${w.vi} không?`, aVi: `Có! Tôi có thể ${w.vi}.`, image: img(`observe-${w.key}-can.webp`), tag: "can" },
            { pick: [i, 1], q: `[be:Can] [who:you] [key:${w.word}]?`, a: `[plain:No.] [who:I] [be:can’t] [key:${w.word}].`, qVi: `Bạn có thể ${w.vi} không?`, aVi: `Không. Tôi không thể ${w.vi}.`, image: img(`observe-${w.key}-cant.webp`), tag: "can’t" },
          ]),
          legend: [["be", "can / can’t"], ["who", "who"], ["key", "activity"], ["plain", "yes or no"]],
        },
        oops: { wrong: "I can to ride a bike.", right: "I can ride a bike.", tip: "No to after can.", tipVi: "Sau “can” không dùng “to”." },
      },
      {
        id: "3", title: "My kite!", titleVi: "Cái diều của tớ!", sub: "Ask for help and say thanks.", subVi: "Nhờ giúp đỡ và nói cảm ơn",
        stop: img("story-kite-stuck.webp"), cols: 3,
        words: [
          { word: "Oh, no! My kite!", vi: "Ôi không! Cái diều của con!", image: img("story-kite-stuck.webp"), scene: true },
          { word: "Please help me.", vi: "Làm ơn giúp con với.", image: img("story-ask-dad.webp"), scene: true },
          { word: "Sure.", vi: "Được chứ.", image: img("story-ask-dad.webp"), scene: true },
          { word: "Thanks, Dad.", vi: "Cảm ơn bố.", image: img("story-dad-helps.webp"), scene: true },
          { word: "You’re welcome.", vi: "Không có gì.", image: img("story-dad-helps.webp"), scene: true },
          { word: "I can help you.", vi: "Con có thể giúp bố.", image: img("story-mike-helps.webp"), scene: true },
        ],
        grammar: { kind: "talk", steps: [
          { step: "Step 1 · Problem · Vấn đề", title: "Notice the problem", titleVi: "Nhận ra vấn đề", formula: "Oh, no! + My kite!", en: "Mike sees his kite stuck in the tree.", vi: "Mike thấy chiếc diều mắc trên cây.", image: img("story-kite-stuck.webp"), examples: [["Oh, no! My kite!", "Ôi không! Cái diều của con!"]] },
          { step: "Step 2 · Ask · Nhờ giúp", title: "Ask politely", titleVi: "Nhờ giúp đỡ lịch sự", formula: "Please + help me.", en: "Say please to ask nicely.", vi: "Đặt “please” trong lời nhờ để nói lịch sự.", image: img("story-ask-dad.webp"), examples: [["Dad, please help me!", "Bố ơi, làm ơn giúp con với!"], ["Sure.", "Được chứ."]] },
          { step: "Step 3 · Thanks · Cảm ơn", title: "Thank and reply", titleVi: "Cảm ơn và đáp lời", formula: "Thanks. → You’re welcome.", en: "Say thanks, and answer with You’re welcome.", vi: "Cảm ơn người đã giúp và đáp lại bằng “You’re welcome.”", image: img("story-dad-helps.webp"), examples: [["OK! Thanks, Dad.", "Được rồi! Cảm ơn bố."], ["You’re welcome.", "Không có gì."]] },
          { step: "Step 4 · Help · Giúp lại", title: "Offer to help", titleVi: "Đề nghị giúp đỡ", formula: "I can + help you.", en: "Mike helps Dad too.", vi: "Mike cũng giúp lại bố.", image: img("story-mike-helps.webp"), examples: [["I can help you, Dad.", "Con có thể giúp bố."]] },
        ], slides: SLIDES.l3 },
        story: {
          right: ["Dad"],
          panels: [
            { image: img("story-kite-stuck.webp"), alt: "Mike sees his kite stuck in a tree", lines: [["Mike", "Oh, no! My kite!", "Ôi không! Cái diều của con!"]] },
            { image: img("story-ask-dad.webp"), alt: "Mike asks Dad for help", lines: [["Mike", "Dad, please help me!", "Bố ơi, làm ơn giúp con với!"], ["Dad", "Sure.", "Được chứ."]] },
            { image: img("story-dad-helps.webp"), alt: "Dad gives Mike the kite", lines: [["Mike", "OK! Thanks, Dad.", "Được rồi! Cảm ơn bố."], ["Dad", "You’re welcome.", "Không có gì."]] },
            { image: img("story-mike-helps.webp"), alt: "Mike helps Dad", lines: [["Mike", "I can help you, Dad.", "Con có thể giúp bố."]] },
          ],
        },
        oops: { right: "Be helpful.", rightVi: "Hãy biết giúp đỡ người khác.", tip: "Ask with please. Say thanks.", tipVi: "Nhờ thì nói “please”, được giúp thì nói “thanks”." },
      },
      {
        id: "4", title: "Can you see a frog?", titleVi: "Em có thấy con ếch không?", sub: "Ask and answer about animals.", subVi: "Hỏi và trả lời về con vật",
        stop: img("animal-frog.webp"), words: animals, cols: 4,
        grammar: { steps: [
          { step: "Step 1 · Ask · Hỏi", title: "Ask about an animal", titleVi: "Hỏi về một con vật", formula: "Can + you + see + a turtle?", en: "Ask Can you see…? about an animal.", vi: "Dùng “Can you see…?” để hỏi người khác có nhìn thấy con vật không.", image: img("animal-turtle.webp"), examples: [["Can you see a turtle?", "Bạn có nhìn thấy một con rùa không?"], ["Can you see a frog?", "Bạn có nhìn thấy một con ếch không?"]] },
          { step: "Step 2 · A or an · Mạo từ", title: "Use an before ant", titleVi: "Dùng “an” trước “ant”", formula: "a turtle → an ant", en: "Ant starts with a vowel sound, so we say an.", vi: "“Ant” bắt đầu bằng nguyên âm nên dùng “an”.", image: img("animal-ant.webp"), examples: [["Can you see an ant?", "Bạn có nhìn thấy một con kiến không?"]] },
          { step: "Step 3 · Yes · Có", title: "Say yes", titleVi: "Trả lời có", formula: "Yes, + I + can.", en: "You can see it? Say Yes, I can.", vi: "Khi nhìn thấy con vật, trả lời “Yes, I can.”", image: img("animal-frog.webp"), examples: [["Can you see a frog?", "Bạn có nhìn thấy một con ếch không?"], ["Yes, I can.", "Có, tôi nhìn thấy."]] },
          { step: "Step 4 · No · Không", title: "Say no", titleVi: "Trả lời không", formula: "No, + I + can’t.", en: "You can’t see it? Say No, I can’t.", vi: "Khi không nhìn thấy con vật, trả lời “No, I can’t.”", image: img("niko-binoculars.png"), fit: true, examples: [["Can you see a spider?", "Bạn có nhìn thấy một con nhện không?"], ["No, I can’t.", "Không, tôi không nhìn thấy."]] },
        ], slides: SLIDES.l4 },
        builder: {
          how: "Pick an animal and yes or no, then tap a coloured block to hear it.",
          pickers: [
            { label: "Pick an animal", labelVi: "Chọn con vật", options: animals.map((w) => ({ label: w.word, image: w.image })) },
            { label: "Can you see it?", labelVi: "Em có thấy không?", options: [{ label: "Yes" }, { label: "No" }] },
          ],
          rows: animals.flatMap((w, i) => [
            { pick: [i, 0], q: `[be:Can] [who:you] [key:see] [plain:${w.art} ${w.word}]?`, a: "[plain:Yes,] [who:I] [be:can].", qVi: `Bạn có nhìn thấy ${w.vi} không?`, aVi: "Có, tôi nhìn thấy." },
            { pick: [i, 1], q: `[be:Can] [who:you] [key:see] [plain:${w.art} ${w.word}]?`, a: "[plain:No,] [who:I] [be:can’t].", qVi: `Bạn có nhìn thấy ${w.vi} không?`, aVi: "Không, tôi không nhìn thấy.", image: img("niko-binoculars.png"), tag: "Where is it?" },
          ]),
          legend: [["be", "can / can’t"], ["who", "who"], ["key", "see"], ["plain", "the animal, yes or no"]],
        },
        oops: { wrong: "Can you see a ant?", right: "Can you see an ant?", tip: "Before a, e, i, o, u, say an.", tipVi: "Trước nguyên âm a, e, i, o, u dùng “an”." },
      },
    ],

    final: {
      intro: "Look at every word again, read the story, then find all ten things in the park.",
      introVi: "Xem lại các từ, đọc truyện, rồi tìm đủ mười thứ trong công viên.",
      summary: [
        { lesson: "What can you see?", lessonVi: "Em nhìn thấy gì?", cue: "What can you see?", cueVi: "Bạn có thể nhìn thấy gì?", reply: "I can see a lake.", replyVi: "Tôi có thể nhìn thấy một cái hồ.", key: "a tree → trees", keyVi: "một vật dùng a, nhiều vật thêm -s" },
        { lesson: "I can, I can’t", lessonVi: "Làm được, chưa làm được", cue: "I can ride a bike.", cueVi: "Tôi có thể đi xe đạp.", cueLabel: "Can", reply: "I can’t fly a kite.", replyVi: "Tôi không thể thả diều.", replyLabel: "Can’t", key: "can + play, not can to play", keyVi: "sau can không có to" },
        { lesson: "My kite!", lessonVi: "Cái diều của tớ!", cue: "Please help me.", cueVi: "Làm ơn giúp tôi.", reply: "Sure.", replyVi: "Được chứ.", key: "Thanks. → You’re welcome.", keyVi: "Cảm ơn → Không có gì" },
        { lesson: "Can you see a frog?", lessonVi: "Em có thấy con ếch không?", cue: "Can you see an ant?", cueVi: "Bạn có nhìn thấy con kiến không?", reply: "Yes, I can.", replyVi: "Có, tôi nhìn thấy.", key: "a frog, an ant", keyVi: "an trước nguyên âm" },
      ],
      stories: [
        { title: "My kite!", titleVi: "Cái diều của tớ!", right: ["Dad"], lines: [
          ["Mike", "Oh, no! My kite!", "Ôi không! Cái diều của con!"], ["Mike", "Dad, please help me!", "Bố ơi, làm ơn giúp con với!"], ["Dad", "Sure.", "Được chứ."],
          ["Mike", "OK! Thanks, Dad.", "Được rồi! Cảm ơn bố."], ["Dad", "You’re welcome.", "Không có gì."], ["Mike", "I can help you, Dad.", "Con có thể giúp bố."],
        ] },
      ],
    },
    collect: {
      lock: "fog",
      items: [...nature, ...animals].map(({ word, vi, image }) => ({ word, vi, image })),
      board: "Found {n} of {total}", boardVi: "Đã tìm thấy {n}/{total}",
      got: "Yes! You found the {word}.", gotVi: "Đúng rồi! Em đã tìm thấy {vi}.",
      all: "You found everything in the park!", allVi: "Em đã tìm thấy mọi thứ trong công viên!",
      some: "You found {n} of {total}!", someVi: "Em đã tìm thấy {n}/{total}!",
      again: "Play again to find the rest.", againVi: "Chơi lại để tìm những thứ còn lại.",
      how: "{total} questions from every lesson. Each right answer clears the fog from one more thing.",
      cheerAll: "Amazing! You found everything.", cheerSome: "You found {n}!",
    },

    questions: [
      {"id": "l1-v01", "lesson": "1", "mode": "mc", "prompt": "Which word matches this picture?", "answer": "flower", "options": ["flower", "tree", "rock"], "image": "assets/img/nature-flower.webp", "hint": "Look for petals and a stem."},
      {"id": "l1-v02", "lesson": "1", "mode": "mc", "prompt": "Which word matches this picture?", "answer": "tree", "options": ["lake", "tree", "hill"], "image": "assets/img/nature-tree.webp", "hint": "It has a trunk and many leaves."},
      {"id": "l1-v03", "lesson": "1", "mode": "mc", "prompt": "Which word matches this picture?", "answer": "rock", "options": ["river", "rock", "flower"], "image": "assets/img/nature-rock.webp", "hint": "It is hard, gray, and on the ground."},
      {"id": "l1-v04", "lesson": "1", "mode": "mc", "prompt": "Which nature word means “dòng sông”?", "answer": "river", "options": ["river", "lake", "hill"], "image": "assets/img/nature-river.webp", "hint": "This water flows along a path."},
      {"id": "l1-v05", "lesson": "1", "mode": "mc", "prompt": "Name the rounded landform.", "answer": "hill", "options": ["rock", "tree", "hill"], "image": "assets/img/nature-hill.webp", "hint": "It is rounded and lower than a mountain."},
      {"id": "l1-v06", "lesson": "1", "mode": "mc", "prompt": "Which word names this still body of water?", "answer": "lake", "options": ["river", "flower", "lake"], "image": "assets/img/nature-lake.webp", "hint": "The water is wide and still."},
      {"id": "l1-m01", "lesson": "1", "mode": "blank", "prompt": "Complete the nature word: f _ o w e r", "answer": "flower", "accept": ["flower"], "image": "assets/img/nature-flower.webp", "hint": "The missing letter comes after f."},
      {"id": "l1-m02", "lesson": "1", "mode": "blank", "prompt": "Complete the nature word: r i v _ r", "answer": "river", "accept": ["river"], "image": "assets/img/nature-river.webp", "hint": "The same vowel appears twice."},
      {"id": "l1-g01", "lesson": "1", "mode": "blank", "prompt": "Complete: I can see ___ tree.", "answer": "a", "accept": ["a"], "image": "assets/img/nature-tree.webp", "hint": "There is one tree, so add the singular article."},
      {"id": "l1-g02", "lesson": "1", "mode": "blank", "prompt": "Complete: I can see three ___.", "answer": "rocks", "accept": ["rocks"], "image": "assets/img/nature-rock.webp", "hint": "More than one rock needs the plural -s."},
      {"id": "l1-s01", "lesson": "1", "mode": "scramble", "prompt": "Build the question.", "answer": "What can you see?", "words": ["What", "can", "you", "see?"], "hint": "Begin with the question word “What”."},
      {"id": "l1-s02", "lesson": "1", "mode": "scramble", "prompt": "Build the complete answer.", "answer": "I can see a hill.", "words": ["I", "can", "see", "a", "hill."], "image": "assets/img/nature-hill.webp", "hint": "Start with “I can see”."},
      {"id": "l1-d01", "lesson": "1", "mode": "blank", "prompt": "What can you see? Write only the nature noun.", "answer": "lake", "accept": ["lake", "a lake"], "image": "assets/img/nature-lake.webp", "hint": "The water is still, not flowing."},
      {"id": "l1-o01", "lesson": "1", "mode": "blank", "prompt": "Write one word: What is hard, gray, and found on the ground?", "answer": "rock", "accept": ["rock"], "hint": "It begins with r."},
      {"id": "l1-t01", "lesson": "1", "mode": "tf", "prompt": "True or False: “I can see a flowers” is correct.", "answer": "False", "hint": "Do not use “a” before a plural noun."},
      {"id": "l1-a01", "lesson": "1", "mode": "mc", "prompt": "Water is moving between two banks. Which full sentence fits?", "answer": "I can see a river.", "options": ["I can see a lake.", "I can see a river.", "I can see rivers."], "hint": "Moving water between banks is a river."},
      {"id": "l2-v01", "lesson": "2", "mode": "mc", "prompt": "Which activity is shown?", "answer": "play soccer", "options": ["jump rope", "play soccer", "ride a bike"], "image": "assets/img/activity-soccer.webp", "hint": "Look at the ball and goal."},
      {"id": "l2-v02", "lesson": "2", "mode": "mc", "prompt": "Which activity is shown?", "answer": "jump rope", "options": ["fly a kite", "jump rope", "play soccer"], "image": "assets/img/activity-jump-rope.webp", "hint": "The child is using a long rope."},
      {"id": "l2-v03", "lesson": "2", "mode": "mc", "prompt": "Which activity is shown?", "answer": "fly a kite", "options": ["ride a bike", "fly a kite", "jump rope"], "image": "assets/img/activity-fly-kite.webp", "hint": "Look up at the object in the sky."},
      {"id": "l2-v04", "lesson": "2", "mode": "mc", "prompt": "Which activity is shown?", "answer": "ride a bike", "options": ["play soccer", "ride a bike", "fly a kite"], "image": "assets/img/activity-ride-bike.webp", "hint": "The child has a helmet and two wheels."},
      {"id": "l2-c01", "lesson": "2", "mode": "mc", "prompt": "Complete the student’s sentence.", "answer": "I can play soccer.", "options": ["I can play soccer.", "I can’t play soccer.", "I can jump rope."], "image": "assets/img/observe-soccer-can.webp", "hint": "The ball reaches the goal successfully."},
      {"id": "l2-c02", "lesson": "2", "mode": "mc", "prompt": "Complete the student’s sentence.", "answer": "I can’t jump rope.", "options": ["I can jump rope.", "I can’t jump rope.", "I can’t ride a bike."], "image": "assets/img/observe-rope-cant.webp", "hint": "The rope is caught at the student’s shoes."},
      {"id": "l2-c03", "lesson": "2", "mode": "mc", "prompt": "Complete the student’s sentence.", "answer": "I can fly a kite.", "options": ["I can fly a kite.", "I can’t fly a kite.", "I can play soccer."], "image": "assets/img/observe-kite-can.webp", "hint": "The kite is high in the sky."},
      {"id": "l2-c04", "lesson": "2", "mode": "mc", "prompt": "Complete the student’s sentence.", "answer": "I can’t ride a bike.", "options": ["I can ride a bike.", "I can’t ride a bike.", "I can’t fly a kite."], "image": "assets/img/observe-bike-cant.webp", "hint": "The student is standing safely beside the bike."},
      {"id": "l2-f01", "lesson": "2", "mode": "blank", "prompt": "Complete: I ___ play soccer.", "answer": "can", "accept": ["can"], "image": "assets/img/observe-soccer-can.webp", "hint": "The student completes the action successfully."},
      {"id": "l2-f02", "lesson": "2", "mode": "blank", "prompt": "Complete: I ___ fly a kite.", "answer": "can’t", "accept": ["can’t", "can't", "cannot"], "image": "assets/img/observe-kite-cant.webp", "hint": "The kite is still on the grass."},
      {"id": "l2-s01", "lesson": "2", "mode": "scramble", "prompt": "Build the positive sentence.", "answer": "I can ride a bike.", "words": ["I", "can", "ride", "a", "bike."], "image": "assets/img/activity-ride-bike.webp", "hint": "Put “can” directly before “ride”."},
      {"id": "l2-s02", "lesson": "2", "mode": "scramble", "prompt": "Build the negative sentence.", "answer": "I can’t play soccer.", "words": ["I", "can’t", "play", "soccer."], "image": "assets/img/observe-soccer-cant.webp", "hint": "Start with “I”, then add “can’t”."},
      {"id": "l2-m01", "lesson": "2", "mode": "blank", "prompt": "Complete the activity: jump r _ p e", "answer": "rope", "accept": ["rope"], "image": "assets/img/activity-jump-rope.webp", "hint": "The missing vowel sounds like the letter name O."},
      {"id": "l2-d01", "lesson": "2", "mode": "blank", "prompt": "What can the child do? Write the activity phrase.", "answer": "ride a bike", "accept": ["ride a bike", "bike"], "image": "assets/img/observe-bike-can.webp", "hint": "Use the verb “ride” with the two-wheeled object."},
      {"id": "l2-t01", "lesson": "2", "mode": "tf", "prompt": "True or False: After “can,” we say “to ride a bike.”", "answer": "False", "hint": "Use the base activity directly after “can”."},
      {"id": "l2-a01", "lesson": "2", "mode": "blank", "prompt": "Write two words to complete: I can jump rope, but I ___ ___ a kite.", "answer": "can’t fly", "accept": ["can’t fly", "can't fly", "cannot fly"], "hint": "Use the negative form of can, then the action verb."},
      {"id": "l3-v01", "lesson": "3", "mode": "mc", "prompt": "What does Mike say when he sees the problem?", "answer": "Oh, no! My kite!", "options": ["Oh, no! My kite!", "Sure.", "You’re welcome."], "image": "assets/img/story-kite-stuck.webp", "hint": "Mike is worried because the kite is stuck."},
      {"id": "l3-v02", "lesson": "3", "mode": "mc", "prompt": "Which polite request fits this picture?", "answer": "Dad, please help me!", "options": ["Dad, please help me!", "I can help you, Dad.", "Oh, no! My kite!"], "image": "assets/img/story-ask-dad.webp", "hint": "Mike is asking Dad for help."},
      {"id": "l3-v03", "lesson": "3", "mode": "mc", "prompt": "How does Dad agree to help?", "answer": "Sure.", "options": ["Sure.", "Thanks, Dad.", "Oops!"], "image": "assets/img/story-dad-helps.webp", "hint": "Choose the friendly word that means “yes”."},
      {"id": "l3-v04", "lesson": "3", "mode": "mc", "prompt": "Which sentence shows Mike being helpful?", "answer": "I can help you, Dad.", "options": ["I can help you, Dad.", "Please help me.", "My kite!"], "image": "assets/img/story-mike-helps.webp", "hint": "Mike offers to help Dad."},
      {"id": "l3-r01", "lesson": "3", "mode": "mc", "prompt": "Why does Mike ask Dad for help?", "answer": "His kite is stuck in a tree.", "options": ["His bike is broken.", "His kite is stuck in a tree.", "He cannot see a frog."], "passage": "Mike is at the park. His kite is stuck in a tree. Mike says, “Dad, please help me!”", "hint": "Read the second sentence again."},
      {"id": "l3-r02", "lesson": "3", "mode": "mc", "prompt": "What does Dad say after Mike asks politely?", "answer": "Sure.", "options": ["Sure.", "Oh, no!", "I can’t."], "passage": "Mike says, “Dad, please help me!” Dad smiles and answers with one friendly word.", "hint": "Dad agrees to help."},
      {"id": "l3-r03", "lesson": "3", "mode": "mc", "prompt": "Who is helpful at the end?", "answer": "Mike", "options": ["Only Dad", "Mike", "No one"], "passage": "Dad helps Mike get the kite. Later, Dad needs help. Mike says, “I can help you, Dad.”", "hint": "Look at who offers help in the final sentence."},
      {"id": "l3-r04", "lesson": "3", "mode": "mc", "prompt": "Which event happens first?", "answer": "The kite gets stuck in the tree.", "options": ["Mike helps Dad.", "Dad returns the kite.", "The kite gets stuck in the tree."], "hint": "The problem must happen before anyone asks for help."},
      {"id": "l3-s01", "lesson": "3", "mode": "scramble", "prompt": "Build Mike’s polite request.", "answer": "Dad, please help me!", "words": ["Dad,", "please", "help", "me!"], "image": "assets/img/story-ask-dad.webp", "hint": "Put the name first and “please” before “help”."},
      {"id": "l3-s02", "lesson": "3", "mode": "scramble", "prompt": "Build Dad’s polite reply.", "answer": "You’re welcome.", "words": ["You’re", "welcome."], "image": "assets/img/story-dad-helps.webp", "hint": "This reply comes after “Thanks”."},
      {"id": "l3-f01", "lesson": "3", "mode": "blank", "prompt": "Complete: Please ___ me.", "answer": "help", "accept": ["help"], "hint": "This verb means “giúp”."},
      {"id": "l3-f02", "lesson": "3", "mode": "blank", "prompt": "Complete the reply: You’re ___.", "answer": "welcome", "accept": ["welcome"], "hint": "This is the polite response to “Thanks”."},
      {"id": "l3-m01", "lesson": "3", "mode": "blank", "prompt": "Complete the polite word: p l e a _ e", "answer": "please", "accept": ["please"], "hint": "The missing letter sounds like /z/ here."},
      {"id": "l3-d01", "lesson": "3", "mode": "blank", "prompt": "Write one word: What is the value of the story? Be ___.", "answer": "helpful", "accept": ["helpful"], "image": "assets/img/story-mike-helps.webp", "hint": "The word begins with help-."},
      {"id": "l3-t01", "lesson": "3", "mode": "tf", "prompt": "True or False: Mike says “Thanks, Dad” before Dad helps him.", "answer": "False", "hint": "Thanks comes after someone helps."},
      {"id": "l3-a01", "lesson": "3", "mode": "mc", "prompt": "A friend’s kite is stuck. Which two-line exchange is polite and helpful?", "answer": "Please help me. — Sure.", "options": ["Please help me. — Sure.", "Help me! — No.", "My kite! — Goodbye."], "hint": "Look for a polite request and a willing reply."},
      {"id": "l4-v01", "lesson": "4", "mode": "mc", "prompt": "Which animal is shown?", "answer": "turtle", "options": ["turtle", "frog", "spider"], "image": "assets/img/animal-turtle.webp", "hint": "It has a hard shell."},
      {"id": "l4-v02", "lesson": "4", "mode": "mc", "prompt": "Which animal is shown?", "answer": "frog", "options": ["ant", "frog", "turtle"], "image": "assets/img/animal-frog.webp", "hint": "It sits on a lily pad."},
      {"id": "l4-v03", "lesson": "4", "mode": "mc", "prompt": "Which animal has eight legs?", "answer": "spider", "options": ["ant", "spider", "frog"], "image": "assets/img/animal-spider.webp", "hint": "Count the legs carefully."},
      {"id": "l4-v04", "lesson": "4", "mode": "mc", "prompt": "Which animal is shown beside the fossil?", "answer": "ant", "options": ["spider", "ant", "turtle"], "image": "assets/img/animal-ant.webp", "hint": "It is a small insect with six legs."},
      {"id": "l4-g01", "lesson": "4", "mode": "mc", "prompt": "Choose the correct question for the picture.", "answer": "Can you see a turtle?", "options": ["Can you see a turtle?", "Can you see an turtle?", "Can see you a turtle?"], "image": "assets/img/animal-turtle.webp", "hint": "Use “Can you see” and “a” before turtle."},
      {"id": "l4-g02", "lesson": "4", "mode": "mc", "prompt": "Choose the correct question for the picture.", "answer": "Can you see an ant?", "options": ["Can you see a ant?", "Can you see an ant?", "Can you an ant see?"], "image": "assets/img/animal-ant.webp", "hint": "Ant begins with a vowel sound, so use “an”."},
      {"id": "l4-g03", "lesson": "4", "mode": "mc", "prompt": "The frog is visible. Choose the short answer.", "answer": "Yes, I can.", "options": ["Yes, I can.", "No, I can.", "Yes, I can’t."], "image": "assets/img/animal-frog.webp", "hint": "The animal is visible, so use the positive answer."},
      {"id": "l4-g04", "lesson": "4", "mode": "mc", "prompt": "The picture shows a turtle, not a spider. Can you see a spider?", "answer": "No, I can’t.", "options": ["Yes, I can.", "No, I can’t.", "No, I can."], "image": "assets/img/animal-turtle.webp", "hint": "The requested animal is not in the picture."},
      {"id": "l4-f01", "lesson": "4", "mode": "blank", "prompt": "Complete: Can you see ___ turtle?", "answer": "a", "accept": ["a"], "image": "assets/img/animal-turtle.webp", "hint": "Turtle begins with a consonant sound."},
      {"id": "l4-f02", "lesson": "4", "mode": "blank", "prompt": "Complete: Can you see ___ ant?", "answer": "an", "accept": ["an"], "image": "assets/img/animal-ant.webp", "hint": "Ant begins with a vowel sound."},
      {"id": "l4-s01", "lesson": "4", "mode": "scramble", "prompt": "Build the animal question.", "answer": "Can you see a frog?", "words": ["Can", "you", "see", "a", "frog?"], "image": "assets/img/animal-frog.webp", "hint": "Start with “Can you see”."},
      {"id": "l4-s02", "lesson": "4", "mode": "scramble", "prompt": "Build the negative short answer.", "answer": "No, I can’t.", "words": ["No,", "I", "can’t."], "hint": "Begin with “No,” then name the speaker."},
      {"id": "l4-m01", "lesson": "4", "mode": "blank", "prompt": "Complete the animal: s p i d _ r", "answer": "spider", "accept": ["spider"], "image": "assets/img/animal-spider.webp", "hint": "The missing vowel comes before r."},
      {"id": "l4-d01", "lesson": "4", "mode": "blank", "prompt": "Write one word: Which animal has a shell?", "answer": "turtle", "accept": ["turtle"], "image": "assets/img/animal-turtle.webp", "hint": "It begins with t."},
      {"id": "l4-t01", "lesson": "4", "mode": "tf", "prompt": "True or False: “Can you see an ant?” is correct.", "answer": "True", "hint": "Use “an” before a vowel sound."},
      {"id": "l4-a01", "lesson": "4", "mode": "mc", "prompt": "Which answer fits the passage?", "answer": "Yes, I can.", "options": ["Yes, I can.", "No, I can’t.", "I can ride a bike."], "passage": "Niko looks beside the lake. A turtle is on a rock. Pip asks, “Can you see a turtle?”", "hint": "The passage says a turtle is visible."},
    ],
  };
})();
