/* Packs one game into a folder that works by itself, for a private preview page: the game, the kit and a few units
   (only the first unit with its pictures, to keep it small).
   node scripts/preview.mjs <repo-root> <game> <out-folder> [unit,unit,...]      (out-folder must be new or empty) */
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const [root, game, out, list = "ff6-unit2-adventure-games,ff6-unit2-sports-cards,ff6-unit3-lantern-street"] = process.argv.slice(2);
if (!out || (fs.existsSync(out) && fs.readdirSync(out).length)) { console.error("node preview.mjs <repo-root> <game> <new-out-folder> [units]"); process.exit(2); }
const R = path.join(path.resolve(root), "public/reviews"), T = path.join(R, "_3d"), units = list.split(","), to = (...p) => path.join(out, ...p), N = "games3d";   // folders that start with _ are not served there
const { UNITS } = await import(pathToFileURL(path.join(T, "units.js"))), put = (f, text) => { fs.mkdirSync(path.dirname(to(f)), { recursive: true }); fs.writeFileSync(to(f), text); };
const code = fs.readdirSync(path.join(T, game)).filter((f) => f.endsWith(".js")).map((f) => fs.readFileSync(path.join(T, game, f), "utf8")).join("");
const shared = /\.\.\/art\/|castFiles\(\)/.test(code), pictures = !/readPaintings/.test(code);      // the first cast and rock; the pictures of the unit: only if this game uses them
for (const d of [game, "lib", "vendor", ...(shared ? ["art"] : [])]) fs.cpSync(path.join(T, d), to(N, d), { recursive: true }); fs.copyFileSync(path.join(T, "CREDITS.md"), to(N, "CREDITS.md"));
put(`${N}/units.js`, `export const UNITS = ${JSON.stringify(UNITS.filter((u) => units.includes(u.id)))};\n`);
const css = fs.readFileSync(path.join(T, "lib/game.css"), "utf8"); put(`${N}/lib/game.css`, css.replaceAll("_final-review/fonts", "fonts")); for (const [, f] of css.matchAll(/_final-review\/fonts\/([\w.-]+)/g)) { fs.mkdirSync(to("fonts"), { recursive: true }); fs.copyFileSync(path.join(R, "_final-review/fonts", f), to("fonts", f)); }
for (const u of units) { const data = fs.readFileSync(path.join(R, u, "review-games-data.js"), "utf8"); put(`${u}/review-games-data.js`, data); if (pictures && u === units[0]) for (const [f] of data.matchAll(/assets\/[\w./-]+\.(?:webp|png|jpe?g)/g)) if (fs.existsSync(path.join(R, u, f)) && !fs.existsSync(to(u, f))) { fs.mkdirSync(path.dirname(to(u, f)), { recursive: true }); fs.copyFileSync(path.join(R, u, f), to(u, f)); } }
put("index.html", fs.readFileSync(path.join(T, game, "index.html"), "utf8").replace('href="style.css"', `href="${N}/${game}/style.css"`).replaceAll('"../vendor/', `"./${N}/vendor/`).replace('src="game.js"', `src="${N}/${game}/game.js"`));
for (const f of [`${game}/index.html`, ...(code.includes("debris.js") ? [] : ["lib/debris.js", "vendor/cannon.js"])]) fs.rmSync(to(N, f));
const files = fs.readdirSync(out, { recursive: true }).filter((f) => fs.statSync(to(f)).isFile()); console.log(`${files.length} files, ${(files.reduce((n, f) => n + fs.statSync(to(f)).size, 0) / 1e6).toFixed(1)} MB in ${out}`);
