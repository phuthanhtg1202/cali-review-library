/* What the power-ups of Lava Climb are called and do. `auto`: works by itself, so it is no button. `tip`: on the button, short.
   `on`: after the tap, while it waits. Their shapes are in ../lib/powers.js. */
export const POWERS = {
  ice: { en: "Ice", vi: "Băng", color: "#7fe0ff", tip: ["Stops the lava", "Dung nham đứng yên"], on: ["Works on the next question", "Có tác dụng ở câu sau"], say: "The lava stops for one question.", viet: "Dung nham đứng yên một câu." },
  shield: { en: "Shield", vi: "Khiên", auto: true, color: "#5aa2ff", tip: ["Saves you once, by itself", "Tự cứu em một lần"], say: "It saves you once, by itself.", viet: "Tự cứu em một lần, không cần chạm." },
  rocket: { en: "Rocket", vi: "Tên lửa", color: "#ff7a4a", tip: ["Right goes up 2 more", "Đúng: lên thêm 2 bậc"], on: ["It’s on! Now get one right", "Đã bật! Trả lời đúng nhé"], say: "Your next right answer goes up 2 more.", viet: "Lần đúng tiếp theo lên thêm 2 bậc." },
  clue: { en: "Clue", vi: "Gợi ý", color: "#ffd84a", tip: ["Wrong answers go away", "Bớt đáp án sai"], on: ["Works on the next question", "Có tác dụng ở câu sau"], say: "Wrong answers go away.", viet: "Bớt đáp án sai." },
};
export const powerIcon = (kind) => new URL(`./art/power-${kind}.webp`, import.meta.url).href;
