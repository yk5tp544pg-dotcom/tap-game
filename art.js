/* ============================================================
   THE PICTURES.
   The characters are drawn in blob.js, mustache.js,
   sunglasses.js, curly.js, chihuahua.js, goatee.js, and
   catglasses.js, heads.js, specs.js, and aussie.js. Everything else is drawn here from simple shapes
   (SVG) in the same style: thick black outlines and flat, warm colors.
   ============================================================ */

/* ---------- The characters ----------
   size  = the image's width and height
   edges = where the character starts and ends inside the image
           (left, top, right, bottom), so its feet touch the ground */

const CHARACTERS = {
  shaggy:     { star: true, file: "blob-shaggy.png",     size: [441, 462], edges: [14, 14, 427, 447] },
  chihuahua:  { star: true },                  // drawn in layers only, so there is no picture file
  sunglasses: { file: "blob-sunglasses.png", size: [500, 524], edges: [14, 14, 486, 510] },
  mustache:   { file: "blob-mustache.png",   size: [503, 532], edges: [14, 14, 489, 518] },
  /* The "star" characters are the biggest and stand in front. The two after them stand behind the stars.
     "extra" characters are the smallest, in the back. Everyone can still do everything.
     They stand in two groups, "left" and "right", in the order listed here. */
  curly:      { extra: "left", file: "blob-curly.png", size: [562, 530], edges: [14, 14, 548, 516] },
  beard:      { extra: "left" },
  golfer:     { extra: "left" },
  wavy:       { extra: "left" },
  stubble:    { extra: "left" },
  redhead:    { extra: "left" },
  catglasses: { extra: "right" },
  specs:      { extra: "right" },
  goatee:     { extra: "right" },
  aussie:     { extra: "right" },
  jolly:      { extra: "right" },               // stands below or beside "specs" for the title gag
};
const EVERYONE = Object.keys(CHARACTERS), MAIN_CAST = EVERYONE.filter(who => !CHARACTERS[who].extra), EXTRAS = EVERYONE.filter(who => CHARACTERS[who].extra);

/* These two are always annoyed with each other */
const RIVALS = ["catglasses", "jolly"];
/* And these two really can't stand each other. The first one stands below or beside the second (see title.js). */
const FEUD = ["jolly", "specs"];
const rivalOf = who => RIVALS.includes(who) ? RIVALS.find(other => other !== who) : null;

/* The order of the cards on the pick screen. The first one on the right stands alone on top, with the others two by two below. */
const PICK_ORDER = [...EVERYONE.filter(who => CHARACTERS[who].extra !== "right"), "jolly", "catglasses", "specs", "goatee", "aussie"];

/* The cast in its groups: the stars, the two behind them, then the extras on the left and on the right */
const groupedCast = draw => [["stars", MAIN_CAST.filter(who => CHARACTERS[who].star)], ["second", MAIN_CAST.filter(who => !CHARACTERS[who].star)], ...["left", "right"].map(side => [side, EXTRAS.filter(who => CHARACTERS[who].extra === side)])]
  .map(([group, cast]) => `<div class="group ${group}">${cast.map(draw).join("")}</div>`).join("");
const TALL = 92;                               // character height in the puzzle scene

/* Blobs drawn in layers can be dressed up (blob.js, mustache.js,
   sunglasses.js, curly.js, chihuahua.js, goatee.js, catglasses.js, heads.js, specs.js, aussie.js, wardrobe.js). A character without a wardrobe
   would show as its picture file instead. */
const canDressUp = name => name in CHARACTER_LAYERS;

/* For buttons and the start screen */
const characterPicture = name => canDressUp(name) ? snugPicture(name, lookNow(name)) : `<img src="${CHARACTERS[name].file}" alt="" decoding="sync" draggable="false">`;

const homePicture = name => canDressUp(name) ? closerPicture(name, lookNow(name)) : characterPicture(name);           // alone on a button

/* For the puzzle scene: feet on the point 0,0 */
function characterArt(name, face = "happy", mood = "happy") {
  if (canDressUp(name)) return `<g class="act ${mood}"><g transform="scale(.205) translate(-222,-505)">${blobArt(name, lookNow(name), face)}</g></g>`;
  const { file, size: [w, h], edges: [left, top, right, bottom] } = CHARACTERS[name];
  const s = TALL / (bottom - top);
  return `<g class="act happy"><image href="${file}" x="${-(left + right) / 2 * s}" y="${-bottom * s}" width="${w * s}" height="${h * s}"/></g>`;
}

/* ---------- Drawing tools (the colors are in theme.js) ---------- */
/* Shortcuts for common shapes */
const circle  = (x, y, r, fill, more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const ellipse = (x, y, rx, ry, fill, more = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
const box     = (x, y, w, h, fill, round = 0, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" fill="${fill}" ${more}/>`;
const shape   = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const line    = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tube    = (d, color, width, edge = 8) => line(d, INK, width + edge) + line(d, color, width);   // a colored line with a black outline
const inked   = (inside, width) => `<g stroke="${INK}" stroke-width="${width}" stroke-linejoin="round">${inside}</g>`;  // outlines everything inside
const FLAT    = 'stroke="none"';                                                                      // ...except shapes marked FLAT
const emoji   = (text, size, y = 0) => `<text x="0" y="${y}" font-size="${size}" text-anchor="middle" dominant-baseline="central" stroke="none">${text}</text>`;
const picture = (inside, view) => `<svg viewBox="${view}" aria-hidden="true">${inside}</svg>`;

function star(x, y, r, fill, more = "") {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * (i / 5 - .5), q = i % 2 ? r * .48 : r;
    d += (i ? "L" : "M") + (x + q * Math.cos(a)).toFixed(1) + "," + (y + q * Math.sin(a)).toFixed(1);
  }
  return shape(d + "Z", fill, more);
}

/* ---------- Objects to choose from (each about 100 x 100, centered) ---------- */

const inkedBone = shape("M-24,-8 C-30,-26 -52,-18 -45,-1 C-54,16 -31,25 -24,9 H24 C31,25 54,16 45,-1 C52,-18 30,-26 24,-8Z", WHITE) + line("M-20,1 H12", "#e8d5ae", 3.5);

/* The boat's hull is drawn a second time in front of the blob, so it looks like he sits inside */
const BOAT_FRONT = shape("M-48,12 H48 Q42,42 26,42 H-26 Q-42,42 -48,12Z", RED) + line("M-37,23 H37", CREAM, 5);

const ITEMS = {
  bucket: tube("M-31,-18 Q0,-60 31,-18", BLUE, 4) + shape("M-35,-18 L-26,36 Q0,45 26,36 L35,-18Z", RED) + shape("M-32,1 L-30,15 Q0,24 30,15 L32,1 Q0,10 -32,1Z", BUTTER) + ellipse(0, -18, 35, 12, TEAL) + line("M-17,-19 Q-8,-23 2,-21", WHITE, 3.5),
  bridge: [-40, -14, 14, 40].map(x => tube(`M${x},10 V${-16 - (1 - (x / 44) ** 2) * 10}`, TAN, 5, 7)).join("") + tube("M-46,-15 Q0,-39 46,-15", CORAL, 7) + [-51, -34, -17, 0, 17, 34].map(x => box(x, 7, 17, 15, TAN, 3)).join(""),
  key: `<g transform="rotate(-35)">${tube("M-4,0 H40 M36,0 V15 M22,0 V12", BUTTER, 8)}${circle(-22, 0, 21, BUTTER)}${circle(-22, 0, 9, WHITE)}${line("M4,-1 H34", ORANGE, 2.5)}</g>`,
  flashlight: `<g transform="rotate(-20)">${shape("M26,-19 L50,-33 V33 L26,19Z", BUTTER)}${box(-46, -12, 52, 24, CORAL, 7)}${shape("M2,-12 L18,-22 H28 V22 H18 L2,12Z", NAVY)}${box(-26, -17, 17, 9, CREAM, 3)}</g>`,
  clock: tube("M-20,32 L-27,43 M20,32 L27,43", NAVY, 5) + tube("M0,-36 V-45 M-7,-46 H7", NAVY, 3) + circle(-21, -31, 13, ORANGE) + circle(21, -31, 13, ORANGE) + circle(0, 2, 36, CORAL) + circle(0, 2, 26, WHITE) + line("M0,2 V-13 M0,2 L11,8", INK, 5),
  sock: shape("M-16,-40 H18 V6 Q18,16 8,22 L-16,38 Q-34,44 -38,28 Q-40,16 -26,10 L-16,4Z", TEAL) + shape("M-37,20 Q-26,18 -20,40 Q-36,43 -38,28Z", CORAL) + box(-20, -47, 42, 15, CORAL, 6) + line("M-12,-19 H14 M-12,-6 H14", WHITE, 5),
  banana: shape("M-31,-34 Q-28,36 39,24 Q45,21 42,13 Q-2,16 -17,-38 Q-24,-42 -31,-34Z", BUTTER) + line("M-22,-24 Q-12,18 26,20", ORANGE, 3) + shape("M-31,-34 L-32,-47 H-22 L-17,-38 Q-24,-42 -31,-34Z", BROWN) + circle(41, 18, 5.5, BROWN),
  duck: shape("M-34,16 Q-32,-2 -10,2 Q12,4 24,0 L46,-12 Q50,42 2,42 Q-34,42 -34,16Z", BUTTER) + shape("M-34,-18 L-53,-10 L-32,-2Z", ORANGE) + circle(-15, -16, 23, BUTTER) + shape("M-8,16 Q12,10 26,14 Q20,32 4,30 Q-6,28 -8,16Z", ORANGE) + circle(-21, -21, 7, WHITE) + circle(-23, -20, 3.5, INK, FLAT),
  trumpet: tube("M-22,-4 Q-36,24 -8,24 Q14,24 4,-4", ORANGE, 6) + tube("M-42,-4 H14", BUTTER, 8) + shape("M10,-9 Q32,-10 43,-32 V24 Q32,2 10,1Z", BUTTER) + ellipse(43, -4, 7, 28, ORANGE) + [-17, -4, 9].map(x => box(x - 4, -24, 8, 16, CORAL, 2)).join(""),
  balloon: line("M0,24 Q10,34 0,49", INK, 4) + shape("M-7,32 L7,32 L0,20Z", RED) + ellipse(0, -10, 29, 35, CORAL) + line("M-14,-14 Q-14,-28 -4,-32", WHITE, 5),
  pillow: shape("M-46,-29 Q0,-19 46,-29 Q38,0 46,31 Q0,21 -46,31 Q-38,0 -46,-29Z", BLUE) + star(-17, 1, 11, CREAM, 'stroke-width="3"') + star(16, 2, 11, CREAM, 'stroke-width="3"'),
  sun: [0, 45, 90, 135, 180, 225, 270, 315].map(a => shape("M-9,-31 L0,-50 L9,-31Z", ORANGE, `transform="rotate(${a})"`)).join("") + circle(0, 0, 29, BUTTER) + circle(-10, -5, 3.5, INK, FLAT) + circle(10, -5, 3.5, INK, FLAT) + line("M-10,7 Q0,17 10,7", INK, 4),
  umbrella: tube("M0,-40 V32 Q0,44 -10,44 Q-19,44 -19,34", BROWN, 4, 7) + shape("M-48,2 C-46,-56 46,-56 48,2 Q40,-9 32,2 Q24,-9 16,2 Q8,-9 0,2 Q-8,-9 -16,2 Q-24,-9 -32,2 Q-40,-9 -48,2Z", CORAL) + shape("M-16,2 C-16,-28 -8,-41 0,-41 C8,-41 16,-28 16,2 Q8,-9 0,2 Q-8,-9 -16,2Z", BUTTER) + line("M0,-42 V-49", INK, 5),
  bone: `<g transform="rotate(-25)">${inkedBone}</g>`,
  boat: shape("M-5,14 V-46 L-40,8Z", BUTTER) + shape("M4,14 V-38 L34,8Z", CORAL) + line("M0,14 V-50", INK, 5) + BOAT_FRONT,
  ladder: [-34, -12, 10, 32].map(y => tube(`M-18,${y} H18`, BUTTER, 6, 7)).join("") + tube("M-20,-46 V46 M20,-46 V46", TAN, 7, 7),
  bottle: `<g transform="rotate(20)">${shape("M-7,-32 Q-9,-49 0,-49 Q9,-49 7,-32Z", TAN)}${box(-17, -34, 34, 13, CORAL, 5)}${box(-21, -22, 42, 68, WHITE, 13)}${shape("M-21,0 H21 V33 Q21,46 8,46 H-8 Q-21,46 -21,33Z", "#ffe6a8")}${line("M4,8 H14 M4,20 H14 M4,32 H14", INK, 3.5)}</g>`,
  flower: tube("M0,4 V48", OLIVE, 5, 7) + shape("M0,40 Q-28,38 -30,20 Q-6,18 0,40Z M0,46 Q26,42 28,26 Q6,26 0,46Z", OLIVE) + [0, 60, 120, 180, 240, 300].map(a => ellipse(0, -21, 12, 15, CORAL, `transform="translate(0,-14) rotate(${a})"`)).join("") + circle(0, -14, 12, BUTTER),
  soap: circle(-26, -26, 11, WHITE) + circle(-4, -36, 14, WHITE) + circle(22, -28, 10, WHITE) + box(-44, -14, 88, 48, CORAL, 20) + box(-28, -3, 56, 26, "#fbb09a", 12, 'stroke-width="3"') + circle(32, 34, 9, WHITE) + circle(-34, 32, 7, WHITE),
  digger: tube("M-6,-6 L10,-38 L32,-22", ORANGE, 8, 7) + shape("M24,-26 L46,-20 L48,8 L26,4Z", NAVY) + box(-44, -28, 34, 38, BUTTER, 5) + box(-37, -21, 19, 17, WHITE, 3) + box(-46, 6, 58, 13, BUTTER, 4) + box(-48, 18, 64, 23, NAVY, 11) + [-36, -16, 4].map(x => circle(x, 29.5, 6, TAN, 'stroke-width="3"')).join(""),
  broom: `<g transform="rotate(24)">${tube("M0,-48 V8", TAN, 6, 7)}${shape("M-12,6 H12 L25,44 Q0,51 -25,44Z", BUTTER)}${line("M-7,20 L-12,42 M0,20 V44 M7,20 L12,42", ORANGE, 3)}${box(-14, 2, 28, 12, RED, 4)}</g>`,
  battery: box(-10, -48, 20, 12, TAN, 3) + box(-24, -38, 48, 84, TEAL, 9) + box(-24, -38, 48, 25, NAVY, 9) + shape("M6,-8 L-14,21 H-1 L-6,41 L14,11 H2Z", BUTTER, 'stroke-width="3.5"'),
  scissors: tube("M-18,20 L16,-44", BLUE, 8, 7) + tube("M18,20 L-16,-44", CREAM, 8, 7) + `<circle cx="-22" cy="31" r="12" fill="none" stroke="${INK}" stroke-width="15"/><circle cx="-22" cy="31" r="12" fill="none" stroke="${RED}" stroke-width="7"/><circle cx="22" cy="31" r="12" fill="none" stroke="${INK}" stroke-width="15"/><circle cx="22" cy="31" r="12" fill="none" stroke="${RED}" stroke-width="7"/>` + circle(0, -14, 4, INK, FLAT),
  wheel: circle(0, 0, 45, NAVY) + circle(0, 0, 27, CREAM) + [0, 72, 144, 216, 288].map(a => ellipse(0, -16, 4.5, 6, TAN, `transform="rotate(${a})" stroke-width="3"`)).join("") + circle(0, 0, 7, BUTTER),
  tissue: shape("M-24,-6 C-34,-30 -14,-34 -12,-48 C2,-36 16,-52 20,-38 C22,-26 32,-22 22,-6Z", WHITE) + line("M-8,-34 Q-4,-22 -8,-12 M10,-34 Q6,-22 10,-12", "#d9ccb0", 3) + box(-46, -8, 92, 48, TEAL, 8) + ellipse(0, -6, 27, 6, NAVY, FLAT) + shape("M-24,-6 Q0,2 22,-6 L20,-14 H-22Z", WHITE, FLAT) + circle(-22, 18, 7, CREAM, 'stroke-width="3"') + circle(0, 18, 7, BUTTER, 'stroke-width="3"') + circle(22, 18, 7, CREAM, 'stroke-width="3"'),
  rocket: shape("M-8,34 Q-14,48 0,54 Q14,48 8,34Z", ORANGE) + shape("M-18,6 L-36,36 L-14,32Z M18,6 L36,36 L14,32Z", TEAL) + shape("M0,-50 Q24,-26 20,12 L14,36 H-14 L-20,12 Q-24,-26 0,-50Z", WHITE) + shape("M0,-50 Q14,-36 18,-20 H-18 Q-14,-36 0,-50Z", RED) + circle(0, -2, 10, BLUE),
  rope: `<ellipse cx="6" cy="-20" rx="30" ry="22" fill="none" stroke="${INK}" stroke-width="16"/><ellipse cx="6" cy="-20" rx="30" ry="22" fill="none" stroke="${TAN}" stroke-width="8"/>` + tube("M-18,-6 Q-40,16 -14,26 Q18,38 34,22 Q44,8 30,6 Q8,4 -2,18 Q-14,38 8,46", TAN, 8, 8) + line("M-20,-32 l6,5 M4,-44 v7 M30,-34 l-6,6 M-22,8 l7,3 M10,30 l2,-7", BROWN, 2.5),
  gift: box(-40, -12, 80, 56, TEAL, 5) + box(-46, -24, 92, 20, CORAL, 5) + box(-9, -24, 18, 68, BUTTER) + shape("M0,-24 C-14,-52 -42,-50 -34,-33 C-30,-24 -12,-24 0,-24 C12,-24 30,-24 34,-33 C42,-50 14,-52 0,-24Z", BUTTER) + circle(0, -26, 7, ORANGE),
};
const itemArt = name => inked(ITEMS[name] || emoji(name, 76), 4.5);
const itemPicture = name => picture(itemArt(name), "-58 -58 116 116");

/* ---------- Snacks (each about 60 x 60, sitting on 0,0) ---------- */

const SNACKS = {
  cookie: circle(0, -26, 25, TAN) + [[-10, -35], [8, -38], [13, -23], [-2, -22], [-13, -17], [4, -9]].map(([x, y]) => circle(x, y, 4, BROWN, FLAT)).join(""),
  strawberry: shape("M0,-1 Q-28,-18 -25,-38 Q-16,-50 0,-42 Q16,-50 25,-38 Q28,-18 0,-1Z", RED) + [[-12, -30], [0, -26], [12, -30], [-7, -18], [7, -18], [0, -10]].map(([x, y]) => ellipse(x, y, 1.8, 3, BUTTER, FLAT)).join("") + shape("M0,-36 L-19,-44 L-7,-48 L0,-59 L7,-48 L19,-44Z", OLIVE),
  cupcake: shape("M-20,-24 L-14,-1 H14 L20,-24Z", TEAL) + line("M-7,-19 L-5,-5 M7,-19 L5,-5", INK, 2.5) + shape("M-25,-21 Q-29,-36 -15,-37 Q-13,-52 0,-52 Q13,-52 15,-37 Q29,-36 25,-21Z", CORAL) + circle(0, -55, 6, RED) + line("M-13,-29 l4,2 M2,-42 l4,-2 M10,-28 l4,1", CREAM, 3),
  watermelon: shape("M-33,-38 Q0,-26 33,-38 Q28,-1 0,-1 Q-28,-1 -33,-38Z", OLIVE) + shape("M-28,-36 Q0,-26 28,-36 Q23,-8 0,-8 Q-23,-8 -28,-36Z", CORAL, 'stroke="#fff1d0" stroke-width="2.5"') + [[-13, -26], [0, -22], [13, -26], [-6, -14], [7, -14]].map(([x, y]) => ellipse(x, y, 2, 3.2, INK, FLAT)).join(""),
  donut: circle(0, -26, 26, TAN) + shape("M-22,-28 Q-22,-49 0,-49 Q22,-49 22,-28 Q18,-18 12,-10 Q4,-14 -4,-7 Q-12,-8 -14,-15 Q-22,-18 -22,-28Z", CORAL, 'stroke-width="2.5"') + circle(0, -27, 8, CREAM) + line("M-14,-36 l3,3 M-3,-43 l4,1 M12,-37 l3,-3 M15,-23 l1,4 M-13,-22 l-2,-3", BUTTER, 3),
  popsicle: box(-5, -20, 10, 19, TAN, 3) + shape("M-19,-16 V-42 Q-19,-61 0,-61 Q19,-61 19,-42 V-16Z", CORAL) + shape("M-19,-16 V-31 H19 V-16Z", BUTTER, 'stroke-width="2.5"') + line("M-9,-40 V-46", WHITE, 4),
  apple: shape("M0,-42 C-13,-51 -29,-41 -26,-23 C-24,-5 -11,2 0,-3 C11,2 24,-5 26,-23 C29,-41 13,-51 0,-42Z", RED) + line("M0,-42 Q0,-50 5,-55", INK, 4) + shape("M4,-49 Q13,-61 24,-54 Q16,-44 4,-49Z", OLIVE) + line("M-16,-29 Q-16,-35 -11,-37", WHITE, 4),
  pizza: shape("M-27,-44 L0,-1 L27,-44Z", BUTTER) + shape("M-31,-42 Q-34,-54 -23,-54 Q0,-61 23,-54 Q34,-54 31,-42 Q0,-50 -31,-42Z", TAN) + [[-9, -37, 5], [10, -36, 5], [0, -21, 5]].map(([x, y, r]) => circle(x, y, r, RED, 'stroke-width="2"')).join(""),
  icecream: shape("M-17,-30 L0,-1 L17,-30Z", TAN) + line("M-9,-27 L4,-9 M9,-27 L-4,-9", BROWN, 2) + shape("M-22,-29 Q-27,-57 0,-59 Q27,-57 22,-29 Q15,-22 9,-29 Q3,-21 -4,-29 Q-13,-21 -22,-29Z", MINT) + circle(0, -60, 5, RED) + line("M-10,-43 l3,3 M6,-48 l4,-1 M9,-36 l3,2", BROWN, 3),
  grapes: [[-16, -39], [0, -41], [16, -39], [-9, -26], [9, -26], [0, -12]].map(([x, y]) => circle(x, y, 10.5, PLUM)).join("") + line("M0,-51 V-60", INK, 4) + shape("M1,-52 Q10,-65 22,-57 Q14,-47 1,-52Z", OLIVE),
  pancakes: [[-7, TAN], [-17, BUTTER], [-27, TAN]].map(([y, c]) => box(-29, y - 6, 58, 12, c, 6)).join("") + shape("M-22,-33 Q0,-39 22,-33 L20,-20 Q15,-14 12,-22 Q4,-26 0,-16 Q-6,-12 -8,-22 Q-16,-26 -22,-33Z", ORANGE) + box(-8, -44, 16, 11, CREAM, 2),
  cheese: shape("M-32,-22 L24,-50 Q32,-38 32,-22Z", "#ffe092") + shape("M-32,-22 H32 V-1 H-32Z", BUTTER) + circle(-14, -12, 5, ORANGE, 'stroke-width="2.5"') + circle(12, -9, 6, ORANGE, 'stroke-width="2.5"') + circle(14, -32, 5, ORANGE, 'stroke-width="2.5"'),
  lollipop: box(-3, -26, 6, 26, CREAM, 2) + circle(0, -40, 21, CORAL) + line("M0,-40 q7,-6 9,2 q0,11 -11,10 q-13,-3 -10,-15 q5,-11 18,-7", CREAM, 4),
  hotdog: box(-32, -24, 64, 22, TAN, 11) + box(-37, -34, 74, 17, RED, 8.5) + line("M-27,-26 q6,-7 11,0 t11,0 t11,0 t11,0 t10,0", BUTTER, 4),
  corn: shape("M-15,-24 Q-18,-62 0,-63 Q18,-62 15,-24Z", BUTTER) + line("M-12,-36 H12 M-13,-48 H13 M-5,-59 V-24 M5,-59 V-24", ORANGE, 2.5) + shape("M0,-1 Q-28,-8 -25,-42 Q-6,-30 0,-1Z M0,-1 Q28,-8 25,-42 Q6,-30 0,-1Z", OLIVE),
  taco: shape("M-32,-10 Q-34,-26 -24,-30 Q-22,-44 -10,-42 Q0,-52 11,-43 Q24,-44 25,-30 Q35,-24 32,-10Z", OLIVE) + circle(-12, -36, 6, RED, 'stroke-width="2.5"') + circle(12, -36, 6, RED, 'stroke-width="2.5"') + shape("M-34,-1 Q-34,-34 0,-34 Q34,-34 34,-1Z", BUTTER) + line("M-18,-12 h1 M-2,-20 h1 M14,-11 h1", ORANGE, 5),
  cake: shape("M-29,-28 H29 V-1 H-29Z", TAN) + line("M-27,-13 H27", CREAM, 5) + shape("M-31,-29 Q-31,-41 0,-41 Q31,-41 31,-29 Q28,-18 21,-26 Q14,-16 7,-26 Q0,-16 -7,-26 Q-14,-16 -21,-26 Q-28,-18 -31,-29Z", CORAL) + box(-3, -54, 6, 14, TEAL, 1) + shape("M0,-66 Q7,-57 0,-54 Q-7,-57 0,-66Z", BUTTER, 'stroke-width="2.5"'),
  orange: circle(0, -26, 25, ORANGE) + line("M-13,-33 Q-11,-41 -4,-42", CREAM, 4) + shape("M0,-49 Q10,-64 23,-56 Q16,-45 0,-49Z", OLIVE),
  carrot: shape("M-3,-44 Q-24,-58 -13,-64 Q-4,-60 0,-46 Q-2,-66 8,-66 Q14,-58 3,-44 Q18,-56 20,-48 Q18,-40 0,-40Z", OLIVE) + shape("M-15,-40 Q0,-48 15,-40 Q13,-14 0,-1 Q-13,-14 -15,-40Z", ORANGE) + line("M-12,-32 H-3 M12,-26 H4 M-7,-17 H0", BROWN, 2.5),
  pretzel: tube("M-7,-6 C10,-22 30,-26 24,-44 C18,-58 2,-50 0,-38 C-2,-50 -18,-58 -24,-44 C-30,-26 -10,-22 7,-6", TAN, 8, 6) + line("M-22,-38 h.5 M22,-38 h.5 M-12,-24 h.5 M12,-24 h.5 M0,-15 h.5", WHITE, 4),
};
ITEMS.carrot = `<g transform="rotate(-20) translate(0,42) scale(1.4)">${SNACKS.carrot}</g>`;      // some treats are also objects to choose
const snackArt = name => inked(SNACKS[name] || emoji(name, 50, -26), 3);

/* ---------- Obstacles (standing on the ground at 0,0) ----------
   "half" is how far each one reaches to the left and right. */

const fur = (x, y, r) => circle(x, y, r, BROWN) + circle(x, y, r * .45, TAN, FLAT);      // bear ears

const OBSTACLES = {
  campfire: { half: 46, art: () => `
    <g class="flames"><g class="flicker">
      ${shape("M0,-8 C-46,-14 -36,-52 -18,-66 C-20,-50 -10,-50 -4,-94 C20,-76 14,-56 22,-60 C44,-40 38,-12 0,-8Z", RED)}
      ${shape("M0,-8 C-32,-12 -26,-38 -12,-48 C-10,-38 -3,-42 1,-66 C20,-48 28,-14 0,-8Z", ORANGE, FLAT)}
      ${shape("M0,-8 C-18,-10 -14,-26 -6,-32 C-4,-26 0,-28 2,-40 C14,-28 16,-11 0,-8Z", BUTTER, FLAT)}
    </g></g>
    ${tube("M-36,-7 L36,-15", BROWN, 11, 6)}${tube("M-36,-15 L36,-7", TAN, 11, 6)}` },

  gap: { half: 54, art: () => `
    ${shape("M-54,-4 H54 L44,28 L53,58 L43,95 L52,135 V2000 H-52 V135 L-43,95 L-53,58 L-44,28Z", NAVY, FLAT)}
    ${shape("M-53,58 L-20,72 L4,60 L30,74 L53,58 L43,95 L52,135 V2000 H-52 V135 L-43,95Z", "#1d2a38", FLAT)}
    ${line("M-54,0 L-44,28 L-53,58 L-43,95 L-52,135 V2000 M54,0 L44,28 L53,58 L43,95 L52,135 V2000", INK, 5)}` },

  gate: { half: 64, art: () => `
    <g transform="translate(-54,0)"><g class="doorL">${[2, 20, 38].map(x => shape(`M${x},-1 V-104 L${x + 7},-114 L${x + 14},-104 V-1Z`, WHITE)).join("")}${box(0, -94, 54, 11, TEAL)}${box(0, -30, 54, 11, TEAL)}</g></g>
    <g transform="translate(54,0)"><g class="doorR">${[-16, -34, -52].map(x => shape(`M${x},-1 V-104 L${x + 7},-114 L${x + 14},-104 V-1Z`, WHITE)).join("")}${box(-54, -94, 54, 11, TEAL)}${box(-54, -30, 54, 11, TEAL)}</g></g>
    ${[-60, 60].map(x => box(x - 9, -124, 18, 123, CORAL, 3) + circle(x, -131, 11, BUTTER)).join("")}
    <g class="lock">${tube("M-12,-62 V-75 Q-12,-88 0,-88 Q12,-88 12,-75 V-62", BLUE, 5, 6)}${box(-22, -64, 44, 38, ORANGE, 7)}${shape("M-4,-46 L-6,-34 H6 L4,-46Z", INK, FLAT)}${circle(0, -49, 6, INK, FLAT)}</g>` },

  cave: { half: 84, art: () => `
    ${shape("M-88,0 Q-90,-60 -64,-90 Q-52,-138 -8,-144 Q44,-156 62,-104 Q92,-70 88,0Z", BLUE)}
    ${line("M-74,-62 l7,-13 M58,-108 l9,11 M-22,-134 l14,-4 M76,-50 l4,14", INK, 3.5)}
    ${shape("M-68,0 Q-72,-118 0,-122 Q72,-118 68,0Z", BUTTER)}
    ${shape("M-56,-1 L-47,-32 L-38,-1Z M40,-1 L50,-36 L59,-1Z", TEAL) + shape("M-43,-1 L-35,-19 L-27,-1Z M29,-1 L37,-21 L45,-1Z", CORAL)}
    <g transform="translate(0,-114)" stroke-width="2.5">${shape("M-8,12 Q-30,2 -34,24 Q-26,19 -21,27 Q-14,21 -8,26Z M8,12 Q30,2 34,24 Q26,19 21,27 Q14,21 8,26Z", NAVY)}${shape("M-9,9 L-10,-1 L-2,5 H2 L10,-1 L9,9Z", NAVY)}${ellipse(0, 15, 12, 12, NAVY)}${circle(-4.5, 13, 3.6, WHITE, FLAT) + circle(4.5, 13, 3.6, WHITE, FLAT) + circle(-4, 14, 1.7, INK, FLAT) + circle(5, 14, 1.7, INK, FLAT)}${line("M-4,20 Q0,23 4,20", WHITE, 2)}</g>
    <g class="dark">${shape("M-68,0 Q-72,-118 0,-122 Q72,-118 68,0Z", "#1d2a38")}
      <g class="peek">${[[-30, -72], [26, -52], [-6, -34]].map(([x, y]) => `<g>${[-8, 8].map(d => circle(x + d, y, 6, CREAM, FLAT) + circle(x + d - 2, y, 2.6, INK, FLAT)).join("")}</g>`).join("")}</g></g>` },

  bear: { half: 76, art: () => `
    <g class="asleep">
      <g class="snooze">
        ${circle(75, -36, 9, TAN)}${ellipse(20, -40, 56, 40, BROWN)}${ellipse(62, -9, 16, 9, TAN)}
        ${fur(-60, -58, 10) + fur(-20, -62, 10)}
        ${circle(-40, -34, 31, BROWN)}${ellipse(-45, -23, 17, 12, BUTTER)}${ellipse(-46, -30, 6, 4, INK, FLAT)}
        ${line("M-62,-40 Q-56,-34 -51,-40 M-36,-40 Q-31,-34 -25,-40", INK, 3.5)}${ellipse(-45, -18, 4, 3, INK, FLAT)}
        ${ellipse(-20, -8, 17, 8, TAN)}
      </g>
      ${[0, .8, 1.6].map((s, i) => `<g transform="translate(${-46 - i * 3},-78)"><g class="zzz" style="animation-delay:-${s}s">${line("M-6,-7 H6 L-6,7 H6", INK, 4.5)}</g></g>`).join("")}
    </g>
    <g class="awake" visibility="hidden">
      <g transform="translate(34,-66)"><g class="waving">${tube("M0,0 L24,-30", BROWN, 15, 7)}</g></g>
      ${tube("M-34,-62 L-46,-34", BROWN, 15, 7)}
      ${ellipse(0, -44, 41, 43, BROWN)}${ellipse(0, -38, 25, 28, BUTTER)}
      ${ellipse(-24, -9, 18, 10, TAN) + ellipse(24, -9, 18, 10, TAN)}
      ${fur(-25, -126, 12) + fur(25, -126, 12)}
      ${circle(0, -102, 34, BROWN)}${ellipse(0, -90, 18, 13, BUTTER)}${ellipse(0, -97, 6.5, 4.5, INK, FLAT)}
      ${[-13, 13].map(x => circle(x, -111, 7, WHITE, 'stroke-width="2.5"') + circle(x - 2, -110, 3.5, INK, FLAT)).join("")}
      ${line("M-8,-88 Q0,-80 8,-88", INK, 3)}
    </g>` },

  snowman: { half: 48, art: () => `
    <g class="puddle" transform="scale(0)">${shape("M-52,2 Q-54,-9 -34,-9 Q-20,-15 2,-11 Q26,-15 36,-8 Q56,-7 50,3 Q30,10 0,7 Q-36,10 -52,2Z", "#a9cfd8")}${line("M-26,-3 H-10 M12,-1 H24", WHITE, 3)}</g>
    <g class="snow">
      ${line("M-30,-66 L-54,-86 M-46,-79 L-57,-76 M30,-66 L54,-84 M46,-78 L56,-73", INK, 5)}
      ${circle(0, -34, 37, WHITE)}${circle(0, -88, 27, WHITE)}
      ${circle(0, -48, 3.5, INK, FLAT) + circle(0, -34, 3.5, INK, FLAT) + circle(0, -20, 3.5, INK, FLAT)}
      ${shape("M-25,-73 Q0,-58 25,-73 L27,-63 Q0,-47 -27,-63Z", TEAL)}${shape("M10,-59 L22,-62 L27,-38 L14,-36Z", TEAL)}
      ${circle(-10, -95, 3.8, INK, FLAT) + circle(8, -95, 3.8, INK, FLAT)}${shape("M-2,-91 L-25,-84 L-2,-81Z", ORANGE)}${line("M2,-77 Q9,-75 13,-81", INK, 3)}
    </g>
    <g class="hat">${box(-19, -143, 38, 33, NAVY, 4)}${box(-19, -122, 38, 9, RED)}${box(-31, -114, 62, 9, NAVY, 4)}</g>` },

  rain: { half: 58, art: () => `
    <g class="rainbow" opacity="0">${[[74, RED], [62, ORANGE], [50, BUTTER], [38, TEAL], [26, BLUE]].map(([r, c]) => shape(`M${-r},0 A${r},${r} 0 0 1 ${r},0Z`, c)).join("") + shape("M-14,0 A14,14 0 0 1 14,0Z", CREAM)}</g>
    <g class="storm">
      ${shape("M-50,2 Q-52,-6 -30,-6 Q0,-11 30,-6 Q52,-6 50,2 Q30,8 0,6 Q-30,8 -50,2Z", WATER)}
      ${[[-42, 0], [-22, .35], [-2, .15], [18, .5], [38, .25], [-32, .6], [8, .7], [28, .8]].map(([x, s]) => `<g transform="translate(${x},-92)"><g class="raindrop" style="animation-delay:-${s}s">${shape("M0,-10 Q7,1 0,5 Q-7,1 0,-10Z", WATER, 'stroke-width="2.5"')}</g></g>`).join("")}
      ${shape("M-52,-94 Q-74,-98 -66,-116 Q-58,-130 -42,-126 Q-36,-150 -8,-148 Q12,-158 28,-140 Q48,-144 52,-124 Q72,-120 66,-102 Q60,-92 44,-94Z", BLUE)}
      ${circle(-15, -119, 3.8, INK, FLAT) + circle(13, -119, 3.8, INK, FLAT)}${line("M-24,-131 L-11,-127 M22,-131 L9,-127 M-9,-105 Q-1,-112 7,-105", INK, 3.5)}
    </g>` },

  dog: { half: 56, art: () => `
    <g class="pup">
      <g transform="translate(36,-24)"><g class="tail">${tube("M0,0 Q22,-8 20,-32", TAN, 11, 7)}</g></g>
      ${ellipse(8, -34, 37, 35, TAN)}${ellipse(-4, -30, 20, 26, CREAM, FLAT)}
      ${ellipse(-22, -7, 17, 8, CREAM) + ellipse(24, -7, 19, 8, CREAM)}
      ${shape("M-34,-62 Q-8,-46 20,-60 L22,-51 Q-8,-36 -34,-53Z", RED)}${circle(-10, -43, 6, BUTTER, 'stroke-width="2.5"')}
      ${ellipse(-10, -86, 35, 31, TAN)}${ellipse(3, -95, 13, 14, BROWN, FLAT)}
      ${shape("M-38,-106 Q-60,-112 -58,-84 Q-55,-62 -42,-68 Q-34,-82 -34,-100Z", BROWN)}${shape("M16,-108 Q40,-114 40,-86 Q38,-62 24,-68 Q15,-82 14,-102Z", BROWN)}
      ${ellipse(-14, -74, 19, 14, CREAM)}${ellipse(-15, -83, 8, 5.5, INK, FLAT)}
      ${circle(-25, -96, 6.5, WHITE, 'stroke-width="2.5"') + circle(1, -96, 6.5, WHITE, 'stroke-width="2.5"') + circle(-27, -95, 3.4, INK, FLAT) + circle(-1, -95, 3.4, INK, FLAT)}
      <g class="hungry">${line("M-22,-68 Q-15,-73 -8,-68", INK, 3)}${shape("M-18,-69 Q-19,-55 -13,-56 Q-9,-57 -11,-70Z", CORAL, 'stroke-width="2.5"')}</g>
      <g class="fed" visibility="hidden"><g transform="translate(-15,-67) scale(.62)">${inkedBone}</g></g>
    </g>` },

  river: { half: 62, art: () => `
    ${shape("M-62,-2 H62 L54,30 L63,62 L52,100 L60,140 V2000 H-60 V140 L-52,100 L-63,62 L-54,30Z", WATER, FLAT)}
    <g class="ripple">${[[-30, 34], [18, 48], [-22, 76], [26, 100], [-26, 128], [14, 152], [-20, 184], [22, 212], [-16, 244], [18, 276]].map(([x, y]) => line(`M${x - 13},${y} q6.5,-8 13,0 q6.5,8 13,0`, WHITE, 3.5)).join("")}</g>
    ${line("M-62,0 L-54,30 L-63,62 L-52,100 L-60,140 V2000 M62,0 L54,30 L63,62 L52,100 L60,140 V2000", INK, 5)}
    ${line("M-60,5 q10,-9 20,0 q10,9 20,0 q10,-9 20,0 q10,9 20,0 q10,-9 20,0 q10,9 20,0", INK, 3.5)}` },

  wall: { half: 50, art: () => [[-46, -34, RED, "star"], [-15, -34, BUTTER, "dot"], [16, -34, TEAL, "star"], [-46, -68, BLUE, "dot"], [-15, -68, CORAL, "star"], [16, -68, ORANGE, "dot"]].map(([x, y, color, mark]) =>
    box(x, y, 31, 34, color, 4) + (mark === "star" ? star(x + 15.5, y + 17, 9, CREAM, 'stroke-width="2.5"') : circle(x + 15.5, y + 17, 7, CREAM, 'stroke-width="2.5"'))).join("") },

  baby: { half: 42, art: () => `
    <g class="kid">
      ${ellipse(-19, -7, 14, 8, BLUE) + ellipse(19, -7, 14, 8, BLUE)}
      ${shape("M-36,-26 Q-38,-84 0,-86 Q38,-84 36,-26 Q36,-8 0,-8 Q-36,-8 -36,-26Z", BLUE)}
      ${shape("M-37,-32 Q0,-20 37,-32 Q38,-7 0,-7 Q-38,-7 -37,-32Z", WHITE)}${circle(0, -18, 4.5, BUTTER, 'stroke-width="2.5"')}
      ${line("M0,-86 Q-10,-104 4,-104 Q14,-100 5,-94", INK, 4)}
      <g class="sad">${line("M-22,-66 Q-15,-60 -8,-64 M8,-64 Q15,-60 22,-66", INK, 3.5)}${shape("M-13,-38 Q-14,-54 0,-54 Q14,-54 13,-38 Q0,-44 -13,-38Z", INK, FLAT)}${ellipse(0, -43, 6, 3.5, CORAL, FLAT)}
        ${[[-27, 0], [27, .4], [-30, .55], [30, .15]].map(([x, s]) => `<g transform="translate(${x},-58)"><g class="tear" style="animation-delay:-${s}s">${shape("M0,-8 Q7,2 0,6 Q-7,2 0,-8Z", WATER, 'stroke-width="2.5"')}</g></g>`).join("")}</g>
      <g class="glad" visibility="hidden">${circle(-14, -62, 4.5, INK, FLAT) + circle(14, -62, 4.5, INK, FLAT)}${shape("M-12,-51 H12 Q11,-36 0,-36 Q-11,-36 -12,-51Z", INK, FLAT)}${ellipse(0, -40, 6, 3.5, CORAL, FLAT)}${ellipse(-25, -51, 5, 3.5, CORAL, FLAT) + ellipse(25, -51, 5, 3.5, CORAL, FLAT)}</g>
    </g>` },

  bee: { half: 54, art: () => `
    <g class="flyer"><g transform="translate(0,-58)"><g class="hover">
      <g class="buzzing">${ellipse(8, -38, 15, 24, WHITE, 'transform="rotate(-14 8 -20)"')}${ellipse(24, -34, 13, 20, WHITE, 'transform="rotate(16 20 -20)"')}</g>
      ${shape("M44,-4 L60,2 L44,10Z", INK)}${ellipse(4, 2, 44, 31, BUTTER)}
      ${shape("M4,-28 Q16,2 4,32 L18,31 Q30,2 18,-28Z M28,-24 Q36,2 28,28 L38,22 Q46,2 38,-18Z", INK, FLAT)}
      ${line("M-24,-24 Q-30,-44 -40,-42 M-14,-28 Q-14,-46 -24,-50", INK, 3.5)}${circle(-41, -42, 4, INK, FLAT) + circle(-25, -51, 4, INK, FLAT)}
      ${circle(-28, -5, 6.5, WHITE, 'stroke-width="2.5"') + circle(-10, -5, 6.5, WHITE, 'stroke-width="2.5"') + circle(-30, -4, 3.2, INK, FLAT) + circle(-12, -4, 3.2, INK, FLAT)}
      <g class="sad">${line("M-38,-15 L-24,-10 M-2,-16 L-14,-10 M-26,14 Q-19,7 -12,14", INK, 3.5)}</g>
      <g class="glad" visibility="hidden">${line("M-28,9 Q-19,18 -10,9", INK, 3.5)}</g>
    </g></g></g>` },

  leaves: { half: 66, art: () => `
    <g class="pile">${shape("M-68,0 Q-62,-30 -38,-46 Q-22,-82 4,-80 Q28,-76 40,-46 Q62,-30 68,0Z", ORANGE)}
      ${[[-48, -12, 20, RED], [-28, -34, -40, BUTTER], [-24, -10, 60, OLIVE], [-6, -60, 10, RED], [-2, -28, -20, TAN], [18, -52, 50, BUTTER], [22, -16, -50, RED], [38, -34, 30, OLIVE], [50, -11, -10, BUTTER], [4, -8, 80, CORAL], [-16, -76, -60, OLIVE], [16, -80, 40, CORAL]].map(([x, y, a, c]) => `<g transform="translate(${x},${y}) rotate(${a})">${shape("M0,15 Q-17,2 0,-17 Q17,2 0,15Z", c, 'stroke-width="3"')}${line("M0,20 V-6", INK, 2.5)}</g>`).join("")}</g>` },

  pig: { half: 60, art: () => { const pink = "#f7a8a0", mud = "#7a4a2a"; return `
    <g class="kid">
      ${line("M46,-44 q16,-6 10,-15 q-9,-5 -7,7 q6,8 15,1", INK, 4)}
      ${[-30, -10, 18, 36].map(x => box(x - 7, -20, 14, 19, pink, 5)).join("")}
      ${ellipse(8, -40, 46, 31, pink)}
      ${shape("M-46,-76 L-48,-98 L-28,-86Z M-10,-86 L6,-98 L8,-76Z", CORAL)}${circle(-20, -60, 31, pink)}
      ${circle(-32, -68, 4, INK, FLAT) + circle(-8, -68, 4, INK, FLAT)}${ellipse(-21, -55, 14, 10, CORAL)}${ellipse(-26, -55, 2.6, 4, INK, FLAT) + ellipse(-16, -55, 2.6, 4, INK, FLAT)}
      <g class="sad">${line("M-28,-38 Q-21,-43 -14,-38", INK, 3)}</g><g class="glad" visibility="hidden">${line("M-30,-41 Q-21,-33 -12,-41", INK, 3)}</g>
      <g class="mud">${shape(`M-50,-70 Q-44,-90 -22,-90 Q0,-92 6,-78 Q0,-70 -4,-78 Q-10,-70 -16,-79 Q-24,-72 -30,-80 Q-38,-70 -42,-76 Q-46,-64 -50,-70Z M14,-68 Q42,-68 52,-44 Q52,-30 46,-40 Q40,-22 34,-38 Q26,-26 24,-44 Q14,-48 14,-68Z ${[-30, -10, 18, 36].map(x => `M${x - 9},-15 q4,-5 8,0 q5,5 10,0 V-1 H${x - 9}Z`).join(" ")}`, mud, 'stroke-width="3"')}${circle(-4, -46, 5, mud, FLAT) + circle(-43, -56, 4, mud, FLAT)}</g>
    </g>`; } },

  rock: { half: 60, art: () => `
    <g class="boulder">${shape("M-58,-8 Q-66,-44 -44,-70 Q-30,-104 8,-102 Q46,-100 54,-62 Q68,-30 56,-6 Q30,3 0,1 Q-40,3 -58,-8Z", "#b7ad9d")}
      ${shape("M-44,-66 Q-28,-98 6,-96 Q-10,-80 -22,-78 Q-36,-74 -44,-66Z", "#d8cfbf", FLAT)}
      ${line("M-10,-50 l10,12 l-6,14 M30,-76 l10,10 M-42,-28 l10,8 M28,-26 l12,-6", INK, 3.5)}</g>` },

  robot: { half: 50, art: () => `
    <g class="kid">
      ${box(-26, -14, 18, 13, NAVY, 4) + box(8, -14, 18, 13, NAVY, 4)}
      ${tube("M-34,-48 Q-48,-40 -44,-24", BLUE, 8, 7) + tube("M34,-48 Q48,-40 44,-24", BLUE, 8, 7)}
      ${box(-33, -60, 66, 48, CORAL, 8)}${box(-12, -50, 24, 28, NAVY, 4)}
      ${tube("M0,-114 V-124", BLUE, 3, 5)}${circle(0, -128, 7, RED)}
      ${box(-37, -114, 74, 52, BLUE, 12)}${box(-28, -106, 56, 35, NAVY, 8)}
      <g class="sad">${line("M-19,-93 H-7 M7,-93 H19 M-8,-79 Q0,-84 8,-79", "#8fa3b5", 3.5)}</g>
      <g class="glad" visibility="hidden">${circle(0, -128, 7, BUTTER)}${box(-28, -106, 56, 35, "#bdeadd", 8)}${circle(-13, -93, 5, INK, FLAT) + circle(13, -93, 5, INK, FLAT)}${line("M-9,-82 Q0,-74 9,-82", INK, 3.5)}${shape("M3,-48 L-7,-34 H-1 L-3,-25 L7,-38 H1Z", BUTTER, 'stroke-width="2"')}</g>
    </g>` },

  vines: { half: 52, art: () => [[-34, "v1", OLIVE], [2, "v2", TEAL], [36, "v3", OLIVE]].map(([x, name, c]) => `<g transform="translate(${x},0)"><g class="${name}">
      ${tube("M0,0 C-26,-22 24,-42 0,-66 C-22,-88 18,-100 4,-124 Q-4,-136 -12,-126", c, 9, 7)}
      ${[[-14, -18, -60], [14, -36, 50], [-14, -76, -50], [14, -98, 60], [10, -10, 70]].map(([a, b, r]) => `<g transform="translate(${a},${b}) rotate(${r})">${shape("M0,10 Q-15,-2 0,-19 Q15,-2 0,10Z", MINT, 'stroke-width="3"')}</g>`).join("")}</g></g>`).join("") + shape("M-52,0 q6,-14 13,-2 q6,-16 14,0 q8,-15 15,0 q7,-14 14,0 q8,-15 15,0 q7,-14 14,0 q8,-14 15,2Z", OLIVE) },

  car: { half: 72, art: () => `
    <g class="auto" transform="rotate(-9 38 -14)">
      ${shape("M-40,-48 L-26,-82 Q-24,-86 -18,-86 H20 Q26,-86 30,-80 L46,-48Z", CORAL)}
      ${shape("M-29,-50 L-19,-76 H-2 V-50Z M6,-50 V-76 H20 L34,-50Z", WHITE)}
      ${shape("M-68,-18 V-38 Q-68,-50 -54,-50 H48 Q68,-48 70,-32 V-18 Q70,-14 64,-14 H-62 Q-68,-14 -68,-18Z", RED)}
      ${circle(62, -34, 6, BUTTER)}${box(-72, -26, 14, 9, CREAM, 3)}${line("M2,-46 V-20 M-14,-38 H-6", INK, 3)}
      ${shape("M-57,-13 A19,19 0 0 1 -19,-13Z", CREAM)}${line("M-38,-15 V-22", INK, 5)}
      <g transform="translate(38,-15)"><g class="tire">${circle(0, 0, 15, NAVY) + circle(0, 0, 7, CREAM) + line("M0,-6 V6", INK, 2.5)}</g></g>
      <g class="fixed" visibility="hidden" transform="translate(-38,-15)"><g class="tire">${circle(0, 0, 15, NAVY) + circle(0, 0, 7, CREAM) + line("M0,-6 V6", INK, 2.5)}</g></g>
    </g>` },

  elephant: { half: 72, art: () => `
    <g class="kid">
      ${line("M62,-54 Q76,-44 70,-26", INK, 5)}
      ${[-12, 40].map(x => box(x - 12, -30, 24, 29, BLUE, 6)).join("")}${ellipse(20, -50, 46, 36, BLUE)}
      ${circle(-20, -78, 34, BLUE)}${ellipse(10, -80, 22, 29, "#A5C6D6")}
      ${tube("M-46,-74 Q-62,-60 -54,-42 Q-50,-32 -62,-26", BLUE, 15, 7)}
      <g class="sad">${line("M-38,-90 Q-31,-85 -25,-90 M-16,-92 Q-10,-87 -4,-92", INK, 3.5)}${circle(-63, -26, 8, RED, 'stroke-width="3"')}
        ${[[0, -4], [.35, 8], [.7, 2]].map(([s, y]) => `<g transform="translate(-72,${-24 + y})"><g class="achoo" style="animation-delay:-${s}s">${circle(0, 0, 4.5, MINT, 'stroke-width="2.5"')}</g></g>`).join("")}</g>
      <g class="glad" visibility="hidden">${circle(-31, -88, 4.5, INK, FLAT) + circle(-10, -90, 4.5, INK, FLAT)}${line("M-32,-62 Q-22,-52 -12,-62", INK, 3.5)}</g>
    </g>` },

  monkey: { half: 52, art: () => `
    <g class="kid">
      ${tube("M34,-20 Q66,-20 60,-52 Q54,-72 42,-60", BROWN, 7, 7)}
      ${ellipse(-20, -7, 18, 8, TAN) + ellipse(22, -7, 18, 8, TAN)}${ellipse(2, -34, 33, 32, BROWN)}${ellipse(-2, -30, 20, 22, TAN, FLAT)}
      ${circle(-40, -88, 12, TAN) + circle(36, -88, 12, TAN)}${circle(-2, -88, 34, BROWN)}
      ${shape("M-2,-100 Q-14,-116 -24,-102 Q-34,-88 -24,-78 Q-30,-58 -4,-57 Q24,-58 19,-78 Q30,-88 20,-102 Q10,-116 -2,-100Z", "#f0c18c", FLAT)}
      ${circle(-14, -91, 4.5, INK, FLAT) + circle(9, -91, 4.5, INK, FLAT)}${line("M-6,-79 h2 M0,-79 h2", INK, 3)}
      <g class="sad">${line("M-21,-103 L-11,-107 M16,-103 L6,-107 M-12,-65 Q-3,-73 7,-65", INK, 3.5)}${tube("M-30,-46 Q-28,-28 -10,-30 M32,-46 Q30,-28 12,-30", BROWN, 8, 6)}</g>
      <g class="glad" visibility="hidden">${shape("M-16,-73 H12 Q10,-60 -2,-60 Q-14,-60 -16,-73Z", INK, FLAT)}${tube("M-28,-46 Q-52,-52 -50,-72 M32,-46 Q54,-52 52,-72", BROWN, 8, 6)}</g>
    </g>` },

  bunny: { half: 48, art: () => `
    <g class="kid">
      ${circle(36, -22, 12, WHITE)}${ellipse(-16, -7, 20, 8, WHITE) + ellipse(20, -7, 20, 8, WHITE)}
      ${ellipse(2, -34, 34, 30, "#d8cfbf")}${ellipse(-4, -30, 19, 21, WHITE, FLAT)}
      ${ellipse(-22, -122, 11, 32, "#d8cfbf", 'transform="rotate(-8 -22 -122)"') + ellipse(-22, -120, 5, 22, "#f7a8a0", 'stroke="none" transform="rotate(-8 -22 -120)"')}
      ${ellipse(12, -122, 11, 32, "#d8cfbf", 'transform="rotate(12 12 -122)"') + ellipse(12, -120, 5, 22, "#f7a8a0", 'stroke="none" transform="rotate(12 12 -120)"')}
      ${ellipse(-5, -80, 34, 29, "#d8cfbf")}${ellipse(-10, -68, 17, 11, WHITE, FLAT)}
      ${circle(-24, -86, 5, INK, FLAT) + circle(5, -86, 5, INK, FLAT)}${shape("M-15,-77 H-5 L-10,-71Z", CORAL, 'stroke-width="2.5"')}
      <g class="sad">${line("M-32,-97 L-22,-101 M13,-97 L3,-101 M-17,-61 Q-10,-67 -3,-61", INK, 3.5)}</g>
      <g class="glad" visibility="hidden">${line("M-10,-71 V-66 M-21,-68 Q-15,-59 -10,-66 Q-4,-59 2,-68", INK, 3.5)}${box(-14, -63, 8, 8, WHITE, 2, 'stroke-width="2.5"')}</g>
    </g>` },

  mamaduck: { half: 58, art: () => `
    <g class="kid">
      ${tube("M-10,-10 V-2 H-22 M16,-10 V-2 H4", ORANGE, 5, 6)}
      ${shape("M-40,-44 Q-34,-60 -10,-54 Q22,-46 40,-56 L60,-74 Q68,-6 14,-8 Q-38,-8 -40,-44Z", WHITE)}${shape("M-4,-40 Q20,-48 38,-38 Q28,-18 8,-22 Q-4,-26 -4,-40Z", "#e4dccb")}
      ${shape("M-38,-46 V-92 H2 V-50Z", WHITE, FLAT)}${line("M-39,-46 V-90 M3,-54 V-88", INK, 3.5)}${circle(-18, -98, 27, WHITE)}
      ${shape("M-42,-104 L-68,-96 Q-70,-86 -42,-86Z", ORANGE)}
      ${shape("M-46,-108 Q-46,-134 -16,-134 Q14,-132 14,-96 Q14,-84 6,-74 Q4,-104 -46,-108Z", CORAL)}${[[-24, -122], [-4, -112], [5, -94]].map(([x, y]) => circle(x, y, 3.5, WHITE, FLAT)).join("")}${tube("M-34,-62 Q-16,-56 4,-66", CORAL, 6, 6)}
      <g class="sad">${circle(-25, -98, 5, INK, FLAT)}${line("M-34,-107 L-24,-110", INK, 3.5)}${[0, .4].map((s, i) => `<g transform="translate(${-20 + i * 8},-88)"><g class="tear" style="animation-delay:-${s}s">${shape("M0,-8 Q7,2 0,6 Q-7,2 0,-8Z", WATER, 'stroke-width="2.5"')}</g></g>`).join("")}</g>
      <g class="glad" visibility="hidden">${line("M-32,-96 Q-25,-105 -18,-96", INK, 4)}${ellipse(-14, -86, 5, 3.5, CORAL, FLAT)}</g>
    </g>` },

  lion: { half: 62, art: () => `
    <g class="kid">
      ${tube("M44,-22 Q70,-24 62,-54", BUTTER, 6, 7)}${circle(62, -58, 9, BROWN)}
      ${ellipse(14, -28, 42, 27, BUTTER)}${ellipse(-22, -8, 20, 9, BUTTER) + ellipse(24, -8, 20, 9, BUTTER)}
      ${Array.from({ length: 12 }, (_, i) => circle(-12 + 40 * Math.cos(i * Math.PI / 6), -72 + 38 * Math.sin(i * Math.PI / 6), 14, BROWN)).join("")}${circle(-12, -72, 40, BROWN, FLAT)}
      ${circle(-36, -98, 9, BUTTER) + circle(12, -98, 9, BUTTER)}${circle(-12, -72, 31, BUTTER)}${ellipse(-15, -59, 15, 11, CREAM, FLAT)}${shape("M-22,-70 H-8 L-15,-62Z", INK, FLAT)}
      <g class="sad">${circle(-27, -78, 5.5, WHITE, 'stroke-width="2.5"') + circle(1, -78, 5.5, WHITE, 'stroke-width="2.5"')}${circle(-27, -76, 3, INK, FLAT) + circle(1, -76, 3, INK, FLAT)}${shape("M-35,-79 Q-27,-90 -19,-79Z M-7,-79 Q1,-90 9,-79Z", BUTTER, 'stroke-width="3"')}${ellipse(-15, -52, 7, 8, INK, FLAT)}</g>
      <g class="glad" visibility="hidden">${line("M-34,-79 Q-27,-72 -20,-79 M-6,-79 Q1,-72 8,-79 M-24,-58 Q-19,-53 -15,-60 Q-11,-53 -6,-58", INK, 3.5)}
        ${[[34, -112, 11], [50, -132, 15]].map(([x, y, s]) => line(`M${x},${y} h${s} l${-s},${s} h${s}`, INK, 4)).join("")}</g>
    </g>` },

  penguin: { half: 46, art: () => `
    <g class="kid shiver">
      ${shape("M-38,-14 Q-48,-118 0,-122 Q48,-118 38,-14 Q0,0 -38,-14Z", NAVY)}
      ${shape("M-27,-16 Q-34,-66 -20,-80 Q-32,-104 -14,-104 Q-3,-104 0,-94 Q3,-104 14,-104 Q32,-104 20,-80 Q34,-66 27,-16 Q0,-7 -27,-16Z", WHITE, FLAT)}
      ${circle(-13, -88, 4.8, INK, FLAT) + circle(13, -88, 4.8, INK, FLAT)}${shape("M-9,-79 H9 L0,-68Z", ORANGE)}
      <g class="sad">${ellipse(-17, -6, 16, 8, ORANGE) + ellipse(17, -6, 16, 8, ORANGE)}${line("M-22,-98 L-10,-101 M22,-98 L10,-101 M-8,-58 l4,-4 l4,4 l4,-4 l4,4", INK, 3.5)}${tube("M-36,-66 Q-26,-46 -6,-44 M36,-66 Q26,-46 6,-44", NAVY, 9, 6)}${line("M-58,-84 q-6,-8 0,-16 q6,-8 0,-16 M58,-84 q-6,-8 0,-16 q6,-8 0,-16", BLUE, 4)}</g>
      <g class="glad" visibility="hidden">${[-17, 17].map(x => shape(`M${x - 10},-24 H${x + 10} V-12 Q${x + 18},2 ${x},2 Q${x - 18},2 ${x - 10},-12Z`, TEAL) + box(x - 12, -28, 24, 9, CORAL, 4)).join("")}${line("M-9,-60 Q0,-51 9,-60", INK, 3.5)}${tube("M-38,-66 Q-54,-62 -58,-80 M38,-66 Q54,-62 58,-80", NAVY, 9, 6)}</g>
    </g>` },

  /* ---------- Rescues: a friend is stuck! ----------
     "friend" is where they are stuck, and "front" is drawn over them. */
  tree: { half: 58, friend: [0, -74], art: () => `
    ${tube("M-2,0 Q6,-40 0,-120 M4,-70 Q26,-74 44,-92", BROWN, 22, 7)}
    ${shape("M-58,-110 Q-86,-128 -68,-154 Q-70,-184 -38,-184 Q-16,-210 12,-194 Q46,-204 56,-174 Q84,-160 70,-132 Q64,-108 40,-112 Q0,-98 -58,-110Z", OLIVE)}
    ${line("M-44,-150 q8,-9 16,0 M8,-172 q8,-9 16,0 M34,-138 q8,-9 16,0", INK, 3)}
    ${[[-52, -128], [48, -160], [-20, -180]].map(([x, y]) => circle(x, y, 8, RED)).join("")}`,
    front: () => shape("M-52,-72 Q-58,-88 -42,-86 Q-34,-94 -24,-84 Q-14,-90 -10,-80 Q0,-86 8,-80 Q16,-90 26,-83 Q38,-92 44,-84 Q58,-84 50,-70 Q0,-58 -52,-72Z", OLIVE) },

  mud: { half: 66, friend: [0, 26], art: () => `<g class="pool">${ellipse(0, 12, 66, 24, "#7a4a2a")}</g>`,
    front: () => `<g class="pool">${shape("M-66,12 Q-52,2 -40,10 Q-26,0 -12,9 Q2,0 16,9 Q30,0 42,10 Q54,2 66,12 Q64,38 0,38 Q-64,38 -66,12Z", "#7a4a2a")}${line("M-34,22 q8,-6 16,0 M12,26 q8,-6 16,0", "#a87a50", 3)}</g>
      <g class="bubbling">${circle(-48, 4, 5, "#a87a50") + circle(50, 2, 6, "#a87a50")}</g>` },

  ice: { half: 60, friend: [0, -6], art: () => `<g class="puddle" transform="scale(0)">${shape("M-60,2 Q-62,-8 -38,-8 Q-20,-14 2,-10 Q26,-14 40,-7 Q64,-6 58,3 Q34,10 0,7 Q-40,10 -60,2Z", "#a9cfd8")}</g>`,
    front: () => `<g class="block">${shape("M-56,0 V-112 Q-54,-126 -40,-126 H42 Q56,-126 57,-112 V0Z", "#bfe6ee", 'fill-opacity=".62"')}${shape("M-56,-104 Q-44,-92 -36,-104 Q-26,-88 -16,-104 Q-6,-94 4,-106 Q16,-88 26,-104 Q38,-94 57,-104 V-112 Q56,-126 42,-126 H-40 Q-54,-126 -56,-112Z", WHITE)}${line("M-42,-84 V-40 M-30,-84 V-64 M42,-34 V-14", WHITE, 5)}</g>` },

  cage: { half: 66, friend: [0, -8], art: () => `
    ${box(-58, -122, 116, 114, "#F3E0AE", 4, 'fill-opacity=".5"')}${box(-66, -12, 132, 13, BROWN, 4)}`,
    front: () => `<g class="bars">${[-48, -24, 0, 24, 48].map(x => tube(`M${x},-118 V-13`, BLUE, 5, 6)).join("")}</g>
    ${box(-66, -134, 132, 18, BROWN, 5)}${tube("M-12,-136 Q-12,-154 0,-154 Q12,-154 12,-136", BUTTER, 5, 6)}
    <g transform="translate(37,16) scale(.9)"><g class="lock">${tube("M-10,-56 V-66 Q-10,-78 0,-78 Q10,-78 10,-66 V-56", TEAL, 5, 6)}${box(-19, -58, 38, 33, ORANGE, 7)}${shape("M-3.5,-42 L-5,-32 H5 L3.5,-42Z", INK, FLAT)}${circle(0, -45, 5.5, INK, FLAT)}</g></g>` },

  mountain: { half: 78, art: () => `
    ${shape("M-80,0 L-26,-78 Q-20,-86 -14,-78 L-4,-66 L10,-92 Q18,-102 26,-92 L80,0Z", BLUE)}
    ${shape("M-40,-58 L-26,-78 Q-20,-86 -14,-78 L-2,-62 L-10,-54 L-18,-62 L-26,-50 L-32,-58Z M-2,-68 L10,-92 Q18,-102 26,-92 L46,-58 L36,-62 L28,-50 L18,-62 L8,-52Z", WHITE)}
    ${line("M-46,-22 l8,-10 M-14,-20 l8,-12 M34,-24 l7,12", INK, 3.5)}` },
};
/* Some places have their own way of drawing it (kingdomplay.js) */
const obstacleInfo = (name, place) => {
  const found = OBSTACLES[name] && { ...OBSTACLES[name], ...(PLACES[place]?.props && PROPS[name]) };
  return { half: found ? found.half : 55, tall: found?.tall, friend: found?.friend, art: () => inked(found ? found.art() : emoji(name, 105, -54), 3.5), front: () => found?.front ? inked(found.front(), 3.5) : "" };
};

/* A sign on the path: the treat is this way! */
const signArt = snack => inked(tube("M0,0 V-40", TAN, 8, 7) + shape("M-42,-84 H12 L34,-60 L12,-36 H-42Z", CREAM), 3.5) + `<g transform="translate(-13,-42) scale(.58)">${snackArt(snack)}</g>`;

/* ---------- Backgrounds (the colors of each place are in theme.js) ---------- */

/* Scenery has soft outlines in its own color, so the characters and objects stand out in front of it */
const softly = color => `stroke="${deeper(color)}"`;
const mesa = (x, w, h, color) => shape(`M${x - w},8 L${x - w * .78},${-h * .45} L${x - w * .56},${-h * .5} L${x - w * .5},${-h} H${x + w * .42} L${x + w * .5},${-h * .62} L${x + w * .76},${-h * .55} L${x + w},8Z`, color, softly(color));
const swell = (y, color) => { let d = `M-1500,${y}`; for (let x = -1500; x < 1900; x += 50) d += ` q12.5,-7 25,0 t25,0`; return shape(d + " V20 H-1500Z", color, softly(color)); };

/* What stands behind the path: the hills, and then whatever the place has in front of them (places.js) */
const sceneryArt = (p, from, to) => hillsArt(p, from, to) + landmarksOf(p, from, to);
function hillsArt(p, from, to) {
  let art = "";
  if (p.shape === "tent") return "";
  const row = (start, draw) => { for (let x = start; x < to; x += 300) if (x > from) art += draw(x); };
  if (p.shape === "sea") return swell(-62, p.far) + swell(-34, p.near);
  if (p.shape === "mesas") { row(-900, x => mesa(x + 20, 120, 92, p.far)); row(-750, x => mesa(x, 105, 52, p.near)); return art; }
  row(-900, x => ellipse(x, 20, 180, 100, p.far, softly(p.far)));
  row(-750, x => ellipse(x, 20, 140, 60, p.near, softly(p.near)));
  return art;
}

/* A crooked room: panels along the wall, and a floor of tiles that get bigger as they come closer */
function roomArt(p, from, to) {
  let art = "";
  for (let i = 0, x = from; x < to; i++, x += 34) art += shape(`M${x},4 L${x + 9 * Math.sin(i * 2.1)},-50 L${x + 34 + 9 * Math.sin((i + 1) * 2.1)},-50 L${x + 34},4Z`, i % 2 ? p.far : p.near, softly(p.near));
  for (let i = 0, x = from; x < to; i++, x += 120) art += shape(`M${x - 2},${-50 + 5 * Math.sin(i * 1.9)} L${x + 122},${-50 + 5 * Math.sin((i + 1) * 1.9)} v-9 L${x - 2},${-59 + 5 * Math.sin(i * 1.9)}Z`, p.near, softly(p.near));
  art += box(-1500, 0, 3400, 2000, p.ground, 0, softly(p.ground));
  const rows = [0, 20, 46, 82, 130, 194, 280, 394, 546, 750], at = (k, y) => (180 + k * 46 * (y + 150) / 150).toFixed(0);
  for (let r = 0; r < rows.length - 1; r++) for (let k = -30; k < 30; k++) if ((r + k) % 2 && +at(k + 1, rows[r]) > from && +at(k, rows[r]) < to) art += shape(`M${at(k, rows[r])},${rows[r]} L${at(k + 1, rows[r])},${rows[r]} L${at(k + 1, rows[r + 1])},${rows[r + 1]} L${at(k, rows[r + 1])},${rows[r + 1]}Z`, p.tile, FLAT);
  return art;
}
/* A crooked window with the moon in it (or the sun, if the place has a "glass" color), some crooked pictures, and a striped curtain across the top */
function roomWalls(p) {
  const wood = p.near, hang = (x, y, turn, inside) => `<g transform="translate(${x},${y}) rotate(${turn})">${inside}</g>`;
  const lean = p.straight ? .25 : 1, window = shape("M-34,40 L-28,-44 Q2,-58 34,-40 L30,42Z", wood, softly(wood)) + shape("M-25,31 L-20,-37 Q2,-46 25,-33 L22,33Z", p.glass || "#5B6A8E", softly(wood)) + (p.glass ? circle(6, -8, 11, p.light, FLAT) : shape("M6,-22 A15,15 0 1 0 13,2 A12,12 0 1 1 6,-22Z", p.light, FLAT)) + line("M0,-46 L-1,34 M-23,-2 L24,0", wood, 5);
  const frame = (w, h) => shape(`M${-w},${h} L${-w + 4},${-h} L${w},${-h - 4} L${w - 3},${h + 3}Z`, wood, softly(wood)) + shape(`M${-w + 8},${h - 8} L${-w + 11},${-h + 7} L${w - 8},${-h + 4} L${w - 10},${h - 5}Z`, p.rays, softly(wood));
  let art = "";
  for (let x = -1080; x < 1300; x += 360) art += hang(x + 300, -205, 7 * lean, window) + (p.behind ? "" : hang(x + 62, -205, -9, frame(25, 31) + line("M-9,10 Q0,-26 9,10 M-13,10 H13", deeper(p.sky), 4))) + hang(x + 172, -255, 6 * lean, frame(19, 16) + circle(0, 0, 5, deeper(p.sky), FLAT));
  for (let i = 0, x = -1020; x < 1300; i++, x += 30) art += shape(`M${x},-2000 V${-322 + 12 * Math.sin(i * 1.7)} q15,22 30,0 V-2000Z`, p.curtain[i % 2], softly(p.curtain[i % 2]));
  return art;
}

function backgroundArt(name) {
  const p = PLACES[name] || PLACES.meadow;
  if (p.paint) return inked(PAINTED[p.paint](), 3);          // a painted scene (ruins.js)
  let art = box(-1500, -2000, 3400, 2100, p.sky, 0, FLAT);
  for (let a = 0; a < 180; a += 20) {                       // soft sunbeams
    const at = d => `${(180 - 2500 * Math.cos(d * Math.PI / 180)).toFixed(0)},${(-2500 * Math.sin(d * Math.PI / 180)).toFixed(0)}`;
    art += shape(`M180,0 L${at(a)} L${at(a + 10)}Z`, p.rays, FLAT);
  }
  if (p.shape === "room") return inked(art + roomWalls(p) + roomArt(p, -1000, 1300) + landmarksOf(p, -1000, 1300), 3.5);
  const glow = softly(p.light);
  if (p.shape === "tent") {                                 // little flags across the top
    for (let i = 0, x = -1020; x < 1300; i++, x += 30) { const y = -300 + 26 * Math.sin((x + 1020) % 180 / 180 * Math.PI); art += shape(`M${x},${y} h26 l-13,28Z`, ["#E3934A", "#6BA89C", "#F0C868", "#6FA3BE"][i % 4], softly("#c08a58")); }
  } else if (p.bigmoon) {
    art += circle(285, -205, 44, p.light, glow) + [[270, -220, 9], [300, -190, 7], [298, -224, 5]].map(([x, y, r]) => circle(x, y, r, deeper(p.light, .1), FLAT)).join("");
    for (const [x, y] of [[40, -165], [120, -235], [95, -290], [190, -270], [-90, -190], [-190, -150], [450, -180], [540, -240]]) art += star(x, y, 7, p.light, FLAT);
  } else if (p.moon) {
    art += p.space ? "" : shape("M306,-226 A27,27 0 1 0 322,-186 A22,22 0 1 1 306,-226Z", p.light, glow);
    for (const [x, y] of [[40, -165], [150, -215], [235, -168], [95, -262], [215, -290], [330, -300], [-90, -190], [-190, -150], [450, -180], [540, -140]]) art += star(x, y, 8, p.light, FLAT);
  } else {
    const cloud = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><g class="drift">${shape("M-34,12 Q-46,-8 -24,-10 Q-20,-30 2,-26 Q20,-34 26,-12 Q46,-10 36,12Z", WHITE, softly(p.sky))}</g></g>`;
    art += circle(300, -205, 26, p.light, glow) + cloud(60, -200, 1) + cloud(200, -285, .8) + cloud(-170, -160, 1.1) + cloud(520, -160, 1);
  }
  art += sceneryArt(p, -1000, 1300) + box(-1500, 0, 3400, 2000, p.ground, 0, softly(p.ground));
  for (let i = 0; i < 60; i++) {                            // little tufts
    const x = -700 + (i * 211) % 1800, y = 26 + (i * 67) % 330;
    if (Math.abs(x - 192) > 75 || y > 85) art += p.space ? (i % 3 ? "" : ellipse(x, y + 20, 17, 6, deeper(p.ground, .12), softly(p.ground))) : line(`M${x - 6},${y - 5} L${x - 2},${y} M${x + 6},${y - 5} L${x + 2},${y}`, deeper(p.ground, .24), 2.5);
  }
  return inked(art, 3.5);
}

/* ---------- Cards for the levels screens ---------- */

/* A little window onto a puzzle: its background and what's in the way */
/* A rescue shows the friend who needs help. */
function sceneCard(puzzle) {
  const level = partsOf(puzzle).find(part => obstacleInfo(part.obstacle).friend) || puzzle, info = obstacleInfo(level.obstacle, level.place);
  dressedFor = THEMES[levelOf(LEVELS.indexOf(puzzle))];
  const stuck = info.friend ? `<g transform="translate(${info.friend})">${characterArt(friendFor(LEVELS.indexOf(puzzle)), "peekL", "worried")}</g>` : "";
  dressedFor = null;
  const p = PLACES[level.place] || PLACES.meadow;
  if (p.paint) return `<svg class="view still" viewBox="${info.tall ? "-118 -212 236 236" : "-94 -156 188 188"}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(-192,0)">${backgroundArt(level.place)}</g>${info.art()}${stuck}${info.front()}</svg>`;
  return `<svg class="view" viewBox="${info.tall ? "-118 -212 236 236" : "-86 -146 172 172"}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inked(box(-300, -400, 600, 500, p.sky, 0, FLAT) + (p.shape === "room" || p.shape === "tent" || p.space ? "" : p.bigmoon ? circle(66, -150, 26, p.light, softly(p.light)) : p.moon ? shape("M54,-131 A13,13 0 1 0 64,-111 A11,11 0 1 1 54,-131Z", p.light, softly(p.light)) : circle(58, -118, 13, p.light, softly(p.light))) + (p.shape === "room" ? roomArt(p, -200, 200) : p.shape === "tent" ? "" : p.shape === "sea" ? hillsArt(p) : p.shape === "mesas" ? mesa(-50, 90, 66, p.far) + mesa(62, 78, 40, p.near) : ellipse(-60, 14, 110, 62, p.far, softly(p.far)) + ellipse(60, 14, 90, 42, p.near, softly(p.near))) + landmarksOf(p, -260, 260) + (p.shape === "room" ? "" : box(-300, 0, 600, 300, p.ground, 0, softly(p.ground))), 3.5)}<g transform="translate(0,${info.friend ? 6 : 0}) scale(${info.friend ? .8 : 1})">${info.art()}${stuck}${info.front()}</g></svg>`;
}
/* Or just a painted place, with nobody in it */
const coverCard = place => `<svg class="view still" viewBox="58 -262 268 268" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${backgroundArt(place)}</svg>`;
const starRow = (count, total) => `<span class="stars">${Array.from({ length: total }, (_, i) => picture(star(0, 0, 40, i < count ? BUTTER : "#d9ccb0", `stroke="${SLATE}" stroke-width="9" stroke-linejoin="round"`), "-48 -48 96 96")).join("")}</span>`;
const LOCK = `<span class="lockbadge">${picture(circle(0, 0, 66, BRAND.ocean, `stroke="${SLATE}" stroke-width="7"`) + inked(tube("M-17,-4 V-20 Q-17,-38 0,-38 Q17,-38 17,-20 V-4", CREAM, 7, 9) + box(-31, -8, 62, 50, BRAND.shortbread, 10) + shape("M-5,16 L-8,32 H8 L5,16Z", INK, FLAT) + circle(0, 12, 8, INK, FLAT), 6), "-71 -71 142 142")}</span>`;

/* ---------- Button symbols ---------- */

const SYMBOLS = {
  map:   picture([[12, 12, CORAL], [54, 12, BRAND.shortbread], [12, 54, BRAND.pistachio], [54, 54, BLUE]].map(([x, y, c]) => box(x, y, 34, 34, c, 9, `stroke="${SLATE}" stroke-width="7"`)).join(""), "0 0 100 100"),
  play:  picture(shape("M28,16 L84,50 L28,84Z", CREAM, `stroke="${SLATE}" stroke-width="8" stroke-linejoin="round"`), "0 0 100 100"),
  next:  picture(line("M14,50 H82 M56,24 L84,50 L56,76", SLATE, 26) + line("M14,50 H82 M56,24 L84,50 L56,76", CREAM, 12), "0 0 100 100"),
  back:  picture(line("M86,50 H18 M44,24 L16,50 L44,76", SLATE, 26) + line("M86,50 H18 M44,24 L16,50 L44,76", CREAM, 12), "0 0 100 100"),
  again: picture(line("M76,32 A33,33 0 1 0 83,56", SLATE, 24) + line("M76,32 A33,33 0 1 0 83,56", CREAM, 10) + shape("M90,10 V42 H58Z", CREAM, `stroke="${SLATE}" stroke-width="7" stroke-linejoin="round"`), "0 0 100 100"),
};
