/* Writes public/reviews/_3d/units.js: every unit folder that has questions a 3D game can use.
   Run after adding a unit:  node scripts/build-units.mjs <repo-root>   (add --check to only compare) */
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { pathToFileURL } from "node:url";
const root = path.resolve(process.argv[2] || "."), R = path.join(root, "public/reviews"), out = path.join(R, "_3d/units.js");
const { readQuestions } = await import(pathToFileURL(path.join(R, "_3d/lib/questions.js")));
const text = (s) => s.replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "’").replace(/&hellip;/g, "…").trim();
/* the name is the page title without its book and unit */
function nameOf(folder, data) {
  const page = path.join(R, folder, "index.html"), title = fs.existsSync(page) ? /<title>([^<]*)/.exec(fs.readFileSync(page, "utf8"))?.[1] : "";
  const parts = text(title || data.unit || folder).split(/\s*[|·—–]\s*|,?\s*Family and Friends \d,?\s*|\s+-\s+|\bUnit \d+\b:?/).map((p) => p?.trim().replace(/^[,:]\s*/, "")).filter((p) => p && !/^(Family and Friends|Unit|Review|FF|Starter|PEA)\b/i.test(p));
  return parts[0] || folder;
}
const units = fs.readdirSync(R).filter((f) => fs.existsSync(path.join(R, f, "review-games-data.js"))).map((id) => {
  const w = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(R, id, "review-games-data.js"), "utf8"), w);
  const data = w.window.PEA_REVIEW_GAMES, n = readQuestions(data || {}).length, [, book, unit] = /^ff(\d)-(?:unit(\d+)|starter)/.exec(id) || [];
  if (!n) console.log("left out, no questions the games can use:", id);
  return n && { id, book: book ? `Family and Friends ${book}` : "Other", title: `${unit ? `Unit ${unit}` : "Starter"}: ${nameOf(id, data)}`, b: +book || 99, u: +unit || 0 };
}).filter(Boolean).sort((a, b) => a.b - b.b || a.u - b.u || a.id.localeCompare(b.id));
const js = `/* The units a 3D game can use. Written by the classroom-3d-game skill: node scripts/build-units.mjs <repo-root> */
export const UNITS = [
${units.map(({ id, book, title }) => `  ${JSON.stringify({ id, book, title }).replace(/"(\w+)":/g, "$1: ").replace(/,(\w+: )/g, ", $1").replace("{", "{ ").replace(/}$/, " }")},`).join("\n")}
];\n`;
if (process.argv.includes("--check")) { if (fs.readFileSync(out, "utf8") !== js) { console.log("units.js is out of date: run build-units.mjs"); process.exit(1); } console.log(`units.js lists all ${units.length} units`); }
else { fs.writeFileSync(out, js); console.log(`${units.length} units written`); }
