/* What the power-ups of Deep Dive are called and do. `auto`: works by itself, so it is no button. Their shapes are in ../lib/powers.js. */
export const POWERS = {
  tank: { en: "Air tank", vi: "Bình khí", color: "#ffc93a", say: "Tap it: more air now.", viet: "Chạm vào: có thêm không khí ngay." },
  fins: { en: "Flippers", vi: "Chân vịt", color: "#ff9a4a", say: "Tap them before you answer: right takes two treasures.", viet: "Chạm trước khi trả lời: đúng thì lấy hai kho báu." },
  lamp: { en: "Lamp", vi: "Đèn", auto: true, color: "#ff7a7a", say: "It scares the monster away once, by itself.", viet: "Tự dọa quái vật chạy đi một lần." },
  clue: { en: "Clue", vi: "Gợi ý", color: "#ffd84a", say: "Tap it: wrong answers go away.", viet: "Chạm vào: bớt đáp án sai." },
};
export const powerIcon = (kind) => new URL(`./art/power-${kind}.webp`, import.meta.url).href;
