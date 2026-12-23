/* ============================================================
   THE PICTURES.
   The curly character is an image file, always shown exactly as
   it is. The others are drawn in blob.js, mustache.js, and
   sunglasses.js. Everything else is drawn here from simple shapes
   (SVG) in the same style: thick black outlines and flat, warm colors.
   ============================================================ */

/* ---------- The characters ----------
   size  = the image's width and height
   edges = where the character starts and ends inside the image
           (left, top, right, bottom), so its feet touch the ground */

const CHARACTERS = {
  shaggy:     { file: "blob-shaggy.png",     size: [441, 462], edges: [14, 14, 427, 447] },
  sunglasses: { file: "blob-sunglasses.png", size: [500, 524], edges: [14, 14, 486, 510] },
  mustache:   { file: "blob-mustache.png",   size: [503, 532], edges: [14, 14, 489, 518] },
  curly:      { file: "blob-curly.png",      size: [562, 530], edges: [14, 14, 548, 516] },
};
const TALL = 92;                               // character height in the puzzle scene

/* Blobs drawn in layers can be dressed up (blob.js, mustache.js,
   sunglasses.js, wardrobe.js). The curly one is still a picture. */
const canDressUp = name => name in CHARACTER_LAYERS;

/* For buttons and the start screen */
const characterPicture = name => canDressUp(name) ? snugPicture(name, looks[name]) : `<img src="${CHARACTERS[name].file}" alt="" decoding="sync" draggable="false">`;

/* For the puzzle scene: feet on the point 0,0 */
function characterArt(name) {
  if (canDressUp(name)) return `<g class="act happy"><g transform="scale(.205) translate(-222,-505)">${blobArt(name, looks[name], "happy")}</g></g>`;
  const { file, size: [w, h], edges: [left, top, right, bottom] } = CHARACTERS[name];
  const s = TALL / (bottom - top);
  return `<g class="act happy"><image href="${file}" x="${-(left + right) / 2 * s}" y="${-bottom * s}" width="${w * s}" height="${h * s}"/></g>`;
}

/* ---------- Paint box ---------- */

const INK = "#1a130a", CREAM = "#fff1d0", WHITE = "#fffaf0", TEAL = "#6fbba6", NAVY = "#27455e", CORAL = "#f77f62",
      RED = "#d9472f", ORANGE = "#ee8d2f", BUTTER = "#f8cd6b", MINT = "#b3d9a2", OLIVE = "#8f9140", BROWN = "#8f4f27",
      TAN = "#cf8f52", BLUE = "#8f9acb";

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
};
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
};
const obstacleInfo = name => {
  const found = OBSTACLES[name];
  return { half: found ? found.half : 55, art: () => inked(found ? found.art() : emoji(name, 105, -54), 3.5) };
};

/* ---------- Backgrounds: always cream, with different hills and sun ---------- */

const PLACES = {      //  far hills     near hills    ground         sun/moon
  meadow: { far: MINT,   near: TEAL,   ground: OLIVE,     light: BUTTER },
  canyon: { far: BUTTER, near: CORAL,  ground: ORANGE,    light: RED },
  garden: { far: CORAL,  near: MINT,   ground: TEAL,      light: ORANGE },
  dusk:   { far: BUTTER, near: OLIVE,  ground: TAN,       light: CORAL },
  night:  { far: BLUE,   near: TEAL,   ground: NAVY,      light: BUTTER, moon: true },
};

function backgroundArt(name) {
  const p = PLACES[name] || PLACES.meadow;
  let art = box(-1500, -2000, 3400, 2100, CREAM, 0, FLAT);
  for (let a = 0; a < 180; a += 20) {                       // soft retro sunburst
    const at = d => `${(180 - 2500 * Math.cos(d * Math.PI / 180)).toFixed(0)},${(-2500 * Math.sin(d * Math.PI / 180)).toFixed(0)}`;
    art += shape(`M180,0 L${at(a)} L${at(a + 10)}Z`, "#fbe3b3", FLAT);
  }
  if (p.moon) {
    art += shape("M306,-226 A27,27 0 1 0 322,-186 A22,22 0 1 1 306,-226Z", p.light);
    for (const [x, y] of [[40, -165], [150, -215], [235, -168], [95, -262], [215, -290], [330, -300], [-90, -190], [-190, -150], [450, -180], [540, -140]]) art += star(x, y, 9, p.light, 'stroke-width="2.5"');
  } else {
    const cloud = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><g class="drift">${shape("M-34,12 Q-46,-8 -24,-10 Q-20,-30 2,-26 Q20,-34 26,-12 Q46,-10 36,12Z", WHITE)}</g></g>`;
    art += circle(300, -205, 26, p.light) + cloud(60, -200, 1) + cloud(200, -285, .8) + cloud(-170, -160, 1.1) + cloud(520, -160, 1);
  }
  for (let x = -900; x < 1300; x += 300) art += ellipse(x, 20, 180, 100, p.far);
  for (let x = -750; x < 1300; x += 300) art += ellipse(x, 20, 140, 60, p.near);
  art += box(-1500, 0, 3400, 2000, p.ground);
  for (let i = 0; i < 60; i++) {                            // little tufts
    const x = -700 + (i * 211) % 1800, y = 26 + (i * 67) % 330;
    if (Math.abs(x - 192) > 75 || y > 85) art += line(`M${x - 6},${y - 5} L${x - 2},${y} M${x + 6},${y - 5} L${x + 2},${y}`, INK, 2.5);
  }
  return inked(art, 3.5);
}

/* ---------- Button symbols ---------- */

const SYMBOLS = {
  play:  picture(shape("M28,16 L84,50 L28,84Z", CREAM, `stroke="${INK}" stroke-width="8" stroke-linejoin="round"`), "0 0 100 100"),
  next:  picture(tube("M14,50 H82 M56,24 L84,50 L56,76", CREAM, 12, 14), "0 0 100 100"),
  back:  picture(tube("M86,50 H18 M44,24 L16,50 L44,76", CREAM, 12, 14), "0 0 100 100"),
  again: picture(tube("M76,32 A33,33 0 1 0 83,56", CREAM, 10, 14) + shape("M90,10 V42 H58Z", CREAM, `stroke="${INK}" stroke-width="7" stroke-linejoin="round"`), "0 0 100 100"),
};
