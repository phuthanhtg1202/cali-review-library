/* What the power-ups of Deep Dive are called and do. `auto`: works by itself, so it is no button. `tip`: on the button, short.
   `on`: after the tap, while it waits. `wait`: why it cannot be tapped now. Their shapes are in ../lib/powers.js. */
export const POWERS = {
  tank: { en: "Air tank", vi: "Bình khí", color: "#ffc93a", tip: ["More air", "Thêm không khí"], wait: ["Not now: air is full", "Khí còn đầy"], say: "More air, now.", viet: "Có thêm không khí ngay." },
  fins: { en: "Flippers", vi: "Chân vịt", color: "#ff9a4a", tip: ["Right takes 2 treasures", "Đúng: lấy 2 kho báu"], on: ["They’re on! Now get one right", "Đã đeo! Trả lời đúng nhé"], say: "Your next right answer takes two treasures.", viet: "Lần đúng tiếp theo lấy hai kho báu." },
  lamp: { en: "Lamp", vi: "Đèn", auto: true, color: "#ff7a7a", tip: ["Scares the monster once, by itself", "Tự dọa quái vật một lần"], say: "It scares the monster away once, by itself.", viet: "Tự dọa quái vật một lần, không cần chạm." },
  clue: { en: "Clue", vi: "Gợi ý", color: "#ffd84a", tip: ["Wrong answers go away", "Bớt đáp án sai"], on: ["Works on the next question", "Có tác dụng ở câu sau"], say: "Wrong answers go away.", viet: "Bớt đáp án sai." },
};
export const powerIcon = (kind) => new URL(`./art/power-${kind}.webp`, import.meta.url).href;
