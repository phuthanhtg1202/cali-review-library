/* Tree House Workshop, Family and Friends 5 (American, 2nd edition) Unit 1 “You can build it!” (Student Book pages 8–15).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/workshop.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   The book text came from a poor scan: the Lesson 1 story and the Lesson 2 page could not be read, so Lesson 1 here
   teaches the unit's tool words and what each tool is for, and the two poems keep only the lines the scan shows. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word tag: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  const colors = { deep: "#3b2414", accent1: "#f2b632", accent2: "#a63d2a", accent3: "#9cc9e8", accent4: "#1f4f8f", paper: "#f6ecd9", ink: "#24170d", blueprint: "#17426f" };

  /* Lesson 5: the poem “My tree house”, only the verses the scan shows whole */
  const treePoem = {
    title: "My tree house (a poem)", titleVi: "Ngôi nhà trên cây (bài thơ)", right: [],
    panels: [
      { image: img("poem-plans"), alt: "A boy and his dad lean over a big drawing of a tree house at the kitchen table", lines: [
        ["Poem", "I’ve always wanted a tree house.", "Mình luôn muốn có một ngôi nhà trên cây."],
        ["Poem", "I think they’re great places to play.", "Mình nghĩ đó là nơi chơi tuyệt vời."],
        ["Poem", "My dad drew the plans for a tree house", "Bố mình vẽ bản thiết kế ngôi nhà trên cây"],
        ["Poem", "And we started to build it one day.", "Và một ngày nọ, bố con mình bắt đầu xây."]] },
      { image: img("poem-crooked"), alt: "A small wooden house on the grass with two different windows, a crooked door and crooked walls; the dad smiles", lines: [
        ["Poem", "The windows were two different sizes", "Hai cửa sổ to nhỏ khác nhau"],
        ["Poem", "And the door wasn’t perfectly straight.", "Và cánh cửa không thẳng lắm."],
        ["Poem", "The walls were a little bit crooked", "Mấy bức tường hơi cong vẹo một chút"],
        ["Poem", "But Dad thought my tree house was great.", "Nhưng bố thấy ngôi nhà trên cây của mình thật tuyệt."]] },
      { image: img("poem-tree"), alt: "The dad pulls the little house up into a big tree with a rope; a ladder leans on the trunk", lines: [
        ["Poem", "Dad got some rope and a ladder.", "Bố lấy dây thừng và một cái thang."],
        ["Poem", "He pulled the house into the tree.", "Bố kéo ngôi nhà lên cây."],
        ["Poem", "My tree house looks crazy and funny", "Ngôi nhà trên cây của mình trông kỳ quặc và buồn cười"],
        ["Poem", "But I think it is perfect for me.", "Nhưng mình thấy nó thật hoàn hảo với mình."]] },
    ],
  };

  /* Lesson 7: the model poem “Our kite”, readable in full */
  const kitePoem = {
    title: "Our kite", titleVi: "Con diều của chúng mình",
    verses: [
      { image: img("kite-plans"), lines: [
        ["Last week we made a big kite.", "Tuần trước chúng mình làm một con diều lớn."],
        ["My brother drew some great plans.", "Anh trai mình vẽ bản thiết kế rất đẹp."],
        ["The kite looked like the sun.", "Con diều trông giống mặt trời."]] },
      { image: img("kite-making"), lines: [
        ["We found some string and paper,", "Chúng mình tìm được dây và giấy,"],
        ["Some nails and glue and wood.", "Ít đinh, keo dán và gỗ."],
        ["We sawed and glued and hammered.", "Chúng mình cưa, dán và đóng đinh."],
        ["The kite looked really good.", "Con diều trông đẹp lắm."]] },
      { image: img("painted"), lines: [
        ["We painted the kite yellow", "Chúng mình sơn con diều màu vàng"],
        ["Then we left it out to dry,", "Rồi để nó ngoài trời cho khô,"],
        ["And soon the kite was ready.", "Và chẳng mấy chốc con diều đã xong."],
        ["It was time for it to fly!", "Đến lúc thả diều bay rồi!"]] },
      { image: img("flew"), lines: [
        ["We held on to the kite string", "Chúng mình giữ chặt dây diều"],
        ["And the kite flew fast and high,", "Và con diều bay nhanh và cao,"],
        ["It really looked amazing", "Trông nó thật tuyệt vời"],
        ["As it flew across the sky.", "Khi bay ngang qua bầu trời."]] },
    ],
    /* syllables of one line, the stressed ones in capitals */
    beats: [
      ["Last week we made a big kite.", ["LAST", "WEEK", "we", "MADE", "a", "BIG", "KITE"]],
      ["The kite looked really good.", ["the", "KITE", "looked", "REAL", "ly", "GOOD"]],
      ["It was time for it to fly!", ["it", "was", "TIME", "for", "it", "to", "FLY"]],
    ],
  };

  const lessons = [
    /* ---------- Lessons 1–2 · Words (pages 8–9) ---------- */
    {
      id: "1", title: "The tool box", titleVi: "Hộp dụng cụ", sub: "Name the tools and say what we use them for.", subVi: "Gọi tên dụng cụ và nói chúng dùng để làm gì.",
      stop: img("toolbox"), pages: "8–9", tool: "hammer",
      words: [
        w("a hammer", "cái búa", "hammer", "We use a hammer to hit nails.", "Chúng ta dùng búa để đóng đinh.", { use: "to hit nails", useVi: "để đóng đinh" }),
        w("nails", "đinh", "nails", "A nail is a small, sharp piece of metal.", "Đinh là một mẩu kim loại nhỏ và nhọn.", { use: "to join pieces of wood", useVi: "để nối các miếng gỗ" }),
        w("a saw", "cái cưa", "saw", "We use a saw to cut wood.", "Chúng ta dùng cưa để cắt gỗ.", { use: "to cut wood", useVi: "để cắt gỗ" }),
        w("glue", "keo dán", "glue", "We use glue to stick paper and wood.", "Chúng ta dùng keo để dán giấy và gỗ.", { use: "to stick things together", useVi: "để dán các thứ lại với nhau" }),
        w("a tape measure", "thước dây", "tape-measure", "We use a tape measure to see how long the wood is.", "Chúng ta dùng thước dây để xem miếng gỗ dài bao nhiêu.", { use: "to see how long something is", useVi: "để xem vật dài bao nhiêu" }),
        w("a paintbrush", "cọ sơn", "paintbrush", "We use a paintbrush to paint the walls.", "Chúng ta dùng cọ để sơn tường.", { use: "to paint", useVi: "để sơn, vẽ" }),
        w("rope", "dây thừng", "rope", "We use rope to pull things or to tie things together.", "Chúng ta dùng dây thừng để kéo hoặc buộc các thứ lại.", { use: "to pull things", useVi: "để kéo đồ vật" }),
        w("string", "sợi dây", "string", "We use string to tie things together.", "Chúng ta dùng dây để buộc các thứ lại với nhau.", { use: "to tie things together", useVi: "để buộc các thứ lại" }),
      ],
      grammar: { kind: "talk", title: "What is it for?", titleVi: "Dụng cụ này để làm gì?", steps: [
        { step: "Step 1 · Use · Công dụng", title: "Say what a tool is for", titleVi: "Nói công dụng của dụng cụ", formula: "We use + a tool + to + do something",
          arrows: [["a hammer", "We use a hammer", "Bắt đầu: We use + tên dụng cụ."], ["hit nails", "to hit nails", "Thêm to + động từ để nói dùng để làm gì."], ["a saw · cut wood", "We use a saw to cut wood.", "Đổi dụng cụ, đổi việc làm."]],
          en: "Say the tool, then to + a verb.", vi: "Nói tên dụng cụ, rồi to + động từ.", image: img("hammer"),
          examples: [["We use a hammer to hit nails.", "Chúng ta dùng búa để đóng đinh."], ["We use a saw to cut wood.", "Chúng ta dùng cưa để cắt gỗ."]] },
        { step: "Step 2 · What is it? · Nó là gì?", title: "Say what a thing is", titleVi: "Giải thích một vật là gì", formula: "A + thing + is + a + small / long + thing",
          arrows: [["a nail", "A nail is …", "Nói tên vật trước, rồi is."], ["piece of metal", "a small, sharp piece of metal", "Thêm tính từ trước danh từ: nhỏ, nhọn."]],
          en: "Explain a word with is + a …", vi: "Giải thích một từ bằng is + a …", image: img("nails"),
          examples: [["A nail is a small, sharp piece of metal.", "Đinh là một mẩu kim loại nhỏ và nhọn."], ["Rope is very strong string.", "Dây thừng là loại dây rất chắc."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Ask about a tool", titleVi: "Hỏi về một dụng cụ", formula: "What + do + we + use + a tool + for? → We use it + to + do something",
          arrows: [["We use a saw to cut wood.", "What do we use a saw for?", "Hỏi công dụng: What do we use … for?"], ["What … for?", "We use it to cut wood.", "Trả lời: We use it to + động từ."]],
          en: "Ask with What … for? and answer with to + a verb.", vi: "Hỏi What … for? và trả lời to + động từ.", image: img("saw"),
          examples: [["What do we use a saw for?", "Cưa dùng để làm gì?"], ["We use it to cut wood.", "Chúng ta dùng nó để cắt gỗ."]] },
      ] },
      slides: [
        { step: 1, image: img("hammer"), top: "A hammer", build: [["[who:We]", "chúng ta"], ["[be:use]", "dùng"], ["[key:a hammer]", "cái búa"], ["[plain:to hit nails].", "để đóng đinh"]], vi: "Chúng ta dùng búa để đóng đinh." },
        { step: 1, image: img("saw"), top: "A saw", line: "[who:We] [be:use] [key:a saw] [plain:to cut wood].", vi: "Chúng ta dùng cưa để cắt gỗ." },
        { step: 1, bad: "We use a saw for cut wood.", line: "[who:We] [be:use] [key:a saw] [plain:to cut] [plain:wood].", vi: "Dùng to + động từ, không dùng for + động từ." },
        { step: 2, image: img("nails"), top: "What is a nail?", build: [["[key:A nail]", "cái đinh"], ["[be:is]", "là"], ["[plain:a small, sharp]", "nhỏ, nhọn"], ["[plain:piece of metal].", "mẩu kim loại"]], vi: "Đinh là một mẩu kim loại nhỏ và nhọn." },
        { step: 2, image: img("rope"), top: "Rope", line: "[key:Rope] [be:is] [plain:very strong string].", vi: "Dây thừng là loại dây rất chắc." },
        { step: 3, image: img("tape-measure"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:do]", "(trợ động từ)"], ["[who:we]", "chúng ta"], ["[be:use]", "dùng"], ["[key:a tape measure]", "thước dây"], ["[ask:for]?", "để làm"]], vi: "Thước dây dùng để làm gì?" },
        { step: 3, image: img("tape-measure"), top: "Answer", line: "[who:We] [be:use] [key:it] [plain:to see how long the wood is].", vi: "Chúng ta dùng nó để xem miếng gỗ dài bao nhiêu." },
        { step: 3, image: img("paintbrush"), ask: { q: "[ask:What] [be:do] [who:we] [be:use] [key:a paintbrush] [ask:for]?", a: "[who:We] [be:use] [key:it] [plain:to paint]." }, vi: "Cọ sơn dùng để làm gì?", aVi: "Chúng ta dùng nó để sơn." },
        { step: 3, image: img("string"), ask: { q: "[ask:What] [be:do] [who:we] [be:use] [key:string] [ask:for]?", a: "[who:We] [be:use] [key:it] [plain:to tie things together]." }, vi: "Sợi dây dùng để làm gì?", aVi: "Chúng ta dùng nó để buộc các thứ lại với nhau." },
      ],
      oops: { wrong: "We use glue for stick paper.", right: "We use glue to stick paper.", rightVi: "Chúng ta dùng keo để dán giấy.", tip: "Say to + a verb after the tool.", tipVi: "Sau dụng cụ dùng to + động từ." },
    },

    /* ---------- Lesson 3 · Grammar: ever / never (page 10) ---------- */
    {
      id: "3", title: "Have you ever …?", titleVi: "Bạn đã bao giờ …?", sub: "Professor’s robot Chip tries new things.", subVi: "Chú rô-bốt Chip của Giáo sư thử những việc mới.",
      stop: img("chip-kitchen"), pages: "10", tool: "saw",
      words: [
        w("clean a kitchen", "lau dọn nhà bếp", "chip-kitchen", "Have you ever cleaned a kitchen?", "Bạn đã bao giờ dọn bếp chưa?", { part: "cleaned" }),
        w("ride a horse", "cưỡi ngựa", "ride-horse", "Have you ever ridden a horse?", "Bạn đã bao giờ cưỡi ngựa chưa?", { part: "ridden" }),
        w("be in a play", "đóng kịch", "in-a-play", "Have you ever been in a play?", "Bạn đã bao giờ đóng kịch chưa?", { part: "been" }),
        w("climb a mountain", "leo núi", "climb-mountain", "Have you ever climbed a mountain?", "Bạn đã bao giờ leo núi chưa?", { part: "climbed" }),
        w("swim in the ocean", "bơi ở biển", "swim-ocean", "Have you ever swum in the ocean?", "Bạn đã bao giờ bơi ở biển chưa?", { part: "swum" }),
        w("write a song", "viết một bài hát", "write-song", "Have you ever written a song?", "Bạn đã bao giờ viết một bài hát chưa?", { part: "written" }),
        w("make a cake", "làm bánh", "make-cake", "Have you ever made a cake?", "Bạn đã bao giờ làm bánh chưa?", { part: "made" }),
      ],
      grammar: { title: "Present perfect: ever and never", titleVi: "Thì hiện tại hoàn thành: ever và never", steps: [
        { step: "Step 1 · Have + V3 · Have + quá khứ phân từ", title: "Make the present perfect", titleVi: "Cách tạo thì hiện tại hoàn thành", formula: "have / has + past participle",
          arrows: [["clean", "have cleaned", "Động từ có quy tắc: thêm -ed."], ["ride", "have ridden", "Động từ bất quy tắc: học thuộc dạng quá khứ phân từ."], ["he / she", "has + past participle", "Một người (he, she, it) → dùng has."]],
          en: "Use it for things in your life up to now.", vi: "Dùng để nói về trải nghiệm trong đời từ trước đến nay.", image: img("chip-kitchen"),
          examples: [["I have cleaned a kitchen.", "Mình đã từng dọn bếp."], ["She has ridden a horse.", "Bạn ấy đã từng cưỡi ngựa."]] },
        { step: "Step 2 · Ever? · Đã bao giờ?", title: "Ask with ever", titleVi: "Hỏi với ever", formula: "Have + you + ever + past participle + …? → Yes, I have. / No, I haven’t.",
          arrows: [["You have cleaned a kitchen.", "Have you cleaned a kitchen?", "Đưa have lên đầu để hỏi."], ["Have you cleaned …?", "Have you ever cleaned …?", "Thêm ever trước quá khứ phân từ: đã bao giờ."], ["Yes / No", "Yes, I have. / No, I haven’t.", "Trả lời ngắn bằng have / haven’t."]],
          en: "Ask about someone’s life with ever.", vi: "Hỏi về trải nghiệm của ai đó với ever.", images: [img("ride-horse"), img("climb-mountain")],
          examples: [["Have you ever cleaned a kitchen?", "Bạn đã bao giờ dọn bếp chưa?"], ["Yes, I have.", "Rồi, mình đã từng."], ["No, I haven’t.", "Chưa, mình chưa từng."]] },
        { step: "Step 3 · Never · Chưa bao giờ", title: "Say never", titleVi: "Nói never", formula: "I + have + never + past participle + …",
          arrows: [["I have ridden a horse.", "I have never ridden a horse.", "never đứng giữa have và quá khứ phân từ."], ["I have never", "I’ve never", "Viết tắt: I have → I’ve."], ["I haven’t never", "I’ve never", "Không dùng never cùng haven’t."]],
          en: "Use never for things you have not done in your life.", vi: "Dùng never cho việc em chưa từng làm.", image: img("swim-ocean"),
          examples: [["I’ve never swum in the ocean.", "Mình chưa bao giờ bơi ở biển."], ["Chip has never made a cake.", "Chip chưa bao giờ làm bánh."]] },
        { step: "Step 4 · Has · Một người", title: "Ask about someone else", titleVi: "Hỏi về người khác", formula: "Has + he / she + ever + past participle + …? → Yes, he has. / No, she hasn’t.",
          arrows: [["Have you ever …?", "Has your dad ever …?", "Hỏi về một người khác → Has."], ["Yes, I have.", "Yes, he has.", "Trả lời ngắn với has / hasn’t."]],
          en: "Use has for one other person.", vi: "Dùng has khi nói về một người khác.", image: img("write-song"),
          examples: [["Has your dad ever written a song?", "Bố bạn đã bao giờ viết bài hát chưa?"], ["No, he hasn’t.", "Chưa, bố mình chưa từng."]] },
      ] },
      slides: [
        { step: 1, pair: ["clean", "cleaned"], vi: "Động từ có quy tắc: thêm -ed.", say: "clean. cleaned." },
        { step: 1, pair: ["ride", "ridden"], vi: "Động từ bất quy tắc: ride → ridden.", say: "ride. ridden." },
        { step: 1, image: img("chip-kitchen"), top: "Chip’s life", build: [["[who:Chip]", "Chip"], ["[be:has]", "đã"], ["[key:cleaned]", "dọn"], ["[plain:a kitchen].", "nhà bếp"]], vi: "Chip đã từng dọn bếp." },
        { step: 2, image: img("ride-horse"), top: "Ask", build: [["[be:Have]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[ask:ever]", "đã bao giờ"], ["[key:ridden]", "cưỡi"], ["[plain:a horse]?", "ngựa"]], vi: "Bạn đã bao giờ cưỡi ngựa chưa?" },
        { step: 2, image: img("ride-horse"), top: "Answer", line: "[plain:Yes,] [who:I] [be:have].", line2: "[plain:No,] [who:I] [be:haven’t].", vi: "Rồi, mình đã từng. / Chưa, mình chưa từng." },
        { step: 2, pair: ["haven’t", "have not"], vi: "haven’t là cách viết ngắn của have not.", say: "haven’t. have not." },
        { step: 3, image: img("swim-ocean"), top: "Never", build: [["[who:I]", "mình"], ["[be:’ve]", "(have)"], ["[ask:never]", "chưa bao giờ"], ["[key:swum]", "bơi"], ["[plain:in the ocean].", "ở biển"]], vi: "Mình chưa bao giờ bơi ở biển." },
        { step: 3, bad: "I haven’t never swum in the ocean.", line: "[who:I] [be:’ve] [ask:never] [key:swum] [plain:in the ocean].", vi: "Không dùng never cùng haven’t." },
        { step: 4, image: img("write-song"), top: "One person", build: [["[be:Has]", "(trợ động từ)"], ["[who:your dad]", "bố bạn"], ["[ask:ever]", "đã bao giờ"], ["[key:written]", "viết"], ["[plain:a song]?", "một bài hát"]], vi: "Bố bạn đã bao giờ viết bài hát chưa?" },
        { step: 4, line: "[plain:No,] [who:he] [be:hasn’t].", vi: "Chưa, bố mình chưa từng.", say: "No, he hasn't." },
        { step: 4, image: img("make-cake"), ask: { q: "[be:Have] [who:you] [ask:ever] [key:made] [plain:a cake]?", a: "[plain:Yes,] [who:I] [be:have]." }, vi: "Bạn đã bao giờ làm bánh chưa?", aVi: "Rồi, mình đã từng." },
        { step: 4, image: img("climb-mountain"), ask: { q: "[be:Has] [who:Chip] [ask:ever] [key:climbed] [plain:a mountain]?", a: "[plain:No,] [who:he] [be:hasn’t]." }, vi: "Chip đã bao giờ leo núi chưa?", aVi: "Chưa, Chip chưa từng." },
      ],
      oops: { wrong: "Have you ever rode a horse?", right: "Have you ever ridden a horse?", rightVi: "Bạn đã bao giờ cưỡi ngựa chưa?", tip: "After have, use the past participle: ride → ridden.", tipVi: "Sau have dùng quá khứ phân từ: ride → ridden." },
    },

    /* ---------- Lesson 4 · Grammar: since / for (page 11) ---------- */
    {
      id: "4", title: "Since and for", titleVi: "Since và for", sub: "How long has Ben worked on it?", subVi: "Ben đã làm việc đó bao lâu rồi?",
      stop: img("ben-workbench"), pages: "11", tool: "tape",
      words: [
        w("since Monday", "từ thứ Hai", "since-monday", "We’ve worked on this tree house since Monday.", "Chúng mình làm ngôi nhà trên cây này từ thứ Hai.", { kind: "since" }),
        w("since January", "từ tháng Một", "since-january", "Ben has made things since January.", "Ben làm đồ từ tháng Một.", { kind: "since" }),
        w("since 2010", "từ năm 2010", "since-2010", "My grandpa has had this toolbox since 2010.", "Ông mình có hộp dụng cụ này từ năm 2010.", { kind: "since", say: "since twenty ten" }),
        w("for three years", "trong ba năm", "for-three-years", "I’ve lived here for three years.", "Mình sống ở đây được ba năm.", { kind: "for" }),
        w("for five hours", "trong năm tiếng", "for-five-hours", "They’ve worked for five hours.", "Họ đã làm việc được năm tiếng.", { kind: "for" }),
        w("for a month", "trong một tháng", "for-a-month", "She’s had her saw for a month.", "Bạn ấy có cái cưa được một tháng.", { kind: "for" }),
      ],
      grammar: { title: "Present perfect with since and for", titleVi: "Hiện tại hoàn thành với since và for", steps: [
        { step: "Step 1 · Since · Từ (mốc)", title: "since + a point in time", titleVi: "since + một mốc thời gian", formula: "have / has + past participle + since + a point in time",
          arrows: [["Monday", "since Monday", "Một mốc thời gian (ngày, tháng, năm) → since."], ["We work on it.", "We’ve worked on it since Monday.", "Bắt đầu từ mốc đó và vẫn còn đến bây giờ."]],
          en: "Use since with a day, a month or a year.", vi: "Dùng since với ngày, tháng hoặc năm bắt đầu.", image: img("since-monday"),
          examples: [["We’ve worked on this tree house since Monday.", "Chúng mình làm ngôi nhà trên cây này từ thứ Hai."], ["My grandpa has had this toolbox since 2010.", "Ông mình có hộp dụng cụ này từ năm 2010."]] },
        { step: "Step 2 · For · Trong (bao lâu)", title: "for + a length of time", titleVi: "for + một khoảng thời gian", formula: "have / has + past participle + for + a length of time",
          arrows: [["three years", "for three years", "Một khoảng thời gian → for."], ["I live here.", "I’ve lived here for three years.", "for = được bao lâu tính đến nay."]],
          en: "Use for with how long: hours, days, months, years.", vi: "Dùng for với khoảng thời gian: giờ, ngày, tháng, năm.", image: img("for-three-years"),
          examples: [["I’ve lived here for three years.", "Mình sống ở đây được ba năm."], ["They’ve worked for five hours.", "Họ đã làm việc được năm tiếng."]] },
        { step: "Step 3 · Since or for? · Since hay for?", title: "Choose since or for", titleVi: "Chọn since hay for", formula: "since + when it started → for + how long",
          arrows: [["since Monday", "for three days", "Cùng một việc: từ thứ Hai = được ba ngày."], ["since five o’clock", "for two hours", "Có giờ cụ thể → since; có số lượng giờ → for."]],
          en: "A start time takes since. A number of days or years takes for.", vi: "Mốc bắt đầu → since. Số ngày, số năm → for.", images: [img("since-january"), img("for-a-month")],
          examples: [["Ben has made things since January.", "Ben làm đồ từ tháng Một."], ["She’s had her saw for a month.", "Bạn ấy có cái cưa được một tháng."]] },
      ] },
      slides: [
        { step: 1, image: img("since-monday"), top: "Since", build: [["[who:We]", "chúng mình"], ["[be:’ve]", "(have)"], ["[key:worked]", "làm"], ["[plain:on this tree house]", "ngôi nhà trên cây này"], ["[ask:since Monday].", "từ thứ Hai"]], vi: "Chúng mình làm ngôi nhà trên cây này từ thứ Hai." },
        { step: 1, top: "A point in time", line: "[ask:since] [plain:Monday · January · 2010]", vi: "since + ngày, tháng, năm bắt đầu", say: "since Monday. since January. since twenty ten." },
        { step: 2, image: img("for-three-years"), top: "For", build: [["[who:I]", "mình"], ["[be:’ve]", "(have)"], ["[key:lived]", "sống"], ["[plain:here]", "ở đây"], ["[ask:for three years].", "được ba năm"]], vi: "Mình sống ở đây được ba năm." },
        { step: 2, top: "How long", line: "[ask:for] [plain:five hours · a month · three years]", vi: "for + khoảng thời gian", say: "for five hours. for a month. for three years." },
        { step: 3, images: [img("since-monday"), img("for-five-hours")], top: "Same time, two ways", line: "[ask:since Monday]", line2: "[ask:for three days]", vi: "Từ thứ Hai = được ba ngày." },
        { step: 3, bad: "I’ve lived here since three years.", line: "[who:I] [be:’ve] [key:lived] [plain:here] [ask:for three years].", vi: "three years là khoảng thời gian → for." },
        { step: 3, image: img("since-january"), ask: { q: "[who:Ben] [be:has] [key:made] [plain:things] [ask:___ January].", a: "[who:Ben] [be:has] [key:made] [plain:things] [ask:since January]." }, vi: "Ben làm đồ ___ tháng Một.", aVi: "Ben làm đồ từ tháng Một." },
        { step: 3, image: img("for-a-month"), ask: { q: "[who:She] [be:has] [key:had] [plain:her saw] [ask:___ a month].", a: "[who:She] [be:has] [key:had] [plain:her saw] [ask:for a month]." }, vi: "Bạn ấy có cái cưa ___ một tháng.", aVi: "Bạn ấy có cái cưa được một tháng." },
      ],
      oops: { wrong: "I’ve lived here since three years.", right: "I’ve lived here for three years.", rightVi: "Mình sống ở đây được ba năm.", tip: "three years tells how long, so use for.", tipVi: "three years là khoảng thời gian nên dùng for." },
    },

    /* ---------- Lesson 5 · Reading: the poem “My tree house” (page 12) ---------- */
    {
      id: "5", title: "My tree house", titleVi: "Ngôi nhà trên cây", sub: "A poem about a crooked little house.", subVi: "Bài thơ về một ngôi nhà nhỏ hơi cong vẹo.",
      stop: img("poem-tree"), pages: "12", tool: "ladder",
      words: [
        w("the plans", "bản thiết kế", "plans", "My dad drew the plans for a tree house.", "Bố mình vẽ bản thiết kế ngôi nhà trên cây."),
        w("a tool box", "hộp dụng cụ", "toolbox", "Dad got a tool box.", "Bố lấy hộp dụng cụ."),
        w("crooked", "cong vẹo", "crooked", "The walls were a little bit crooked.", "Mấy bức tường hơi cong vẹo một chút."),
        w("straight", "thẳng", "straight", "The door wasn’t perfectly straight.", "Cánh cửa không thẳng lắm."),
        w("a ladder", "cái thang", "ladder", "Dad got some rope and a ladder.", "Bố lấy dây thừng và một cái thang."),
        w("perfect", "hoàn hảo", "poem-tree", "I think it is perfect for me.", "Mình thấy nó thật hoàn hảo với mình."),
      ],
      story: treePoem,
      oops: { wrong: "My tree house look funny.", right: "My tree house looks funny.", rightVi: "Ngôi nhà trên cây của mình trông buồn cười.", tip: "One thing → looks (add s).", tipVi: "Một vật → looks (thêm s)." },
      grammar: { kind: "talk", title: "Describe what you made", titleVi: "Tả thứ em đã làm", steps: [
        { step: "Step 1 · Looks · Trông", title: "It looks …", titleVi: "Trông …", formula: "My tree house + looks + adjective",
          arrows: [["looks", "looks crazy and funny", "looks + tính từ: trông thế nào."], ["looks", "looked wonderful", "Kể chuyện đã qua → looked."]],
          en: "Say how it looks with looks + an adjective.", vi: "Nói trông thế nào: looks + tính từ.", image: img("poem-tree"),
          examples: [["My tree house looks crazy and funny.", "Ngôi nhà trên cây của mình trông kỳ quặc và buồn cười."], ["The kite looked really good.", "Con diều trông đẹp lắm."]] },
        { step: "Step 2 · A little bit · Hơi", title: "a little bit + adjective", titleVi: "hơi + tính từ", formula: "The walls + were + a little bit + adjective",
          arrows: [["crooked", "a little bit crooked", "a little bit = hơi, một chút."], ["straight", "not perfectly straight", "not perfectly = không hoàn toàn."]],
          en: "Use a little bit to make an adjective softer.", vi: "Dùng a little bit để nói nhẹ đi: hơi …", image: img("crooked"),
          examples: [["The walls were a little bit crooked.", "Mấy bức tường hơi cong vẹo."], ["The door wasn’t perfectly straight.", "Cánh cửa không thẳng lắm."]] },
        { step: "Step 3 · But · Nhưng", title: "a problem, but …", titleVi: "một điểm chưa tốt, nhưng …", formula: "something not good + but + something good",
          arrows: [["The walls were crooked.", "The walls were crooked, but Dad thought it was great.", "but nối hai ý trái ngược."], ["It looks funny.", "It looks funny, but it is perfect for me.", "Ý sau but là điều tốt."]],
          en: "Join two different ideas with but.", vi: "Nối hai ý trái ngược bằng but.", image: img("poem-crooked"),
          examples: [["My tree house looks crazy and funny, but I think it is perfect for me.", "Ngôi nhà trông buồn cười, nhưng mình thấy nó hoàn hảo."]] },
      ] },
      slides: [
        { step: 1, image: img("poem-tree"), top: "How does it look?", build: [["[who:My tree house]", "ngôi nhà trên cây của mình"], ["[be:looks]", "trông"], ["[key:crazy and funny].", "kỳ quặc và buồn cười"]], vi: "Ngôi nhà trên cây của mình trông kỳ quặc và buồn cười." },
        { step: 1, pair: ["looks", "looked"], vi: "Bây giờ: looks. Đã qua: looked.", say: "looks. looked." },
        { step: 2, image: img("crooked"), top: "A little bit", build: [["[who:The walls]", "mấy bức tường"], ["[be:were]", "thì"], ["[ask:a little bit]", "hơi"], ["[key:crooked].", "cong vẹo"]], vi: "Mấy bức tường hơi cong vẹo." },
        { step: 2, image: img("straight"), top: "Not perfectly", line: "[who:The door] [be:wasn’t] [ask:perfectly] [key:straight].", vi: "Cánh cửa không thẳng lắm." },
        { step: 3, image: img("poem-crooked"), top: "But", line: "[who:The walls] [be:were] [key:crooked],", line2: "[ask:but] [who:Dad] [plain:liked it].", vi: "Tường cong vẹo, nhưng bố thấy nó tuyệt." },
        { step: 3, image: img("poem-tree"), ask: { q: "[who:My tree house] [be:looks] [key:funny], [ask:___] [who:I] [plain:think it is perfect].", a: "[who:My tree house] [be:looks] [key:funny], [ask:but] [who:I] [plain:think it is perfect]." }, vi: "Từ nào nối hai ý trái ngược?", aVi: "but: nhưng" },
      ],
    },

    /* ---------- Lesson 6 · Listening and speaking (page 13) ---------- */
    {
      id: "6", title: "Have you ever made something?", titleVi: "Bạn đã bao giờ tự làm một thứ gì chưa?", sub: "Ask a friend what they have made.", subVi: "Hỏi bạn đã từng làm được gì.",
      stop: img("made-things"), pages: "13", tool: "glue",
      oops: { wrong: "What did you used to make it?", right: "What did you use to make it?", rightVi: "Bạn đã dùng gì để làm nó?", tip: "After did, keep the verb plain: use.", tipVi: "Sau did, động từ giữ nguyên: use." },
      words: [
        w("a mask", "mặt nạ", "mask", "Have you ever made a mask?", "Bạn đã bao giờ làm mặt nạ chưa?"),
        w("a model", "mô hình", "model", "Have you ever made a model?", "Bạn đã bao giờ làm mô hình chưa?"),
        w("a card", "tấm thiệp", "card", "Have you ever made a card?", "Bạn đã bao giờ làm thiệp chưa?"),
        w("paper", "giấy", "paper", "I used paper and glue.", "Mình dùng giấy và keo."),
        w("paint", "sơn, màu vẽ", "paint", "I used wood and paint.", "Mình dùng gỗ và sơn."),
      ],
      grammar: { kind: "talk", title: "Ask and answer", titleVi: "Hỏi và trả lời", steps: [
        { step: "Step 1 · Ever made? · Đã từng làm?", title: "Have you ever made …?", titleVi: "Bạn đã bao giờ làm … chưa?", formula: "Have + you + ever + made + a thing? → Yes, I have. / No, I haven’t.",
          arrows: [["make", "made", "make → made (quá khứ phân từ)."], ["a mask", "Have you ever made a mask?", "Đổi tên đồ vật để hỏi tiếp."]],
          en: "Ask what a friend has made.", vi: "Hỏi bạn đã từng làm được gì.", image: img("mask"),
          examples: [["Have you ever made a mask?", "Bạn đã bao giờ làm mặt nạ chưa?"], ["Yes, I have.", "Rồi, mình đã từng."]] },
        { step: "Step 2 · Use · Đã dùng gì", title: "What did you use?", titleVi: "Bạn đã dùng gì?", formula: "What + did + you + use + to make it? → I + used + things",
          arrows: [["Yes, I have.", "What did you use to make it?", "Hỏi chi tiết về lần đó → dùng did (quá khứ đơn)."], ["use", "I used paper and glue.", "Trả lời với used."]],
          en: "Ask for more with did, and answer with used.", vi: "Hỏi chi tiết bằng did, trả lời bằng used.", images: [img("paper"), img("paint")],
          examples: [["What did you use to make it?", "Bạn đã dùng gì để làm nó?"], ["I used paper and glue.", "Mình dùng giấy và keo."]] },
      ] },
      slides: [
        { step: 1, image: img("mask"), top: "Ask", build: [["[be:Have]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[ask:ever]", "đã bao giờ"], ["[key:made]", "làm"], ["[plain:a mask]?", "mặt nạ"]], vi: "Bạn đã bao giờ làm mặt nạ chưa?" },
        { step: 1, image: img("mask"), top: "Answer", line: "[plain:Yes,] [who:I] [be:have].", vi: "Rồi, mình đã từng." },
        { step: 2, image: img("paper"), top: "Ask more", build: [["[ask:What]", "cái gì"], ["[be:did]", "(quá khứ)"], ["[who:you]", "bạn"], ["[key:use]", "dùng"], ["[plain:to make it]?", "để làm nó"]], vi: "Bạn đã dùng gì để làm nó?" },
        { step: 2, images: [img("paper"), img("glue")], top: "Answer", line: "[who:I] [key:used] [plain:paper and glue].", vi: "Mình dùng giấy và keo." },
        { step: 2, bad: "What did you used to make it?", line: "[ask:What] [be:did] [who:you] [key:use] [plain:to make it]?", vi: "Sau did, động từ giữ nguyên: use." },
        { step: 2, image: img("model"), ask: { q: "[be:Have] [who:you] [ask:ever] [key:made] [plain:a model]?", a: "[plain:Yes,] [who:I] [be:have]. [who:I] [key:used] [plain:wood and paint]." }, vi: "Bạn đã bao giờ làm mô hình chưa?", aVi: "Rồi. Mình dùng gỗ và sơn." },
      ],
    },

    /* ---------- Lesson 7 · Writing a poem (page 14) ---------- */
    {
      id: "7", title: "Our kite", titleVi: "Con diều của chúng mình", sub: "Read a poem, then count its beats.", subVi: "Đọc bài thơ rồi đếm nhịp.",
      stop: img("flew"), pages: "14", tool: "paintbrush",
      words: [
        w("a kite", "con diều", "kite", "Last week we made a big kite.", "Tuần trước chúng mình làm một con diều lớn."),
        w("sawed", "đã cưa", "sawed", "We sawed the wood.", "Chúng mình cưa gỗ.", { base: "saw" }),
        w("glued", "đã dán", "glued", "We glued the paper.", "Chúng mình dán giấy.", { base: "glue" }),
        w("hammered", "đã đóng (búa)", "hammered", "We sawed and glued and hammered.", "Chúng mình cưa, dán và đóng đinh.", { base: "hammer" }),
        w("painted", "đã sơn", "painted", "We painted the kite yellow.", "Chúng mình sơn con diều màu vàng.", { base: "paint" }),
        w("flew", "đã bay", "flew", "The kite flew fast and high.", "Con diều bay nhanh và cao.", { base: "fly" }),
      ],
      poem: kitePoem,
      oops: { wrong: "The kite flied fast and high.", right: "The kite flew fast and high.", rightVi: "Con diều bay nhanh và cao.", tip: "fly is irregular: fly → flew.", tipVi: "fly là động từ bất quy tắc: fly → flew." },
      grammar: { kind: "talk", title: "Writing a poem", titleVi: "Viết một bài thơ", steps: [
        { step: "Step 1 · Syllables · Âm tiết", title: "Count the syllables", titleVi: "Đếm âm tiết", formula: "one beat = one syllable",
          arrows: [["kite", "kite = 1", "Một tiếng → 1 âm tiết."], ["paper", "pa · per = 2", "Hai tiếng → 2 âm tiết."], ["amazing", "a · ma · zing = 3", "Ba tiếng → 3 âm tiết."]],
          en: "Clap once for each syllable.", vi: "Vỗ tay một lần cho mỗi âm tiết.", image: img("kite"),
          examples: [["Last week we made a big kite.", "Câu này có 7 âm tiết."], ["The kite looked really good.", "Câu này có 6 âm tiết."]] },
        { step: "Step 2 · Stress · Trọng âm", title: "Say the strong syllables", titleVi: "Đọc mạnh âm tiết nhấn", formula: "STRONG + weak → rhythm",
          arrows: [["paper", "PA · per", "Âm tiết nhấn đọc mạnh hơn."], ["amazing", "a · MA · zing", "Nhấn ở âm tiết giữa."], ["The kite looked really good.", "the KITE looked REAL · ly GOOD", "Từ quan trọng được nhấn → bài thơ có nhịp."]],
          en: "We say the stressed syllables more strongly. This gives a poem its rhythm.", vi: "Âm tiết nhấn được đọc mạnh hơn; điều này tạo nhịp cho bài thơ.", image: img("flew"),
          examples: [["It really looked amazing", "Nhấn: REAL, LOOKED, MA."], ["As it flew across the sky.", "Nhấn: FLEW, CROSS, SKY."]] },
        { step: "Step 3 · What we did · Việc đã làm", title: "Tell it in the past", titleVi: "Kể bằng thì quá khứ", formula: "verb + ed → sawed, glued, hammered",
          arrows: [["saw", "sawed", "Thêm -ed."], ["glue", "glued", "Tận cùng là e → chỉ thêm d."], ["fly", "flew", "Bất quy tắc: fly → flew."]],
          en: "A poem about last week uses the past.", vi: "Bài thơ kể chuyện tuần trước nên dùng thì quá khứ.", images: [img("sawed"), img("glued"), img("hammered")],
          examples: [["We sawed and glued and hammered.", "Chúng mình cưa, dán và đóng đinh."], ["The kite flew fast and high.", "Con diều bay nhanh và cao."]] },
      ] },
      slides: [
        { step: 1, image: img("kite"), top: "Clap it", line: "[key:kite]", vi: "kite: 1 âm tiết", say: "kite" },
        { step: 1, image: img("paper"), top: "Clap it", line: "[key:pa] · [plain:per]", vi: "paper: 2 âm tiết", say: "pa. per." },
        { step: 1, top: "Seven beats", line: "[key:Last] [key:week] [plain:we] [key:made] [plain:a] [key:big] [key:kite].", vi: "Last week we made a big kite: 7 âm tiết.", say: "Last week we made a big kite." },
        { step: 2, top: "Strong and weak", line: "[plain:a] · [key:MA] · [plain:zing]", vi: "amazing: nhấn âm giữa", say: "amazing" },
        { step: 2, image: img("kite-making"), top: "Hear the rhythm", line: "[plain:The] [key:KITE] [plain:looked] [key:REAL] · [plain:ly] [key:GOOD].", vi: "Đọc mạnh các âm tiết in hoa.", say: "The kite looked really good." },
        { step: 3, pair: ["saw", "sawed"], vi: "Thêm -ed.", say: "saw. sawed." },
        { step: 3, pair: ["fly", "flew"], vi: "Bất quy tắc: fly → flew.", say: "fly. flew." },
        { step: 3, images: [img("sawed"), img("glued"), img("hammered")], top: "What we did", line: "[who:We] [key:sawed] [plain:and] [key:glued] [plain:and] [key:hammered].", vi: "Chúng mình cưa, dán và đóng đinh." },
        { step: 3, image: img("painted"), top: "Tell it", build: [["[who:We]", "chúng mình"], ["[key:painted]", "đã sơn"], ["[plain:the kite]", "con diều"], ["[plain:yellow].", "màu vàng"]], vi: "Chúng mình sơn con diều màu vàng." },
        { step: 3, image: img("glued"), ask: { q: "[who:We] [key:___] [plain:the paper].", a: "[who:We] [key:glued] [plain:the paper]." }, vi: "glue → ? Chúng mình ___ giấy.", aVi: "Chúng mình dán giấy." },
      ],
    },
  ];

  const L = (id) => lessons.find((x) => x.id === id);
  /* move each lesson's slides into its grammar block (content.md: grammar.slides) */
  lessons.forEach((x) => { if (x.slides) { x.grammar.slides = x.slides; delete x.slides; } });

  /* ---------- questions: one per line. Any question about a reading or a story carries its text in `passage` ---------- */
  const QUESTIONS = [
    /* lesson 1 */
    { id: "l1-01", lesson: "1", mode: "mc", prompt: "We use a ___ to hit nails.", answer: "hammer", options: ["hammer", "saw", "paintbrush"], image: "assets/img/hammer.webp", hint: "Bang, bang!" },
    { id: "l1-02", lesson: "1", mode: "mc", prompt: "We use a ___ to cut wood.", answer: "saw", options: ["saw", "glue", "rope"], image: "assets/img/saw.webp", hint: "It has sharp teeth." },
    { id: "l1-03", lesson: "1", mode: "mc", prompt: "A small, sharp piece of metal is a ___.", answer: "nail", options: ["nail", "string", "ladder"], image: "assets/img/nails.webp", hint: "You hit it with a hammer." },
    { id: "l1-04", lesson: "1", mode: "mc", prompt: "We use a ___ to see how long the wood is.", answer: "tape measure", options: ["tape measure", "paintbrush", "hammer"], image: "assets/img/tape-measure.webp", hint: "It measures things." },
    { id: "l1-05", lesson: "1", mode: "mc", prompt: "We use ___ to pull things or to tie things together.", answer: "rope", options: ["rope", "glue", "paint"], image: "assets/img/rope.webp", hint: "It is long and strong." },
    { id: "l1-06", lesson: "1", mode: "mc", prompt: "We use a paintbrush ___ paint.", answer: "to", options: ["to", "for", "and"], image: "assets/img/paintbrush.webp", hint: "to + a verb." },
    { id: "l1-07", lesson: "1", mode: "mc", prompt: "What do we use glue for?", answer: "to stick things together", options: ["to stick things together", "to cut wood", "to hit nails"], image: "assets/img/glue.webp" },
    { id: "l1-08", lesson: "1", mode: "mc", prompt: "What do we use string for?", answer: "to tie things together", options: ["to tie things together", "to paint wood", "to cut paper"], image: "assets/img/string.webp" },
    { id: "l1-09", lesson: "1", mode: "mc", prompt: "What do we use a saw ___?", answer: "for", options: ["for", "to", "with"], image: "assets/img/saw.webp" },
    { id: "l1-10", lesson: "1", mode: "blank", prompt: "We use ___ to stick paper and wood together. (keo dán)", answer: "glue", image: "assets/img/glue.webp", hint: "It starts with g.", accept: ["glue"] },
    { id: "l1-11", lesson: "1", mode: "scramble", prompt: "Put the words in order.", answer: "We use a saw to cut wood.", words: ["We", "use", "a", "saw", "to", "cut", "wood."], image: "assets/img/saw.webp" },
    /* lesson 3 */
    { id: "l3-01", lesson: "3", mode: "mc", prompt: "Have you ever ___ a horse?", answer: "ridden", options: ["ridden", "rode", "ride"], image: "assets/img/ride-horse.webp", hint: "have + past participle." },
    { id: "l3-02", lesson: "3", mode: "mc", prompt: "Have you ever ___ in a play?", answer: "been", options: ["been", "was", "be"], image: "assets/img/in-a-play.webp" },
    { id: "l3-03", lesson: "3", mode: "mc", prompt: "I’ve ___ swum in the ocean. I can’t swim!", answer: "never", options: ["never", "ever", "yes"], image: "assets/img/swim-ocean.webp", hint: "Not in my life." },
    { id: "l3-04", lesson: "3", mode: "mc", prompt: "___ your dad ever written a song?", answer: "Has", options: ["Has", "Have", "Did"], image: "assets/img/write-song.webp", hint: "One person: your dad." },
    { id: "l3-05", lesson: "3", mode: "mc", prompt: "“Have you ever made a cake?” “Yes, I ___.”", answer: "have", options: ["have", "did", "am"], image: "assets/img/make-cake.webp" },
    { id: "l3-06", lesson: "3", mode: "mc", prompt: "Has she ever climbed a mountain? No, she ___.", answer: "hasn’t", options: ["hasn’t", "haven’t", "isn’t"], image: "assets/img/climb-mountain.webp", hint: "she → has." },
    { id: "l3-07", lesson: "3", mode: "mc", prompt: "I’ve never ridden a horse. What does it mean?", answer: "I haven’t ridden a horse in my life.", options: ["I haven’t ridden a horse in my life.", "I rode a horse last week.", "I ride a horse every day."], image: "assets/img/ride-horse.webp", hint: "never = not one time" },
    { id: "l3-08", lesson: "3", mode: "mc", prompt: "I ___ cleaned a kitchen. My sister ___ made a cake.", answer: "have, has", options: ["have, has", "has, have", "have, have"], image: "assets/img/chip-kitchen.webp" },
    { id: "l3-09", lesson: "3", mode: "mc", prompt: "Which one is right?", answer: "Have you ever written a song?", options: ["Have you ever written a song?", "Have you ever wrote a song?", "Did you ever written a song?"], image: "assets/img/write-song.webp", hint: "write → written." },
    { id: "l3-10", lesson: "3", mode: "blank", prompt: "Have you ever ___ a kitchen? (clean)", answer: "cleaned", accept: ["cleaned"], image: "assets/img/chip-kitchen.webp", hint: "Add -ed." },
    { id: "l3-11", lesson: "3", mode: "scramble", prompt: "Put the words in order.", answer: "Have you ever made a cake?", words: ["Have", "you", "ever", "made", "a", "cake?"], image: "assets/img/make-cake.webp" },
    /* lesson 4 */
    { id: "l4-01", lesson: "4", mode: "mc", prompt: "We’ve worked on this tree house ___ Monday.", answer: "since", options: ["since", "for", "ever"], image: "assets/img/since-monday.webp", hint: "Monday is a day." },
    { id: "l4-02", lesson: "4", mode: "mc", prompt: "I’ve lived here ___ three years.", answer: "for", options: ["for", "since", "never"], image: "assets/img/for-three-years.webp", hint: "three years = how long." },
    { id: "l4-03", lesson: "4", mode: "mc", prompt: "They’ve worked ___ five hours.", answer: "for", options: ["for", "since", "at"], image: "assets/img/for-five-hours.webp", hint: "a number of hours." },
    { id: "l4-04", lesson: "4", mode: "mc", prompt: "Ben has made things ___ January.", answer: "since", options: ["since", "for", "in"], image: "assets/img/since-january.webp", hint: "January is a month name." },
    { id: "l4-05", lesson: "4", mode: "mc", prompt: "My grandpa has had this toolbox ___ 2010.", answer: "since", options: ["since", "for", "ago"], image: "assets/img/since-2010.webp", hint: "2010 is a year." },
    { id: "l4-06", lesson: "4", mode: "mc", prompt: "She’s had her saw ___ a month.", answer: "for", options: ["for", "since", "on"], image: "assets/img/for-a-month.webp", hint: "a month = how long." },
    { id: "l4-07", lesson: "4", mode: "mc", prompt: "I’ve had this saw ___ three years.", answer: "for", options: ["for", "since", "ago"], image: "assets/img/for-three-years.webp" },
    { id: "l4-08", lesson: "4", mode: "mc", prompt: "Which one goes after “since”?", answer: "Monday", options: ["Monday", "three years", "five hours"], image: "assets/img/since-monday.webp" },
    { id: "l4-09", lesson: "4", mode: "mc", prompt: "Which one is right?", answer: "I’ve had my bike since my birthday.", options: ["I’ve had my bike since my birthday.", "I’ve had my bike for my birthday.", "I have my bike since my birthday."], image: "assets/img/ben-workbench.webp", hint: "have + had + since." },
    { id: "l4-10", lesson: "4", mode: "blank", prompt: "We’ve been in the workshop ___ two hours.", answer: "for", accept: ["for"], image: "assets/img/for-five-hours.webp", hint: "two hours = how long." },
    { id: "l4-11", lesson: "4", mode: "scramble", prompt: "Put the words in order.", answer: "I’ve lived here for three years.", words: ["I’ve", "lived", "here", "for", "three", "years."], image: "assets/img/for-three-years.webp" },
    /* lesson 5 */
    { id: "l5-01", lesson: "5", mode: "mc", prompt: "Who drew the plans for the tree house?", passage: "I’ve always wanted a tree house. I think they’re great places to play. My dad drew the plans for a tree house And we started to build it one day.", answer: "Dad", options: ["Dad", "Mom", "a friend"], hint: "Read verse 1." },
    { id: "l5-02", lesson: "5", mode: "mc", prompt: "Which things were two different sizes?", passage: "The windows were two different sizes And the door wasn’t perfectly straight. The walls were a little bit crooked But Dad thought my tree house was great.", answer: "the windows", options: ["the windows", "the walls", "the doors"], hint: "Read the first line." },
    { id: "l5-03", lesson: "5", mode: "mc", prompt: "Dad thought the tree house was ___.", passage: "The windows were two different sizes And the door wasn’t perfectly straight. The walls were a little bit crooked But Dad thought my tree house was great.", answer: "great", options: ["great", "crooked", "awful"], hint: "“But Dad thought my tree house was …”" },
    { id: "l5-04", lesson: "5", mode: "mc", prompt: "Dad pulled the house into the ___.", passage: "Dad got some rope and a ladder. He pulled the house into the tree. My tree house looks crazy and funny But I think it is perfect for me.", answer: "tree", options: ["tree", "ladder", "house"], hint: "Read verse 3." },
    { id: "l5-05", lesson: "5", mode: "mc", prompt: "What did Dad get to pull up the house?", passage: "Dad got some rope and a ladder. He pulled the house into the tree. My tree house looks crazy and funny But I think it is perfect for me.", answer: "rope and a ladder", options: ["rope and a ladder", "glue and paper", "a saw and nails"], hint: "“Dad got some … and a …”" },
    { id: "l5-06", lesson: "5", mode: "mc", prompt: "Was the door perfectly straight?", passage: "The windows were two different sizes And the door wasn’t perfectly straight. The walls were a little bit crooked But Dad thought my tree house was great.", answer: "No, it wasn’t.", options: ["No, it wasn’t.", "Yes, it was.", "No, it didn’t."], hint: "Read the second line." },
    { id: "l5-07", lesson: "5", mode: "mc", prompt: "What does the boy think of his tree house?", passage: "Dad got some rope and a ladder. He pulled the house into the tree. My tree house looks crazy and funny But I think it is perfect for me.", answer: "It’s perfect for him.", options: ["It’s perfect for him.", "It’s too small.", "It’s too high."], hint: "Read the last line." },
    { id: "l5-08", lesson: "5", mode: "mc", prompt: "Which part of the tree house was crooked?", passage: "The windows were two different sizes And the door wasn’t perfectly straight. The walls were a little bit crooked But Dad thought my tree house was great.", answer: "the walls", options: ["the walls", "the ladder", "the rope"], hint: "Read the third line." },
    { id: "l5-09", lesson: "5", mode: "mc", prompt: "My tree house looks funny, ___ I think it is perfect.", answer: "but", options: ["but", "and", "so"] },
    { id: "l5-10", lesson: "5", mode: "blank", prompt: "The picture isn’t straight. It’s ___. (cong, lệch)", answer: "crooked", image: "assets/img/crooked.webp", accept: ["crooked"] },
    /* lesson 6 */
    { id: "l6-01", lesson: "6", mode: "mc", prompt: "Have you ever ___ a mask?", answer: "made", options: ["made", "make", "making"], image: "assets/img/mask.webp" },
    { id: "l6-02", lesson: "6", mode: "mc", prompt: "What did you ___ to make it?", answer: "use", options: ["use", "used", "using"], image: "assets/img/paper.webp", hint: "After did, keep the verb plain." },
    { id: "l6-03", lesson: "6", mode: "mc", prompt: "I ___ paper and glue.", answer: "used", options: ["used", "use", "have use"], image: "assets/img/glue.webp" },
    { id: "l6-04", lesson: "6", mode: "mc", prompt: "Have you ever made a card? No, I ___.", answer: "haven’t", options: ["haven’t", "didn’t", "don’t"], image: "assets/img/card.webp", hint: "Look at “Have you …?”." },
    { id: "l6-05", lesson: "6", mode: "mc", prompt: "You know your friend made a model. What do you ask next?", answer: "What did you use to make it?", options: ["What did you use to make it?", "Have you ever made a model?", "Do you like cakes?"], image: "assets/img/model.webp" },
    { id: "l6-06", lesson: "6", mode: "mc", prompt: "“Have you ever made a model?” “___”", answer: "Yes, I have.", options: ["Yes, I have.", "Yes, I did it.", "Yes, I made."], image: "assets/img/model.webp" },
    { id: "l6-07", lesson: "6", mode: "mc", prompt: "Which one is right?", answer: "What did you use?", options: ["What did you use?", "What did you used?", "What you did use?"], image: "assets/img/paint.webp", hint: "did + use" },
    { id: "l6-08", lesson: "6", mode: "mc", prompt: "We use ___ to make a picture colorful.", answer: "paint", options: ["paint", "nails", "rope"], image: "assets/img/paint.webp", hint: "Red, blue, yellow …" },
    { id: "l6-09", lesson: "6", mode: "scramble", prompt: "Put the words in order.", answer: "What did you use to make it?", words: ["What", "did", "you", "use", "to", "make", "it?"], image: "assets/img/made-things.webp" },
    { id: "l6-10", lesson: "6", mode: "blank", prompt: "“Have you ever made a ___ of a car?” “Yes! I used wood and paint.” (mô hình)", answer: "model", image: "assets/img/model.webp", accept: ["model"] },
    /* lesson 7 */
    { id: "l7-01", lesson: "7", mode: "mc", prompt: "What did the children make?", passage: "Last week we made a big kite. My brother drew some great plans. The kite looked like the sun.", answer: "a kite", options: ["a kite", "a tree house", "a mask"], hint: "Read the title." },
    { id: "l7-02", lesson: "7", mode: "mc", prompt: "Who drew the plans for the kite?", passage: "Last week we made a big kite. My brother drew some great plans. The kite looked like the sun.", answer: "my brother", options: ["my brother", "my dad", "my sister"], hint: "Read line 2." },
    { id: "l7-03", lesson: "7", mode: "mc", prompt: "The kite looked like the ___.", passage: "Last week we made a big kite. My brother drew some great plans. The kite looked like the sun.", answer: "sun", options: ["sun", "moon", "sky"], hint: "Read line 3." },
    { id: "l7-04", lesson: "7", mode: "mc", prompt: "What color did they paint the kite?", passage: "We painted the kite yellow Then we left it out to dry, And soon the kite was ready. It was time for it to fly!", answer: "yellow", options: ["yellow", "red", "blue"], hint: "Read verse 3." },
    { id: "l7-05", lesson: "7", mode: "mc", prompt: "How many syllables are in “paper”?", answer: "2", options: ["2", "1", "3"], image: "assets/img/paper.webp", hint: "pa · per" },
    { id: "l7-06", lesson: "7", mode: "mc", prompt: "How many syllables are in “amazing”?", answer: "3", options: ["3", "2", "4"], hint: "Clap: a-ma-zing" },
    { id: "l7-07", lesson: "7", mode: "mc", prompt: "The kite ___ fast and high.", answer: "flew", options: ["flew", "flied", "fly"], image: "assets/img/flew.webp" },
    { id: "l7-08", lesson: "7", mode: "mc", prompt: "What did the children use for the kite?", passage: "We found some string and paper, Some nails and glue and wood. We sawed and glued and hammered. The kite looked really good.", answer: "string, paper, nails, glue and wood", options: ["string, paper, nails, glue and wood", "a mask, a rope and a ladder", "paper, stones and water"], hint: "Read the first two lines." },
    { id: "l7-09", lesson: "7", mode: "mc", prompt: "Which part do we say loudly in “paper”?", answer: "PA", options: ["PA", "per"], image: "assets/img/paper.webp", hint: "Say it: PA-per." },
    { id: "l7-10", lesson: "7", mode: "blank", prompt: "We ___ and glued and hammered. (saw)", answer: "sawed", accept: ["sawed"], image: "assets/img/sawed.webp", hint: "Add -ed." },
    { id: "l7-11", lesson: "7", mode: "scramble", prompt: "Put the words in order.", answer: "We painted the kite yellow.", words: ["We", "painted", "the", "kite", "yellow."], image: "assets/img/painted.webp" },
    /* mixed */
    { id: "mix-01", lesson: "mix", mode: "mc", prompt: "Have you ever used a ___? Yes, I have. I cut some wood.", answer: "saw", options: ["saw", "paintbrush", "glue"], image: "assets/img/saw.webp", hint: "It cuts wood." },
    { id: "mix-02", lesson: "mix", mode: "mc", prompt: "I’ve had my tool box ___ last summer.", answer: "since", options: ["since", "for", "never"], image: "assets/img/toolbox.webp", hint: "last summer = a point in time." },
    { id: "mix-03", lesson: "mix", mode: "mc", prompt: "Have you ever made a kite? Yes, I have. I ___ string and paper.", answer: "used", options: ["used", "have use", "use"], image: "assets/img/kite.webp" },
    { id: "mix-04", lesson: "mix", mode: "tf", prompt: "True or False: We use a ladder to climb up to the tree house.", answer: "True", image: "assets/img/ladder.webp", hint: "Step by step, up we go." },
    { id: "mix-05", lesson: "mix", mode: "mc", prompt: "There’s one tool I’ve ___ used. I want to try it!", answer: "never", options: ["never", "ever", "since"], image: "assets/img/toolbox.webp" },
    { id: "mix-06", lesson: "mix", mode: "scramble", prompt: "Put the words in order.", answer: "Have you ever used a hammer?", words: ["Have", "you", "ever", "used", "a", "hammer?"], image: "assets/img/hammer.webp" },
  ];

  window.PEA_UNIT = {
    meta: { id: "ff5-unit1-tree-house-workshop", title: "Tree House Workshop", titleWords: ["Tree House", "Workshop"], course: "Family and Friends 5 · Unit 1", home: "../../Family-and-Friends.html#book-5" },
    design: {
      concept: "Libby’s tree house workshop: a plywood bench under a big tree where the child reads blueprints and builds the tree house plank by plank",
      navigation: "a yellow tape measure pulled out over the top of the page; each lesson is a numbered mark that gets a pencil tick once all its tools are listened to, then Build, Job board and Games marks",
      signature: "tool tags hanging on a pegboard; grammar drawn as white-line blueprints with dimension arrows; the big review builds a tree house one part per right answer, then the rope pulls it up into the tree",
      fonts: ["Paytone One", "Signika", "Mali"],
      palette: ["#3b2414", "#f2b632", "#a63d2a", "#9cc9e8", "#1f4f8f", "#f6ecd9"],
      motifs: ["tape measure", "pegboard", "blueprint grid", "pencil ticks", "plywood"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "A big oak tree in a sunny back garden with a half-built wooden tree house; Libby, Kate and Ed work on it with tools", line: "Use the tools, follow the plans and build a tree house.", lineVi: "Dùng dụng cụ, đọc bản thiết kế và xây một ngôi nhà trên cây.", start: "Open the workshop", focus: "60% 45%" },
    guide: { name: "Libby", image: img("libby"), alt: "Libby in a tool apron, holding a hammer and a rolled blueprint", hello: "Hi! I’m Libby. Answer a question and I’ll add the next part to our tree house.", helloVi: "Chào em! Mình là Libby. Trả lời đúng một câu, mình sẽ lắp thêm một phần cho ngôi nhà trên cây." },
    lessons,
    final: {
      intro: "The plans are ready and the tools are on the bench. Every right answer builds one more part of the tree house.",
      introVi: "Bản thiết kế đã xong, dụng cụ đã sẵn trên bàn. Mỗi câu trả lời đúng sẽ xây thêm một phần của ngôi nhà trên cây.",
      summary: [
        { lesson: "The tool box", lessonVi: "Hộp dụng cụ", cue: "What do we use a saw for?", cueVi: "Cưa dùng để làm gì?", reply: "We use it to cut wood.", replyVi: "Chúng ta dùng nó để cắt gỗ.", key: "use + tool + to + verb", keyVi: "use + dụng cụ + to + động từ" },
        { lesson: "Have you ever …?", lessonVi: "Bạn đã bao giờ …?", cue: "Have you ever ridden a horse?", cueVi: "Bạn đã bao giờ cưỡi ngựa chưa?", reply: "No, I haven’t. I’ve never ridden a horse.", replyVi: "Chưa. Mình chưa bao giờ cưỡi ngựa.", key: "have / has + past participle", keyVi: "have / has + quá khứ phân từ" },
        { lesson: "Since and for", lessonVi: "Since và for", cue: "How long have you lived here?", cueVi: "Bạn sống ở đây bao lâu rồi?", reply: "I’ve lived here for three years.", replyVi: "Mình sống ở đây được ba năm.", key: "since + start · for + how long", keyVi: "since + mốc · for + khoảng thời gian" },
        { lesson: "My tree house", lessonVi: "Ngôi nhà trên cây", cue: "What does the tree house look like?", cueVi: "Ngôi nhà trên cây trông thế nào?", reply: "It looks crazy and funny, but it’s perfect for me.", replyVi: "Trông kỳ quặc và buồn cười, nhưng nó hoàn hảo với mình.", key: "looks + adjective · but", keyVi: "looks + tính từ · but" },
        { lesson: "Have you ever made something?", lessonVi: "Đã từng tự làm gì chưa?", cue: "Have you ever made a mask?", cueVi: "Bạn đã bao giờ làm mặt nạ chưa?", reply: "Yes, I have. I used paper and glue.", replyVi: "Rồi. Mình dùng giấy và keo.", key: "Have you ever …? → What did you use?", keyVi: "Have you ever …? → What did you use?" },
        { lesson: "Our kite", lessonVi: "Con diều của chúng mình", cue: "How many syllables are in “paper”?", cueVi: "“paper” có mấy âm tiết?", reply: "Two: PA · per.", replyVi: "Hai: PA · per.", key: "syllables · STRESS · -ed", keyVi: "âm tiết · trọng âm · -ed" },
      ],
      stories: [{ title: treePoem.title, titleVi: treePoem.titleVi, right: [], lines: treePoem.panels.flatMap((p) => p.lines) }],
      stop: img("hero"),
    },
    collect: {
      lock: "build",
      items: [["1", 0], ["1", 1], ["1", 2], ["1", 4], ["1", 3], ["1", 5], ["5", 4], ["1", 6], ["5", 0], ["7", 0]].map(([l, i]) => { const x = L(l).words[i]; return { word: x.word, vi: x.vi, image: x.image }; }),
      board: "{n} of {total} parts built", boardVi: "Đã xây {n}/{total} phần",
      got: "Built with {word}!", gotVi: "Đã xây xong nhờ {vi}!",
      all: "The tree house is up in the tree!", allVi: "Ngôi nhà đã lên cây rồi!",
      some: "Keep building: more parts to go.", someVi: "Xây tiếp nào: còn vài phần nữa.",
      again: "Build it again", againVi: "Xây lại từ đầu",
      how: "Answer the question. A right answer builds the next part.",
      finish: "Our tree house is finished!", cheerAll: "Master builder!", cheerSome: "Good building!",
    },
    questions: QUESTIONS,
  };
})();
