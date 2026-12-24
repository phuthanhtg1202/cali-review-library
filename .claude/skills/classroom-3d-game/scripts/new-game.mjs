/* Starts a new 3D game: a small one that already works, in boxes, on the shared kit, with its own tests.
   node scripts/new-game.mjs <repo-root> <folder-name> "<English name>" "<Vietnamese name>" */
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const [root, id, name, viet] = process.argv.slice(2), here = path.dirname(fileURLToPath(import.meta.url)), from = path.join(here, "../template");
if (!viet || !/^[a-z][a-z0-9-]*$/.test(id)) { console.error('node new-game.mjs <repo-root> <folder-name> "<English name>" "<Vietnamese name>"'); process.exit(2); }
const to = path.join(path.resolve(root), "public/reviews/_3d", id), test = path.join(here, `test-${id}.cjs`);
for (const f of [to, test]) if (fs.existsSync(f)) { console.error(`${f} is already there; nothing was changed`); process.exit(1); }
const fill = (f) => fs.readFileSync(path.join(from, f), "utf8").replaceAll("GAME_ID", id).replaceAll("GAME_NAME", name).replaceAll("GAME_VIET", viet);
fs.mkdirSync(to, { recursive: true }); for (const f of fs.readdirSync(from)) fs.writeFileSync(f === "test.cjs" ? test : path.join(to, f), fill(f));
console.log(`made ${to}\nmade ${test}\nnow: sh ${path.join(here, "run-tests.sh")} ${root} ${id} /tmp/shots rules solo lose teams`);
