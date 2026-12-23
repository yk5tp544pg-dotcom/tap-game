/* ============================================================
   THE DRAWINGS. Every picture is made of simple shapes (SVG).
   Each function here hands back the shapes as text.
   ============================================================ */

/* Shortcuts for common shapes */
const circle  = (x, y, r, fill, more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const ellipse = (x, y, rx, ry, fill, more = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
const box     = (x, y, w, h, fill, round = 0, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" fill="${fill}" ${more}/>`;
const shape   = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const line    = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const emoji   = (text, size, y = 0) => `<text x="0" y="${y}" font-size="${size}" text-anchor="middle" dominant-baseline="central">${text}</text>`;
const picture = (inside, view) => `<svg viewBox="${view}" aria-hidden="true">${inside}</svg>`;

function star(x, y, r, fill) {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * (i / 5 - .5), q = i % 2 ? r * .45 : r;
    d += (i ? "L" : "M") + (x + q * Math.cos(a)).toFixed(1) + "," + (y + q * Math.sin(a)).toFixed(1);
  }
  return shape(d + "Z", fill);
}

/* ---------- The blob ---------- */

const COLORS = {           //  body       outline    light
  green:  ["#7ed957", "#4fa832", "#c4f2a8"],
  pink:   ["#ff8fc0", "#d95a94", "#ffd0e4"],
  blue:   ["#5cb8ff", "#2f86cc", "#bfe3ff"],
  orange: ["#ffa24d", "#d97620", "#ffd9b0"],
  purple: ["#b48cff", "#8359d6", "#dfcfff"],
  yellow: ["#ffd93d", "#d6a70f", "#fff2b0"],
};

/* Where each eye goes: [x, y, size] */
const EYES = {
  round:   [[-15, -47, 13], [15, -47, 13]],
  one:     [[0, -49, 18]],
  three:   [[-23, -44, 9.5], [0, -52, 9.5], [23, -44, 9.5]],
  wonky:   [[-14, -47, 16], [18, -45, 9]],
  starry:  [[-15, -47, 13], [15, -47, 13]],
  glasses: [[-15, -47, 11], [15, -47, 11]],
};

const HATS = {
  none: "",
  party: shape("M-17,2 L0,-36 L17,2 Q0,8 -17,2Z", "#ff5d73") + line("M-11,-10 Q0,-6 7,-19", "#ffd23f", 4) + line("M-15,0 Q0,6 15,-3", "#5ce1e6", 4) + circle(0, -37, 6, "#ffd23f"),
  crown: shape("M-21,3 L-24,-22 L-11,-11 L0,-28 L11,-11 L24,-22 L21,3 Q0,8 -21,3Z", "#ffc929", 'stroke="#d99a00" stroke-width="2"') + circle(0, -5, 4, "#ff5d73") + circle(-12, -4, 3, "#3d9be9") + circle(12, -4, 3, "#3d9be9"),
  propeller: shape("M-23,3 Q-22,-19 0,-19 Q22,-19 23,3 Q0,8 -23,3Z", "#3d9be9") + shape("M-9,5 Q-9,-15 0,-19 Q9,-15 9,5Z", "#ffd23f") + line("M0,-19 V-28", "#555", 3) + `<g class="spin">${ellipse(-11, -29, 11, 4, "#ff5d73")}${ellipse(11, -29, 11, 4, "#35b558")}</g>`,
  flower: line("M0,2 Q3,-8 0,-16", "#35a04b", 4) + [0, 72, 144, 216, 288].map(a => `<g transform="translate(0,-22) rotate(${a})">${ellipse(0, -9, 6.5, 9, "#ff7ac3")}</g>`).join("") + circle(0, -22, 6, "#ffd23f"),
  cowboy: shape("M-36,-4 Q-20,8 0,6 Q20,8 36,-4 Q26,4 18,-2 Q16,-28 7,-25 Q0,-19 -7,-25 Q-16,-28 -18,-2 Q-26,4 -36,-4Z", "#a9693a") + line("M-17,-5 Q0,1 17,-5", "#ffd23f", 4),
};

const MOUTHS = {
  happy:   shape("M-13,-27 Q0,-23 13,-27 Q11,-9 0,-9 Q-11,-9 -13,-27Z", "#5c2340") + ellipse(0, -13, 6, 3.5, "#ff7d92"),
  worried: line("M-11,-17 Q-6,-23 0,-18 T11,-18", "#5c2340", 3.5),
  wow:     ellipse(0, -18, 6, 8, "#5c2340"),
  eat:     ellipse(0, -18, 16, 13, "#5c2340") + ellipse(0, -11, 9, 4.5, "#ff7d92"),
  chew:    line("M-7,-19 Q0,-15 7,-19", "#5c2340", 4),
  silly:   line("M-12,-24 Q0,-13 12,-24", "#5c2340", 3.5) + shape("M-1,-18 h11 v8 q-5.5,8 -11,0Z", "#ff7d92"),
  giggle:  shape("M-13,-27 Q0,-23 13,-27 Q11,-9 0,-9 Q-11,-9 -13,-27Z", "#5c2340") + ellipse(0, -13, 6, 3.5, "#ff7d92"),
  sleepy:  ellipse(0, -19, 4, 5, "#5c2340"),
};

function eyesArt(style, mood) {
  const eyes = EYES[style];
  if (mood === "giggle" || mood === "chew") return eyes.map(([x, y, r]) => line(`M${x - r * .7},${y + 3} Q${x},${y - r} ${x + r * .7},${y + 3}`, "#3a2440", 4)).join("");
  if (mood === "sleepy") return eyes.map(([x, y, r]) => line(`M${x - r * .7},${y} Q${x},${y + r * .8} ${x + r * .7},${y}`, "#3a2440", 4)).join("");

  let art = "";
  eyes.forEach(([x, y, r], i) => {
    let lookX = 0, lookY = 0;
    if (mood === "worried") lookX = r * .35;                          // peeks at the obstacle
    if (mood === "silly") { lookX = (i % 2 ? -1 : 1) * r * .4; lookY = i % 2 ? 2 : -2; }   // goes cross-eyed
    const pupil = r * (mood === "wow" ? .38 : .58);
    art += circle(x, y, r, "#fff", 'stroke="#3a2440" stroke-width="1.5"');
    art += circle(x + lookX, y + lookY, pupil, "#2b1b33");
    art += style === "starry" ? star(x + lookX, y + lookY, pupil * 1.05, "#ffd23f")
                              : circle(x + lookX - pupil * .35, y + lookY - pupil * .4, pupil * .38, "#fff");
  });
  art = `<g class="blink">${art}</g>`;
  if (style === "glasses") art += [-15, 15].map(x => circle(x, -47, 14, "none", 'stroke="#ff4d5e" stroke-width="4"')).join("") + line("M-2,-48 Q0,-50 2,-48", "#ff4d5e", 4);
  if (mood === "worried") art += line("M-24,-63 L-12,-67 M24,-63 L12,-67", "#3a2440", 3);
  return art;
}

/* The face is separate from the body so it can spin when the blob rolls. */
function faceArt(look, mood) {
  const [, dark] = COLORS[look.color];
  const puffed = mood === "chew" ? 9 : 6;
  return circle(-29, -28, puffed, dark, 'opacity=".45"') + circle(29, -28, puffed, dark, 'opacity=".45"') + eyesArt(look.eyes, mood) + MOUTHS[mood];
}

/* The blob sits on the point 0,0 and is about 80 wide. */
function blobArt(look, mood = "happy") {
  const [body, dark, light] = COLORS[look.color];
  return `<g class="breathe">
    ${shape("M0,-75 C25,-77 41,-57 41,-34 C43,-9 30,0 0,0 C-30,0 -43,-9 -41,-34 C-41,-57 -25,-77 0,-75Z", body, `stroke="${dark}" stroke-width="3"`)}
    ${ellipse(0, -13, 27, 10, light, 'opacity=".55"')}
    ${ellipse(-22, -63, 8, 4.5, "#fff", 'opacity=".75" transform="rotate(-35 -22 -63)"')}
    <g class="face">${faceArt(look, mood)}</g>
    <g class="hat" transform="translate(0,-72)">${HATS[look.hat]}</g>
  </g>`;
}
const blobPicture = (look, mood) => picture(blobArt(look, mood), "-60 -118 120 124");

/* ---------- Objects to choose from (each about 100 x 100, centered) ---------- */

const ITEMS = {
  bucket: line("M-30,-18 Q0,-62 30,-18", "#7d8794", 5) + shape("M-34,-18 L-25,38 Q0,46 25,38 L34,-18Z", "#ff5d5d") + shape("M-31,2 L-29,14 Q0,22 29,14 L31,2 Q0,10 -31,2Z", "#ffd23f") + ellipse(0, -18, 34, 11, "#d63e3e") + ellipse(0, -17, 29, 8, "#4db8ff") + ellipse(-8, -19, 9, 2.5, "#c9ecff"),
  bridge: line("M-44,-14 Q0,-34 44,-14", "#8a5429", 6) + [-40, -20, 0, 20, 40].map(x => line(`M${x},14 V${-15 - (1 - (x / 44) ** 2) * 9}`, "#8a5429", 5)).join("") + box(-50, 10, 100, 9, "#7a4720", 4) + [-49, -32, -15, 2, 19, 36].map(x => box(x, 8, 14, 13, "#c98a4b", 3)).join(""),
  key: `<g transform="rotate(-35)">${circle(-22, 0, 18, "none", 'stroke="#ffc21a" stroke-width="11"')}${line("M-2,0 H40 M38,0 V14 M24,0 V11", "#ffc21a", 10)}${line("M0,-3 H38", "#ffe58a", 3)}</g>`,
  flashlight: `<g transform="rotate(-20)">${shape("M26,-20 L52,-34 V34 L26,20Z", "#ffe66b", 'opacity=".85"')}${box(-44, -11, 48, 22, "#4a6cf0", 7)}${shape("M2,-11 L20,-21 H27 V21 H20 L2,11Z", "#2e47ad")}${box(-24, -15, 15, 7, "#ff5d5d", 3)}</g>`,
  clock: circle(-20, -32, 13, "#ff9f43") + circle(20, -32, 13, "#ff9f43") + line("M-20,33 L-27,43 M20,33 L27,43", "#555", 7) + line("M0,-36 V-46 M-7,-47 H7", "#555", 5) + circle(0, 2, 36, "#ff5d5d") + circle(0, 2, 28, "#fff") + line("M0,2 V-15 M0,2 L12,8", "#333", 5) + circle(0, 2, 4, "#333"),
  sock: shape("M-16,-42 H18 V6 Q18,16 8,22 L-16,38 Q-34,44 -38,28 Q-40,16 -26,10 L-16,4Z", "#5ce1b9") + box(-19, -46, 40, 13, "#ff7ac3", 5) + line("M-14,-22 H16 M-14,-8 H16", "#fff", 5) + circle(-29, 27, 8, "#ff7ac3"),
  banana: shape("M-30,-34 Q-26,34 38,22 Q44,20 42,14 Q-4,18 -18,-38 Q-24,-42 -30,-34Z", "#ffdc3d", 'stroke="#e0ae14" stroke-width="3"') + line("M-26,-37 L-28,-46", "#7a5a1c", 8) + circle(41, 18, 5, "#7a5a1c"),
  duck: ellipse(2, 18, 38, 24, "#ffd93d") + shape("M30,8 L46,-6 L42,20Z", "#ffd93d") + circle(-16, -16, 22, "#ffd93d") + shape("M-34,-16 L-52,-9 L-34,-4Z", "#ff8a33") + circle(-21, -21, 5, "#2b1b33") + circle(-22.5, -22.5, 1.8, "#fff") + ellipse(8, 16, 17, 10, "#f2bd1d"),
  trumpet: line("M-40,-4 H14", "#f0ad1e", 10) + line("M-20,-4 Q-34,22 -8,22 Q14,22 4,-4", "#f0ad1e", 7) + shape("M12,-9 Q34,-10 44,-32 V24 Q34,2 12,1Z", "#ffc93d") + ellipse(44, -4, 6, 28, "#d9930b") + box(-46, -10, 8, 12, "#d9930b", 3) + [-16, -4, 8].map(x => box(x - 3, -22, 6, 16, "#d9930b", 2)).join(""),
  balloon: line("M0,24 Q10,34 0,48", "#777", 3) + ellipse(0, -10, 28, 34, "#ff5da2") + shape("M-6,30 L6,30 L0,20Z", "#d93b80") + ellipse(-11, -24, 6, 9, "#fff", 'opacity=".6" transform="rotate(20 -11 -24)"'),
  pillow: shape("M-44,-28 Q0,-18 44,-28 Q36,0 44,30 Q0,20 -44,30 Q-36,0 -44,-28Z", "#b9d4ff", 'stroke="#86a9e6" stroke-width="4" stroke-linejoin="round"') + star(-16, -4, 8, "#fff") + star(14, 6, 9, "#fff") + star(18, -13, 5, "#fff"),
};
const itemArt = name => ITEMS[name] || emoji(name, 76);
const itemPicture = name => picture(itemArt(name), "-56 -56 112 112");

/* ---------- Snacks (each about 60 x 60, sitting on 0,0) ---------- */

const SNACKS = {
  cookie: circle(0, -26, 25, "#d99a52", 'stroke="#b87a35" stroke-width="3"') + [[-10, -34], [8, -37], [13, -22], [-3, -21], [-13, -17], [4, -10]].map(([x, y]) => circle(x, y, 4, "#5c3416")).join(""),
  strawberry: shape("M0,0 Q-28,-18 -25,-38 Q-16,-50 0,-42 Q16,-50 25,-38 Q28,-18 0,0Z", "#ff4a5e") + [[-12, -32], [0, -28], [12, -32], [-7, -19], [7, -19], [0, -10]].map(([x, y]) => ellipse(x, y, 1.8, 3, "#ffe08a")).join("") + shape("M0,-38 L-18,-46 L-6,-48 L0,-58 L6,-48 L18,-46Z", "#3fae52"),
  cupcake: shape("M-20,-24 L-14,0 H14 L20,-24Z", "#5ab4ff") + line("M-8,-21 L-6,-3 M8,-21 L6,-3", "#3a8ed6", 3) + shape("M-25,-22 Q-28,-36 -14,-37 Q-12,-52 0,-52 Q12,-52 14,-37 Q28,-36 25,-22Z", "#ff9fce") + circle(0, -54, 6, "#ff3b4e") + line("M-13,-29 l4,2 M3,-41 l4,-2 M10,-28 l4,1", "#fff", 3),
  watermelon: shape("M-34,-40 Q0,-26 34,-40 Q28,0 0,0 Q-28,0 -34,-40Z", "#2f9e4a") + shape("M-29,-37 Q0,-25 29,-37 Q23,-6 0,-6 Q-23,-6 -29,-37Z", "#ff5468") + [[-13, -25], [0, -20], [13, -25], [-5, -12], [7, -12]].map(([x, y]) => ellipse(x, y, 2, 3.5, "#2b1b33")).join(""),
  donut: circle(0, -26, 18, "none", 'stroke="#d99a52" stroke-width="18"') + circle(0, -27, 18, "none", 'stroke="#ff8fc7" stroke-width="13"') + line("M-17,-34 l3,3 M-4,-46 l4,1 M13,-37 l3,-3 M17,-22 l1,4 M-15,-16 l-3,-3 M1,-9 l4,0", "#fff", 3),
};
const snackArt = name => SNACKS[name] || emoji(name, 50, -26);

/* ---------- Obstacles (standing on the ground at 0,0) ----------
   "half" is how far each one reaches to the left and right. */

const OBSTACLES = {
  campfire: { half: 48, art: () => `
    ${line("M-36,-6 L36,-14 M-36,-14 L36,-6", "#8a5429", 13)}
    <g class="flames"><g class="flicker">
      ${shape("M0,-8 C-46,-14 -36,-52 -18,-66 C-20,-50 -10,-50 -4,-94 C20,-76 14,-56 22,-60 C44,-40 38,-12 0,-8Z", "#ff7a2e")}
      ${shape("M0,-9 C-28,-12 -24,-38 -10,-46 C-9,-36 -2,-40 1,-62 C18,-46 26,-14 0,-9Z", "#ffd23f")}
    </g></g>` },

  gap: { half: 54, art: () => `
    ${shape("M-56,-2 H56 L46,30 L52,62 Q0,80 -50,62 L-44,30Z", "#54305f")}
    ${shape("M-46,30 L-50,62 Q0,80 52,62 L46,38 Q0,56 -46,30Z", "#3a1f45")}
    ${line("M-56,0 L-44,30 L-50,60 M56,0 L46,30 L52,60", "#c46a35", 7)}` },

  gate: { half: 66, art: () => `
    <g transform="translate(-54,0)"><g class="doorL">${[2, 20, 38].map(x => box(x, -112, 14, 112, "#fff", 6, 'stroke="#c9b3d9" stroke-width="2"')).join("")}${box(0, -92, 54, 11, "#e6d6f2")}${box(0, -32, 54, 11, "#e6d6f2")}</g></g>
    <g transform="translate(54,0)"><g class="doorR">${[-16, -34, -52].map(x => box(x, -112, 14, 112, "#fff", 6, 'stroke="#c9b3d9" stroke-width="2"')).join("")}${box(-54, -92, 54, 11, "#e6d6f2")}${box(-54, -32, 54, 11, "#e6d6f2")}</g></g>
    ${[-62, 62].map(x => box(x - 9, -126, 18, 126, "#9d6bd1", 5) + circle(x, -130, 12, "#ffd23f")).join("")}
    <g class="lock">${line("M-13,-62 V-76 Q-13,-90 0,-90 Q13,-90 13,-76 V-62", "#8b93a1", 7)}${box(-22, -64, 44, 38, "#ffb921", 8, 'stroke="#d18f00" stroke-width="3"')}${circle(0, -49, 6, "#5c3416")}${shape("M-3,-48 H3 L5,-34 H-5Z", "#5c3416")}</g>` },

  cave: { half: 86, art: () => `
    ${shape("M-90,0 Q-92,-60 -64,-90 Q-52,-140 -8,-146 Q44,-158 62,-104 Q94,-70 90,0Z", "#8d86a8", 'stroke="#6b6487" stroke-width="4"')}
    ${line("M-66,-66 l8,-12 M52,-112 l10,10 M-20,-134 l14,-4", "#6b6487", 5)}
    ${shape("M-68,0 Q-72,-118 0,-122 Q72,-118 68,0Z", "#ffdf8a")}
    ${shape("M-54,0 L-46,-30 L-36,0Z M40,0 L50,-34 L58,0Z", "#8be0f5") + shape("M-44,0 L-34,-18 L-26,0Z M30,0 L38,-20 L46,0Z", "#ff9fce")}
    <g transform="translate(0,-112)">${line("M-5,-4 V5 M5,-4 V5", "#5b4a80", 3)}${shape("M-8,12 Q-30,2 -32,22 Q-24,18 -20,26 Q-14,20 -8,26Z M8,12 Q30,2 32,22 Q24,18 20,26 Q14,20 8,26Z", "#7a63ab")}${ellipse(0, 15, 11, 12, "#7a63ab")}${circle(-4, 14, 3, "#fff") + circle(4, 14, 3, "#fff") + circle(-4, 14, 1.5, "#222") + circle(4, 14, 1.5, "#222")}${line("M-4,20 Q0,23 4,20", "#fff", 2)}</g>
    <g class="dark">${shape("M-68,0 Q-72,-118 0,-122 Q72,-118 68,0Z", "#1d1836")}
      <g class="peek">${[[-30, -70], [26, -50], [-6, -34]].map(([x, y]) => [-7, 7].map(d => circle(x + d, y, 5, "#fff6b8") + circle(x + d - 1.5, y, 2, "#1d1836")).join("")).map(eyes => `<g>${eyes}</g>`).join("")}</g></g>` },

  bear: { half: 76, art: () => `
    <g class="asleep">
      <g class="snooze">
        ${ellipse(20, -40, 58, 42, "#a8703f")}${ellipse(66, -9, 17, 10, "#8a5a30")}${circle(76, -36, 9, "#8a5a30")}
        ${circle(-60, -58, 11, "#a8703f") + circle(-60, -58, 5, "#e0ad7c") + circle(-20, -64, 11, "#a8703f") + circle(-20, -64, 5, "#e0ad7c")}
        ${circle(-40, -35, 32, "#b67c49")}${ellipse(-44, -24, 16, 12, "#ecc79c")}${ellipse(-45, -30, 6, 4.5, "#3a2440")}
        ${line("M-62,-41 Q-56,-35 -51,-41 M-36,-41 Q-31,-35 -25,-41", "#3a2440", 3.5)}${ellipse(-44, -19, 4, 3, "#5c2340")}
        ${ellipse(-22, -7, 18, 9, "#8a5a30")}
      </g>
      ${[0, .8, 1.6].map((s, i) => `<g transform="translate(${-52 - i * 4},-74)"><g class="zzz" style="animation-delay:-${s}s">${line("M-6,-7 H6 L-6,7 H6", "#fff", 4)}</g></g>`).join("")}
    </g>
    <g class="awake" visibility="hidden">
      ${ellipse(-24, -8, 19, 11, "#8a5a30") + ellipse(24, -8, 19, 11, "#8a5a30")}
      <g transform="translate(34,-66)"><g class="waving">${line("M0,0 L26,-30", "#a8703f", 19)}</g></g>
      ${line("M-34,-62 L-46,-32", "#a8703f", 19)}
      ${ellipse(0, -44, 42, 44, "#a8703f")}${ellipse(0, -38, 26, 29, "#ecc79c")}
      ${circle(-25, -126, 12, "#a8703f") + circle(-25, -126, 6, "#e0ad7c") + circle(25, -126, 12, "#a8703f") + circle(25, -126, 6, "#e0ad7c")}
      ${circle(0, -102, 34, "#b67c49")}${ellipse(0, -91, 17, 13, "#ecc79c")}${ellipse(0, -97, 6.5, 4.5, "#3a2440")}
      ${circle(-14, -109, 5, "#2b1b33") + circle(14, -109, 5, "#2b1b33") + circle(-15.5, -110.5, 1.8, "#fff") + circle(12.5, -110.5, 1.8, "#fff")}
      ${line("M-8,-89 Q0,-80 8,-89", "#5c2340", 3)}
    </g>` },
};
const obstacleInfo = name => OBSTACLES[name] || { half: 55, art: () => emoji(name, 105, -54) };

/* ---------- Backgrounds ---------- */

const PLACES = {      //  sky        far hills  near hills  ground     grass edge  sun/moon
  meadow: { sky: "#aee3ff", far: "#b5e8b0", near: "#94d98c", ground: "#6fc15f", edge: "#58a849", light: "#ffe14d" },
  canyon: { sky: "#ffe0b3", far: "#ffc48a", near: "#f7a86b", ground: "#e08b4e", edge: "#c46a35", light: "#ff8f5c" },
  garden: { sky: "#ffd9ec", far: "#c9efc0", near: "#a6e0a0", ground: "#7ccb79", edge: "#5fb05e", light: "#fff09c" },
  dusk:   { sky: "#c7b8f5", far: "#a99ae0", near: "#9384cf", ground: "#7b8f6a", edge: "#647855", light: "#ffd9a0" },
  night:  { sky: "#34407d", far: "#3f5a80", near: "#3c6b70", ground: "#4a8a63", edge: "#38704e", light: "#fff4c2", stars: true },
};

function backgroundArt(name) {
  const p = PLACES[name] || PLACES.meadow;
  const cloud = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" opacity="${p.stars ? .25 : .85}"><g class="drift">${ellipse(0, 0, 34, 14, "#fff") + circle(-12, -9, 14, "#fff") + circle(9, -13, 17, "#fff")}</g></g>`;
  let art = box(-1500, -2000, 3400, 2100, p.sky);
  if (p.stars) for (let i = 0; i < 60; i++) art += circle(-500 + (i * 397) % 1400, -110 - (i * 173) % 520, 1.5 + i % 3 * .7, "#fff");
  art += circle(300, -205, 26, p.light) + (p.stars ? circle(289, -212, 23, p.sky) : "");
  art += cloud(60, -215, 1) + cloud(215, -290, .8) + cloud(-170, -180, 1.1) + cloud(520, -170, 1);
  for (let x = -900; x < 1300; x += 300) art += ellipse(x, 20, 190, 105, p.far) + ellipse(x + 150, 20, 150, 62, p.near);
  art += box(-1500, 0, 3400, 2000, p.ground) + box(-1500, -3, 3400, 9, p.edge, 4);
  for (let i = 0; i < 70; i++) art += ellipse(-700 + (i * 211) % 1800, 24 + (i * 67) % 330, 9, 3, p.edge, 'opacity=".45"');
  return art;
}

/* ---------- Button symbols ---------- */

const SYMBOLS = {
  play:   picture(shape("M26,14 L84,50 L26,86Z", "#fff", 'stroke="#fff" stroke-width="12" stroke-linejoin="round"'), "0 0 100 100"),
  next:   picture(line("M12,50 H84 M56,22 L86,50 L56,78", "#fff", 17), "0 0 100 100"),
  again:  picture(line("M78,30 A35,35 0 1 0 85,54", "#fff", 14) + shape("M88,8 V42 H54Z", "#fff"), "0 0 100 100"),
  color:  picture(circle(34, 36, 24, "#ff8fc0") + circle(68, 40, 24, "#5cb8ff") + circle(50, 68, 24, "#ffd93d"), "0 0 100 100"),
  eyes:   picture([28, 72].map(x => circle(x, 50, 23, "#fff", 'stroke="#3a2440" stroke-width="4"') + circle(x + 5, 53, 12, "#2b1b33") + circle(x + 1, 48, 4, "#fff")).join(""), "0 0 100 100"),
  hat:    picture(`<g transform="translate(50,80) scale(1.8)">${HATS.party}</g>`, "0 0 100 100"),
};
