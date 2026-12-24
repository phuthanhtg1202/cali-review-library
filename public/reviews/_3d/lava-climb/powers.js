/* What the power-ups of Lava Climb are called and do. `auto`: works by itself, so it is no button. Their shapes are in ../lib/powers.js. */
export const POWERS = {
  ice: { en: "Ice", vi: "Băng", color: "#7fe0ff", say: "Tap it: the lava stops for this question.", viet: "Chạm vào: dung nham đứng yên một câu." },
  shield: { en: "Shield", vi: "Khiên", auto: true, color: "#5aa2ff", say: "It saves you once, by itself.", viet: "Tự cứu em một lần." },
  rocket: { en: "Rocket", vi: "Tên lửa", color: "#ff7a4a", say: "Tap it before you answer: right goes up 2 more.", viet: "Chạm trước khi trả lời: đúng thì lên thêm 2 bậc." },
  clue: { en: "Clue", vi: "Gợi ý", color: "#ffd84a", say: "Tap it: wrong answers go away.", viet: "Chạm vào: bớt đáp án sai." },
};
export const powerIcon = (kind) => new URL(`./art/power-${kind}.webp`, import.meta.url).href;

