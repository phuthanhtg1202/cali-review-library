/* The drawings this unit makes by code, so colours and clock hands are always exact: paper dolls, their clothes
   and clock faces. Used by the review page (paperdoll.js) and the presentation (present.js).
   PaperDoll.svg("rosy", "shirt:white skirt:red boots:black")   PaperDoll.clock(2, 30) */
(() => {
  const HUE = { red: "#d33c32", blue: "#2f6fc4", yellow: "#f5c02c", green: "#2f9a55", white: "#fbfbf7", black: "#2e2c33", pink: "#ee6f9e", orange: "#ee7a2a", brown: "#8a5533", purple: "#7a4fb3", denim: "#4a6f9e" };
  const WHO = {
    rosy: ["#f6c8a4", "#b5552b", "Rosy"], billy: ["#e8b58c", "#4a2f20", "Billy"], grandma: ["#f2c6a6", "#c3c0c9", "Grandma"],
    may: ["#dfa579", "#2b2430", "Aunt May"], ben: ["#b87a52", "#231c1f", "Ben"],
  };
  const SAME = { girl: "rosy", boy: "billy", woman: "may" };
  const EDGE = 'stroke="#22302c" stroke-opacity=".34" stroke-width="2" stroke-linejoin="round"';
  const path = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${EDGE} ${more}/>`;
  const oval = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${EDGE}/>`;
  /* an arm, a sleeve or a sock: a thick rounded line with the same soft edge as the shapes */
  const limb = (d, colour, w) => `<path d="${d}" fill="none" stroke="#22302c" stroke-opacity=".34" stroke-width="${w + 4}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${colour}" stroke-width="${w}" stroke-linecap="round"/>`;
  const arms = (colour, w, short) => (short ? limb("M77 118L64 144", colour, w) + limb("M123 118L136 144", colour, w) : limb("M77 118L48 180", colour, w) + limb("M123 118L152 180", colour, w));
  const thread = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2" stroke-dasharray="5 4"/>`;
  const button = (y) => `<circle cx="100" cy="${y}" r="3.4" fill="#ffcc33" ${EDGE}/>`;
  const TORSO = "M71 110Q100 98 129 110L126 196H74Z";

  const DRAW = {
    socks: (c) => limb("M85.600 262L85 292", c, 21) + limb("M114.400 262L115 292", c, 21) + oval(82, 298, 16, 9, c) + oval(118, 298, 16, 9, c),
    pants: (c) => path("M75 184H125L129 288H105L100 216L95 288H71Z", c) + thread("M100 188V214"),
    jeans: (c) => path("M75 184H125L129 288H105L100 216L95 288H71Z", c) + thread("M80 192Q86 204 96 202M120 192Q114 204 104 202M73 278H95M105 278H127"),
    shorts: (c) => path("M75 184H125L130 238H104L100 214L96 238H70Z", c) + thread("M73 230H96M104 230H127"),
    shoes: (c) => path("M64 300Q66 286 84 288Q100 290 99 301Q98 308 86 308H72Q63 308 64 300Z", c) + path("M136 300Q134 286 116 288Q100 290 101 301Q102 308 114 308H128Q137 308 136 300Z", c) + thread("M76 293L90 297M124 293L110 297"),
    boots: (c) => path("M72 250H98V299Q98 308 88 308H70Q60 308 62 299Q65 291 72 290Z", c) + path("M128 250H102V299Q102 308 112 308H130Q140 308 138 299Q135 291 128 290Z", c) + thread("M72 260H98M102 260H128"),
    shirt: (c) => arms(c, 20) + path(TORSO, c) + path("M86 104L100 122L90 126L80 110Z", "#fbfbf7") + path("M114 104L100 122L110 126L120 110Z", "#fbfbf7") + button(140) + button(160) + button(180),
    tshirt: (c) => arms(c, 23, true) + path(TORSO, c) + path("M86 104Q100 120 114 104Q100 108 86 104Z", "#fbfbf7"),
    sweater: (c) => arms(c, 21) + path(TORSO, c) + path("M74 184H126V198H74Z", c) + thread("M78 191H122M88 112Q100 124 112 112"),
    dress: (c) => arms(c, 22, true) + path("M72 110Q100 98 128 110L123 162L148 244Q100 254 52 244L77 162Z", c) + path("M78 156H122L123 166H77Z", "#ffcc33") + thread("M58 236Q100 246 142 236"),
    skirt: (c) => path("M77 182H123L144 240Q100 250 56 240Z", c) + path("M77 180H123V190H77Z", c) + thread("M90 192L80 240M110 192L120 240M100 192V244"),
    coat: (c) => arms(c, 24) + path("M68 110Q100 96 132 110L140 242H60Z", c) + path("M86 103L100 138L84 130Z", "#fbfbf7") + path("M114 103L100 138L116 130Z", "#fbfbf7") + thread("M100 138V240") + button(158) + button(184) + button(210),
    scarf: (c) => path("M106 112L123 110L131 168L113 171Z", c) + path("M76 100Q100 118 124 100L127 113Q100 133 73 113Z", c) + thread("M80 110Q100 124 120 110M115 162L128 160") + `<path d="M114 171v9M121 170v9M128 169v9" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    gloves: (c) => path("M38 172Q30 176 32 190Q34 204 46 202Q56 200 56 190L62 184Q63 178 56 180L55 176Q48 170 38 172Z", c) + path("M162 172Q170 176 168 190Q166 204 154 202Q144 200 144 190L138 184Q137 178 144 180L145 176Q152 170 162 172Z", c),
    hat: (c) => path("M64 40Q66 6 100 6Q134 6 136 40Z", c) + path("M54 36H146Q150 36 150 42Q150 48 146 48H54Q50 48 50 42Q50 36 54 36Z", c) + oval(100, 8, 8, 8, "#fbfbf7") + thread("M66 34H134"),
  };
  const ORDER = ["socks", "pants", "jeans", "shorts", "shoes", "boots", "shirt", "tshirt", "sweater", "dress", "skirt", "coat"];
  const TOP = ["scarf", "gloves", "hat"];

  const hairBack = (w, c) => (w === "may" ? path("M58 62Q54 20 100 18Q146 20 142 62L150 134Q128 142 122 110H78Q72 142 50 134Z", c)
    : w === "rosy" ? oval(56, 76, 17, 20, c) + oval(144, 76, 17, 20, c) + `<circle cx="66" cy="62" r="6" fill="#ffcc33"/><circle cx="134" cy="62" r="6" fill="#ffcc33"/>`
    : w === "grandma" ? oval(100, 22, 18, 15, c) : "");
  const hairFront = (w, c) => (w === "billy" ? path("M62 62Q58 22 100 24Q120 14 118 28Q142 34 138 62Q128 44 104 46Q108 36 98 46Q76 44 62 62Z", c)
    : w === "ben" ? [[68, 46], [78, 32], [94, 25], [110, 26], [124, 34], [133, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/>`).join("")
    : w === "rosy" ? path("M62 66Q56 24 100 24Q144 24 138 66Q134 42 112 40Q96 56 66 52Z", c)
    : w === "grandma" ? path("M63 60Q62 28 100 28Q138 28 137 60Q126 40 100 40Q74 40 63 60Z", c)
    : path("M62 70Q56 24 100 26Q144 24 138 70Q132 44 100 40Q84 56 68 54Z", c));
  const face = (w) => `<circle cx="86" cy="65" r="4" fill="#22302c"/><circle cx="114" cy="65" r="4" fill="#22302c"/>
    <circle cx="76" cy="78" r="6" fill="#ee6f9e" opacity=".4"/><circle cx="124" cy="78" r="6" fill="#ee6f9e" opacity=".4"/>
    <path d="M89 81Q100 91 111 81" fill="none" stroke="#22302c" stroke-width="3" stroke-linecap="round"/>
    ${w === "grandma" ? '<g fill="none" stroke="#5a4a6a" stroke-width="2.600"><circle cx="86" cy="65" r="11"/><circle cx="114" cy="65" r="11"/><path d="M97 65h6"/></g>' : ""}
    ${w === "billy" ? '<g fill="#b9774f"><circle cx="78" cy="73" r="1.600"/><circle cx="84" cy="76" r="1.600"/><circle cx="116" cy="76" r="1.600"/><circle cx="122" cy="73" r="1.600"/></g>' : ""}`;

  const parse = (wear) => String(wear || "").split(/\s+/).filter(Boolean).map((p) => p.split(":"));
  const NAMES = { tshirt: "T-shirt" };
  const describe = (wear) => parse(wear).map(([k, c]) => `${c === "denim" ? "blue" : c} ${NAMES[k] || k}`).join(", ");

  /* one doll. plain: true draws the paper figure in its underclothes, faded, waiting to be dressed */
  function svg(who, wear = "", { cls = "", label, plain = false, bare = false } = {}) {
    const w = SAME[who] || who, [skin, hair, name] = WHO[w] || WHO.rosy;
    const on = Object.fromEntries(parse(wear));
    const layer = (list) => list.filter((k) => on[k]).map((k) => DRAW[k](HUE[on[k]] || on[k])).join("");
    const aria = label != null ? label : `${name}${wear ? ` wearing ${describe(wear)}` : ""}`;
    return `<svg class="doll ${cls}${plain ? " is-plain" : ""}" viewBox="28 -2 144 314" ${aria === "" ? 'aria-hidden="true"' : `role="img" aria-label="${aria}"`}>
      ${bare ? "" : hairBack(w, hair)}
      ${limb("M87 200L85 292", skin, 17)}${limb("M113 200L115 292", skin, 17)}${oval(82, 298, 13, 8, skin)}${oval(118, 298, 13, 8, skin)}
      ${arms(skin, 15)}${oval(45, 187, 10, 11, skin)}${oval(155, 187, 10, 11, skin)}
      ${path("M92 92H108V112H92Z", skin)}${path(TORSO, "#f1e6cf")}${path("M75 186H125L127 214H105L100 204L95 214H73Z", "#f1e6cf")}
      ${layer(ORDER)}
      ${oval(100, 62, 38, 39, skin)}${hairFront(w, hair)}${face(w)}
      ${layer(TOP)}
    </svg>`;
  }

  /* clock faces: cream card, deep green rim, a short dark hour hand and a long red minute hand */
  const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const MIN = { 0: "o’clock", 15: "fifteen", 30: "thirty", 45: "forty-five" };
  const say = (h, m) => `${NUM[h]} ${MIN[m]}`;
  const tip = (deg, len) => { const a = (deg - 90) * Math.PI / 180; return [(100 + len * Math.cos(a)).toFixed(1), (100 + len * Math.sin(a)).toFixed(1)]; };
  function clock(h, m, { cls = "", label } = {}) {
    const nums = Array.from({ length: 12 }, (_, i) => { const [x, y] = tip((i + 1) * 30, 70); return `<text x="${x}" y="${y}" dy=".35em">${i + 1}</text>`; }).join("");
    const ticks = Array.from({ length: 60 }, (_, i) => (i % 5 ? `<circle cx="${tip(i * 6, 86)[0]}" cy="${tip(i * 6, 86)[1]}" r="1" fill="#22302c" opacity=".45"/>` : "")).join("");
    return `<svg class="clock ${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="600" height="600" ${label === "" ? 'aria-hidden="true"' : `role="img" aria-label="${label || `A clock showing ${say(h, m)}`}"`}>
<circle cx="100" cy="100" r="96" fill="#6e26d9"/><circle cx="100" cy="100" r="89" fill="#fffdf6"/><circle cx="100" cy="100" r="93" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-dasharray="6 5"/>
${ticks}<g font-family="Arial, sans-serif" font-weight="700" font-size="19" text-anchor="middle" fill="#22302c">${nums}</g>
<path d="M100 100L${tip(m * 6, 55).join(" ")}" stroke="#c4372b" stroke-width="6" stroke-linecap="round"/>
<path d="M100 100L${tip((h % 12) * 30 + m * 0.5, 38).join(" ")}" stroke="#4a1a9e" stroke-width="10" stroke-linecap="round"/>
<circle cx="100" cy="100" r="8" fill="#ffcc33" stroke="#22302c" stroke-width="2.5"/></svg>`;
  }

  /* one piece of clothing on its own, for the photo rack and the slides */
  const BOX = { shirt: "36 94 128 110", tshirt: "48 94 104 110", dress: "44 96 112 156", skirt: "50 174 100 74", jeans: "64 178 72 118", pants: "64 178 72 118",
    boots: "56 244 88 70", shoes: "58 280 84 34", coat: "36 94 128 154", hat: "46 -6 108 60", scarf: "66 94 68 90", gloves: "26 160 148 50" };
  const garment = (wear) => { const [k, c] = parse(wear)[0]; return `<svg class="garment" viewBox="${BOX[k]}" aria-hidden="true">${DRAW[k](HUE[c] || c)}</svg>`; };

  window.PaperDoll = { svg, garment, clock, say, describe, parse, HUE };
})();
