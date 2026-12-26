/* Gallery Night, Family and Friends 6 Unit 1 "Art project!": the content of the review page and the presentation.
   Words, stories and questions come from the unit's old page (../../Book-6-Unit-1.html), which followed Student Book 6
   pages 8–15. The book's own texts were not available when this page was made, so the stories, the reading, the
   listening and the writing model are retold for the page; play the book's audio in class for the real tasks.
   The pictures are the old page's own paintings (408 px); larger originals would look sharper on a class screen. */
(() => {
  const img = (f) => `assets/img/${f}.webp`;
  const W = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });

  /* the questions */
  const questions = [];
  let n = 0;
  const q = (lesson, prompt, answer, others, hint, passage) => questions.push({ id: `q${++n}`, lesson, mode: "mc", prompt, answer, options: [answer, ...others.split("|")], hint, ...(passage ? { passage } : {}) });
  const tf = (lesson, prompt, answer, hint, passage) => questions.push({ id: `q${++n}`, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer: answer ? "True" : "False", hint, ...(passage ? { passage } : {}) });
  const blank = (lesson, prompt, answer, accept, hint) => questions.push({ id: `q${++n}`, lesson, mode: "blank", prompt, answer, accept: [answer, ...accept], hint });
  const scramble = (lesson, answer, hint) => questions.push({ id: `q${++n}`, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), hint });

  const CLUB = "Fin has a job for the art club. Each group will paint a mural on a club wall. The theme is “Around the world.”";
  const IDEAS = "Libby suggests animals from different countries. Kate thinks animals are hard to draw. Ed wants portraits of famous people. Kate suggests flags or maps instead.";
  const PLAN = "The club meeting ends before the group can choose. Libby wants everyone to meet at the library tomorrow to decide.";
  const SAT = "Our tickets are ready! We’re taking the bus at 9:00. We’re meeting Linh at 9:30. Our painting class starts at 10:00.";
  const TRIP = "Max is visiting his cousin Ryan by the sea. They spot a small island and borrow Ryan’s brother’s boat without asking. They row across and pull the boat onto the sand.";
  const BEACH = "The boys climb trees, swim and explore caves. When they return to the beach, their boat is gone. Nobody knows where they are.";
  const RESCUE = "It’s Ryan’s brother! He found the boat floating near the shore, then spotted the smoke. On the way home, he reminds them to ask first and tie up the boat.";
  const GUIDE = "My favorite painting is a landscape. A little red boat sits in the foreground. Far behind it, two mountains rise above a lake. I like the painting because the water looks so calm.";
  const STORM = "Harry and his dad are fishing when the sky turns dark. Waves rock the boat for an hour. When the sea is calm again, Harry feels cold, wet and excited.";

  /* Lesson 1 */
  q("1", "What will each group paint?", "A mural", "A boat|A book cover", "A mural is a painting on a wall.", CLUB);
  q("1", "What is the theme of the mural?", "Around the world", "Life at school|Sports day", "Fin says the theme.", CLUB);
  q("1", "Who wants to paint famous people?", "Ed", "Kate|Libby", "Ed suggests portraits.", IDEAS);
  q("1", "Who thinks animals are hard to draw?", "Kate", "Ed|Libby", "Kate suggests flags or maps instead.", IDEAS);
  q("1", "Where does Libby want to meet?", "At the library", "At the beach|At the art gallery", "The group can choose an idea at the library.", PLAN);
  q("1", "Did the group agree on a design today?", "No", "Yes", "They still need to decide tomorrow.", PLAN);
  tf("1", "Libby wants to paint animals from different countries.", true, "Libby suggests animals.", IDEAS);
  tf("1", "The group chooses an idea at the meeting.", false, "The meeting ends before they choose.", PLAN);
  q("1", "Which is a suggestion?", "Why don’t we paint maps?", "Why we don’t paint maps?|Why don’t we painting maps?", "Why don’t we + verb …?");
  q("1", "Finish the suggestion: Let’s ___ at the library.", "meet", "meeting|to meet", "Let’s + verb.");
  scramble("1", "Let’s paint animals.", "Let’s + verb + …");
  blank("1", "What ___ portraits of famous people?", "about", [], "What about + noun …?");

  /* Lesson 2 */
  q("2", "What do we call a picture of someone’s face?", "portrait", "landscape|sculpture", "A portrait shows a person.");
  q("2", "Which title fits a landscape best?", "Hills by the river", "My little sister|A bowl of apples", "Hills and a river make a landscape.");
  q("2", "A tiny boat looks far away. Where is it in the painting?", "In the background", "In the foreground|Outside the frame", "The background looks far away.");
  q("2", "You can walk all the way around this stone horse. What is it?", "A sculpture", "A mural|A painting", "A sculpture has a front, a back and sides.");
  q("2", "Where can you see a lot of paintings?", "an art gallery", "a portrait|a foreground", "An art gallery is a place.");
  q("2", "A painting on a wall of a building is a ___.", "mural", "sculpture|portrait", "A mural covers a wall.");
  q("2", "The big flowers look close to us. They are in the ___.", "foreground", "background|gallery", "Close to us = foreground.");
  q("2", "Minh can’t wait for his turn. He is ___.", "impatient", "unpatient|patient", "Impatient means you find it hard to wait.");
  q("2", "Which is the opposite of friendly?", "unfriendly", "imfriendly|unhappy", "Add un- to friendly.");
  q("2", "What is the opposite of possible?", "impossible", "unpossible|impatient", "Keep possible and add im- in front.");
  q("2", "Which word means “not polite”?", "impolite", "unpolite|unpopular", "Impolite is the opposite of polite.");
  tf("2", "Unhappy means very happy.", false, "un- makes the opposite.");
  blank("2", "Nobody likes this song. It is ___.", "unpopular", [], "Add un- to popular.");

  /* Lesson 3 */
  q("3", "We decided yesterday. We ___ visit the gallery on Friday.", "are going to", "is going to|going to", "We are going to visit the gallery.");
  q("3", "“These boxes are heavy!” You decide to help now. What do you say?", "I’ll help you.", "I’ll to help you.|I helping you.", "I’ll help you is an offer made now.");
  q("3", "Which means “I will not go”?", "I won’t go.", "I’ll go.|I won’t to go.", "Won’t is short for will not.");
  q("3", "I ___ going to buy paint. I have enough.", "am not", "won’t|don’t", "I am not going to buy paint.");
  q("3", "“I decided last night to paint a landscape.” When was the plan made?", "Before speaking", "While speaking", "Use going to for this earlier plan.");
  q("3", "“I’ve dropped my pencils!” Offer to help right now.", "I’ll pick them up.", "I’ll picking them up.|I’ll to pick them up.", "I’ll + pick is a quick offer.");
  q("3", "We bought our supplies yesterday. We ___ paint the wall.", "are going to", "am going to|are going", "We are going to paint the wall.");
  q("3", "She ___ going to paint a portrait. She has her brushes ready.", "is", "are|will", "She is going to …");
  tf("3", "“I’ll carry your paints!” is an offer made now.", true, "Will for a decision while speaking.");
  blank("3", "I will not touch the sculpture. = I ___ touch the sculpture.", "won’t", ["won't", "will not"], "Will not = won’t.");
  scramble("3", "We are going to paint a mural.", "Subject + are + going to + verb.");
  scramble("3", "I’ll carry your paints.", "I’ll + verb.");

  /* Lesson 4 */
  q("4", "Look at our plan. What are we doing at 9:00?", "Taking the bus", "Meeting Linh|Starting the class", "We’re taking the bus at nine.", SAT);
  q("4", "Who are we meeting at 9:30?", "Linh", "Fin|Kate", "We’re meeting Linh at 9:30.", SAT);
  q("4", "Which question asks about a fixed plan?", "Who are you meeting at noon?", "Who you are meeting at noon?|Who are you meet at noon?", "Who + are + you + meeting at noon?");
  q("4", "Our tickets are for Friday. We ___ visiting on Sunday.", "aren’t", "isn’t|won’t", "We aren’t visiting on Sunday.");
  q("4", "Ben has a ticket. He ___ the train tomorrow.", "is catching", "are catching|is catch", "He is catching the train tomorrow.");
  q("4", "Use the present progressive. We ___ our teacher at 4:30 tomorrow.", "are meeting", "is meeting|are meet", "We are meeting our teacher at 4:30 tomorrow.");
  q("4", "What ___ you doing on Saturday?", "are", "is|do", "What + are + you + verb-ing?");
  tf("4", "Our painting class starts at 10:00.", true, "The plan says ten o’clock.", SAT);
  tf("4", "“She isn’t coming on Sunday.” means she is coming on Sunday.", false, "isn’t = is not.");
  blank("4", "I’m ___ my grandma tomorrow. (visit)", "visiting", [], "am + verb-ing.");
  scramble("4", "What are you doing tomorrow?", "What + are + you + verb-ing …?");
  scramble("4", "We’re meeting Linh at 9:30.", "We’re + verb-ing + time.");

  /* Lesson 5 */
  q("5", "How do the cousins reach the island?", "They row.", "They swim.|They walk.", "They use a boat and oars.", TRIP);
  q("5", "Whose boat do they take?", "Ryan’s brother’s", "Max’s dad’s|Fin’s", "They borrow Ryan’s brother’s boat.", TRIP);
  q("5", "Why can’t they go home?", "Their boat is missing.", "They lost their shoes.|A storm broke the boat.", "The boat is no longer on the sand.", BEACH);
  q("5", "What helps Ryan’s brother find the boys on the island?", "Smoke", "A red flag|A lighthouse", "He sees the smoke from their fire.", RESCUE);
  q("5", "What should the boys have done before taking the boat?", "Ask for permission", "Hide the oars|Wait until dark", "They should ask the owner first.", TRIP);
  q("5", "May I ___ your ruler? I’ll return it after class.", "borrow", "row|stare", "Borrow means take something and give it back later.");
  q("5", "We ___ at a strange light across the water.", "stare", "borrow|row", "Stare = look for a long time.");
  q("5", "Gray ___ rises above the fire.", "smoke", "splash|island", "Smoke comes from a fire.");
  tf("5", "The boys asked before they took the boat.", false, "They borrowed it without asking.", TRIP);
  tf("5", "Ryan’s brother found the boat floating near the shore.", true, "Then he spotted the smoke.", RESCUE);
  q("5", "What happens first in the story?", "They row to the island.", "Their boat is gone.|Ryan’s brother arrives.", "Put the story in order.");
  blank("5", "First they row across. ___ they explore caves.", "Then", ["then"], "First … Then …");

  /* Lesson 6 */
  q("6", "Which word describes the sound of a stone falling into water?", "splash", "smoke|tie", "A stone makes a splash.");
  q("6", "Dry leaves ___ on the lake.", "float", "hit|tie", "Float = stay on top of the water.");
  q("6", "Please ___ the rope to the tree.", "tie", "float|splash", "Tie = make a knot.");
  q("6", "The waves ___ the rocks.", "hit", "float|borrow", "Hit = touch hard.");
  q("6", "In the guide’s painting, what looks closest?", "A red boat", "Two mountains|A green tree", "The guide says the boat is in the foreground.", GUIDE);
  q("6", "Why does the guide like the painting?", "The water looks calm.", "The sky looks stormy.|The boat looks fast.", "The guide likes the calm water.", GUIDE);
  q("6", "What is in the background of the guide’s painting?", "Two mountains", "A red boat|A tiger", "Far behind = background.", GUIDE);
  tf("6", "The guide’s favorite painting is a portrait.", false, "It is a landscape.", GUIDE);
  q("6", "Which sentence gives a reason?", "I like it because the water looks calm.", "I like it so the water looks calm.|I like it but the water.", "because + reason.");
  q("6", "There are flowers ___ the foreground.", "in", "on|at", "in the foreground / in the background.");
  blank("6", "I prefer the landscape ___ the portrait.", "to", [], "prefer A to B.");
  scramble("6", "There is a boat in the foreground.", "There is + a + thing + in the + place.");

  /* Lesson 7 */
  q("7", "How long does the storm last?", "An hour", "A day|A minute", "The waves rock the boat for an hour.", STORM);
  q("7", "How does Harry feel at the end?", "Cold, wet and excited", "Hot and bored|Sad and angry", "Read the last sentence.", STORM);
  q("7", "Harry speaks. Then Dad replies. Where does Dad’s answer start?", "On a new line", "In the same quotation marks|Before Harry’s question", "A new speaker starts a new line.");
  q("7", "Which line is punctuated correctly?", "“Can you swim?” asked Mia.", "“Can you swim”? asked Mia.|“Can you swim? asked Mia.”", "Put the question mark before the closing quotation mark.");
  q("7", "“I’m scared,” said Jo quietly. Which word tells us how Jo spoke?", "quietly", "scared|said", "Quietly describes how Jo spoke.");
  q("7", "Which line is ready for your story?", "“Land!” shouted Max.", "“Land”! shouted Max.|“Land! shouted Max.”", "Only the spoken words and their punctuation go inside the quotation marks.");
  q("7", "“Are we safe?” asked Harry ___.", "nervously", "nervous|nerve", "An adverb tells us how: nervous + ly.");
  tf("7", "We start a new line when a different person speaks.", true, "New speaker, new line.");
  tf("7", "The question mark goes after the quotation marks.", false, "It goes inside.");
  q("7", "What turns dark at the start of the story?", "The sky", "The boat|The fish", "The sky turns dark.", STORM);

  /* Lesson 8 and the big review */
  q("8", "Which future form is for a plan made earlier?", "going to", "will|won’t", "A plan before speaking: going to.");
  q("8", "Which future form is for an offer made now?", "will", "going to|am meeting", "An offer while speaking: will.");
  q("8", "We have tickets. We ___ the museum at ten.", "are visiting", "visits|visiting", "A fixed arrangement: present progressive.");
  q("8", "Which word means “not happy”?", "unhappy", "imhappy|impatient", "un- + happy.");
  q("8", "What keeps a boat from floating away?", "Tie it up.", "Stare at it.|Paint it blue.", "Tie the boat to something secure.");
  q("8", "Who brings Max and Ryan home?", "Ryan’s brother", "Max’s teacher|Ryan’s dad", "Ryan’s brother finds them.", RESCUE);
  q("mix", "What is the theme of the club mural?", "Around the world", "Sports day|Life at school", "Fin chooses Around the world.", CLUB);
  q("mix", "Where can you visit a collection of paintings?", "An art gallery", "A portrait|A sculpture", "An art gallery is a place to see art.");
  q("mix", "Which line is ready for your story?", "“Help!” shouted Ryan.", "“Help”! shouted Ryan.|“Help! shouted Ryan.”", "The exclamation mark goes inside the quotation marks.");
  q("mix", "Mountains far away in a painting are in the ___.", "background", "foreground|portrait", "Far away = background.");

  window.PEA_UNIT = {
    meta: {
      id: "ff6-unit1-art-project",
      title: "Gallery Night",
      titleWords: ["Gallery", "Night"],
      course: "Family and Friends 6, Unit 1",
      home: "../../Family-and-Friends.html#book-6",
    },
    design: {
      concept: "the art club's opening night: the page is a gallery after dark, each lesson a room whose paintings light up under a spotlight",
      navigation: "a gallery floor plan: eight numbered rooms drawn as a building map, plus the big review hall, the question desk and the games room",
      signature: "museum wall labels for words (number, title, medium, a line to hear), a spotlight that sweeps over each painting, and a big review that hangs the club's mural panel by panel",
      fonts: ["Arima", "Barlow Condensed", "Alegreya Sans"],
      palette: ["#173a36", "#f0b9c8", "#a33b2b", "#e8c547", "#2c5d8a", "#f7f0e4"],
      motifs: ["gilt picture frames", "museum labels", "spotlight cones", "paint swatches"],
    },
    theme: {
      colors: { deep: "#173a36", accent1: "#f0b9c8", accent2: "#a33b2b", accent3: "#e8c547", accent4: "#2c5d8a", paper: "#f7f0e4", wall: "#1d4a45", gilt: "#c9993a", ink: "#24121d" },
    },
    hero: {
      image: img("hero"), alt: "Two art club children paint a big jungle and ocean mural on a long wall, with paint jars and brushes on the table",
      line: "Tonight the art club opens its gallery. Walk through eight rooms of paintings, stories and plans.",
      lineVi: "Tối nay câu lạc bộ mỹ thuật mở phòng tranh. Hãy đi qua tám phòng với tranh, truyện và kế hoạch.",
      start: "Enter the gallery", focus: "50% 55%",
    },

    lessons: [
      {
        id: "1", title: "Club story", titleVi: "Câu chuyện ở câu lạc bộ", sub: "The club plans a mural", subVi: "Câu lạc bộ lên kế hoạch vẽ tranh tường", page: 8,
        stop: img("blank-wall"),
        words: [
          W("art club", "câu lạc bộ mỹ thuật", "blank-wall", "Fin has a job for the art club.", "Thầy Fin giao việc cho câu lạc bộ mỹ thuật.", { scene: true }),
          W("ideas", "ý tưởng", "three-ideas", "The friends share three ideas.", "Các bạn chia sẻ ba ý tưởng.", { zoom: [50, 72, 2.2] }),
          W("flags", "lá cờ", "three-ideas", "Kate wants to paint flags.", "Kate muốn vẽ cờ.", { zoom: [83, 70, 2.6] }),
          W("decide", "quyết định", "library-plan", "Let’s meet tomorrow and decide.", "Mai mình gặp nhau rồi quyết định nhé."),
          W("around the world", "vòng quanh thế giới", "painting-wall", "The theme is “Around the world.”", "Chủ đề là “Vòng quanh thế giới”.", { zoom: [48, 40, 2.0] }),
        ],
        story: {
          title: "The club walls", titleVi: "Những bức tường của câu lạc bộ", right: ["Kate", "Ed"],
          source: "Retold for this page from the old page's summary of Student Book page 8.",
          panels: [
            { image: img("blank-wall"), alt: "Fin points at a long blank wall while the art club listens", lines: [
              ["Fin", "I have a job for the art club. Each group will paint a mural on a club wall.", "Thầy có việc cho câu lạc bộ mỹ thuật. Mỗi nhóm sẽ vẽ một bức tranh tường lên tường câu lạc bộ."],
              ["Fin", "The theme is “Around the world.”", "Chủ đề là “Vòng quanh thế giới”."]] },
            { image: img("three-ideas"), alt: "The children hold up drawings of a tiger, a portrait and flags", lines: [
              ["Libby", "Let’s paint animals from different countries!", "Mình vẽ động vật ở nhiều nước đi!"],
              ["Kate", "Animals are hard to draw. Why don’t we paint flags or maps?", "Vẽ động vật khó lắm. Sao mình không vẽ cờ hoặc bản đồ?"],
              ["Ed", "What about portraits of famous people?", "Thế còn chân dung người nổi tiếng thì sao?"]] },
            { image: img("library-plan"), alt: "Three students plan in the library", lines: [
              ["Libby", "The meeting is over. Let’s meet at the library tomorrow and decide.", "Hết giờ họp rồi. Mai mình gặp nhau ở thư viện rồi quyết định nhé."],
              ["Ed", "Good idea!", "Ý hay đấy!"]] },
          ],
        },
        grammar: {
          kind: "talk", title: "Making suggestions", titleVi: "Đưa ra gợi ý",
          steps: [
            { step: "Step 1 · Let’s · Mình cùng …", title: "Let’s + verb", titleVi: "Let’s + động từ", formula: "Let’s + verb", arrows: [["paint animals", "Let’s paint animals.", "Rủ cả nhóm → Let’s + động từ nguyên mẫu."]],
              en: "Use Let’s to ask everyone to do something with you.", vi: "Dùng Let’s để rủ mọi người cùng làm.", image: img("three-ideas"), examples: [["Let’s paint animals!", "Mình vẽ động vật đi!"], ["Let’s meet at the library.", "Mình gặp nhau ở thư viện nhé."]] },
            { step: "Step 2 · Why don’t we · Sao mình không …", title: "Why don’t we + verb?", titleVi: "Why don’t we + động từ?", formula: "Why don’t we + verb?", arrows: [["paint flags", "Why don’t we paint flags?", "Gợi ý lịch sự → Why don’t we + động từ?"]],
              en: "Why don’t we …? is a friendly suggestion.", vi: "Why don’t we …? là một lời gợi ý thân thiện.", image: img("sketchbook"), examples: [["Why don’t we paint flags or maps?", "Sao mình không vẽ cờ hoặc bản đồ?"]] },
            { step: "Step 3 · What about · Thế còn …", title: "What about + noun?", titleVi: "What about + danh từ?", formula: "What about + noun / verb + ing?", arrows: [["portraits", "What about portraits?", "Gợi ý một thứ → What about + danh từ?"], ["meet", "What about meeting tomorrow?", "Gợi ý một việc → động từ thêm -ing."]],
              en: "What about …? offers another idea.", vi: "What about …? đưa ra một ý khác.", image: img("portrait"), examples: [["What about portraits of famous people?", "Thế còn chân dung người nổi tiếng thì sao?"]] },
          ],
          slides: [
            { step: 1, image: img("three-ideas"), top: "Let’s …", build: [["[key:Let’s]", "mình cùng"], ["[be:paint]", "vẽ"], ["[plain:animals!]", "động vật"]], vi: "Mình vẽ động vật đi!" },
            { step: 1, pair: ["Let’s", "Let us"], vi: "Let’s là cách viết ngắn của Let us." },
            { step: 1, bad: "Let’s to meet at the library.", line: "[key:Let’s] [be:meet] [plain:at the library].", vi: "Sau Let’s không có to." },
            { step: 2, image: img("sketchbook"), top: "A friendly idea", build: [["[ask:Why don’t]", "sao không"], ["[who:we]", "chúng mình"], ["[be:paint]", "vẽ"], ["[plain:flags?]", "cờ"]], vi: "Sao mình không vẽ cờ?" },
            { step: 2, bad: "Why don’t we painting maps?", line: "[ask:Why don’t] [who:we] [be:paint] [plain:maps]?", vi: "Sau Why don’t we là động từ nguyên mẫu." },
            { step: 3, image: img("portrait"), top: "Another idea", build: [["[ask:What about]", "thế còn"], ["[key:portraits?]", "tranh chân dung"]], vi: "Thế còn tranh chân dung thì sao?" },
            { step: 3, image: img("library-plan"), top: "A time to meet", line: "[ask:What about] [key:meeting] [plain:tomorrow]?", vi: "What about + động từ thêm -ing." },
            { step: 3, image: img("painting-wall"), ask: { q: "[plain:What shall we paint?]", a: "[key:Let’s] [be:paint] [plain:a map of the world]!" }, vi: "Mình vẽ gì đây?", aVi: "Mình vẽ bản đồ thế giới đi!" },
          ],
        },
        oops: { wrong: "Let’s to paint maps.", right: "Let’s paint maps.", tip: "No to after Let’s.", tipVi: "Không dùng to sau Let’s." },
      },
      {
        id: "2", title: "Art words", titleVi: "Từ vựng mỹ thuật", sub: "Kinds of art · un- and im-", subVi: "Các loại tranh · tiền tố un- và im-", page: 9,
        stop: img("art-gallery"), cols: 4,
        words: [
          W("painting", "bức tranh vẽ bằng màu", "paint-brush", "I used blue paint for the sea in my painting.", "Mình dùng màu xanh để vẽ biển trong tranh.", { zoom: [60, 55, 2.0] }),
          W("art gallery", "phòng trưng bày nghệ thuật", "art-gallery", "We saw three rooms full of paintings at the art gallery.", "Chúng mình thấy ba phòng đầy tranh ở phòng trưng bày.", { zoom: [84, 40, 2.2] }),
          W("portrait", "tranh chân dung", "portrait", "My grandma sat still while I painted her portrait.", "Bà ngồi yên để mình vẽ chân dung bà.", { zoom: [50, 40, 2.4] }),
          W("landscape", "tranh phong cảnh", "landscape", "The landscape shows a river between two hills.", "Bức tranh phong cảnh có dòng sông giữa hai ngọn đồi.", { zoom: [70, 60, 2.0] }),
          W("foreground", "tiền cảnh", "foreground", "The big flowers in the foreground look close to us.", "Những bông hoa lớn ở tiền cảnh trông gần chúng ta.", { zoom: [42, 58, 2.2] }),
          W("background", "hậu cảnh", "background", "The mountains in the background look far away.", "Những ngọn núi ở hậu cảnh trông xa xăm.", { zoom: [60, 25, 2.0] }),
          W("sculpture", "tác phẩm điêu khắc", "sculpture", "You can walk around the stone sculpture.", "Em có thể đi vòng quanh tác phẩm điêu khắc bằng đá.", { zoom: [45, 30, 2.4] }),
          W("mural", "tranh tường", "painting-wall", "Our mural covers the whole wall.", "Bức tranh tường của chúng mình phủ kín cả bức tường.", { zoom: [45, 45, 1.9] }),
        ],
        grammar: {
          title: "Opposites with un- and im-", titleVi: "Từ trái nghĩa với un- và im-",
          steps: [
            { step: "Step 1 · un- · Không …", title: "un- + adjective", titleVi: "un- + tính từ", formula: "un + adjective", arrows: [["happy", "unhappy", "Thêm un- → nghĩa ngược lại."], ["friendly", "unfriendly", "Giữ nguyên từ gốc, chỉ thêm un- phía trước."], ["popular", "unpopular", "un- + popular → không được yêu thích."]],
              en: "Add un- to make the opposite.", vi: "Thêm un- để tạo nghĩa trái ngược.", image: img("three-ideas"), examples: [["The song is unpopular.", "Bài hát không được yêu thích."], ["He looks unhappy.", "Bạn ấy trông buồn."]] },
            { step: "Step 2 · im- · Không …", title: "im- + adjective", titleVi: "im- + tính từ", formula: "im + adjective (p …)", arrows: [["patient", "impatient", "Nhiều từ bắt đầu bằng p → dùng im-."], ["possible", "impossible", "possible → impossible."], ["polite", "impolite", "polite → impolite."]],
              en: "Many words that start with p take im-.", vi: "Nhiều từ bắt đầu bằng p dùng im-.", image: img("meet-clock"), examples: [["Don’t be impatient!", "Đừng sốt ruột thế!"], ["It’s impossible to paint the sky green!", "Không thể vẽ bầu trời màu xanh lá được!"]] },
            { step: "Step 3 · In a sentence · Trong câu", title: "be + un- / im- word", titleVi: "be + từ có un- / im-", formula: "Subject + is / are + un… / im…", arrows: [["He is polite.", "He is impolite.", "Đổi tính từ, giữ nguyên câu."], ["They are friendly.", "They are unfriendly.", "Nghĩa câu đổi ngược lại."]],
              en: "Use the new word after is or are.", vi: "Dùng từ mới sau is hoặc are.", image: img("no-touch"), examples: [["It’s impolite to touch the paintings.", "Chạm vào tranh là bất lịch sự."]] },
          ],
          slides: [
            { step: 1, pair: ["happy", "unhappy"], mark: "→", vi: "Thêm un- → buồn (không vui)." },
            { step: 1, pair: ["friendly", "unfriendly"], mark: "→", vi: "thân thiện → không thân thiện" },
            { step: 1, image: img("three-ideas"), top: "Not popular", build: [["[who:The song]", "bài hát"], ["[be:is]", "thì"], ["[key:unpopular].", "không được yêu thích"]], vi: "Bài hát không được yêu thích." },
            { step: 2, pair: ["patient", "impatient"], mark: "→", vi: "kiên nhẫn → thiếu kiên nhẫn" },
            { step: 2, pair: ["possible", "impossible"], mark: "→", vi: "có thể → không thể" },
            { step: 2, bad: "He is unpatient.", line: "[who:He] [be:is] [key:impatient].", vi: "patient đi với im-, không phải un-." },
            { step: 3, image: img("no-touch"), top: "A gallery rule", build: [["[who:It]", "điều đó"], ["[be:’s]", "thì"], ["[key:impolite]", "bất lịch sự"], ["[plain:to touch the paintings.]", "khi chạm vào tranh"]], vi: "Chạm vào tranh là bất lịch sự." },
            { step: 3, image: img("meet-clock"), ask: { q: "[plain:She can’t wait. Is she patient?]", a: "[plain:No, she’s] [key:impatient]." }, vi: "Bạn ấy không đợi được. Bạn ấy có kiên nhẫn không?", aVi: "Không, bạn ấy thiếu kiên nhẫn." },
          ],
        },
        oops: { wrong: "unpossible", right: "impossible", tip: "possible, polite, patient take im-.", tipVi: "possible, polite, patient đi với im-." },
      },
      {
        id: "3", title: "Future plans", titleVi: "Dự định tương lai", sub: "going to or will?", subVi: "going to hay will?", page: 10,
        stop: img("sketchbook"),
        words: [
          W("paint a mural", "vẽ tranh tường", "sketchbook", "We’re going to paint a mural.", "Chúng mình dự định vẽ tranh tường.", { zoom: [55, 62, 2.0] }),
          W("carry the paints", "mang màu vẽ", "offer-help", "I’ll carry the paints for you.", "Mình sẽ mang màu vẽ giúp bạn.", { zoom: [42, 62, 2.2] }),
          W("touch the sculpture", "chạm vào tác phẩm điêu khắc", "no-touch", "I won’t touch the sculpture.", "Mình sẽ không chạm vào tác phẩm điêu khắc.", { zoom: [65, 40, 2.2] }),
          W("visit the gallery", "tham quan phòng tranh", "art-gallery", "We’re going to visit the gallery on Friday.", "Thứ Sáu chúng mình sẽ đi phòng tranh."),
          W("buy paint", "mua màu vẽ", "paint-brush", "I’m not going to buy paint. I have enough.", "Mình không định mua màu. Mình có đủ rồi.", { zoom: [28, 85, 2.4] }),
        ],
        grammar: {
          title: "going to or will", titleVi: "going to hay will",
          steps: [
            { step: "Step 1 · A plan · Dự định", title: "A plan made earlier", titleVi: "Dự định đã có từ trước", formula: "Subject + am / is / are + going to + verb", arrows: [["We", "We are", "Chọn are đi với we."], ["paint", "going to paint", "Đặt going to trước động từ nguyên mẫu."]],
              en: "Use going to for a plan you already made.", vi: "Dùng going to cho dự định đã có từ trước.", image: img("sketchbook"), examples: [["We are going to paint a mural.", "Chúng mình dự định vẽ tranh tường."], ["She is going to paint a landscape.", "Bạn ấy định vẽ tranh phong cảnh."]] },
            { step: "Step 2 · An offer · Ngỏ ý", title: "An offer made now", titleVi: "Ngỏ ý ngay lúc nói", formula: "Subject + will + verb", arrows: [["I will", "I’ll", "I’ll là cách viết tắt của I will."], ["carry", "will carry", "Sau will dùng động từ nguyên mẫu, không thêm to."]],
              en: "Use will when you decide or offer to help as you speak.", vi: "Dùng will khi vừa quyết định hoặc ngỏ ý giúp ngay lúc nói.", image: img("offer-help"), examples: [["I’ll carry your paints.", "Mình sẽ mang màu vẽ giúp bạn."], ["I’ll help you.", "Mình sẽ giúp bạn."]] },
            { step: "Step 3 · Saying no · Phủ định", title: "Saying no", titleVi: "Câu phủ định", formula: "am / is / are + not + going to\nwill + not → won’t", arrows: [["I am going to go", "I am not going to go", "Thêm not sau am."], ["I will go", "I won’t go", "Dùng won’t để phủ định will."]],
              en: "Add not after be for a plan. Will not becomes won’t.", vi: "Thêm not sau động từ be khi nói về dự định. Will not viết tắt là won’t.", image: img("no-touch"), examples: [["I won’t touch the sculpture.", "Mình sẽ không chạm vào tác phẩm điêu khắc."], ["I’m not going to buy paint.", "Mình không định mua màu vẽ."]] },
            { step: "Step 4 · Which one? · Chọn cái nào?", title: "Before or while speaking?", titleVi: "Trước hay trong lúc nói?", formula: "plan before → going to\ndecision now → will", arrows: [["I decided last night.", "I’m going to paint a landscape.", "Quyết định từ trước → going to."], ["The boxes are heavy!", "I’ll help!", "Vừa quyết định → will."]],
              en: "A plan made before: going to. A decision now: will.", vi: "Dự định có trước: going to. Quyết định ngay lúc nói: will.", image: img("art-gallery"), examples: [["We’re going to visit the gallery on Friday.", "Thứ Sáu chúng mình sẽ đi phòng tranh."]] },
          ],
          slides: [
            { step: 1, image: img("sketchbook"), top: "Our plan", build: [["[who:We]", "chúng mình"], ["[be:are going to]", "dự định sẽ"], ["[key:paint]", "vẽ"], ["[plain:a mural.]", "tranh tường"]], vi: "Chúng mình dự định vẽ tranh tường." },
            { step: 1, line: "[who:I] [be:am going to] [key:paint].", line2: "[who:She] [be:is going to] [key:paint].", vi: "I → am, he / she → is, we / they → are." },
            { step: 2, image: img("offer-help"), top: "An offer", build: [["[who:I’ll]", "mình sẽ"], ["[key:carry]", "mang"], ["[plain:your paints.]", "màu vẽ của bạn"]], vi: "Mình sẽ mang màu vẽ giúp bạn." },
            { step: 2, pair: ["I’ll", "I will"], vi: "I’ll là cách viết ngắn của I will." },
            { step: 2, bad: "I’ll to help you.", line: "[who:I’ll] [key:help] [plain:you].", vi: "Sau will không có to." },
            { step: 3, pair: ["won’t", "will not"], vi: "won’t = will not" },
            { step: 3, image: img("no-touch"), top: "No touching!", build: [["[who:I]", "mình"], ["[be:won’t]", "sẽ không"], ["[key:touch]", "chạm"], ["[plain:the sculpture.]", "vào tác phẩm điêu khắc"]], vi: "Mình sẽ không chạm vào tác phẩm điêu khắc." },
            { step: 3, image: img("paint-brush"), top: "Not this time", line: "[who:I] [be:’m not going to] [key:buy] [plain:paint].", vi: "Mình không định mua màu vẽ." },
            { step: 4, image: img("offer-help"), ask: { q: "[plain:“These boxes are heavy!”]", a: "[who:I’ll] [key:help] [plain:you]!" }, vi: "“Mấy hộp này nặng quá!”", aVi: "Mình sẽ giúp bạn!" },
            { step: 4, image: img("art-gallery"), ask: { q: "[plain:We decided yesterday. Friday?]", a: "[who:We] [be:’re going to] [key:visit] [plain:the gallery]." }, vi: "Hôm qua chúng mình đã quyết định. Thứ Sáu thì sao?", aVi: "Chúng mình sẽ đi phòng tranh." },
          ],
        },
        oops: { wrong: "I’ll to carry it.", right: "I’ll carry it.", tip: "will + verb, no to.", tipVi: "will + động từ nguyên mẫu, không có to." },
      },
      {
        id: "4", title: "Our calendar", titleVi: "Lịch hẹn", sub: "Plans with a time", subVi: "Kế hoạch có giờ hẹn", page: 11,
        stop: img("calendar"),
        words: [
          W("take the bus", "đi xe buýt", "gallery-bus", "We’re taking the bus at 9:00.", "Chúng mình đi xe buýt lúc 9 giờ.", { zoom: [30, 62, 2.2] }),
          W("meet a friend", "gặp một người bạn", "meet-clock", "We’re meeting Linh at 9:30.", "Chúng mình gặp Linh lúc 9 giờ 30.", { zoom: [57, 22, 2.4] }),
          W("choose a date", "chọn ngày", "calendar", "We’re choosing a date for the show.", "Chúng mình đang chọn ngày cho buổi triển lãm.", { zoom: [72, 52, 2.2] }),
          W("phone a friend", "gọi điện cho bạn", "phone-friend", "I’m phoning Linh after dinner.", "Sau bữa tối mình sẽ gọi cho Linh.", { zoom: [42, 30, 2.4] }),
          W("painting class", "lớp học vẽ", "paint-brush", "Our painting class starts at 10:00.", "Lớp vẽ bắt đầu lúc 10 giờ."),
        ],
        story: {
          title: "Saturday at the gallery", titleVi: "Thứ Bảy ở phòng tranh", right: ["Linh"],
          source: "Retold for this page from the old page's Lesson 4 text.",
          panels: [
            { image: img("calendar"), alt: "Two friends point at Saturday on a desk calendar", lines: [
              ["Ed", "Our tickets are ready! We’re taking the bus at 9:00.", "Vé đã sẵn sàng! Chúng mình đi xe buýt lúc 9 giờ."]] },
            { image: img("meet-clock"), alt: "Two friends meet by a big clock outside the gallery", lines: [
              ["Ed", "We’re meeting Linh at 9:30.", "Chúng mình gặp Linh lúc 9 giờ 30."],
              ["Linh", "And our painting class starts at 10:00!", "Và lớp vẽ bắt đầu lúc 10 giờ!"]] },
          ],
        },
        grammar: {
          title: "Plans with a time", titleVi: "Kế hoạch có giờ hẹn",
          steps: [
            { step: "Step 1 · A fixed plan · Lịch hẹn", title: "A fixed arrangement", titleVi: "Lịch hẹn đã sắp xếp", formula: "Subject + am / is / are + verb + ing + future time", arrows: [["We", "We’re", "We are viết tắt là We’re."], ["meet", "meeting", "Thêm -ing vào meet."], ["at 9:30", "at 9:30 tomorrow", "Thêm mốc thời gian trong tương lai."]],
              en: "Use the present progressive for a future plan with a time or place already agreed.", vi: "Dùng thì hiện tại tiếp diễn cho kế hoạch tương lai đã hẹn giờ hoặc địa điểm.", image: img("meet-clock"), examples: [["We’re meeting Linh at 9:30 tomorrow.", "Chúng mình sẽ gặp Linh lúc 9 giờ 30 ngày mai."], ["We’re taking the bus at 9:00.", "Chúng mình đi xe buýt lúc 9 giờ."]] },
            { step: "Step 2 · Ask · Hỏi", title: "Ask about a plan", titleVi: "Hỏi về kế hoạch", formula: "What + am / is / are + subject + verb + ing?", arrows: [["You are painting.", "Are you painting?", "Đảo are lên trước you."], ["Are you painting?", "What are you painting?", "Đặt What ở đầu để hỏi vẽ gì."]],
              en: "Move am, is or are before the subject to ask a question.", vi: "Đưa am, is hoặc are lên trước chủ ngữ để đặt câu hỏi.", image: img("calendar"), examples: [["What are you painting tomorrow?", "Ngày mai bạn sẽ vẽ gì?"], ["What are you doing at ten tomorrow?", "Ngày mai lúc 10 giờ bạn làm gì?"]] },
            { step: "Step 3 · A change · Thay đổi", title: "A change of plans", titleVi: "Thay đổi kế hoạch", formula: "Subject + am / is / are + not + verb + ing", arrows: [["She is coming", "She is not coming", "Thêm not sau is."], ["is not", "isn’t", "Viết tắt is not thành isn’t."]],
              en: "Put not after am, is or are. Keep the -ing ending.", vi: "Đặt not sau am, is hoặc are. Giữ đuôi -ing.", image: img("phone-friend"), examples: [["She isn’t coming on Sunday.", "Bạn ấy sẽ không đến vào Chủ nhật."], ["We aren’t visiting on Sunday.", "Chủ nhật chúng mình không đi."]] },
          ],
          slides: [
            { step: 1, image: img("meet-clock"), top: "At 9:30", build: [["[who:We’re]", "chúng mình"], ["[key:meeting]", "gặp"], ["[plain:Linh]", "Linh"], ["[plain:at 9:30 tomorrow.]", "lúc 9 giờ 30 ngày mai"]], vi: "Chúng mình sẽ gặp Linh lúc 9 giờ 30 ngày mai." },
            { step: 1, pair: ["meet", "meeting"], mark: "→", vi: "Thêm -ing." },
            { step: 1, image: img("gallery-bus"), top: "At 9:00", line: "[who:We’re] [key:taking] [plain:the bus at 9:00].", vi: "Chúng mình đi xe buýt lúc 9 giờ." },
            { step: 2, image: img("calendar"), top: "Ask", build: [["[ask:What]", "cái gì"], ["[be:are]", "(trợ động từ)"], ["[who:you]", "bạn"], ["[key:painting]", "sẽ vẽ"], ["[plain:tomorrow?]", "ngày mai"]], vi: "Ngày mai bạn sẽ vẽ gì?" },
            { step: 2, bad: "Who you are meeting at noon?", line: "[ask:Who] [be:are] [who:you] [key:meeting] [plain:at noon]?", vi: "Đưa are lên trước you." },
            { step: 3, image: img("phone-friend"), top: "Not coming", build: [["[who:She]", "bạn ấy"], ["[be:isn’t]", "không"], ["[key:coming]", "đến"], ["[plain:on Sunday.]", "vào Chủ nhật"]], vi: "Bạn ấy sẽ không đến vào Chủ nhật." },
            { step: 3, pair: ["isn’t", "is not"], vi: "isn’t = is not" },
            { step: 3, image: img("gallery-bus"), ask: { q: "[ask:What] [be:are] [who:you] [key:doing] [plain:at ten tomorrow]?", a: "[who:I’m] [key:going] [plain:to a painting class]." }, vi: "Ngày mai lúc 10 giờ bạn làm gì?", aVi: "Mình đi học vẽ." },
          ],
        },
        oops: { wrong: "We’re meet Linh at 9:30.", right: "We’re meeting Linh at 9:30.", tip: "Keep the -ing.", tipVi: "Nhớ thêm -ing." },
      },
      {
        id: "5", title: "Island story", titleVi: "Chuyện trên đảo", sub: "Reading: Island Adventure", subVi: "Bài đọc: Cuộc phiêu lưu trên đảo", page: 12,
        stop: img("row-to-island"), cols: 3,
        words: [
          W("island", "hòn đảo", "island", "They spot a small island.", "Hai bạn nhìn thấy một hòn đảo nhỏ.", { scene: true }),
          W("borrow", "mượn", "borrow", "May I borrow your pencil? I’ll give it back soon.", "Cho mình mượn bút chì nhé? Mình sẽ trả ngay.", { zoom: [50, 62, 2.4] }),
          W("row", "chèo thuyền", "row", "We use two oars to row the boat.", "Chúng mình dùng hai mái chèo để chèo thuyền.", { zoom: [50, 50, 2.0] }),
          W("stare", "nhìn chằm chằm", "stare", "We stare at a strange light across the water.", "Chúng mình nhìn chằm chằm vào ánh sáng lạ bên kia mặt nước.", { zoom: [40, 45, 2.2] }),
          W("smoke", "khói", "smoke", "We saw smoke above the trees.", "Chúng mình thấy khói phía trên những ngọn cây.", { zoom: [50, 30, 2.0] }),
          W("fire", "đống lửa", "beach-fire", "They make a fire on the beach.", "Hai bạn đốt một đống lửa trên bãi biển.", { zoom: [65, 75, 2.4] }),
        ],
        reading: {
          title: "Island Adventure", titleVi: "Cuộc phiêu lưu trên đảo", image: img("row-to-island"),
          source: "Retold for this page from the old page's summary of the reading on Student Book page 12; the book's own text was not available.",
          sourceVi: "Viết lại cho trang này từ phần tóm tắt bài đọc trang 12 sách học sinh; chưa có nguyên văn của sách.",
          intro: ["Two cousins take a boat to a small island. What could go wrong?", "Hai anh em họ đi thuyền ra một hòn đảo nhỏ. Chuyện gì có thể xảy ra?"],
          parts: [
            { name: "The trip", nameVi: "Chuyến đi", image: img("row-to-island"), en: TRIP, vi: "Max đến thăm người anh em họ tên Ryan ở gần biển. Hai bạn nhìn thấy một hòn đảo nhỏ, tự ý mượn thuyền của anh Ryan, chèo sang đảo rồi kéo thuyền lên cát." },
            { name: "The empty beach", nameVi: "Bãi biển trống trơn", image: img("boat-gone"), en: BEACH, vi: "Hai bạn trèo cây, bơi lội và khám phá hang động. Khi quay lại bãi biển, thuyền đã biến mất. Không ai biết hai bạn đang ở đâu." },
            { name: "A shape in the dark", nameVi: "Bóng đen trong đêm", image: img("beach-fire"), en: "The boys hope someone will notice the smoke from their fire. They hear a splash. A dark shape comes closer. Max wants to run!", vi: "Hai bạn hy vọng có người thấy khói từ đống lửa. Bỗng có tiếng nước bắn tóe. Một bóng đen đến gần. Max muốn bỏ chạy!" },
            { name: "A familiar voice", nameVi: "Giọng nói quen thuộc", image: img("brother-returns"), en: RESCUE, vi: "Đó là anh của Ryan! Anh thấy thuyền trôi gần bờ rồi nhìn thấy khói. Trên đường về, anh nhắc hai bạn lần sau phải xin phép trước và buộc thuyền lại." },
          ],
          who: [
            { line: "The boys took the boat without asking.", vi: "Hai bạn lấy thuyền mà không xin phép.", answer: "The trip", proof: "without asking" },
            { line: "The boat was not on the sand any more.", vi: "Thuyền không còn trên cát nữa.", answer: "The empty beach", proof: "their boat is gone" },
            { line: "The smoke showed where the boys were.", vi: "Khói cho biết hai bạn ở đâu.", answer: "A familiar voice", proof: "spotted the smoke" },
          ],
        },
        grammar: {
          kind: "talk", title: "Telling a story in order", titleVi: "Kể chuyện theo thứ tự",
          steps: [
            { step: "Step 1 · First · Đầu tiên", title: "First …", titleVi: "Đầu tiên …", formula: "First, + what happened", arrows: [["They row across.", "First, they row across.", "Việc xảy ra trước → First."]], en: "First tells what happens at the start.", vi: "First kể việc xảy ra đầu tiên.", image: img("row-to-island"), examples: [["First, they borrow the boat.", "Đầu tiên, hai bạn mượn thuyền."]] },
            { step: "Step 2 · Then · Sau đó", title: "Then … / When …", titleVi: "Sau đó … / Khi …", formula: "Then, + …\nWhen + …, + …", arrows: [["They explore caves.", "Then, they explore caves.", "Việc tiếp theo → Then."], ["They return. The boat is gone.", "When they return, the boat is gone.", "Nối hai việc → When."]], en: "Then and when move the story on.", vi: "Then và when đưa câu chuyện đi tiếp.", image: img("boat-gone"), examples: [["When they return to the beach, their boat is gone.", "Khi quay lại bãi biển, thuyền đã biến mất."]] },
            { step: "Step 3 · Finally · Cuối cùng", title: "Finally …", titleVi: "Cuối cùng …", formula: "Finally, + the end", arrows: [["Ryan’s brother finds them.", "Finally, Ryan’s brother finds them.", "Kết thúc câu chuyện → Finally."]], en: "Finally tells the end of the story.", vi: "Finally kể phần kết.", image: img("brother-returns"), examples: [["Finally, they go home by boat.", "Cuối cùng, hai bạn về nhà bằng thuyền."]] },
          ],
          slides: [
            { step: 1, image: img("row-to-island"), top: "The start", build: [["[key:First,]", "đầu tiên"], ["[who:they]", "hai bạn"], ["[be:row]", "chèo thuyền"], ["[plain:to the island.]", "ra đảo"]], vi: "Đầu tiên, hai bạn chèo thuyền ra đảo." },
            { step: 2, image: img("island"), top: "Next", line: "[key:Then,] [who:they] [be:explore] [plain:caves].", vi: "Sau đó, hai bạn khám phá hang động." },
            { step: 2, image: img("boat-gone"), top: "Oh no!", build: [["[key:When]", "khi"], ["[who:they]", "hai bạn"], ["[be:return,]", "quay lại"], ["[plain:the boat is gone.]", "thuyền đã biến mất"]], vi: "Khi hai bạn quay lại, thuyền đã biến mất." },
            { step: 3, image: img("brother-returns"), top: "The end", build: [["[key:Finally,]", "cuối cùng"], ["[who:Ryan’s brother]", "anh của Ryan"], ["[be:finds]", "tìm thấy"], ["[plain:them.]", "hai bạn"]], vi: "Cuối cùng, anh của Ryan tìm thấy hai bạn." },
            { step: 3, image: img("smoke"), ask: { q: "[plain:How does he find them?]", a: "[who:He] [be:sees] [key:the smoke]." }, vi: "Anh ấy tìm thấy hai bạn bằng cách nào?", aVi: "Anh ấy nhìn thấy khói." },
            { step: 3, image: img("borrow"), ask: { q: "[plain:What should they do first next time?]", a: "[key:Ask] [plain:before you borrow]!" }, vi: "Lần sau hai bạn nên làm gì trước?", aVi: "Hãy xin phép trước khi mượn!" },
          ],
        },
        oops: { right: "Ask first!", rightVi: "Hãy xin phép trước!", tip: "Borrow = take it and give it back, after you ask.", tipVi: "Mượn là xin phép rồi lấy, dùng xong trả lại." },
      },
      {
        id: "6", title: "Listen & talk", titleVi: "Nghe và nói", sub: "A painting I like", subVi: "Bức tranh mình thích", page: 13,
        stop: img("red-boat-lake"), cols: 4,
        words: [
          W("hit", "đập, va vào", "hit", "The waves hit the rocks.", "Sóng đập vào đá.", { zoom: [35, 55, 2.0] }),
          W("splash", "tiếng nước bắn tóe", "splash", "We heard a splash when the frog jumped in.", "Chúng mình nghe tiếng tõm khi con ếch nhảy xuống nước.", { zoom: [65, 30, 2.4] }),
          W("float", "nổi trên mặt nước", "float", "Dry leaves float on the lake.", "Lá khô nổi trên mặt hồ.", { zoom: [30, 40, 2.2] }),
          W("tie", "buộc, thắt", "tie", "Please tie the rope to the tree.", "Hãy buộc dây vào cây.", { zoom: [30, 50, 2.2] }),
        ],
        listening: {
          title: "The gallery guide", titleVi: "Người hướng dẫn phòng tranh", image: img("red-boat-lake"), alt: "A red boat on a calm lake below two mountains",
          source: "Listening, Student Book page 13. The book's recording was not available: this talk is written for the page, so play the book's recording in class for the real task.",
          sourceVi: "Bài nghe trang 13. Chưa có băng của sách: bài nói này được viết cho trang, hãy mở băng của sách khi học trên lớp.",
          intro: ["A gallery guide talks about a favorite painting. Which painting is it?", "Một người hướng dẫn kể về bức tranh mình thích nhất. Đó là bức nào?"],
          choices: [img("red-boat-lake"), img("portrait"), img("storm")],
          text: GUIDE, textVi: "Bức tranh mình thích nhất là tranh phong cảnh. Một chiếc thuyền nhỏ màu đỏ ở tiền cảnh. Xa phía sau là hai ngọn núi bên hồ. Mình thích bức tranh vì mặt nước trông rất yên bình.",
        },
        grammar: {
          kind: "talk", title: "Talking about paintings", titleVi: "Nói về tranh",
          steps: [
            { step: "Step 1 · Where · Ở đâu", title: "in the foreground / background", titleVi: "ở tiền cảnh / hậu cảnh", formula: "There is / are + thing + in the foreground / background", arrows: [["a boat", "There is a boat in the foreground.", "Vật ở gần → in the foreground."], ["mountains", "There are mountains in the background.", "Vật ở xa → in the background."]],
              en: "Say where things are in a painting.", vi: "Nói vị trí các vật trong tranh.", image: img("red-boat-lake"), examples: [["There is a red boat in the foreground.", "Có một chiếc thuyền đỏ ở tiền cảnh."], ["There are two mountains in the background.", "Có hai ngọn núi ở hậu cảnh."]] },
            { step: "Step 2 · Why · Vì sao", title: "I like it because …", titleVi: "Mình thích vì …", formula: "I like it because + reason", arrows: [["The water looks calm.", "I like it because the water looks calm.", "Nêu lý do → because."]],
              en: "Give a reason with because.", vi: "Nêu lý do với because.", image: img("landscape"), examples: [["I like it because the water looks calm.", "Mình thích vì mặt nước trông yên bình."]] },
            { step: "Step 3 · Choose · So sánh", title: "I prefer … to …", titleVi: "Mình thích … hơn …", formula: "I prefer + A + to + B", arrows: [["the landscape / the portrait", "I prefer the landscape to the portrait.", "Thích A hơn B → prefer A to B."]],
              en: "Compare two paintings with prefer … to.", vi: "So sánh hai bức tranh với prefer … to.", image: img("portrait"), examples: [["I prefer the landscape to the portrait.", "Mình thích tranh phong cảnh hơn tranh chân dung."]] },
          ],
          slides: [
            { step: 1, image: img("red-boat-lake"), top: "Near", build: [["[be:There is]", "có"], ["[plain:a red boat]", "một chiếc thuyền đỏ"], ["[key:in the foreground.]", "ở tiền cảnh"]], vi: "Có một chiếc thuyền đỏ ở tiền cảnh." },
            { step: 1, image: img("background"), top: "Far", line: "[be:There are] [plain:mountains] [key:in the background].", vi: "Có những ngọn núi ở hậu cảnh." },
            { step: 2, image: img("landscape"), top: "Why?", build: [["[who:I]", "mình"], ["[be:like it]", "thích bức tranh"], ["[key:because]", "vì"], ["[plain:the water looks calm.]", "mặt nước trông yên bình"]], vi: "Mình thích bức tranh vì mặt nước trông yên bình." },
            { step: 3, image: img("portrait"), top: "This one!", build: [["[who:I]", "mình"], ["[be:prefer]", "thích hơn"], ["[plain:the landscape]", "tranh phong cảnh"], ["[key:to]", "so với"], ["[plain:the portrait.]", "tranh chân dung"]], vi: "Mình thích tranh phong cảnh hơn tranh chân dung." },
            { step: 3, bad: "I prefer the landscape than the portrait.", line: "[who:I] [be:prefer] [plain:the landscape] [key:to] [plain:the portrait].", vi: "prefer … to, không dùng than." },
            { step: 3, image: img("foreground"), ask: { q: "[plain:What is in the foreground?]", a: "[be:There are] [plain:big red flowers] [key:in the foreground]." }, vi: "Có gì ở tiền cảnh?", aVi: "Có những bông hoa đỏ to ở tiền cảnh." },
          ],
        },
        oops: { wrong: "I prefer it than that one.", right: "I prefer it to that one.", tip: "prefer A to B", tipVi: "prefer A to B: thích A hơn B" },
      },
      {
        id: "7", title: "Story writing", titleVi: "Viết truyện", sub: "Writing: A Stormy Day at Sea", subVi: "Bài viết: Một ngày bão trên biển", page: 14,
        stop: img("storm"),
        words: [
          W("storm", "cơn bão", "storm", "The storm rocks the boat for an hour.", "Cơn bão làm thuyền chao đảo suốt một giờ.", { zoom: [35, 50, 2.0] }),
          W("calm", "yên lặng, êm", "calm-sea", "When the sea is calm again, Harry feels excited.", "Khi biển lặng trở lại, Harry thấy hào hứng.", { zoom: [60, 30, 2.0] }),
          W("waves", "những con sóng", "hit", "Waves rock the boat.", "Sóng làm thuyền chao đảo.", { zoom: [60, 35, 2.2] }),
          W("write a story", "viết truyện", "writing-story", "I’m going to write a story about the sea.", "Mình sẽ viết một câu chuyện về biển.", { zoom: [55, 70, 2.2] }),
        ],
        writing: {
          title: "A Stormy Day at Sea", titleVi: "Một ngày bão trên biển", image: img("storm"),
          source: "Writing, Student Book page 14. The book's model was not available here: this model is written for the page with the same features (a new line for each speaker, punctuation inside the quotation marks, adverbs after said and asked).",
          sourceVi: "Bài viết trang 14. Chưa có bài mẫu của sách: bài mẫu này được viết cho trang với cùng các điểm cần học.",
          model: [
            ["Harry and his dad are fishing when the sky turns dark.", "Harry và bố đang câu cá thì trời tối sầm."],
            ["“Can you see the shore?” asked Harry nervously.", "“Bố có thấy bờ không?” Harry lo lắng hỏi."],
            ["“Yes, I can,” said Dad calmly.", "“Có, bố thấy,” bố bình tĩnh đáp."],
            ["Waves rock the boat for an hour. When the sea is calm again, Harry feels cold, wet and excited.", "Sóng làm thuyền chao đảo suốt một giờ. Khi biển lặng trở lại, Harry thấy lạnh, ướt nhưng rất hào hứng."],
          ],
          rules: [
            ["Start a new line when a different person speaks.", "Khi đổi người nói, hãy xuống dòng."],
            ["Put ? ! , inside the quotation marks.", "Đặt dấu ? ! , bên trong ngoặc kép."],
            ["Add an adverb to show how: nervously, quietly, gently.", "Thêm trạng từ để cho biết nói thế nào: nervously, quietly, gently."],
          ],
          task: ["The boat is safe. Write what Harry says and how Dad answers. Give each speaker a new line.", "Thuyền đã an toàn. Viết lời Harry và câu trả lời của bố. Mỗi người nói một dòng."],
          sample: [["“Can we go home?” asked Harry.", "“Mình về nhà được chưa bố?” Harry hỏi."], ["“Of course,” said Dad gently.", "“Được chứ,” bố nhẹ nhàng đáp."]],
        },
        grammar: {
          title: "Writing what people say", titleVi: "Viết lời nhân vật",
          steps: [
            { step: "Step 1 · New line · Xuống dòng", title: "A new speaker, a new line", titleVi: "Đổi người nói, xuống dòng", formula: "speaker 1 → new line → speaker 2", arrows: [["“Can you see the shore?” asked Harry.", "(new line) “Yes, I can,” said Dad.", "Bố nói → bắt đầu dòng mới."]],
              en: "Start a new line when a different person speaks.", vi: "Khi đổi người nói, hãy xuống dòng.", image: img("storm"), examples: [["“Can you see the shore?” asked Harry.", "“Bố có thấy bờ không?” Harry hỏi."], ["“Yes, I can,” said Dad.", "“Có, bố thấy,” bố đáp."]] },
            { step: "Step 2 · Inside · Bên trong", title: "Punctuation inside the marks", titleVi: "Dấu câu bên trong ngoặc kép", formula: "“words + ? / ! / ,” + asked / said + name", arrows: [["“Are we safe”? asked Harry.", "“Are we safe?” asked Harry.", "Dấu hỏi nằm trong ngoặc kép."], ["“Land”! shouted Max.", "“Land!” shouted Max.", "Dấu chấm than cũng vậy."]],
              en: "Keep the question mark or exclamation mark inside the quotation marks.", vi: "Đặt dấu hỏi hoặc dấu chấm than bên trong ngoặc kép.", image: img("calm-sea"), examples: [["“Are we safe?” asked Harry.", "“Chúng ta an toàn chứ?” Harry hỏi."], ["“Land!” shouted Max.", "“Đất liền!” Max hét lên."]] },
            { step: "Step 3 · How · Như thế nào", title: "said + adverb", titleVi: "said + trạng từ", formula: "said / asked + adjective + ly", arrows: [["nervous", "nervously", "Tính từ + ly → trạng từ."], ["said quiet", "said quietly", "Trạng từ cho biết nói thế nào."]],
              en: "An adverb tells us how someone speaks.", vi: "Trạng từ cho biết ai đó nói như thế nào.", image: img("writing-story"), examples: [["“I’m scared,” said Jo quietly.", "“Mình sợ,” Jo khẽ nói."], ["“Of course,” said Dad gently.", "“Được chứ,” bố nhẹ nhàng đáp."]] },
          ],
          slides: [
            { step: 1, image: img("storm"), top: "Harry speaks", line: "[plain:“Can you see the shore?”] [be:asked] [who:Harry].", vi: "“Bố có thấy bờ không?” Harry hỏi." },
            { step: 1, image: img("calm-sea"), top: "New line: Dad", line: "[plain:“Yes, I can,”] [be:said] [who:Dad].", vi: "Bố trả lời → xuống dòng mới." },
            { step: 2, bad: "“Are we safe”? asked Harry.", line: "[plain:“Are we safe][key:?”] [be:asked] [who:Harry].", vi: "Dấu hỏi nằm bên trong ngoặc kép." },
            { step: 2, bad: "“Land”! shouted Max.", line: "[plain:“Land][key:!”] [be:shouted] [who:Max].", vi: "Dấu chấm than cũng ở bên trong." },
            { step: 3, pair: ["nervous", "nervously"], mark: "→", vi: "Thêm -ly." },
            { step: 3, image: img("writing-story"), top: "How?", build: [["[plain:“I’m scared,”]", "“Mình sợ,”"], ["[be:said]", "nói"], ["[who:Jo]", "Jo"], ["[key:quietly.]", "khẽ"]], vi: "“Mình sợ,” Jo khẽ nói." },
            { step: 3, image: img("calm-sea"), ask: { q: "[plain:The boat is safe. What does Harry ask?]", a: "[plain:“Can we go home?”] [be:asked] [who:Harry] [key:happily]." }, vi: "Thuyền đã an toàn. Harry hỏi gì?", aVi: "“Mình về nhà được chưa bố?” Harry vui vẻ hỏi." },
          ],
        },
        oops: { wrong: "“Can you swim”? asked Mia.", right: "“Can you swim?” asked Mia.", tip: "The ? goes inside the marks.", tipVi: "Dấu ? nằm trong ngoặc kép." },
      },
      {
        id: "8", title: "Big review & song", titleVi: "Ôn tập và bài hát", sub: "Painting by colors", subVi: "Bài hát: Vẽ bằng màu sắc", page: 15,
        stop: img("finished-mural"), cols: 3,
        words: [
          W("finished mural", "bức tranh tường đã hoàn thành", "finished-mural", "Our mural is finished!", "Bức tranh tường của chúng mình đã xong!", { zoom: [50, 70, 2.0] }),
          W("paintbrush", "cọ vẽ", "paint-brush", "Dip your paintbrush in the blue paint.", "Nhúng cọ vào màu xanh.", { zoom: [80, 50, 2.4] }),
          W("paints", "màu vẽ", "paints-tex", "Red, yellow and blue paints are on the table.", "Màu đỏ, vàng và xanh ở trên bàn."),
        ],
        song: {
          title: "Painting by colors", titleVi: "Vẽ bằng màu sắc", page: 15, image: img("finished-mural"),
          note: "Play the song from the book's audio. Tap a word each time you hear it.", noteVi: "Mở bài hát trong sách. Chạm vào một từ mỗi lần em nghe thấy nó.",
          listenFor: ["paint", "colors", "red", "blue"],
          source: "The song's words and recording are in Student Book 6, page 15 (not copied here).",
        },
        grammar: {
          title: "Three ways to talk about the future", titleVi: "Ba cách nói về tương lai",
          steps: [
            { step: "Step 1 · Plan · Dự định", title: "going to", titleVi: "going to", formula: "be + going to + verb", arrows: [["We decided.", "We’re going to paint the wall.", "Đã định trước → going to."]], en: "A plan made before.", vi: "Dự định có từ trước.", image: img("sketchbook"), examples: [["We’re going to paint the wall.", "Chúng mình định sơn tường."]] },
            { step: "Step 2 · Offer · Ngỏ ý", title: "will", titleVi: "will", formula: "will + verb", arrows: [["“I’ve dropped my pencils!”", "I’ll pick them up.", "Quyết định ngay → will."]], en: "A decision or offer now.", vi: "Quyết định hoặc ngỏ ý ngay lúc nói.", image: img("offer-help"), examples: [["I’ll pick them up.", "Mình sẽ nhặt giúp bạn."]] },
            { step: "Step 3 · Arrangement · Lịch hẹn", title: "present progressive", titleVi: "hiện tại tiếp diễn", formula: "be + verb + ing + future time", arrows: [["We have tickets.", "We’re visiting the museum at ten.", "Đã hẹn giờ → be + V-ing."]], en: "A plan with a time already fixed.", vi: "Kế hoạch đã hẹn giờ.", image: img("gallery-bus"), examples: [["We’re meeting our teacher at 4:30 tomorrow.", "Chúng mình gặp cô lúc 4 giờ 30 ngày mai."]] },
          ],
          slides: [
            { step: 1, image: img("sketchbook"), top: "Plan", build: [["[who:We’re]", "chúng mình"], ["[be:going to]", "dự định"], ["[key:paint]", "sơn"], ["[plain:the wall.]", "bức tường"]], vi: "Chúng mình định sơn tường." },
            { step: 2, image: img("offer-help"), top: "Offer", line: "[who:I’ll] [key:pick] [plain:them up].", vi: "Mình sẽ nhặt giúp bạn." },
            { step: 3, image: img("gallery-bus"), top: "Arrangement", line: "[who:We’re] [key:visiting] [plain:the museum at ten].", vi: "Chúng mình đi bảo tàng lúc 10 giờ." },
            { step: 3, line: "[who:I’m] [be:going to] [key:paint].", line2: "[who:I’ll] [key:paint].", vi: "Dự định trước hay quyết định ngay?" },
            { step: 3, image: img("calendar"), ask: { q: "[plain:We bought tickets. Saturday?]", a: "[who:We’re] [key:taking] [plain:the bus at 9:00]." }, vi: "Chúng mình đã mua vé. Thứ Bảy thì sao?", aVi: "Chúng mình đi xe buýt lúc 9 giờ." },
            { step: 3, image: img("finished-mural"), ask: { q: "[plain:“The paint is on the floor!”]", a: "[who:I’ll] [key:clean] [plain:it up]!" }, vi: "“Màu đổ ra sàn rồi!”", aVi: "Mình sẽ lau sạch!" },
          ],
        },
        oops: { right: "plan → going to · now → will · time fixed → -ing", rightVi: "dự định → going to · ngay lúc nói → will · đã hẹn giờ → -ing", tip: "Ask: when did I decide?", tipVi: "Tự hỏi: mình quyết định khi nào?" },
      },
    ],

    final: {
      intro: "Opening night! Answer a question to hang each panel of the club’s mural.",
      introVi: "Đêm khai mạc! Trả lời đúng để treo từng mảng tranh tường của câu lạc bộ.",
      stop: img("finished-mural"),
      summary: [
        { lesson: "Club story", lessonVi: "Câu chuyện ở câu lạc bộ", cue: "What shall we paint?", cueVi: "Mình vẽ gì đây?", reply: "Why don’t we paint flags or maps?", replyVi: "Sao mình không vẽ cờ hoặc bản đồ?", key: "Let’s … · Why don’t we …? · What about …?", keyVi: "Let’s … · Why don’t we …? · What about …?" },
        { lesson: "Art words", lessonVi: "Từ vựng mỹ thuật", cue: "What’s in the background?", cueVi: "Có gì ở hậu cảnh?", reply: "Mountains. They look far away.", replyVi: "Những ngọn núi. Chúng trông rất xa.", key: "portrait · landscape · un- / im-", keyVi: "chân dung · phong cảnh · un- / im-" },
        { lesson: "Future plans", lessonVi: "Dự định tương lai", cue: "These boxes are heavy!", cueVi: "Mấy hộp này nặng quá!", reply: "I’ll help you. We’re going to paint a mural.", replyVi: "Mình sẽ giúp bạn. Chúng mình định vẽ tranh tường.", key: "going to · will · won’t", keyVi: "going to · will · won’t" },
        { lesson: "Our calendar", lessonVi: "Lịch hẹn", cue: "What are you doing at ten tomorrow?", cueVi: "Ngày mai lúc 10 giờ bạn làm gì?", reply: "We’re meeting Linh at the gallery.", replyVi: "Chúng mình gặp Linh ở phòng tranh.", key: "be + verb-ing + time", keyVi: "be + V-ing + thời gian" },
        { lesson: "Island story", lessonVi: "Chuyện trên đảo", cue: "How did Ryan’s brother find them?", cueVi: "Anh của Ryan tìm thấy hai bạn bằng cách nào?", reply: "First he found the boat. Then he saw the smoke.", replyVi: "Đầu tiên anh thấy thuyền. Sau đó anh thấy khói.", key: "First · Then · When · Finally", keyVi: "Đầu tiên · Sau đó · Khi · Cuối cùng" },
        { lesson: "Listen & talk", lessonVi: "Nghe và nói", cue: "Which painting do you like?", cueVi: "Bạn thích bức tranh nào?", reply: "I prefer the landscape because the water looks calm.", replyVi: "Mình thích tranh phong cảnh hơn vì mặt nước trông yên bình.", key: "in the foreground · prefer … to …", keyVi: "ở tiền cảnh · thích … hơn …" },
        { lesson: "Story writing", lessonVi: "Viết truyện", cue: "“Are we safe?” asked Harry nervously.", cueVi: "“Chúng ta an toàn chứ?” Harry lo lắng hỏi.", reply: "“Yes, we are,” said Dad calmly.", replyVi: "“Có, chúng ta an toàn,” bố bình tĩnh đáp.", key: "new line · “ ? ” · said + -ly", keyVi: "xuống dòng · “ ? ” · said + -ly" },
        { lesson: "Big review & song", lessonVi: "Ôn tập và bài hát", cue: "Plan, offer or arrangement?", cueVi: "Dự định, ngỏ ý hay lịch hẹn?", reply: "going to · will · be + -ing", replyVi: "going to · will · be + V-ing", key: "three futures", keyVi: "ba cách nói tương lai" },
      ],
      stories: [],
    },
    collect: {
      lock: "frames",
      items: [
        { word: "portrait", vi: "tranh chân dung", image: img("portrait") },
        { word: "landscape", vi: "tranh phong cảnh", image: img("landscape") },
        { word: "sculpture", vi: "tác phẩm điêu khắc", image: img("sculpture") },
        { word: "mural", vi: "tranh tường", image: img("painting-wall") },
        { word: "foreground", vi: "tiền cảnh", image: img("foreground") },
        { word: "background", vi: "hậu cảnh", image: img("background") },
        { word: "island", vi: "hòn đảo", image: img("island") },
        { word: "row", vi: "chèo thuyền", image: img("row") },
        { word: "smoke", vi: "khói", image: img("smoke") },
        { word: "tie", vi: "buộc", image: img("tie") },
      ],
      board: "{n} of {total} panels hung", boardVi: "Đã treo {n} / {total} mảng tranh",
      got: "Hung! {word}: {vi}", gotVi: "Đã treo! {word}: {vi}",
      all: "The mural is complete. The gallery is open!", allVi: "Bức tranh tường đã hoàn thành. Phòng tranh khai mạc rồi!",
      some: "Some panels still need hanging.", someVi: "Vẫn còn vài mảng tranh chưa treo.",
      again: "Try again to hang the rest", againVi: "Thử lại để treo nốt",
      how: "Answer a question to hang a panel.", finish: "Open the gallery", cheerAll: "Opening night!", cheerSome: "Nearly there!",
    },
    questions,
  };
})();
