/* City Heroes, Family and Friends 1 (Cali Book 1) Unit 4 “He’s a hero!” (Student Book pages 32–37).
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by assets/js/citymap.js.
   Every picture under assets/img/ is a blank placeholder for now: ART-PROMPTS.md has the prompt for each one.
   Source: the PEA lesson guide (public/Lesson-Guide.csv, Book 1 Unit 4): people and jobs (teacher, student, cook, firefighter,
   pilot); He’s / She’s + a job, Is he / she …? Yes or no; the song “Two kind doctors” (doctor, police officer, farmer, mailman,
   zookeeper); initial m, n, o, p (mom, nurse, orange, pen); Milly’s family and what her parents do; listening for people and
   jobs, asking about jobs, a capital letter and a period; the Workbook writing “My family”.
   The Student Book pages were not available as text, so the story, the chant, the reading, the listening lines and the
   writing frames on this page are our own short texts built from those words. The song is named by its title only: its
   words are in the book and on its audio, and are not copied or made up here. No audio track numbers are given. */
(() => {
  const img = (name) => `assets/img/${name}.webp`;
  /* one word card: word, Vietnamese, picture, model sentence, its Vietnamese, then extras */
  /* extras may hold zoom: [x %, y %, scale], where the presentation's close-up aims (the part the class can guess from) */
  const w = (word, vi, image, model, modelVi, extra = {}) => ({ word, vi, image: img(image), model, modelVi, ...extra });
  /* questions: multiple choice, true/false, typed, scramble */
  const mc = (id, lesson, prompt, answer, options, image, extra = {}) => ({ id, lesson, mode: "mc", prompt, answer, options, ...(image ? { image: img(image) } : {}), ...extra });
  const tf = (id, lesson, prompt, answer, image, extra = {}) => ({ id, lesson, mode: "tf", prompt: `True or False: ${prompt}`, answer, ...(image ? { image: img(image) } : {}), ...extra });
  const bl = (id, lesson, prompt, answer, accept, image, extra = {}) => ({ id, lesson, mode: "blank", prompt, answer, accept, ...(image ? { image: img(image) } : {}), ...extra });
  const sc = (id, lesson, answer, extra = {}) => ({ id, lesson, mode: "scramble", prompt: "Put the words in order.", answer, words: answer.split(" "), ...extra });

  const colors = { deep: "#101841", accent1: "#f5b82e", accent2: "#3f62d9", accent3: "#f4a582", accent4: "#c7402d", mint: "#8fd0c1", paper: "#f7f0e1", ink: "#101841" };

  /* every helper in the unit: picture, job, he or she, Vietnamese (used by the builder, the helper guess and the games) */
  const HELPERS = [
    ["teacher", "teacher", "she", "giáo viên"], ["student", "student", "he", "học sinh"], ["cook", "cook", "she", "đầu bếp"],
    ["firefighter", "firefighter", "he", "lính cứu hỏa"], ["pilot", "pilot", "he", "phi công"], ["doctor", "doctor", "she", "bác sĩ"],
    ["police-officer", "police officer", "she", "cảnh sát"], ["farmer", "farmer", "he", "nông dân"], ["mailman", "mailman", "he", "người đưa thư"],
    ["zookeeper", "zookeeper", "she", "người chăm sóc thú"],
  ];
  const art = (job) => (/^[aeiou]/i.test(job) ? "an" : "a");
  const He = (p) => (p === "he" ? "He" : "She");
  const anh = (p, job) => (job === "student" ? "Bạn ấy" : p === "he" ? "Chú ấy" : "Cô ấy");

  const story = {
    title: "He’s a hero!", titleVi: "Chú ấy là người hùng!", right: ["Dad", "Billy"],
    panels: [
      { image: img("story-1"), alt: "Rosy and Tim at the school gate with their teacher, Miss Lee; Dad and Billy wave", lines: [
        ["Rosy", "Look, Billy! This is Miss Lee. She’s a teacher.", "Nhìn kìa Billy! Đây là cô Lee. Cô ấy là giáo viên."],
        ["Tim", "And Rosy and I are students!", "Còn chị Rosy và anh là học sinh!"]] },
      { image: img("story-2"), alt: "On the street a pilot with a small suitcase walks past; Billy points at him", lines: [
        ["Billy", "Is he a teacher?", "Chú ấy có phải là giáo viên không?"],
        ["Tim", "No, he isn’t. He’s a pilot.", "Không phải. Chú ấy là phi công."]] },
      { image: img("story-3"), alt: "A cook in a white hat waves from the window of a café; Rosy waves back", lines: [
        ["Rosy", "Look! She’s a cook.", "Nhìn kìa! Cô ấy là đầu bếp."],
        ["Billy", "Hello! Is she a pilot, too?", "Chào cô! Cô ấy cũng là phi công à?"],
        ["Rosy", "No, she isn’t. Silly Billy!", "Không phải đâu. Billy ngốc nghếch!"]] },
      { image: img("story-4"), alt: "Billy’s red ball is stuck high in a tree; a firefighter climbs a ladder to get it", lines: [
        ["Billy", "Oh no! My ball!", "Ôi không! Quả bóng của em!"],
        ["Dad", "Look, Billy. He’s a firefighter.", "Nhìn kìa Billy. Chú ấy là lính cứu hỏa."]] },
      { image: img("story-5"), alt: "The firefighter gives Billy his ball; Billy hugs it and smiles", lines: [
        ["Billy", "Thank you! He’s a hero!", "Cảm ơn chú! Chú ấy là người hùng!"]] },
    ],
  };

  const lessons = [
    /* ---------- Lesson 1 · Words and story (page 32) ---------- */
    {
      id: "1", title: "He’s a hero!", titleVi: "Chú ấy là người hùng!", sub: "A walk across town: who helps Billy?", subVi: "Đi dạo quanh thị trấn: ai giúp Billy?",
      stop: img("story-4"), page: 32, cols: 3,
      words: [
        w("teacher", "giáo viên", "teacher", "She’s a teacher.", "Cô ấy là giáo viên.", { tag: "blue", zoom: [50, 40, 2.2] }),
        w("student", "học sinh", "student", "He’s a student.", "Bạn ấy là học sinh.", { tag: "mint", zoom: [52, 55, 2.3] }),
        w("cook", "đầu bếp", "cook", "She’s a cook.", "Cô ấy là đầu bếp.", { tag: "yellow", zoom: [50, 22, 2.4] }),
        w("firefighter", "lính cứu hỏa", "firefighter", "He’s a firefighter.", "Chú ấy là lính cứu hỏa.", { tag: "red", zoom: [50, 24, 2.3] }),
        w("pilot", "phi công", "pilot", "He’s a pilot.", "Chú ấy là phi công.", { tag: "navy", zoom: [50, 26, 2.4] }),
      ],
      grammar: { kind: "talk", title: "Useful language", titleVi: "Mẫu câu hữu ích", steps: [
        { step: "Step 1 · Who is she? · Cô ấy là ai?", title: "She’s a teacher.", titleVi: "Cô ấy là giáo viên.", formula: "This is + name. → She’s + a + job.",
          arrows: [["This is Miss Lee.", "She’s a teacher.", "Giới thiệu tên, rồi nói nghề."], ["job", "a teacher", "Một người: thêm a trước nghề."]],
          en: "Say the name, then the job.", vi: "Nói tên trước, rồi nói nghề.", image: img("story-1"),
          examples: [["This is Miss Lee. She’s a teacher.", "Đây là cô Lee. Cô ấy là giáo viên."], ["He’s a pilot.", "Chú ấy là phi công."]] },
        { step: "Step 2 · Ask · Hỏi", title: "Is he a teacher? No, he isn’t.", titleVi: "Chú ấy là giáo viên à? Không phải.", formula: "Is + he + a + job? → No, + he isn’t.",
          arrows: [["He’s a teacher.", "Is he a teacher?", "Muốn hỏi thì đưa Is lên đầu."], ["is not", "isn’t", "isn’t là viết tắt của is not."]],
          en: "Ask about the job. Answer yes or no.", vi: "Hỏi về nghề, trả lời có hoặc không.", image: img("story-2"),
          examples: [["Is he a teacher?", "Chú ấy có phải là giáo viên không?"], ["No, he isn’t. He’s a pilot.", "Không phải. Chú ấy là phi công."]] },
        { step: "Step 3 · Thank you · Cảm ơn", title: "Thank you! He’s a hero!", titleVi: "Cảm ơn chú! Chú ấy là người hùng!", formula: "Thank you! → He’s + a + hero!",
          arrows: [["He gets my ball.", "Thank you!", "Ai giúp mình thì nói cảm ơn."], ["firefighter", "hero", "Người giúp đỡ mọi người là người hùng."]],
          en: "Say thank you to a helper.", vi: "Nói cảm ơn người đã giúp mình.", image: img("story-5"),
          examples: [["Thank you! He’s a hero!", "Cảm ơn chú! Chú ấy là người hùng!"]] },
      ], slides: [
        { step: 1, image: img("story-1"), top: "Who is she?", build: [["[who:She|be:’s]", "cô ấy là"], ["[plain:a]", "một"], ["[key:teacher].", "giáo viên"]], vi: "Cô ấy là giáo viên." },
        { step: 1, pair: ["She’s", "She is"], vi: "She’s là cách viết ngắn của She is.", say: "She’s. She is." },
        { step: 1, image: img("pilot"), top: "He’s …", line: "[who:He|be:’s] [plain:a] [key:pilot].", vi: "Chú ấy là phi công." },
        { step: 2, image: img("story-2"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:he]", "chú ấy"], ["[plain:a]", "một"], ["[key:teacher]?", "giáo viên"]], vi: "Chú ấy có phải là giáo viên không?" },
        { step: 2, image: img("story-2"), top: "No!", line: "[plain:No,] [who:he] [be:isn’t].", line2: "[who:He|be:’s] [plain:a] [key:pilot].", vi: "Không phải. Chú ấy là phi công." },
        { step: 3, image: img("story-5"), top: "Thank you!", build: [["[plain:Thank you!]", "cảm ơn"], ["[who:He|be:’s]", "chú ấy là"], ["[plain:a]", "một"], ["[key:hero]!", "người hùng"]], vi: "Cảm ơn chú! Chú ấy là người hùng!" },
        { step: 2, image: img("cook"), ask: { q: "[be:Is] [who:she] [plain:a] [key:pilot]?", a: "[plain:No,] [who:she] [be:isn’t]. [who:She|be:’s] [plain:a] [key:cook]." }, vi: "Cô ấy có phải là phi công không?", aVi: "Không phải. Cô ấy là đầu bếp." },
      ] },
      story,
      oops: { wrong: "He a pilot.", right: "He’s a pilot.", tip: "Don’t forget ’s: He’s = He is.", tipVi: "Đừng quên ’s: He’s = He is." },
    },

    /* ---------- Lesson 2 · Grammar (page 33) ---------- */
    {
      id: "2", title: "Is she a cook?", titleVi: "Cô ấy có phải đầu bếp không?", sub: "He or she? Ask about a job and answer yes or no.", subVi: "He hay she? Hỏi về nghề và trả lời có hoặc không.",
      stop: img("lineup"), page: 33, cols: 4,
      words: [
        w("he", "anh ấy, chú ấy (con trai, đàn ông)", "he", "He’s a firefighter.", "Chú ấy là lính cứu hỏa.", { tag: "blue" }),
        w("she", "cô ấy, chị ấy (con gái, phụ nữ)", "she", "She’s a cook.", "Cô ấy là đầu bếp.", { tag: "red" }),
        w("Yes, he is.", "Đúng vậy.", "yes-he-is", "Is he a pilot? Yes, he is.", "Chú ấy có phải phi công không? Đúng vậy.", { tag: "mint", say: "Yes, he is." }),
        w("No, she isn’t.", "Không phải.", "no-she-isnt", "Is she a pilot? No, she isn’t.", "Cô ấy có phải phi công không? Không phải.", { tag: "yellow", say: "No, she isn’t." }),
      ],
      grammar: { title: "He’s … / She’s … / Is he …?", titleVi: "Chú ấy là … / Cô ấy là … / Chú ấy có phải …?", steps: [
        { step: "Step 1 · He or she · Chú ấy hay cô ấy", title: "He’s a firefighter. She’s a cook.", titleVi: "Chú ấy là lính cứu hỏa. Cô ấy là đầu bếp.", formula: "He’s / She’s + a + job.",
          arrows: [["a man, a boy", "he", "Con trai, đàn ông → he."], ["a woman, a girl", "she", "Con gái, phụ nữ → she."], ["He is", "He’s", "Viết ngắn: He’s, She’s."]],
          en: "A boy or a man is he. A girl or a woman is she.", vi: "Con trai, đàn ông dùng he. Con gái, phụ nữ dùng she.", images: [img("he"), img("she")],
          examples: [["He’s a firefighter.", "Chú ấy là lính cứu hỏa."], ["She’s a cook.", "Cô ấy là đầu bếp."]] },
        { step: "Step 2 · a + job · a + nghề", title: "a teacher, a pilot", titleVi: "một giáo viên, một phi công", formula: "a + job",
          arrows: [["She’s teacher.", "She’s a teacher.", "Một người làm nghề: luôn có a."], ["job", "a cook", "Chọn nghề, thêm a phía trước."]], fix: [0],
          en: "Put a before the job.", vi: "Thêm a trước tên nghề.", images: [img("teacher"), img("pilot")],
          examples: [["She’s a teacher.", "Cô ấy là giáo viên."], ["He’s a pilot.", "Chú ấy là phi công."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Is she a cook?", titleVi: "Cô ấy có phải đầu bếp không?", formula: "Is + he / she + a + job?",
          arrows: [["She’s a cook.", "Is she a cook?", "Muốn hỏi: đưa Is lên đầu câu."], ["She is a cook?", "Is she a cook?", "Không chỉ thêm dấu hỏi, phải đổi chỗ Is."]], fix: [1],
          en: "Is comes first in a question.", vi: "Trong câu hỏi, Is đứng đầu.", image: img("cook"),
          examples: [["Is she a cook?", "Cô ấy có phải đầu bếp không?"], ["Is he a student?", "Bạn ấy có phải học sinh không?"]] },
        { step: "Step 4 · Answer · Trả lời", title: "Yes, he is. / No, she isn’t.", titleVi: "Đúng vậy. / Không phải.", formula: "Yes, + he / she + is. → No, + he / she + isn’t.",
          arrows: [["Is he a pilot?", "Yes, he is.", "Đúng thì nói Yes, he is."], ["Is she a pilot?", "No, she isn’t.", "Sai thì nói No, she isn’t."], ["Yes, he’s.", "Yes, he is.", "Trả lời Yes thì không viết tắt."]], fix: [2],
          en: "Answer short: Yes, he is. No, she isn’t.", vi: "Trả lời ngắn: Yes, he is. No, she isn’t.", images: [img("yes-he-is"), img("no-she-isnt")],
          examples: [["Is he a pilot? Yes, he is.", "Chú ấy có phải phi công không? Đúng vậy."], ["Is she a pilot? No, she isn’t. She’s a cook.", "Cô ấy có phải phi công không? Không phải. Cô ấy là đầu bếp."]] },
      ], slides: [
        { step: 1, images: [img("he"), img("she")], top: "he or she", line: "[who:he] [plain:a man]", line2: "[who:she] [plain:a woman]", vi: "he: con trai, đàn ông. she: con gái, phụ nữ." },
        { step: 1, image: img("firefighter"), top: "He’s …", build: [["[who:He|be:’s]", "chú ấy là"], ["[plain:a]", "một"], ["[key:firefighter].", "lính cứu hỏa"]], vi: "Chú ấy là lính cứu hỏa." },
        { step: 1, image: img("cook"), top: "She’s …", build: [["[who:She|be:’s]", "cô ấy là"], ["[plain:a]", "một"], ["[key:cook].", "đầu bếp"]], vi: "Cô ấy là đầu bếp." },
        { step: 1, pair: ["He’s", "He is"], vi: "He’s là cách viết ngắn của He is.", say: "He’s. He is." },
        { step: 2, bad: "She’s teacher.", line: "[who:She|be:’s] [plain:a] [key:teacher].", vi: "Nhớ thêm a trước nghề." },
        { step: 3, image: img("cook"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:she]", "cô ấy"], ["[plain:a]", "một"], ["[key:cook]?", "đầu bếp"]], vi: "Cô ấy có phải đầu bếp không?" },
        { step: 3, pair: ["She’s a cook.", "Is she a cook?"], mark: "→", vi: "Câu hỏi: Is đứng đầu.", say: "She’s a cook. Is she a cook?" },
        { step: 4, image: img("yes-he-is"), top: "Yes!", line: "[plain:Yes,] [who:he] [be:is].", vi: "Đúng vậy." },
        { step: 4, image: img("no-she-isnt"), top: "No!", line: "[plain:No,] [who:she] [be:isn’t].", vi: "Không phải." },
        { step: 4, pair: ["isn’t", "is not"], vi: "isn’t là cách viết ngắn của is not.", say: "isn’t. is not." },
        { step: 4, bad: "Yes, he’s.", line: "[plain:Yes,] [who:he] [be:is].", vi: "Trả lời Yes thì nói đủ: he is." },
        { step: 3, image: img("student"), ask: { q: "[be:Is] [who:he] [plain:a] [key:student]?", a: "[plain:Yes,] [who:he] [be:is]." }, vi: "Bạn ấy có phải học sinh không?", aVi: "Đúng vậy." },
        { step: 4, image: img("teacher"), ask: { q: "[be:Is] [who:she] [plain:a] [key:cook]?", a: "[plain:No,] [who:she] [be:isn’t]. [who:She|be:’s] [plain:a] [key:teacher]." }, vi: "Cô ấy có phải đầu bếp không?", aVi: "Không phải. Cô ấy là giáo viên." },
      ] },
      /* Who’s who? pick a helper and a job card: right card → Yes, … is. wrong card → No, … isn’t. + the right job */
      builder: {
        how: "Pick a helper and a job card. Then tap the lines to hear the question and the answer.", howVi: "Chọn một người và một thẻ nghề. Rồi chạm vào câu để nghe câu hỏi và câu trả lời.",
        pickers: [
          { label: "Pick a helper", labelVi: "Chọn một người", options: HELPERS.slice(0, 5).map(([pic, job]) => ({ label: job, image: img(pic) })) },
          { label: "Pick a job card", labelVi: "Chọn thẻ nghề", options: HELPERS.slice(0, 5).map(([, job]) => ({ label: job })) },
        ],
        rows: HELPERS.slice(0, 5).flatMap(([pic, job, p, jv], i) => HELPERS.slice(0, 5).map(([, guess, , gv], j) => ({
          pick: [i, j], image: img(pic), tag: i === j ? "Yes" : "No",
          q: `[be:Is] [who:${p}] [plain:${art(guess)}] [key:${guess}]?`, qVi: `${anh(p, job)} có phải là ${gv} không?`,
          a: i === j ? `[plain:Yes,] [who:${p}] [be:is].` : `[plain:No,] [who:${p}] [be:isn’t]. [who:${He(p)}|be:’s] [plain:${art(job)}] [key:${job}].`,
          aVi: i === j ? "Đúng vậy." : `Không phải. ${anh(p, job)} là ${jv}.`,
        }))),
        legend: [["be", "is / ’s / isn’t"], ["who", "he / she"], ["plain", "a"], ["key", "the job"]],
        askLabel: "Ask", askLabelVi: "Hỏi", answerLabel: "Answer", answerLabelVi: "Đáp",
      },
      oops: { wrong: "Is he a pilot? Yes, he’s.", right: "Is he a pilot? Yes, he is.", tip: "Short answer with yes: he is, not he’s.", tipVi: "Trả lời ngắn với Yes: nói he is, không nói he’s." },
    },

    /* ---------- Lesson 3 · Song and words (page 34) ---------- */
    {
      id: "3", title: "Two kind doctors", titleVi: "Hai bác sĩ tốt bụng", sub: "Five more helpers, and a song about them.", subVi: "Thêm năm người giúp đỡ, và một bài hát về họ.",
      stop: img("song"), page: 34, cols: 3,
      words: [
        w("doctor", "bác sĩ", "doctor", "She’s a doctor.", "Cô ấy là bác sĩ.", { tag: "mint", zoom: [52, 34, 2.3] }),
        w("police officer", "cảnh sát", "police-officer", "She’s a police officer.", "Cô ấy là cảnh sát.", { tag: "blue", zoom: [50, 22, 2.4] }),
        w("farmer", "nông dân", "farmer", "He’s a farmer.", "Chú ấy là nông dân.", { tag: "yellow", zoom: [48, 30, 2.2] }),
        w("mailman", "người đưa thư", "mailman", "He’s a mailman.", "Chú ấy là người đưa thư.", { tag: "red", zoom: [60, 58, 2.3] }),
        w("zookeeper", "người chăm sóc thú", "zookeeper", "She’s a zookeeper.", "Cô ấy là người chăm sóc thú.", { tag: "navy", zoom: [40, 50, 2.2] }),
      ],
      song: {
        title: "Two kind doctors", titleVi: "Hai bác sĩ tốt bụng", page: 34,
        note: "Sing it with the book’s audio. Its words are in the Student Book, page 34; this page only lists the jobs to listen for.",
        noteVi: "Hát theo băng của sách. Lời bài hát có trong sách học sinh trang 34; trang này chỉ ghi các nghề cần nghe.",
        listenFor: ["doctor", "police officer", "farmer", "mailman", "zookeeper"],
        image: img("song"),
      },
      grammar: { title: "Who is he? Who is she?", titleVi: "Chú ấy là ai? Cô ấy là ai?", steps: [
        { step: "Step 1 · Say the job · Nói nghề", title: "She’s a doctor. He’s a farmer.", titleVi: "Cô ấy là bác sĩ. Chú ấy là nông dân.", formula: "He’s / She’s + a + job.",
          arrows: [["She is a doctor.", "She’s a doctor.", "Nói nhanh: She’s."], ["job", "a farmer", "Thêm a trước nghề."]],
          en: "Say the job with He’s or She’s.", vi: "Nói nghề với He’s hoặc She’s.", images: [img("doctor"), img("farmer")],
          examples: [["She’s a doctor.", "Cô ấy là bác sĩ."], ["He’s a farmer.", "Chú ấy là nông dân."], ["He’s a mailman.", "Chú ấy là người đưa thư."]] },
        { step: "Step 2 · Two words · Hai từ", title: "a police officer", titleVi: "một cảnh sát", formula: "a + police + officer",
          arrows: [["She’s a police.", "She’s a police officer.", "Nghề này có hai từ: police officer."], ["zoo + keeper", "zookeeper", "zookeeper viết liền một từ."]], fix: [0],
          en: "Some jobs are long. Say every part.", vi: "Có nghề dài, nhớ nói đủ.", images: [img("police-officer"), img("zookeeper")],
          examples: [["She’s a police officer.", "Cô ấy là cảnh sát."], ["She’s a zookeeper.", "Cô ấy là người chăm sóc thú."]] },
        { step: "Step 3 · Ask · Hỏi", title: "Is he a mailman?", titleVi: "Chú ấy có phải người đưa thư không?", formula: "Is + he / she + a + job? → Yes, + he is.",
          arrows: [["He’s a mailman.", "Is he a mailman?", "Câu hỏi: Is lên đầu."], ["Is he a mailman?", "Yes, he is.", "Đúng thì trả lời Yes, he is."]],
          en: "Ask and answer about a helper.", vi: "Hỏi và trả lời về một người giúp đỡ.", image: img("mailman"),
          examples: [["Is he a mailman? Yes, he is.", "Chú ấy có phải người đưa thư không? Đúng vậy."], ["Is she a farmer? No, she isn’t. She’s a zookeeper.", "Cô ấy có phải nông dân không? Không phải. Cô ấy là người chăm sóc thú."]] },
      ], slides: [
        { step: 1, image: img("doctor"), top: "She’s …", build: [["[who:She|be:’s]", "cô ấy là"], ["[plain:a]", "một"], ["[key:doctor].", "bác sĩ"]], vi: "Cô ấy là bác sĩ." },
        { step: 1, image: img("farmer"), top: "He’s …", line: "[who:He|be:’s] [plain:a] [key:farmer].", vi: "Chú ấy là nông dân." },
        { step: 2, image: img("police-officer"), top: "Two words", build: [["[who:She|be:’s]", "cô ấy là"], ["[plain:a]", "một"], ["[key:police]", "cảnh"], ["[key:officer].", "sát"]], vi: "Cô ấy là cảnh sát." },
        { step: 2, bad: "She’s a police.", line: "[who:She|be:’s] [plain:a] [key:police officer].", vi: "Nói đủ hai từ: police officer." },
        { step: 2, pair: ["zoo + keeper", "zookeeper"], mark: "→", vi: "zookeeper: người chăm sóc thú ở sở thú.", say: "zoo, keeper, zookeeper." },
        { step: 3, image: img("mailman"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:he]", "chú ấy"], ["[plain:a]", "một"], ["[key:mailman]?", "người đưa thư"]], vi: "Chú ấy có phải người đưa thư không?" },
        { step: 3, image: img("mailman"), top: "Yes!", line: "[plain:Yes,] [who:he] [be:is].", vi: "Đúng vậy." },
        { step: 3, image: img("zookeeper"), ask: { q: "[be:Is] [who:she] [plain:a] [key:farmer]?", a: "[plain:No,] [who:she] [be:isn’t]. [who:She|be:’s] [plain:a] [key:zookeeper]." }, vi: "Cô ấy có phải nông dân không?", aVi: "Không phải. Cô ấy là người chăm sóc thú." },
        { step: 1, image: img("doctor"), ask: { q: "[ask:Who] [be:is] [who:she]?", a: "[who:She|be:’s] [plain:a] [key:doctor]." }, vi: "Cô ấy là ai?", aVi: "Cô ấy là bác sĩ." },
      ] },
      oops: { wrong: "He’s a mail man.", right: "He’s a mailman.", tip: "mailman and zookeeper are one word.", tipVi: "mailman và zookeeper viết liền thành một từ." },
    },

    /* ---------- Lesson 4 · Phonics: m, n, o, p (page 35) ---------- */
    {
      id: "4", title: "Mom, nurse, orange, pen", titleVi: "Mẹ, y tá, quả cam, cây bút", sub: "The first sound: m, n, o, p.", subVi: "Âm đầu: m, n, o, p.",
      stop: img("chant"), page: 35, cols: 4,
      words: [
        w("mom", "mẹ", "mom", "M is for mom.", "M là chữ đầu của mom.", { tag: "red", letter: "m" }),
        w("nurse", "y tá", "nurse", "N is for nurse. She’s a nurse.", "N là chữ đầu của nurse. Cô ấy là y tá.", { tag: "mint", letter: "n" }),
        w("orange", "quả cam", "orange", "O is for orange.", "O là chữ đầu của orange.", { tag: "yellow", letter: "o" }),
        w("pen", "cây bút", "pen", "P is for pen.", "P là chữ đầu của pen.", { tag: "blue", letter: "p" }),
      ],
      chant: {
        title: "M, n, o, p!", titleVi: "M, n, o, p!", image: img("chant"),
        lines: [["M, m, m. Mom, mom, mom!", "M, m, m. Mẹ, mẹ, mẹ!"], ["N, n, n. Nurse, nurse, nurse!", "N, n, n. Y tá, y tá, y tá!"],
          ["O, o, o. Orange, orange, orange!", "O, o, o. Quả cam, quả cam, quả cam!"], ["P, p, p. Pen, pen, pen!", "P, p, p. Cây bút, cây bút, cây bút!"],
          ["Mom is a nurse with an orange pen!", "Mẹ là y tá có cây bút màu cam!"]],
        find: "Say the chant. Tap every word that starts with m, n, o or p.", findVi: "Đọc bài vè. Chạm vào mọi từ bắt đầu bằng m, n, o hoặc p.",
        note: "Our own chant with the lesson’s four words (the book’s chant is not copied here).", noteVi: "Bài vè tự viết với bốn từ của bài.",
      },
      sort: {
        title: "Which letter?", titleVi: "Chữ cái nào?", how: "Tap a picture, then tap its first letter.", howVi: "Chạm vào một hình, rồi chạm vào chữ cái đầu của nó.",
        bins: [["m", "m"], ["n", "n"], ["o", "o"], ["p", "p"]],
        items: [["mom", "mom", 0], ["nurse", "nurse", 1], ["orange", "orange", 2], ["pen", "pen", 3], ["mailman", "mailman", 0], ["police officer", "police-officer", 3], ["pilot", "pilot", 3]],
      },
      grammar: { title: "The first sound", titleVi: "Âm đầu", steps: [
        { step: "Step 1 · m and n · m và n", title: "mom, nurse", titleVi: "mẹ, y tá", formula: "m + om → n + urse",
          arrows: [["m", "mom", "Môi mím lại: mmm, mom."], ["n", "nurse", "Lưỡi chạm răng trên: nnn, nurse."]],
          en: "m: close your lips. n: your tongue goes up.", vi: "m: mím môi. n: lưỡi chạm lên trên.", images: [img("mom"), img("nurse")],
          examples: [["m, m, mom", "m, m, mẹ"], ["n, n, nurse", "n, n, y tá"]] },
        { step: "Step 2 · o and p · o và p", title: "orange, pen", titleVi: "quả cam, cây bút", formula: "o + range → p + en",
          arrows: [["o", "orange", "Miệng tròn: o, orange."], ["p", "pen", "Bật hơi qua môi: p, pen."]],
          en: "o: a round mouth. p: a little puff of air.", vi: "o: miệng tròn. p: bật một chút hơi.", images: [img("orange"), img("pen")],
          examples: [["o, o, orange", "o, o, quả cam"], ["p, p, pen", "p, p, cây bút"]] },
        { step: "Step 3 · Find it · Tìm âm đầu", title: "M is for mom.", titleVi: "M là chữ đầu của mom.", formula: "letter + is for + word",
          arrows: [["mom", "m", "Nghe âm đầu tiên của từ."], ["pilot", "p", "pilot cũng bắt đầu bằng p."]],
          en: "Listen for the first sound.", vi: "Nghe âm đầu tiên của từ.", images: [img("mom"), img("pen"), img("pilot")],
          examples: [["M is for mom.", "M là chữ đầu của mom."], ["P is for pen and pilot.", "P là chữ đầu của pen và pilot."]] },
      ], slides: [
        { step: 1, image: img("mom"), top: "m", build: [["[key:m]", "âm m"], ["[key:m|plain:om]", "mẹ"]], vi: "mmm, mom." },
        { step: 1, image: img("nurse"), top: "n", build: [["[key:n]", "âm n"], ["[key:n|plain:urse]", "y tá"]], vi: "nnn, nurse." },
        { step: 2, image: img("orange"), top: "o", build: [["[key:o]", "âm o"], ["[key:o|plain:range]", "quả cam"]], vi: "o, orange." },
        { step: 2, image: img("pen"), top: "p", build: [["[key:p]", "âm p"], ["[key:p|plain:en]", "cây bút"]], vi: "p, pen." },
        { step: 3, image: img("chant"), top: "All four", line: "[key:m|plain:om] [key:n|plain:urse]", line2: "[key:o|plain:range] [key:p|plain:en]", vi: "mẹ, y tá, quả cam, cây bút" },
        { step: 3, image: img("pilot"), ask: { q: "[plain:_ ilot]", a: "[key:p|plain:ilot]" }, vi: "pilot bắt đầu bằng chữ nào?", aVi: "p: pilot, phi công." },
        { step: 1, image: img("mailman"), ask: { q: "[plain:_ ailman]", a: "[key:m|plain:ailman]" }, vi: "mailman bắt đầu bằng chữ nào?", aVi: "m: mailman, người đưa thư." },
      ] },
      oops: { right: "m mom · n nurse · o orange · p pen", rightVi: "m mẹ · n y tá · o quả cam · p cây bút", tip: "Say the first sound, then the word.", tipVi: "Đọc âm đầu, rồi đọc cả từ." },
    },

    /* ---------- Lesson 5 · Reading (page 36) ---------- */
    {
      id: "5", title: "Milly’s family", titleVi: "Gia đình của Milly", sub: "Read about Milly’s family. What are her parents’ jobs?", subVi: "Đọc về gia đình Milly. Bố mẹ bạn ấy làm nghề gì?",
      stop: img("milly-home"), page: 36, cols: 4,
      words: [
        w("family", "gia đình", "family", "This is my family.", "Đây là gia đình mình.", { tag: "blue" }),
        w("parents", "bố mẹ", "parents", "These are my parents.", "Đây là bố mẹ mình.", { tag: "red" }),
        w("brother", "anh, em trai", "brother", "This is my brother. He’s a student.", "Đây là anh trai mình. Anh ấy là học sinh.", { tag: "mint" }),
        w("grandpa", "ông", "grandpa", "This is my grandpa. He’s a farmer.", "Đây là ông mình. Ông là nông dân.", { tag: "yellow" }),
      ],
      reading: {
        title: "My family", titleVi: "Gia đình mình", image: img("milly-home"),
        source: "Lesson 5 reading: our own text about Milly’s family (the book’s text is not copied here).",
        paras: [
          { who: "Milly", image: img("milly"), en: "Hi! I’m Milly. I’m seven. This is my family.", vi: "Xin chào! Mình là Milly. Mình bảy tuổi. Đây là gia đình mình.",
            find: ["How old is Milly?", "Milly mấy tuổi?", "seven"] },
          { who: "Mom", image: img("milly-mom"), en: "This is my mom. She’s a doctor. She’s very kind.", vi: "Đây là mẹ mình. Mẹ là bác sĩ. Mẹ rất tốt bụng.",
            find: ["What’s Mom’s job?", "Mẹ làm nghề gì?", "She’s a doctor."] },
          { who: "Dad", image: img("milly-dad"), en: "This is my dad. He isn’t a doctor. He’s a police officer.", vi: "Đây là bố mình. Bố không phải bác sĩ. Bố là cảnh sát.",
            find: ["What’s Dad’s job?", "Bố làm nghề gì?", "He’s a police officer."] },
          { who: "Sam", image: img("brother"), en: "This is my brother, Sam. He’s a student, like me.", vi: "Đây là anh trai mình, Sam. Anh ấy là học sinh, giống mình.",
            find: ["Who is Sam?", "Sam là ai?", "my brother"] },
          { who: "Grandpa", image: img("grandpa"), en: "And this is my grandpa. He’s a farmer. I love my family!", vi: "Còn đây là ông mình. Ông là nông dân. Mình yêu gia đình mình!",
            find: ["What’s Grandpa’s job?", "Ông làm nghề gì?", "He’s a farmer."] },
        ],
        /* before reading: guess the parents' jobs (picture cards); after reading: whose job is it? */
        guess: ["doctor", "pilot", "police officer", "cook", "farmer", "teacher"],
        whose: [["doctor", "Mom"], ["police officer", "Dad"], ["student", "Sam"], ["farmer", "Grandpa"]],
      },
      grammar: { title: "This is my … He’s / She’s a …", titleVi: "Đây là … của mình. Người ấy là …", steps: [
        { step: "Step 1 · My family · Gia đình mình", title: "This is my mom.", titleVi: "Đây là mẹ mình.", formula: "This is + my + family word.",
          arrows: [["mom", "my mom", "Người trong nhà mình: thêm my."], ["This is my mom.", "She’s a doctor.", "Câu sau nói nghề của mẹ."]],
          en: "Show your family, one person at a time.", vi: "Giới thiệu từng người trong gia đình.", image: img("milly-mom"),
          examples: [["This is my mom. She’s a doctor.", "Đây là mẹ mình. Mẹ là bác sĩ."], ["This is my grandpa. He’s a farmer.", "Đây là ông mình. Ông là nông dân."]] },
        { step: "Step 2 · Not · Không phải", title: "He isn’t a doctor.", titleVi: "Bố không phải bác sĩ.", formula: "He / She + isn’t + a + job.",
          arrows: [["He’s a doctor.", "He isn’t a doctor.", "Không phải: dùng isn’t."], ["He isn’t a doctor.", "He’s a police officer.", "Rồi nói nghề đúng."]],
          en: "Say isn’t for the wrong job.", vi: "Nghề không đúng thì dùng isn’t.", image: img("milly-dad"),
          examples: [["He isn’t a doctor. He’s a police officer.", "Bố không phải bác sĩ. Bố là cảnh sát."]] },
        { step: "Step 3 · Mom or Dad? · Mẹ hay bố?", title: "Mom → she, Dad → he", titleVi: "Mẹ → she, bố → he", formula: "mom, grandma → she\ndad, grandpa, brother → he",
          arrows: [["my mom", "She’s a doctor.", "Mẹ, bà, chị: she."], ["my dad", "He’s a police officer.", "Bố, ông, anh: he."]],
          en: "Mom is she. Dad is he.", vi: "Mẹ dùng she. Bố dùng he.", images: [img("milly-mom"), img("milly-dad")],
          examples: [["My mom is a doctor. She’s kind.", "Mẹ mình là bác sĩ. Mẹ rất tốt bụng."], ["My brother is a student. He’s nine.", "Anh mình là học sinh. Anh ấy chín tuổi."]] },
      ], slides: [
        { step: 1, image: img("milly-mom"), top: "My mom", build: [["[plain:This is]", "đây là"], ["[who:my mom].", "mẹ mình"]], vi: "Đây là mẹ mình." },
        { step: 1, image: img("milly-mom"), top: "Her job", line: "[who:She|be:’s] [plain:a] [key:doctor].", vi: "Mẹ là bác sĩ." },
        { step: 2, image: img("milly-dad"), top: "Not!", build: [["[who:He]", "bố"], ["[be:isn’t]", "không phải là"], ["[plain:a]", "một"], ["[key:doctor].", "bác sĩ"]], vi: "Bố không phải bác sĩ." },
        { step: 2, image: img("milly-dad"), top: "His job", line: "[who:He|be:’s] [plain:a] [key:police officer].", vi: "Bố là cảnh sát." },
        { step: 3, images: [img("milly-mom"), img("milly-dad")], top: "she or he", line: "[plain:my mom →] [who:she]", line2: "[plain:my dad →] [who:he]", vi: "Mẹ: she. Bố: he." },
        { step: 3, image: img("grandpa"), ask: { q: "[plain:This is my grandpa.] [who:…] [plain:a farmer.]", a: "[who:He|be:’s] [plain:a] [key:farmer]." }, vi: "Đây là ông mình. … nông dân.", aVi: "Ông là nông dân." },
        { step: 2, image: img("brother"), ask: { q: "[be:Is] [who:Sam] [plain:a] [key:pilot]?", a: "[plain:No,] [who:he] [be:isn’t]. [who:He|be:’s] [plain:a] [key:student]." }, vi: "Sam có phải phi công không?", aVi: "Không phải. Anh ấy là học sinh." },
      ] },
      oops: { wrong: "This is my mom. He’s a doctor.", right: "This is my mom. She’s a doctor.", tip: "Mom is a woman: she.", tipVi: "Mẹ là phụ nữ nên dùng she." },
    },

    /* ---------- Lesson 6 · Listening, speaking, writing (page 37) ---------- */
    {
      id: "6", title: "Who’s who in town?", titleVi: "Ai làm nghề gì trong thị trấn?", sub: "Listen, ask about jobs, and write about your family.", subVi: "Nghe, hỏi về nghề và viết về gia đình em.",
      stop: img("town-street"), page: 37, cols: 4,
      words: [
        w("man", "người đàn ông", "man", "He’s a man. He’s a mailman.", "Đó là một người đàn ông. Chú ấy là người đưa thư.", { tag: "blue" }),
        w("woman", "người phụ nữ", "woman", "She’s a woman. She’s a doctor.", "Đó là một người phụ nữ. Cô ấy là bác sĩ.", { tag: "red" }),
        w("boy", "cậu bé", "boy", "He’s a boy. He’s a student.", "Đó là một cậu bé. Bạn ấy là học sinh.", { tag: "mint" }),
        w("girl", "cô bé", "girl", "She’s a girl. She’s a student.", "Đó là một cô bé. Bạn ấy là học sinh.", { tag: "yellow" }),
      ],
      listen: {
        title: "Listen: who does what?", titleVi: "Nghe: ai làm nghề gì?", image: img("town-street"),
        how: "Tap a person to hear them. Then tap their job.", howVi: "Chạm vào một người để nghe. Rồi chạm vào nghề của người đó.",
        jobs: ["cook", "mailman", "pilot", "doctor", "zookeeper"],
        items: [
          ["Mr. Fox", "mr-fox", "mailman", "This is Mr. Fox. Is he a pilot? No, he isn’t. He’s a mailman.", "Đây là chú Fox. Chú ấy có phải phi công không? Không phải. Chú ấy là người đưa thư."],
          ["Mrs. Bell", "mrs-bell", "doctor", "This is Mrs. Bell. She’s a doctor.", "Đây là cô Bell. Cô ấy là bác sĩ."],
          ["Mr. Wood", "mr-wood", "cook", "This is Mr. Wood. Is he a cook? Yes, he is.", "Đây là chú Wood. Chú ấy có phải đầu bếp không? Đúng vậy."],
          ["Miss Day", "miss-day", "zookeeper", "This is Miss Day. She isn’t a doctor. She’s a zookeeper.", "Đây là cô Day. Cô ấy không phải bác sĩ. Cô ấy là người chăm sóc thú."],
        ],
        note: "Our own listening lines, made with the unit’s jobs and its question Is he …? (no audio from the book).", noteVi: "Lời nghe tự viết với các nghề và mẫu câu của bài.",
      },
      speak: { cue: "Is she a doctor?", cueVi: "Cô ấy có phải bác sĩ không?", reply: "Yes, she is.", replyVi: "Đúng vậy.", cue2: "Is he a pilot?", cue2Vi: "Chú ấy có phải phi công không?", reply2: "No, he isn’t. He’s a mailman.", reply2Vi: "Không phải. Chú ấy là người đưa thư." },
      writing: {
        title: "My family", titleVi: "Gia đình em",
        how: "A sentence starts with a capital letter and ends with a period. Tap the first letter to make it big, then tap the period.",
        howVi: "Câu bắt đầu bằng chữ viết hoa và kết thúc bằng dấu chấm. Chạm vào chữ cái đầu để viết hoa, rồi chạm vào dấu chấm.",
        fix: [["this is my dad", "This is my dad.", "milly-dad"], ["he’s a police officer", "He’s a police officer.", "police-officer"], ["my mom is a doctor", "My mom is a doctor.", "milly-mom"], ["she’s very kind", "She’s very kind.", "doctor"]],
        /* the child's own: pick a person and a job, then write the two sentences */
        who: [["my mom", "she", "mẹ em"], ["my dad", "he", "bố em"], ["my grandma", "she", "bà em"], ["my grandpa", "he", "ông em"]],
        jobs: ["teacher", "cook", "doctor", "farmer", "police officer", "nurse"],
        source: "Workbook writing “My family”: our own sentence frames.", sourceVi: "Bài viết “Gia đình em” trong sách bài tập: khung câu tự soạn.",
      },
      grammar: { title: "Ask about jobs", titleVi: "Hỏi về nghề", steps: [
        { step: "Step 1 · Ask · Hỏi", title: "Is he a pilot?", titleVi: "Chú ấy có phải phi công không?", formula: "Is + he / she + a + job?",
          arrows: [["He’s a pilot.", "Is he a pilot?", "Is lên đầu, cuối câu có dấu hỏi."], ["a man", "he", "Người đàn ông: he."]],
          en: "Ask about a person’s job.", vi: "Hỏi về nghề của một người.", image: img("mr-fox"),
          examples: [["Is he a pilot?", "Chú ấy có phải phi công không?"], ["Is she a doctor?", "Cô ấy có phải bác sĩ không?"]] },
        { step: "Step 2 · Answer · Trả lời", title: "No, he isn’t. He’s a mailman.", titleVi: "Không phải. Chú ấy là người đưa thư.", formula: "No, + he isn’t. → He’s + a + job.",
          arrows: [["No, he isn’t.", "No, he isn’t. He’s a mailman.", "Nói không, rồi nói nghề đúng."], ["Yes, she’s.", "Yes, she is.", "Trả lời Yes: không viết tắt."]], fix: [1],
          en: "Say no, then say the right job.", vi: "Nói không, rồi nói nghề đúng.", images: [img("mr-fox"), img("mailman")],
          examples: [["No, he isn’t. He’s a mailman.", "Không phải. Chú ấy là người đưa thư."], ["Yes, she is.", "Đúng vậy."]] },
        { step: "Step 3 · Write · Viết", title: "He’s a farmer.", titleVi: "Ông là nông dân.", formula: "Capital letter + words + period.",
          arrows: [["he’s a farmer", "He’s a farmer.", "Chữ đầu câu viết hoa, cuối câu có dấu chấm."], ["my mom is a nurse", "My mom is a nurse.", "My ở đầu câu cũng viết hoa."]],
          en: "Big letter first. Period at the end.", vi: "Chữ đầu viết hoa. Cuối câu có dấu chấm.", image: img("grandpa"),
          examples: [["He’s a farmer.", "Ông là nông dân."], ["My mom is a nurse.", "Mẹ em là y tá."]] },
      ], slides: [
        { step: 1, image: img("mr-fox"), top: "Ask", build: [["[be:Is]", "có phải"], ["[who:he]", "chú ấy"], ["[plain:a]", "một"], ["[key:pilot]?", "phi công"]], vi: "Chú ấy có phải phi công không?" },
        { step: 2, image: img("mr-fox"), top: "No!", build: [["[plain:No,]", "không"], ["[who:he]", "chú ấy"], ["[be:isn’t].", "không phải"]], vi: "Không phải." },
        { step: 2, image: img("mailman"), top: "His job", line: "[who:He|be:’s] [plain:a] [key:mailman].", vi: "Chú ấy là người đưa thư." },
        { step: 2, bad: "Yes, she’s.", line: "[plain:Yes,] [who:she] [be:is].", vi: "Trả lời Yes thì nói đủ: she is." },
        { step: 3, image: img("grandpa"), top: "Big letter", line: "[key:H|plain:e’s a farmer|key:.]", vi: "Chữ H viết hoa. Cuối câu có dấu chấm.", say: "He’s a farmer." },
        { step: 3, bad: "my mom is a nurse", line: "[key:M|plain:y mom is a nurse|key:.]", vi: "Viết hoa chữ M và thêm dấu chấm.", say: "My mom is a nurse." },
        { step: 1, image: img("mrs-bell"), ask: { q: "[be:Is] [who:she] [plain:a] [key:doctor]?", a: "[plain:Yes,] [who:she] [be:is]." }, vi: "Cô ấy có phải bác sĩ không?", aVi: "Đúng vậy." },
        { step: 2, image: img("miss-day"), ask: { q: "[be:Is] [who:she] [plain:a] [key:doctor]?", a: "[plain:No,] [who:she] [be:isn’t]. [who:She|be:’s] [plain:a] [key:zookeeper]." }, vi: "Cô ấy có phải bác sĩ không?", aVi: "Không phải. Cô ấy là người chăm sóc thú." },
      ] },
      oops: { wrong: "she’s a doctor", right: "She’s a doctor.", tip: "Capital letter at the start, period at the end.", tipVi: "Đầu câu viết hoa, cuối câu có dấu chấm." },
    },
  ];

  const questions = [
    /* Lesson 1 */
    mc("l1-01", "1", "Who is she?", "teacher", ["teacher", "cook", "pilot"], "teacher"),
    mc("l1-02", "1", "Who is he?", "student", ["student", "firefighter", "pilot"], "student"),
    mc("l1-03", "1", "Who is she?", "cook", ["teacher", "cook", "student"], "cook"),
    mc("l1-04", "1", "Who is he?", "firefighter", ["pilot", "cook", "firefighter"], "firefighter"),
    mc("l1-05", "1", "Who is he?", "pilot", ["pilot", "teacher", "student"], "pilot"),
    tf("l1-06", "1", "Miss Lee is a teacher.", "True", "story-1"),
    tf("l1-07", "1", "The man with the suitcase is a teacher.", "False", "story-2", { hint: "Tim says: He’s a pilot." }),
    tf("l1-08", "1", "The woman in the café is a cook.", "True", "story-3"),
    tf("l1-09", "1", "Billy’s ball is in the tree.", "True", "story-4"),
    mc("l1-10", "1", "Who gets Billy’s ball?", "a firefighter", ["a firefighter", "a pilot", "a cook"], "story-4"),
    mc("l1-11", "1", "Billy: Thank you! He’s a ___!", "hero", ["hero", "cook", "student"], "story-5"),
    mc("l1-12", "1", "Tim: No, he isn’t. He’s a ___.", "pilot", ["pilot", "teacher", "cook"], "story-2"),
    mc("l1-13", "1", "Tim: Rosy and I are ___!", "students", ["students", "teachers", "pilots"], "story-1"),
    sc("l1-14", "1", "She’s a teacher."),
    bl("l1-15", "1", "Oh no! My ___! (quả bóng)", "ball", ["ball"], "story-4"),

    /* Lesson 2 */
    mc("l2-01", "2", "___ a firefighter. (a man)", "He’s", ["He’s", "She’s", "Is"], "firefighter"),
    mc("l2-02", "2", "___ a cook. (a woman)", "She’s", ["She’s", "He’s", "Is"], "cook"),
    mc("l2-03", "2", "He’s ___ pilot.", "a", ["a", "is", "he"], "pilot"),
    mc("l2-04", "2", "___ she a teacher?", "Is", ["Is", "She’s", "He’s"], "teacher"),
    mc("l2-05", "2", "Is he a student? (✓)", "Yes, he is.", ["Yes, he is.", "No, he isn’t.", "Yes, he’s."], "student"),
    mc("l2-06", "2", "Is she a pilot? (✗)", "No, she isn’t.", ["No, she isn’t.", "Yes, she is.", "No, she is."], "cook"),
    mc("l2-07", "2", "Is she a cook? (✓)", "Yes, she is.", ["Yes, she is.", "Yes, he is.", "No, he isn’t."], "cook"),
    mc("l2-08", "2", "Is he a teacher? No, he isn’t. He’s a ___.", "firefighter", ["firefighter", "teacher", "cook"], "firefighter"),
    mc("l2-09", "2", "Which one is right?", "She’s a teacher.", ["She’s a teacher.", "She’s teacher.", "She a teacher."], "teacher"),
    mc("l2-10", "2", "Which one is right?", "Is he a pilot?", ["Is he a pilot?", "He is a pilot?", "Is a pilot he?"], "pilot"),
    tf("l2-11", "2", "We say he for a woman.", "False", "she", { hint: "A woman is she." }),
    tf("l2-12", "2", "isn’t = is not", "True"),
    bl("l2-13", "2", "Is he a pilot? Yes, he ___.", "is", ["is"], "pilot"),
    sc("l2-14", "2", "Is she a cook?"),
    sc("l2-15", "2", "No, he isn’t."),

    /* Lesson 3 */
    mc("l3-01", "3", "Who is she?", "doctor", ["doctor", "farmer", "mailman"], "doctor"),
    mc("l3-02", "3", "Who is she?", "police officer", ["police officer", "zookeeper", "doctor"], "police-officer"),
    mc("l3-03", "3", "Who is he?", "farmer", ["mailman", "farmer", "pilot"], "farmer"),
    mc("l3-04", "3", "Who is he?", "mailman", ["mailman", "police officer", "farmer"], "mailman"),
    mc("l3-05", "3", "Who is she?", "zookeeper", ["doctor", "zookeeper", "cook"], "zookeeper"),
    mc("l3-06", "3", "The song is “Two kind ___”.", "doctors", ["doctors", "farmers", "mailmen"], "song"),
    mc("l3-07", "3", "She’s a police ___.", "officer", ["officer", "man", "keeper"], "police-officer"),
    mc("l3-08", "3", "Who works with animals at the zoo?", "a zookeeper", ["a zookeeper", "a mailman", "a pilot"], "zookeeper"),
    mc("l3-09", "3", "Who brings letters?", "a mailman", ["a mailman", "a doctor", "a cook"], "mailman"),
    tf("l3-10", "3", "A farmer works on a farm.", "True", "farmer"),
    tf("l3-11", "3", "A doctor flies a plane.", "False", "doctor", { hint: "A pilot flies a plane." }),
    mc("l3-12", "3", "Is he a farmer? (✓)", "Yes, he is.", ["Yes, he is.", "No, he isn’t.", "Yes, she is."], "farmer"),
    bl("l3-13", "3", "She’s a ___. (bác sĩ)", "doctor", ["doctor"], "doctor"),
    sc("l3-14", "3", "He’s a mailman."),

    /* Lesson 4 */
    mc("l4-01", "4", "Which word starts with m?", "mom", ["mom", "pen", "nurse"], "mom"),
    mc("l4-02", "4", "Which word starts with n?", "nurse", ["orange", "nurse", "mom"], "nurse"),
    mc("l4-03", "4", "Which word starts with o?", "orange", ["pen", "mom", "orange"], "orange"),
    mc("l4-04", "4", "Which word starts with p?", "pen", ["pen", "nurse", "orange"], "pen"),
    mc("l4-05", "4", "_ urse", "n", ["n", "m", "p"], "nurse"),
    mc("l4-06", "4", "_ en", "p", ["p", "o", "m"], "pen"),
    mc("l4-07", "4", "_ om", "m", ["m", "n", "o"], "mom"),
    mc("l4-08", "4", "_ range", "o", ["o", "p", "n"], "orange"),
    tf("l4-09", "4", "pilot starts with p.", "True", "pilot"),
    tf("l4-10", "4", "mailman starts with n.", "False", "mailman", { hint: "mailman starts with m." }),
    mc("l4-11", "4", "Chant: Mom is a ___ with an orange pen!", "nurse", ["nurse", "doctor", "cook"], "chant"),
    bl("l4-12", "4", "Type the first letter: _ en (cây bút)", "p", ["p"], "pen"),
    sc("l4-13", "4", "She’s a nurse."),

    /* Lesson 5 */
    mc("l5-01", "5", "How old is Milly?", "seven", ["seven", "six", "eight"], "milly"),
    mc("l5-02", "5", "What’s Milly’s mom’s job?", "doctor", ["doctor", "cook", "teacher"], "milly-mom", { passage: "This is my mom. She’s a doctor. She’s very kind." }),
    mc("l5-03", "5", "What’s Milly’s dad’s job?", "police officer", ["police officer", "doctor", "pilot"], "milly-dad", { passage: "This is my dad. He isn’t a doctor. He’s a police officer." }),
    mc("l5-04", "5", "Who is Sam?", "Milly’s brother", ["Milly’s brother", "Milly’s dad", "Milly’s grandpa"], "brother"),
    mc("l5-05", "5", "Who is a farmer?", "Grandpa", ["Grandpa", "Dad", "Sam"], "grandpa"),
    tf("l5-06", "5", "Milly’s dad is a doctor.", "False", "milly-dad", { hint: "He isn’t a doctor. He’s a police officer." }),
    tf("l5-07", "5", "Sam is a student.", "True", "brother"),
    tf("l5-08", "5", "Milly’s mom is very kind.", "True", "milly-mom"),
    mc("l5-09", "5", "This is my mom. ___ a doctor.", "She’s", ["She’s", "He’s", "Is"], "milly-mom"),
    mc("l5-10", "5", "This is my grandpa. ___ a farmer.", "He’s", ["He’s", "She’s", "Is"], "grandpa"),
    mc("l5-11", "5", "He ___ a doctor. He’s a police officer.", "isn’t", ["isn’t", "is", "’s"], "milly-dad"),
    bl("l5-12", "5", "I love my ___! (gia đình)", "family", ["family"], "family"),
    sc("l5-13", "5", "This is my brother."),

    /* Lesson 6 */
    mc("l6-01", "6", "Who is this?", "a man", ["a man", "a woman", "a girl"], "man"),
    mc("l6-02", "6", "Who is this?", "a girl", ["a girl", "a boy", "a man"], "girl"),
    mc("l6-03", "6", "Listen: This is Mr. Fox. ___", "He’s a mailman.", ["He’s a mailman.", "He’s a pilot.", "She’s a doctor."], "mr-fox", { speak: "This is Mr. Fox. Is he a pilot? No, he isn’t. He’s a mailman." }),
    mc("l6-04", "6", "Listen: Mrs. Bell is a ___.", "doctor", ["doctor", "cook", "zookeeper"], "mrs-bell", { speak: "This is Mrs. Bell. She’s a doctor." }),
    mc("l6-05", "6", "Listen: Is Mr. Wood a cook?", "Yes, he is.", ["Yes, he is.", "No, he isn’t.", "Yes, she is."], "mr-wood", { speak: "This is Mr. Wood. Is he a cook? Yes, he is." }),
    mc("l6-06", "6", "Listen: Miss Day is a ___.", "zookeeper", ["zookeeper", "doctor", "pilot"], "miss-day", { speak: "This is Miss Day. She isn’t a doctor. She’s a zookeeper." }),
    mc("l6-07", "6", "Which one is right?", "He’s a farmer.", ["He’s a farmer.", "he’s a farmer.", "He’s a farmer"], "grandpa"),
    mc("l6-08", "6", "Which one is right?", "My mom is a nurse.", ["My mom is a nurse.", "my mom is a nurse.", "My mom is a nurse"], "nurse"),
    mc("l6-09", "6", "A sentence ends with ___.", "a period", ["a period", "a capital letter", "a picture"]),
    tf("l6-10", "6", "A sentence starts with a capital letter.", "True"),
    bl("l6-11", "6", "Is she a doctor? Yes, she ___.", "is", ["is"], "mrs-bell"),
    sc("l6-12", "6", "Is he a pilot?"),
    sc("l6-13", "6", "My dad is a police officer."),

    /* mixed */
    mc("mx-01", "mix", "Who flies a plane?", "a pilot", ["a pilot", "a farmer", "a cook"], "pilot"),
    mc("mx-02", "mix", "Who helps sick people?", "a doctor", ["a doctor", "a mailman", "a student"], "doctor"),
    mc("mx-03", "mix", "Who cooks food?", "a cook", ["a cook", "a zookeeper", "a firefighter"], "cook"),
    mc("mx-04", "mix", "Which word starts with p?", "police officer", ["police officer", "mailman", "nurse"], "police-officer"),
    tf("mx-05", "mix", "A firefighter is a hero.", "True", "firefighter"),
    sc("mx-06", "mix", "Is she a zookeeper?"),
    bl("mx-07", "mix", "He’s a ___. (nông dân)", "farmer", ["farmer"], "farmer"),
    mc("mx-08", "mix", "Is he a mailman? (✗)", "No, he isn’t.", ["No, he isn’t.", "Yes, he is.", "No, she isn’t."], "farmer"),
    mc("mx-09", "mix", "This is my dad. ___ a teacher.", "He’s", ["He’s", "She’s", "I’m"], "milly-dad"),
    mc("mx-10", "mix", "Thank you! He’s a ___!", "hero", ["hero", "orange", "pen"], "story-5"),
  ];

  /* the presentation's “Who’s behind the shapes?”: a helper hidden behind the poster's shapes, and the job the class guesses first */
  const guesses = [
    ["pilot", "pilot", "he", "teacher", "phi công"], ["cook", "cook", "she", "cook", "đầu bếp"], ["firefighter", "firefighter", "he", "pilot", "lính cứu hỏa"],
    ["teacher", "teacher", "she", "teacher", "giáo viên"], ["student", "student", "he", "pilot", "học sinh"], ["doctor", "doctor", "she", "zookeeper", "bác sĩ"], ["farmer", "farmer", "he", "farmer", "nông dân"],
    ["mailman", "mailman", "he", "police officer", "người đưa thư"], ["zookeeper", "zookeeper", "she", "zookeeper", "người chăm sóc thú"],
  ].map(([pic, job, p, guess, jv]) => ({
    image: img(pic), job, he: p, guess, right: job === guess,
    q: `Is ${p} ${art(guess)} ${guess}?`, qVi: `${anh(p, job)} có phải là ${HELPERS.find((h) => h[1] === guess)[3]} không?`,
    a: job === guess ? `Yes, ${p} is. ${He(p)}’s ${art(job)} ${job}!` : `No, ${p} isn’t. ${He(p)}’s ${art(job)} ${job}.`,
    aVi: job === guess ? `Đúng vậy. ${anh(p, job)} là ${jv}!` : `Không phải. ${anh(p, job)} là ${jv}.`,
  }));

  window.PEA_UNIT = {
    meta: { id: "ff1-unit4-city-heroes", title: "City Heroes", titleWords: ["City", "Heroes"], course: "Family and Friends 1, Unit 4",
      home: "../../Family-and-Friends.html#book-1" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "a geometric mid-century city poster: one day across town meeting the people who help, from the school gate in the morning to the fire station and the clinic",
      navigation: "the town-hall timepiece: six coloured wedges, one hour of the day per lesson, beside six hour buttons; its hand points at the lesson you are in and each wedge fills from the centre as its words are played; then tram-pass buttons for the badge display, the quiz box and the games",
      signature: "Who’s who?: a helper hides behind sliding poster shapes; the child picks a job card and asks Is he a …? / Is she a …?, and the shapes slide open on Yes, he is. or No, she isn’t. She’s a …; the big review pins twelve round thank-you badges on the hero wall",
      fonts: ["Saira Semi Condensed", "Signika"],
      palette: [colors.deep, colors.accent1, colors.accent2, colors.accent3, colors.accent4, colors.paper],
      motifs: ["flat circles, half-circles and blocks", "a clock face with six wedges", "round enamel badges", "tram tickets", "street-sign plates"],
    },
    theme: { colors },
    hero: { image: img("hero"), alt: "Rosy, Tim, Billy and Dad on a sunny city square drawn in bold flat shapes, with a teacher, a cook, a firefighter and a pilot waving", line: "Spend a day in town: meet every helper, and say who they are.", lineVi: "Một ngày dạo phố: gặp từng người giúp đỡ và nói họ là ai.", start: "Start the day", focus: "50% 45%" },
    guide: { name: "Rosy", image: img("rosy"), alt: "Rosy waving, holding a round thank-you badge", hello: "Hi, I’m Rosy! Let’s meet the city heroes.", helloVi: "Chào em, mình là Rosy! Cùng gặp những người hùng thành phố nhé." },
    lessons,
    guesses,
    final: {
      intro: "The hero wall: every right answer pins a thank-you badge on a helper.", introVi: "Bức tường người hùng: mỗi câu đúng gắn một huy hiệu cảm ơn cho một người.",
      stop: img("hero-wall"),
      summary: [
        { lesson: "He’s a hero!", lessonVi: "Chú ấy là người hùng!", cue: "Is he a teacher?", cueVi: "Chú ấy có phải là giáo viên không?", reply: "No, he isn’t. He’s a pilot.", replyVi: "Không phải. Chú ấy là phi công.", key: "Thank you! He’s a hero!", keyVi: "Cảm ơn chú! Chú ấy là người hùng!" },
        { lesson: "Is she a cook?", lessonVi: "Cô ấy có phải đầu bếp không?", cue: "Is she a cook?", cueVi: "Cô ấy có phải đầu bếp không?", reply: "Yes, she is.", replyVi: "Đúng vậy.", key: "He’s a … / She’s a …", keyVi: "he: đàn ông, she: phụ nữ" },
        { lesson: "Two kind doctors", lessonVi: "Hai bác sĩ tốt bụng", cue: "Who is she?", cueVi: "Cô ấy là ai?", reply: "She’s a police officer.", replyVi: "Cô ấy là cảnh sát.", key: "doctor, police officer, farmer, mailman, zookeeper", keyVi: "năm nghề mới" },
        { lesson: "Mom, nurse, orange, pen", lessonVi: "Mẹ, y tá, quả cam, cây bút", cue: "M is for mom.", cueVi: "M là chữ đầu của mom.", reply: "P is for pen.", replyVi: "P là chữ đầu của pen.", key: "m, n, o, p", keyVi: "Nghe âm đầu của từ." },
        { lesson: "Milly’s family", lessonVi: "Gia đình của Milly", cue: "This is my mom.", cueVi: "Đây là mẹ mình.", reply: "She’s a doctor.", replyVi: "Mẹ là bác sĩ.", key: "He isn’t a doctor. He’s a police officer.", keyVi: "isn’t = is not" },
        { lesson: "Who’s who in town?", lessonVi: "Ai làm nghề gì trong thị trấn?", cue: "Is he a pilot?", cueVi: "Chú ấy có phải phi công không?", reply: "No, he isn’t. He’s a mailman.", replyVi: "Không phải. Chú ấy là người đưa thư.", key: "Capital letter first, period at the end.", keyVi: "Đầu câu viết hoa, cuối câu dấu chấm." },
      ],
      stories: [{ title: story.title, titleVi: story.titleVi, right: story.right, lines: story.panels.flatMap((p) => p.lines) }],
    },
    collect: {
      lock: "badge",
      items: [
        { word: "teacher", vi: "giáo viên", image: img("teacher") }, { word: "student", vi: "học sinh", image: img("student") }, { word: "cook", vi: "đầu bếp", image: img("cook") },
        { word: "firefighter", vi: "lính cứu hỏa", image: img("firefighter") }, { word: "pilot", vi: "phi công", image: img("pilot") }, { word: "doctor", vi: "bác sĩ", image: img("doctor") },
        { word: "police officer", vi: "cảnh sát", image: img("police-officer") }, { word: "farmer", vi: "nông dân", image: img("farmer") }, { word: "mailman", vi: "người đưa thư", image: img("mailman") },
        { word: "zookeeper", vi: "người chăm sóc thú", image: img("zookeeper") }, { word: "nurse", vi: "y tá", image: img("nurse") }, { word: "grandpa", vi: "ông", image: img("grandpa") },
      ],
      board: "{n} of {total} badges pinned", boardVi: "Đã gắn {n}/{total} huy hiệu",
      got: "Thank you, {word}! A badge goes on the wall.", gotVi: "Cảm ơn {vi}! Một huy hiệu được gắn lên tường.",
      all: "Every helper has a thank-you badge. Thank you, city heroes!", allVi: "Ai cũng có huy hiệu cảm ơn. Cảm ơn những người hùng thành phố!",
      some: "Keep going: answer to pin a badge.", someVi: "Tiếp tục nào: trả lời đúng để gắn huy hiệu.",
      again: "Take the badges off and play again", againVi: "Gỡ huy hiệu và chơi lại",
      how: "Answer the question. A right answer pins one badge.",
      finish: "Thank you, city heroes!", cheerAll: "Well done!", cheerSome: "Good try!",
    },
    questions,
  };
})();
