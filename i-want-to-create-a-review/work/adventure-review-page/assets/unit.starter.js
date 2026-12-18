/* <Unit name>, <Course> Unit <N>.
   The unit's content (window.PEA_UNIT), read by ../_kit/review-kit.js and drawn by this unit's own design script.
   Every field is described in the adventure-review-page skill, references/content.md. Delete what you do not use. */
(() => {
  const img = (name) => `assets/img/${name}`;

  window.PEA_UNIT = {
    meta: { id: "<unit-folder-name>", title: "<Unit Name>", titleWords: ["<Unit>", "<Name>"], course: "<Everybody Up 1, Unit N>" },
    /* this page's own design, recorded so the next unit can choose something different (check-page.mjs --list) */
    design: {
      concept: "<the object or place the page is, in one sentence>",
      navigation: "<how the child moves between lessons, review, questions and games>",
      signature: "<the one memorable idea, tied to the unit's story>",
      fonts: ["<Display>", "<Reading>"],
      palette: ["#2b2f5c", "#ffc83d", "#2f8a5a", "#ff7a6b", "#3a7fc4"],
      motifs: ["<texture or object>", "<another>"],
    },
    theme: {
      colors: { deep: "#2b2f5c", accent1: "#ffc83d", accent2: "#2f8a5a", accent3: "#ff7a6b", accent4: "#3a7fc4" }, // replace with this unit's palette (scripts/palette.py)
    },
    hero: { image: img("<wide-scene>.webp"), alt: "<what the scene shows>", line: "<one-line mission>", lineVi: "<Vietnamese>", start: "<a start button in the concept's own words>" },
    guide: { name: "<Guide>", image: img("<guide-cutout>.webp"), face: img("<guide-face>.webp"), alt: "<Guide>, <doing what>", hello: "Hi, I’m <Guide>! Come with me." },

    lessons: [
      {
        id: "1", title: "<Lesson title>", titleVi: "<Vietnamese>", sub: "<what the child does>", subVi: "<Vietnamese>",
        words: [
          { word: "<word>", vi: "<nghĩa>", image: img("<picture>.webp"), model: "<a sentence using it>", modelVi: "<Vietnamese>" },
        ],
        grammar: { steps: [
          { step: "Step 1 · Ask · Hỏi", title: "<what this step teaches>", titleVi: "<Vietnamese>", formula: "<Slot> + <slot> + <slot>?",
            /* the general structure: slots in plain words (the + job, place, verb + s); then 2-4 arrows, one change each */
            arrows: [["<from>", "<to>", "<why, in Vietnamese>"], ["<from>", "<to>", "<why, in Vietnamese>"]],
            en: "<one short reason, child level>", vi: "<the same in Vietnamese>", image: img("<picture>.webp"),
            examples: [["<English example>", "<Vietnamese>"]] },
        ], slides: [
          /* one small idea per slide; build = one piece a slide, then the whole sentence (references/content.md) */
          { step: 1, image: img("<picture>.webp"), top: "<1-4 words>", build: [["[ask:<Word>]", "<nghĩa>"], ["[be:<word>]", "<nghĩa>"], ["[plain:<the rest>]?", "<nghĩa>"]], vi: "<the sentence in Vietnamese>" },
          { step: 1, image: img("<picture>.webp"), ask: { q: "[ask:<Word>] [be:<word>] [plain:<the rest>]?", a: "[who:<Word>] [key:<word>] [plain:<the rest>]." }, vi: "<question in Vietnamese>", aVi: "<answer in Vietnamese>" },
        ] },
        builder: {
          pickers: [{ label: "Pick one", labelVi: "Chọn một", options: [{ label: "<word>", image: img("<picture>.webp") }] }],
          rows: [{ pick: [0], q: "[ask:What] [be:is] [who:this]?", a: "[who:It|be:'s] [plain:a <word>].", qVi: "<Vietnamese>", aVi: "<Vietnamese>" }],
          legend: [["ask", "question word"], ["be", "is"], ["who", "who or what"], ["plain", "the thing"]],
        },
        oops: { wrong: "<a common mistake>", right: "<the right sentence>", tip: "<why, in a few words>", tipVi: "<Vietnamese>" },
      },
    ],

    final: {
      intro: "Practise everything from this unit, then answer the final mission.", introVi: "Ôn lại cả bài, rồi trả lời nhiệm vụ cuối.",
      summary: [{ lesson: "<Lesson title>", lessonVi: "<Vietnamese>", cue: "<question>", cueVi: "<Vietnamese>", reply: "<answer>", replyVi: "<Vietnamese>", key: "<the rule in a few words>", keyVi: "<Vietnamese>" }],
      stories: [],
    },
    collect: {
      lock: "bars", // bars (locked away) | fog (hidden in mist)
      items: [], // 8 to 12 of { word, vi, image }; empty = the first ten pictured words
      board: "Found {n} of {total}", boardVi: "Đã tìm được {n}/{total}",
      got: "Yes! You found the {word}.", gotVi: "Đúng rồi! Em đã tìm được {vi}.",
    },

    questions: [
      // { id, lesson: "1" | ... | "mix", mode: "mc" | "tf" | "blank" | "scramble", prompt, answer, options?, accept?, words?, image?, passage?, hint?, speak? }
    ],
  };
})();
