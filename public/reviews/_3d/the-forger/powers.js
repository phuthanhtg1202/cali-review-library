/* What the power-ups of The Forger are called and do. `auto`: works by itself, so it is no button. `tip`: on the button, short.
   `on`: after the tap, while it waits. `wait`: why it cannot be tapped now. Their shapes are in ../lib/powers.js. */
export const POWERS = {
  lucky: { en: "Lucky coin", vi: "Đồng xu may mắn", color: "#ffd24a", tip: ["Your next win counts double", "Lần thắng tới được gấp đôi"], on: ["It’s on! Your next win is double", "Đã bật! Lần thắng tới gấp đôi"], wait: ["One is already on", "Đang có một đồng rồi"], say: "Your next win counts double.", viet: "Lần thắng tiếp theo được gấp đôi." },
  safe: { en: "Safe", vi: "Két sắt", auto: true, color: "#8fc2ff", tip: ["Saves your coins once, by itself", "Tự giữ xu một lần"], say: "It saves your coins once, by itself.", viet: "Tự giữ xu cho em một lần." },
  glass: { en: "Magnifier", vi: "Kính lúp", color: "#ffb86a", tip: ["Shows which word to check", "Chỉ ra từ cần xem kỹ"], on: ["It works on the next painting", "Có tác dụng ở bức tranh sau"], wait: ["One is already on", "Đang có một cái rồi"], say: "It shows which word to check.", viet: "Chỉ ra từ cần xem kỹ." },
  magnet: { en: "Magnet", vi: "Nam châm", color: "#ff9a94", tip: ["Pulls 2 coins from the richest team", "Hút 2 xu của đội giàu nhất"], wait: ["Not now", "Chưa dùng được"], say: "It pulls 2 coins from the richest other team.", viet: "Hút 2 xu của đội giàu nhất." },
};
export const powerIcon = (kind) => new URL(`./art/power-${kind}.webp`, import.meta.url).href;
