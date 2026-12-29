/* ============================================================
   THE JUMP-AND-RUN KINGDOM'S SCENERY. Ten painted scenes that make
   one trip: over the hills, through the mushroom forest, under the
   ground, up into the sky, and home to the castle.

   These work like the ones in ruins.js, and borrow a few of its tools.
   A place in theme.js uses one with paint: "its name".
   0 is the ground, up is negative, a phone shows about 0 to 360
   across, and what is in the way stands at 192.

   The kit comes first (clouds, hills, blocks, tokens, tubes, springs,
   mushrooms, crystals, towers), then the scenes, one puzzle at a time.
   What is in the way, dressed up to match, is in kingdomplay.js.
   ============================================================ */

const KINGDOM = { sky: "#5DBBE8", pale: "#A9DEF2", grass: "#6FBF3F", leaf: "#3F9549", deep: "#24704A", gold: "#F8C52F", bright: "#FFE57E", coral: "#EF5B47", teal: "#1F8F96", aqua: "#46C0BC",
                  brick: "#DB7A3E", soil: "#B9602F", cream: "#FFF3D8", plum: "#7D4FA0", pink: "#F48FA8", night: "#152C4C", cave: "#1F4568", stone: "#4C7C9C" };

/* The parts of the kit that other places can borrow too (park.js) */
const SCENERY = {};

{                                         // everything in here is only for this file
const K = KINGDOM;

/* ---------- The kit ---------- */

/* Things to jump on have bolder, darker edges than the hills behind them */
const bold = (color, dark = .52) => `stroke="${deeper(color, dark)}" stroke-width="3.6"`;
const piece3 = (d, color, more = "") => shape(d, color, bold(color) + " " + more);
const block3 = (x, y, w, h, color, round = 3) => box(x, y, w, h, color, round, bold(color));
const ball = (x, y, r, color) => circle(x, y, r, color, bold(color));
const wide = (step, draw, from = -480, to = 860) => rows(Math.ceil((to - from) / step), step, draw, from);
const late = i => `style="animation-delay:-${(i * .77 % 3.1).toFixed(2)}s"`;

/* Sky in stripes that get paler near the ground, with wavy edges */
const heavens = (top, bottom, from = -330, to = -20, bands = 5) => {
  const blend = t => "#" + [1, 3, 5].map(i => Math.round(parseInt(top.slice(i, i + 2), 16) * (1 - t) + parseInt(bottom.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
  let art = box(-1500, -2000, 3400, 4100, top, 0, FLAT);
  for (let b = 1; b <= bands; b++) { const y = from + (to - from) * b / bands; let d = `M-1500,${y}`; for (let x = -1500; x < 1900; x += 170) d += ` q42,${b % 2 ? -13 : 13} 85,0 t85,0`; art += wash(d + " V2000 H-1500Z", blend(b / bands)); }
  return art;
};
const rays = (x, y, color, see = .16) => rows(12, 30, a => `<path d="M0,0 L-60,-900 H60Z" transform="translate(${x},${y}) rotate(${a})" fill="${color}" opacity="${see}" ${FLAT}/>`);

/* A big round cloud with a curl in it */
const puffy = (x, y, size, color = "#FFFFFF", shade = "#D3ECF6", slow = 0) => set(x, y, size, `<g class="drift" style="animation-delay:-${slow}s">${shape("M-86,16 C-108,12 -106,-22 -78,-22 C-78,-52 -40,-62 -24,-42 C-10,-76 44,-72 48,-38 C76,-50 98,-26 86,-8 C106,0 98,20 78,18Z", color, `stroke="${deeper(shade, .2)}"`)}${shape("M-84,14 C-60,2 -30,16 -4,6 C26,-4 52,14 88,6 C94,14 88,19 78,18 H-84Z", shade, FLAT)}${line("M8,-34 a13,13 0 1 1 -13,14 M-62,-8 a9,9 0 1 1 9,10", deeper(shade, .12), 3.4)}</g>`);

/* Hills like building blocks: round, pointed, or in steps, each with its own pattern */
const inside = (d, art) => { const id = "hill" + ++clipCount; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${art}</g>`; };
function hill(x, w, h, color, kind = "round", pattern = "bands") {
  const a = x - w / 2, b = x + w / 2, dark = deeper(color, .1), light = paler(color, .2);
  const d = kind === "round" ? `M${a},8 V${-h + w * .42} C${a},${-h - w * .08} ${b},${-h - w * .08} ${b},${-h + w * .42} V8Z` : kind === "peak" ? `M${a},8 L${x - w * .1},${-h + 6} Q${x},${-h - 10} ${x + w * .1},${-h + 6} L${b},8Z`
    : `M${a},8 V${-h * .36} H${a + w * .2} V${-h * .7} H${a + w * .38} V${-h} H${b - w * .38} V${-h * .7} H${b - w * .2} V${-h * .36} H${b} V8Z`;
  const paint3 = { bands: () => rows(9, 34, (y, i) => i % 2 ? box(a, y, w, 17, dark, 0, FLAT) : "", -h - 6), spots: () => rows(40, 1, i => ellipse(a + 16 + (i % 6) * w / 5, -h + 22 + Math.floor(i / 6) * 32 + (i % 2) * 15, 8, 10, i % 4 ? dark : light, FLAT)),
    zigzag: () => rows(8, 36, y => line(`M${a - 6},${y} ${rows(Math.ceil(w / 28) + 1, 1, () => "l14,-13 l14,13 ")}`, dark, 8), -h + 20), waves: () => rows(8, 30, y => line(`M${a - 6},${y} ${rows(Math.ceil(w / 40) + 1, 1, () => "q10,-12 20,0 t20,0 ")}`, light, 6), -h + 26), plain: () => "" }[pattern]();
  return shape(d, color, softly(color)) + inside(d, paint3 + wash(`M${b - w * .16},8 V-400 H${b + 10} V8Z`, dark, .55)) + shape(d, "none", rim(color, .3));
}

/* Trees and bushes made of simple shapes */
const lollytree = (x, y, size, color, kind = 0) => set(x, y, size, slab(-6, -38, 12, 40, "#A8683C") + `<g class="swayer" ${late(x)}>${[() => cut("M-34,-34 L0,-108 L34,-34Z", color) + scratch("M-22,-48 q22,12 44,0 M-14,-66 q14,9 28,0", paler(color, .3), 5), () => circle(0, -62, 33, color, rim(color)) + scratch("M0,-62 m-18,0 a18,18 0 1 1 18,18", paler(color, .3), 5), () => slab(-28, -92, 56, 56, color, 9) + wash("M-28,-64 H28 V-46 H-28Z", paler(color, .22)), () => circle(0, -48, 27, color, rim(color)) + circle(0, -80, 21, paler(color, .08), rim(color)) + circle(0, -104, 13, paler(color, .16), rim(color))][kind]()}</g>`);
const bush = (x, y, size, color) => set(x, y, size, cut("M-52,2 C-66,-24 -40,-38 -28,-32 C-20,-58 20,-58 26,-32 C42,-40 66,-20 52,2Z", color) + scratch("M-34,-14 q6,-10 14,-4 M-2,-34 q9,-6 15,3 M28,-14 q8,-9 15,0", paler(color, .3), 4));
const bloom = (x, y, size, color) => set(x, y, size, line("M0,0 V-22 M0,-8 q-10,-9 -14,-2 M0,-6 q10,-9 14,-2", K.leaf, 4.5) + rows(5, 72, a => `<ellipse cy="-8" rx="6" ry="8" transform="translate(0,-28) rotate(${a})" fill="${color}" ${rim(color)}/>`) + circle(0, -28, 5, K.bright, rim(K.gold)));

/* Blocks. b = bricks, s = a star, w = a swirl, c = a crown, g = gold, t = teal studs, _ = nothing */
const BLOCK = 30;
const blockArt = {
  b: block3(0, 0, 30, 30, K.brick) + line("M2,10 H28 M2,20 H28 M15,1 V10 M8,10 V20 M22,10 V20 M15,20 V29", deeper(K.brick, .34), 2.4) + line("M4,4 H12", paler(K.brick, .4), 2.4),
  s: block3(0, 0, 30, 30, K.gold, 6) + star(15, 16, 9, K.cream, `stroke="${deeper(K.gold, .4)}" stroke-width="2"`) + [[5, 5], [25, 5], [5, 25], [25, 25]].map(([x, y]) => circle(x, y, 1.7, deeper(K.gold, .4), FLAT)).join(""),
  w: block3(0, 0, 30, 30, K.aqua, 6) + line("M15,15 q0,-4 4,-4 q6,1 5,7 q-2,7 -9,7 q-10,-1 -9,-11 q2,-9 11,-9", K.cream, 3.2),
  c: block3(0, 0, 30, 30, K.coral, 6) + shape("M7,22 L5,9 L11,15 L15,7 L19,15 L25,9 L23,22Z", K.bright, `stroke="${deeper(K.coral, .5)}" stroke-width="2"`),
  g: block3(0, 0, 30, 30, K.bright, 4) + wash("M3,3 H27 L22,8 H8 V22 L3,27Z", "#FFFFFF", .6) + block3(9, 9, 12, 12, K.gold, 2),
  t: block3(0, 0, 30, 30, K.teal, 3) + [[8, 8], [22, 8], [8, 22], [22, 22]].map(([x, y]) => circle(x, y, 3, paler(K.teal, .4), FLAT)).join(""),
  p: block3(0, 0, 30, 30, K.plum, 5) + shape("M15,6 L24,15 L15,24 L6,15Z", K.pink, `stroke="${deeper(K.plum, .4)}" stroke-width="2"`),
};
const blocks = (x, y, kinds, size = 1) => set(x, y, size, [...kinds].map((k, i) => blockArt[k] ? `<g transform="translate(${i * BLOCK},0)">${blockArt[k]}</g>` : "").join(""));
/* A staircase of blocks: how many steps, going up to the right (1) or the left (-1) */
const stairs = (x, steps, kind, way = 1, size = 1) => rows(steps, 1, i => blocks(way > 0 ? x + i * BLOCK * size : x, -(i + 1) * BLOCK * size, kind.repeat(steps - i), size));

/* What there is to collect: a six-sided golden token with a star pressed into it */
const tokenArt = shape("M-8,-15 H8 L16,0 L8,15 H-8 L-16,0Z", K.gold, `stroke="${deeper(K.gold, .5)}" stroke-width="3.4"`) + shape("M-5.5,-10 H5.5 L11,0 L5.5,10 H-5.5 L-11,0Z", K.bright, FLAT) + star(0, 1, 7, K.gold, `stroke="${deeper(K.gold, .4)}" stroke-width="1.8"`);
const token = (x, y, size = .8, i = 0) => `<g transform="translate(${x},${y}) scale(${size})"><g class="bobber" ${late(i)}>${tokenArt}</g></g>`;
const tokens = (list, size) => list.map(([x, y], i) => token(x, y, size, i)).join("");
const arcOf = (x0, x1, y, high, n) => rows(n, 1, i => { const t = i / (n - 1); return token(x0 + (x1 - x0) * t, y - high * 4 * t * (1 - t), .74, i); });
const glint = (x, y, size = 1, i = 0, color = "#FFFFFF") => `<g transform="translate(${x},${y}) scale(${size})"><path class="glint" ${late(i)} d="M0,-9 Q1,-1 9,0 Q1,1 0,9 Q-1,1 -9,0 Q-1,-1 0,-9Z" fill="${color}" ${FLAT}/></g>`;

/* A striped travel tube. Up from the ground, or sideways out of a wall */
const tubeway = (x, y, tall, wide3, color, trim = K.cream) => { const w = wide3 / 2, r = w + 7; return block3(x - w, y - tall, wide3, tall + 4, color, 0) + rows(Math.floor((tall - 24) / 32), 32, d => box(x - w + 2, y - tall + d, wide3 - 4, 11, trim, 0, FLAT), 40) + wash(`M${x + w * .4},${y - tall + 20} H${x + w - 2} V${y + 2} H${x + w * .4}Z`, deeper(color, .4), .35) + wash(`M${x - w * .7},${y - tall + 20} h${w * .22} V${y + 2} h${-w * .22}Z`, "#FFFFFF", .4) +
  block3(x - r, y - tall - 6, r * 2, 26, paler(color, .1), 9) + ellipse(x, y - tall - 5, r - 6, 6, deeper(color, .62), bold(color)) + star(x, y - tall + 8, 8, K.gold, `stroke="${deeper(K.gold, .5)}" stroke-width="2"`); };
/* A round doorway to somewhere else, with a slow swirl in it */
const portal = (x, y, r, color) => ball(x, y, r + 9, color) + rows(8, 45, a => circle(x + (r + 4.5) * Math.cos(a * Math.PI / 180), y + (r + 4.5) * Math.sin(a * Math.PI / 180), 3, K.bright, FLAT)) + circle(x, y, r - 1, "#3A2A6B", bold(color)) + `<g transform="translate(${x},${y})"><g class="whirl">${[0, 120, 240].map((a, i) => `<path transform="rotate(${a})" d="M0,0 Q${r * .5},${-r * .7} ${r * .82},0" fill="none" stroke="${[K.aqua, K.pink, K.bright][i]}" stroke-width="6" stroke-linecap="round"/>`).join("")}</g></g>`;
/* A spring to bounce on */
const spring = (x, y, size, color = K.coral) => set(x, y, size, slab(-20, -7, 40, 8, "#5C6F7E", 3) + `<g class="springy" ${late(x)}>${line("M-13,-9 L13,-15 L-13,-21 L13,-27 L-13,-33 L13,-38", "#33434F", 8) + line("M-13,-9 L13,-15 L-13,-21 L13,-27 L-13,-33 L13,-38", "#C5D3DA", 4)}${block3(-25, -50, 50, 13, color, 6)}${line("M-16,-45 H4", paler(color, .5), 3)}</g>`);

/* Floating ground: grass on top, chunky blocks under it. "glide" slides it from side to side, "lift" moves it up and down */
const island = (x, y, w, { top = K.grass, body = K.brick, way = "", tall = 34 } = {}) => {
  const n = Math.max(2, Math.round(w / 24)), s = w / n;
  return `<g transform="translate(${x},${y})"><g class="${way}" ${late(x)}>${piece3(`M4,8 H${w - 4} L${w - 14},${tall} Q${w / 2},${tall + 20} 14,${tall}Z`, body) + rows(Math.floor((w - 40) / 26), 26, (a, i) => box(a, 17 + i % 2 * 9, 13, 8, deeper(body, .14), 2, FLAT), 22) + piece3(`M0,4 Q0,-5 8,-5 H${w - 8} Q${w},-5 ${w},4 V9 ${rows(n, 1, () => `a${s / 2},${s / 2} 0 0 1 ${-s},0 `)}Z`, top) + line(`M10,0 H${w * .45}`, paler(top, .4), 3)}</g></g>`;
};
/* The ground everyone walks on: a soft fringe on top, and rows of chunky blocks all the way down */
function ground(top, soil, { block = 58, kind = "tiles", fringe = 30 } = {}) {
  let light = "", dark = "", marks = "";
  for (let r = 0, y = 26; r < 12; r++, y += block * .72) for (let i = 0, x = -500 - (r % 2) * block / 2; x < 880; i++, x += block) {
    const at = `M${x + 4},${y + 4} h${block - 8} v${block * .72 - 8} h${-block + 8}Z`, odd = (r * 5 + i * 3 + r * i) % 7;
    if (odd < 3) light += at; else if (odd === 5) dark += at;
    if (odd === 4 && kind === "tiles") marks += `M${x + block / 2},${y + 10} l${block * .2},${block * .24} l${-block * .2},${block * .24} l${-block * .2},${-block * .24}Z`;
  }
  let edge = "M-1500,-4 H1900 V13"; for (let x = 1900; x > -1500; x -= fringe) edge += ` a${fringe / 2},${fringe / 2} 0 0 1 ${-fringe},0`;
  return box(-1500, 0, 3400, 2000, soil, 0, FLAT) + shape(light, paler(soil, .1), `stroke="${paler(soil, .1)}" stroke-width="5"`) + shape(dark, deeper(soil, .1), `stroke="${deeper(soil, .1)}" stroke-width="5"`) + wash(marks, paler(soil, .28)) + wash("M-1500,0 H1900 V36 H-1500Z", deeper(soil, .3), .35) + shape(edge + "Z", top, bold(top)) + scratch("M-1500,3 H1900", paler(top, .35), 4);
}
/* A little window in the ground with something shining in it */
const nook = (x, y, w, h, art) => block3(x, y, w, h, "#5A2F22", 12) + set(x + w / 2, y + h / 2, 1, art);

/* ---------- Mushrooms ----------
   shape: dome, parasol, bell, or tiers.  pattern: rings, stripes, petals, scallops, or diamonds */
const CAPS = {
  dome: "M-60,0 C-66,-54 -34,-82 0,-82 C34,-82 66,-54 60,0 Q30,13 0,13 Q-30,13 -60,0Z", parasol: "M-74,0 C-62,-34 -28,-48 0,-54 C28,-48 62,-34 74,0 Q36,11 0,11 Q-36,11 -74,0Z",
  bell: "M-54,4 C-42,-10 -46,-92 0,-96 C46,-92 42,-10 54,4 Q28,15 0,15 Q-28,15 -54,4Z", tiers: "M-62,0 C-58,-24 -42,-30 -34,-32 C-44,-36 -34,-58 -20,-60 C-26,-78 -12,-90 0,-90 C12,-90 26,-78 20,-60 C34,-58 44,-36 34,-32 C42,-30 58,-24 62,0 Q30,13 0,13 Q-30,13 -62,0Z",
};
const MARKS = {
  rings: c => [[-34, -24, 12], [4, -52, 15], [36, -20, 11], [-6, -12, 8], [-40, -56, 7], [44, -52, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="6"/>`).join(""),
  stripes: c => [-60, -36, -12, 12, 36, 60].map((x, i) => i % 2 ? "" : paint(`M${x * .1},-100 L${x - 4},20 h24 L${x * .1 + 5},-100Z`, c, FLAT)).join("") + paint("M54,-10 L60,20 h20 L30,-70Z", c, FLAT),
  petals: c => [[-28, -26], [22, -44], [40, -8], [-6, -72], [-52, -6]].map(([x, y]) => rows(5, 72, a => `<ellipse cy="-8" rx="5" ry="8" transform="translate(${x},${y}) rotate(${a})" fill="${c}" ${FLAT}/>`) + circle(x, y, 4, K.gold, FLAT)).join(""),
  scallops: c => rows(4, 26, (y, r) => line(`M${-90 + r % 2 * 13},${y} ${"a13,13 0 0 0 26,0 ".repeat(7)}`, c, 5.5), -84),
  diamonds: c => rows(24, 1, i => { const x = -66 + (i % 6) * 26 + Math.floor(i / 6) % 2 * 13, y = -80 + Math.floor(i / 6) * 25; return paint(`M${x},${y - 9} l7,9 l-7,9 l-7,-9Z`, c, FLAT); }),
};
const mushroom = (x, y, tall, size, cap, trim, { shape: form = "dome", pattern = "rings", stem = K.cream, sway = false, door = false } = {}) => {
  const id = "cap" + ++clipCount, w = 17 * size, d = CAPS[form];
  return cut(`M${x - w},${y + 3} C${x - w * .6},${y - tall * .4} ${x - w * .75},${y - tall * .8} ${x - w * .8},${y - tall} H${x + w * .8} C${x + w * .75},${y - tall * .8} ${x + w * .6},${y - tall * .4} ${x + w},${y + 3}Z`, stem) + wash(`M${x + w * .25},${y - tall} H${x + w * .8} C${x + w * .75},${y - tall * .8} ${x + w * .6},${y - tall * .4} ${x + w},${y + 1} H${x + w * .4}Z`, deeper(stem, .14)) +
    scratch(rows(Math.floor(tall / 46), 46, r => `M${x - w * .5},${y - r} q${w * .3},7 ${w * .6},1 `, 22), deeper(stem, .22), 3.5) + cut(`M${x - w * 1.5},${y - tall + 12} q${w * .4},12 ${w * .75},2 q${w * .4},12 ${w * .75},0 q${w * .4},12 ${w * .75},-2 q${w * .4},8 ${w * .75},0 L${x + w},${y - tall - 2} H${x - w}Z`, paler(stem, .3)) +
    `<g transform="translate(${x},${y - tall}) scale(${size})"><g class="${sway ? "swayer" : ""}" ${late(x)}>${wash("M-54,2 Q0,24 54,2 Q0,-10 -54,2Z", deeper(stem, .3))}${shape(d, cap, FLAT)}<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${MARKS[pattern](trim)}${wash("M20,-110 C52,-70 46,-20 34,24 H90 V-110Z", deeper(cap, .25), .4)}${wash("M-60,-2 Q-30,11 0,11 Q30,11 60,-2 V30 H-60Z", deeper(cap, .2), .7)}</g>${shape(d, "none", bold(cap, .48))}${line({ dome: "M-44,-40 Q-38,-60 -20,-67", parasol: "M-46,-18 Q-30,-32 -12,-37", bell: "M-31,-44 Q-28,-72 -14,-82", tiers: "M-14,-66 Q-14,-78 -5,-81" }[form], paler(cap, .6), 5)}</g></g>`;
};
/* A mushroom somebody lives in */
const mushhouse = (x, y, size, cap, trim, pattern, glow = K.bright) => set(x, y, size, piece3("M-40,3 C-46,-30 -40,-56 -36,-70 H36 C40,-56 46,-30 40,3Z", K.cream) + piece3("M-15,3 V-26 Q-15,-42 0,-42 Q15,-42 15,-26 V3Z", K.teal) + circle(8, -18, 2.6, K.gold, FLAT) + [-27, 27].map(a => circle(a, -46, 8.5, glow, bold(K.brick)) + line(`M${a - 8},-46 h16 M${a},-54 v16`, deeper(K.brick, .4), 2.4)).join("") + slab(-24, -1, 48, 6, "#C8B48C", 2) + set(24, -110, 1, piece3("M-9,20 V-18 H9 V20Z", K.brick) + block3(-13, -26, 26, 9, paler(K.brick, .1), 3) + [0, 1, 2].map(i => `<g transform="translate(${4 + i * 5},${-38 - i * 13})"><circle class="glint" ${late(i * 2)} r="${5 + i * 2}" fill="#FFFFFF" ${FLAT}/></g>`).join("")) + mushroom(0, 0, 68, 1.12, cap, trim, { pattern }).replace(/^<path[^>]*>/, "").replace(/^.*?(?=<g transform="translate\(0,-68\))/s, ""));

/* Crystals, with their own light */
const crystal = (x, y, size, color, turn = 0) => set(x, y, size, piece3("M-12,4 L-16,-40 L0,-66 L16,-40 L12,4Z", color) + wash("M0,-66 L16,-40 L12,4 H3 L5,-38Z", deeper(color, .24)) + wash("M0,-66 L-16,-40 L-12,4 L-6,2 L-7,-38Z", paler(color, .5)), turn);
const gems = (x, y, size, color, i = 0) => circle(x, y - 30 * size, 62 * size, color, `${FLAT} opacity=".14"`) + circle(x, y - 30 * size, 38 * size, color, `${FLAT} opacity=".18"`) + crystal(x - 16 * size, y, size * .7, deeper(color, .1), -26) + crystal(x + 17 * size, y, size * .62, deeper(color, .1), 28) + crystal(x, y, size, color) + glint(x - 5 * size, y - 46 * size, size * 1.1, i) + glint(x + 22 * size, y - 34 * size, size * .7, i + 2);

/* Castle pieces: flags that flutter, and towers with pointed roofs */
const flag = (x, y, color, size = 1, way = 1) => set(x, y, size, line("M0,2 V-44", "#6B4A2E", 5) + circle(0, -46, 4.5, K.gold, bold(K.gold)) + `<g transform="scale(${way},1)"><g class="flutter" ${late(x)}>${shape("M2,-42 Q16,-50 28,-41 T52,-42 L42,-31 L52,-19 Q40,-12 28,-19 T2,-19Z", color, bold(color)) + star(18, -30, 6, K.bright, FLAT)}</g></g>`);
const banner = (x, y, w, h, color, trim = K.gold) => slab(x - w / 2 - 5, y - 5, w + 10, 7, trim, 3) + cut(`M${x - w / 2},${y} H${x + w / 2} V${y + h} L${x},${y + h - w * .42} L${x - w / 2},${y + h}Z`, color) + star(x, y + h * .4, w * .28, K.bright, rim(K.gold)) + scratch(`M${x - w / 2 + 5},${y + 4} V${y + h - 11} M${x + w / 2 - 5},${y + 4} V${y + h - 11}`, trim, 2.6);
const archway = (x, y, w, h, color, more = rim(color)) => shape(`M${x - w / 2},${y} V${y - h + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${y - h + w / 2} V${y}Z`, color, more);
function tower(x, y, w, h, wall, roof, { cap = "cone", trim = K.cream, window = K.bright, lights = 2, top = K.coral } = {}) {
  const a = x - w / 2, n = Math.max(3, Math.round(w / 15)), s = (w + 14) / (n * 2 - 1);
  return stones(a, a + w, y - h, y, wall, w / 2.6, 18) + wash(`M${x + w * .22},${y - h} H${a + w} V${y} H${x + w * .22}Z`, deeper(wall, .16), .55) + scratch(`M${a},${y - h} V${y} M${a + w},${y - h} V${y}`, deeper(wall, .42), 3.6) +
    slab(a - 7, y - h - 6, w + 14, 14, paler(wall, .2), 2) + rows(n, 1, i => slab(a - 7 + i * s * 2, y - h - 17, s, 12, paler(wall, .2), 1)) +
    (cap === "cone" ? cut(`M${a - 4},${y - h - 14} L${x},${y - h - 14 - w * 1.35} L${a + w + 4},${y - h - 14} Q${x},${y - h - 2} ${a - 4},${y - h - 14}Z`, roof) + wash(`M${x},${y - h - 14 - w * 1.35} L${a + w + 4},${y - h - 14} Q${x + w * .4},${y - h - 9} ${x + w * .16},${y - h - 8}Z`, deeper(roof, .2), .7) + rows(2, 1, i => scratch(`M${x - w * (.2 + .18 * i)},${y - h - 14 - w * (.93 - .45 * i)} q${w * (.2 + .18 * i)},${w * .14} ${w * (.4 + .36 * i)},0`, trim, 4.5))
      : cap === "onion" ? cut(`M${a + 2},${y - h - 14} C${a - w * .3},${y - h - 14 - w * .6} ${x - w * .1},${y - h - 14 - w * .75} ${x},${y - h - 14 - w * 1.25} C${x + w * .1},${y - h - 14 - w * .75} ${a + w * 1.3},${y - h - 14 - w * .6} ${a + w - 2},${y - h - 14}Z`, roof) + scratch(`M${x - w * .28},${y - h - 20} Q${x - w * .36},${y - h - w * .6} ${x},${y - h - w * 1.1} Q${x + w * .36},${y - h - w * .6} ${x + w * .28},${y - h - 20}`, trim, 4) : "") +
    (top ? flag(x, y - h - 12 - (cap === "cone" ? w * 1.35 : cap === "onion" ? w * 1.25 : 2), top, w / 62) : "") +
    rows(lights, 1, i => archway(x, y - h + 48 + i * Math.min(64, h / 2.6), w * .26, w * .5, window, `stroke="${deeper(wall, .5)}" stroke-width="4"`) + scratch(`M${x},${y - h + 48 + i * Math.min(64, h / 2.6) - w * .46} v${w * .44}`, deeper(wall, .5), 2.5));
}
/* The castle they are going to, small and far away. It is in every part of the trip */
const faraway = (x, y, size, color) => set(x, y, size, shape("M-60,4 V-34 H-46 V-70 L-34,-92 L-22,-70 V-46 H-14 V-104 L0,-132 L14,-104 V-46 H22 V-70 L34,-92 L46,-70 V-34 H60 V4Z", color, rim(color, .16)) + wash("M-9,4 V-16 a9,9 0 0 1 18,0 V4Z M-37,-52 h6 v-10 h-6Z M31,-52 h6 v-10 h-6Z M-3,-78 h6 v-13 h-6Z", deeper(color, .22)) + scratch("M0,-132 V-150 M-34,-92 V-104 M34,-92 V-104", deeper(color, .25), 3) + wash("M0,-150 l14,5 l-14,6Z M-34,-104 l10,4 l-10,4Z M34,-104 l10,4 l-10,4Z", K.coral, .8));

/* Who else lives here. Each one is new to this kingdom */
const hopper = color => `<g class="hopper">${shape("M-13,0 C-19,-20 -9,-27 0,-27 C9,-27 19,-20 13,0Z", color, bold(color))}${line("M-6,-26 q-5,-11 -11,-10 M6,-26 q5,-11 11,-10", deeper(color, .5), 3)}${circle(-17, -36, 3, K.bright, FLAT) + circle(17, -36, 3, K.bright, FLAT)}${circle(-4, -16, 2.6, INK, FLAT) + circle(5, -16, 2.6, INK, FLAT)}${line("M-3,-9 q4,4 7,0", INK, 2.2)}</g>`;
const snail = `<g>${shape("M-20,0 C-20,-9 6,-8 12,-10 L14,-22 Q22,-26 26,-18 Q28,-4 18,0Z", K.pink, bold(K.pink))}${line("M17,-23 l-2,-9 M23,-22 l3,-8", deeper(K.pink, .5), 2.6)}${circle(-4, -17, 14, K.gold, bold(K.gold))}${line("M-4,-17 q0,-5 5,-4 q5,3 2,8 q-5,5 -11,1 q-5,-7 1,-13", deeper(K.gold, .4), 2.6)}${circle(21, -16, 2.2, INK, FLAT)}</g>`;
const flitter = (x, y, color, i = 0) => `<g transform="translate(${x},${y})"><g class="flit" ${late(i)}>${[-1, 1].map(s => `<g transform="scale(${s},1)"><path class="wing" d="M1,0 C6,-16 20,-14 17,-3 C20,8 8,10 1,2Z" fill="${color}" ${bold(color)}/></g>`).join("")}${line("M0,-6 V7", INK, 4)}</g></g>`;
/* They wander across now and then, far behind everyone */
const stroller = (y, art, size, seconds, from = 0) => `<g transform="translate(0,${y}) scale(${size})"><g class="stroll" style="animation-duration:${seconds}s;animation-delay:-${from}s">${art}</g></g>`;

/* ============================================================
   PUZZLE 1: THE HILLS
   ============================================================ */
PAINTED.kingdomhills = () => heavens("#46AEE6", "#C4EBF6") + rays(286, -262, "#FFF6CF", .15) + circle(286, -262, 33, K.bright, rim(K.gold)) + circle(286, -262, 23, "#FFF1AE", FLAT) +
  puffy(74, -262, .74, undefined, undefined, 2) + puffy(-120, -215, 1, undefined, undefined, 5) + puffy(246, -186, .46, undefined, undefined, 7) + puffy(490, -240, 1, undefined, undefined, 4) +
  faraway(212, -96, .62, "#8FC3DF") + hill(212, 250, 104, "#8CCFB8", "round", "plain") + hill(20, 180, 92, "#7CC6A8", "peak", "plain") + hill(400, 220, 124, "#7CC6A8", "round", "plain") + hill(-200, 260, 110, "#8CCFB8", "round", "plain") + hill(590, 240, 96, "#8CCFB8", "peak", "plain") +
  hill(96, 128, 104, "#9BD14F", "round", "bands") + hill(306, 150, 86, "#9BD14F", "steps", "spots") + hill(-70, 150, 140, "#7CC24A", "peak", "zigzag") + hill(470, 170, 150, "#7CC24A", "round", "waves") + hill(-250, 160, 90, "#9BD14F", "round", "spots") + hill(640, 160, 90, "#9BD14F", "steps", "bands") +
  lollytree(152, -2, .62, "#3FA35A", 0) + lollytree(246, -2, .74, "#2E9A6E", 1) + lollytree(276, -2, .5, "#54B04A", 2) + lollytree(-24, -2, .8, "#2E9A6E", 3) + lollytree(420, -2, .8, "#3FA35A", 0) + lollytree(-160, -2, .9, "#54B04A", 1) +
  /* things to jump on */
  blocks(22, -176, "bsb") + tokens([[37, -198], [67, -204], [97, -198]]) + blocks(266, -148, "bwb", .86) + island(118, -224, 92, { way: "glide" }) + tokens([[142, -250], [164, -256], [186, -250]], .7) +
  stairs(-58, 3, "b", -1, .9) + stairs(330, 4, "b", 1, .9) + tubeway(8, 0, 58, 38, K.coral) + tubeway(-120, 0, 90, 46, K.aqua) + island(420, -190, 110, { way: "lift" }) + tokens([[446, -218], [475, -224], [504, -218]]) + blocks(-230, -170, "bscb") + tubeway(560, 0, 74, 46, K.coral) +
  bush(134, 0, .52, K.leaf) + bush(236, 0, .46, "#54B04A") + spring(56, 0, .56) + stroller(-1, hopper(K.plum), .62, 46, 12) + flitter(140, -128, K.pink, 1) +
  ground(K.grass, K.brick) + bloom(28, 6, .7, K.pink) + bloom(118, 8, .56, "#FFFFFF") + bloom(262, 6, .66, K.coral) + bloom(352, 8, .7, "#FFFFFF") + bloom(-60, 6, .8, K.coral) + bloom(450, 6, .8, K.pink) +
  nook(28, 78, 92, 52, tokens([[-24, 0], [0, 0], [24, 0]], .72)) + nook(262, 64, 60, 52, star(0, 1, 17, K.gold, bold(K.gold))) + nook(170, 126, 66, 46, set(0, 17, .9, hopper(K.aqua)));

/* ============================================================
   PUZZLE 2: THE MUSHROOM FOREST. High paths, then a village
   ============================================================ */
const forest = (seed = 0) => heavens("#5B6FC9", "#F6CBD2", -330, -10, 6) + circle(seed ? 88 : 262, -258, 30, "#FFF2C4", rim("#F1D98C")) + puffy(seed ? 250 : 96, -278, .52, "#FBE3F0", "#E4C3E4", 3) +
  faraway(seed ? 118 : 250, -120, .5, "#A79BD6") + wide(74, (x, i) => mushroom(x + seed, 6, 110 + (i * 37) % 70, .8 + (i % 3) * .12, ["#9C93D4", "#A890D0", "#8EA0D8"][i % 3], "#B9B2E4", { shape: ["parasol", "dome", "bell", "tiers"][(i + seed) % 4], pattern: ["scallops", "stripes", "diamonds"][i % 3], stem: "#BFB8E2" })) +
  wash("M-1500,-46 Q-600,-74 200,-48 T1900,-54 V20 H-1500Z", "#7FB8B0", .85);
PAINTED.mushroompaths = () => forest() +
  mushroom(40, 4, 196, 1.02, "#F2694F", "#FFE3B0", { shape: "parasol", pattern: "scallops", sway: true }) + mushroom(316, 4, 168, 1.16, "#1F9C9C", "#BDF0DC", { pattern: "petals", sway: true }) + mushroom(130, 4, 104, .6, "#F7B32E", "#FFF1C0", { shape: "tiers", pattern: "stripes" }) + mushroom(236, 4, 90, .56, "#8E55B4", "#F2B6DE", { shape: "bell", pattern: "diamonds" }) +
  mushroom(-90, 4, 150, 1.2, "#8E55B4", "#F2B6DE", { pattern: "rings", sway: true }) + mushroom(470, 4, 210, 1.2, "#F2694F", "#FFE3B0", { shape: "tiers", pattern: "petals", sway: true }) + mushroom(-240, 4, 190, 1.1, "#1F9C9C", "#BDF0DC", { shape: "parasol", pattern: "stripes" }) + mushroom(600, 4, 130, 1.1, "#F7B32E", "#FFF1C0", { pattern: "scallops" }) +
  /* a walkway strung between the tall ones */
  tube("M92,-214 Q170,-184 250,-204", "#8A5A34", 4, 4) + rows(9, 17, (x, i) => slab(x, -204 + 19 * Math.sin((i + .5) / 9 * Math.PI) - i * -.4, 14, 9, i % 2 ? "#C78A4E" : "#D99E5E", 2), 96) + tokens([[126, -224], [164, -216], [202, -220]], .72) +
  mushroom(82, 2, 24, .36, K.pink, "#FFFFFF", { pattern: "rings" }) + mushroom(278, 2, 20, .32, K.coral, K.bright, { shape: "bell", pattern: "stripes" }) + spring(20, 0, .54, "#8E55B4") + flitter(196, -142, K.aqua, 1) + flitter(290, -262, K.bright, 2) + stroller(-1, snail, .66, 70, 30) +
  ground("#4FB38A", "#8A5AA0", { fringe: 34, block: 62, kind: "plain" }) + rows(9, 1, i => { const x = -40 + i * 58, y = 58 + (i * 47) % 78; return Math.abs(x - 192) < 62 ? "" : set(x, y, .5 + (i % 3) * .1, shape("M-9,14 L-6,-6 H6 L9,14Z", K.cream, FLAT) + shape("M-26,-4 C-26,-26 26,-26 26,-4 Q0,6 -26,-4Z", [K.pink, K.aqua, K.gold][i % 3], bold("#8A5AA0"))); });
PAINTED.mushroomvillage = () => forest(37) +
  mushroom(-10, 4, 214, 1.1, "#8E55B4", "#F2B6DE", { shape: "tiers", pattern: "diamonds", sway: true }) + mushroom(366, 4, 226, 1.05, "#F7B32E", "#FFF6D2", { shape: "bell", pattern: "petals", sway: true }) + mushroom(196, 4, 176, .92, "#F48FA8", "#FFE4EC", { shape: "parasol", pattern: "stripes", sway: true }) + mushroom(520, 4, 180, 1.2, "#1F9C9C", "#BDF0DC", { pattern: "rings" }) + mushroom(-170, 4, 170, 1.2, "#F2694F", "#FFE3B0", { pattern: "stripes" }) +
  mushhouse(78, 0, 1, "#F2694F", "#FFE9C4", "petals") + mushhouse(296, 0, .92, "#1F9C9C", "#D7F5E4", "scallops") + mushhouse(-96, 0, 1.05, "#F7B32E", "#FFF6D2", "rings") + mushhouse(448, 0, 1.05, "#8E55B4", "#F2B6DE", "stripes") +
  tube("M108,-150 Q196,-112 268,-146", "#5A3F6E", 2.5, 3) + rows(6, 1, i => { const t = (i + .5) / 6, x = 108 + 160 * t, y = -150 + 30 * Math.sin(t * Math.PI); return circle(x, y + 10, 13, K.bright, `${FLAT} class="glimmer" opacity=".3"`) + ball(x, y + 9, 6.5, [K.coral, K.bright, K.aqua][i % 3]); }) +
  mushroom(142, 2, 30, .4, K.aqua, "#FFFFFF", { shape: "bell", pattern: "rings" }) + mushroom(246, 2, 22, .34, K.gold, K.coral, { pattern: "stripes" }) + mushroom(16, 2, 26, .36, K.pink, "#FFFFFF", { pattern: "petals" }) + tubeway(356, 0, 44, 32, K.plum) + flitter(170, -200, K.bright, 1) + stroller(-1, hopper(K.coral), .6, 52, 20) +
  ground("#4FB38A", "#8A5AA0", { fringe: 34, block: 62, kind: "plain" }) + rows(7, 1, i => ellipse(40 + i * 52, 44 + (i % 2) * 9, 18, 7, "#C9A8D8", bold("#8A5AA0", .3))) + nook(36, 84, 80, 50, set(0, 15, .7, snail)) + nook(258, 92, 70, 48, set(0, 18, .5, mushroom(0, 0, 18, .7, K.coral, K.cream, {})));

/* ============================================================
   PUZZLE 3: UNDER THE GROUND. The crystal cave, then the old works
   ============================================================ */
const arches = (color, y, h, gap = 180, from = -520) => rows(8, gap, x => stones(x, x + 40, -h, y, color, 26, 18) + slab(x - 7, -h - 4, 54, 14, paler(color, .16)) + slab(x - 7, y - 14, 54, 15, paler(color, .1)), from) + rows(8, gap, x => scratch(`M${x + 40},${-h} A${(gap - 40) / 2},${(gap - 40) / 2} 0 0 1 ${x + gap},${-h}`, deeper(color, .3), 26) + scratch(`M${x + 40},${-h} A${(gap - 40) / 2},${(gap - 40) / 2} 0 0 1 ${x + gap},${-h}`, color, 20) + rows(7, 1, i => { const a = Math.PI * (i + .5) / 7, r = (gap - 40) / 2; return scratch(`M${x + 40 + r - Math.cos(a) * (r - 9)},${-h - Math.sin(a) * (r - 9)} L${x + 40 + r - Math.cos(a) * (r + 9)},${-h - Math.sin(a) * (r + 9)}`, deeper(color, .28), 2.6); }), from);
const drips = (color, y, seed = 0) => { let d = `M-1500,-2000 V${y} H-520`; for (let i = 0, x = -520; x < 900; i++, x += 46) d += ` L${x + 23},${y + 22 + (i * 31 + seed) % 62} L${x + 46},${y + (i * 13) % 14}`; return d + " H1900 V-2000Z"; };
const under = () => box(-1500, -2000, 3400, 4100, "#17375C", 0, FLAT) + wash("M-1500,-150 Q-300,-250 192,-236 T1900,-150 V60 H-1500Z", "#1F5078") + wash("M-1500,-90 Q-100,-196 192,-188 T1900,-90 V60 H-1500Z", "#2A6A90");
PAINTED.crystalcave = () => under() +
  gems(84, -18, 1.1, "#2F83A6", 1) + gems(292, -14, 1.3, "#2F83A6", 2) + shape(drips("#1D4A6E", -262, 9), "#1D4A6E", rim("#1D4A6E")) + arches("#33698C", 0, 116, 178, -524) +
  /* passages to who knows where */
  archway(76, 0, 74, 92, "#0F2540", bold("#33698C")) + archway(76, 0, 52, 74, "#0A1A30", FLAT) + portal(306, -56, 27, K.teal) + slab(288, -22, 36, 24, K.stone) + `<g class="blinker">${circle(66, -34, 4.5, K.bright, FLAT) + circle(84, -34, 4.5, K.bright, FLAT)}</g>` +
  blocks(24, -172, "tst", .92) + tokens([[38, -194], [66, -200], [94, -194]], .74) + island(238, -196, 88, { top: K.aqua, body: K.stone, way: "lift" }) + tokens([[262, -222], [284, -228], [306, -222]], .74) + shape(drips("#122B49", -304), "#122B49", rim("#122B49", .5)) +
  gems(24, 2, .92, K.pink, 1) + gems(140, 2, .5, K.aqua, 2) + gems(348, 2, .9, "#8C7BF0", 3) + gems(-90, 2, 1.2, K.aqua, 4) + gems(440, 2, 1.3, K.pink, 5) + gems(-230, 2, 1, "#8C7BF0", 1) + gems(570, 2, 1, K.bright, 2) + tubeway(-160, 0, 80, 44, K.coral) + tubeway(510, 0, 90, 44, K.gold, K.coral) +
  stroller(-1, hopper("#8C7BF0"), .56, 58, 8) + ground("#2FA7A6", "#255579", { block: 54 }) + nook(30, 70, 84, 54, tokens([[-20, 0], [20, 0]], .8)) + nook(256, 82, 76, 54, set(0, 22, .56, crystal(-20, 0, 1, K.pink, -12) + crystal(20, 0, .8, K.aqua, 12) + crystal(0, 0, .9, K.bright))) + set(172, 152, .5, crystal(0, 0, 1, "#8C7BF0", 20));
PAINTED.underworks = () => under() + shape(drips("#1D4A6E", -286, 20), "#1D4A6E", rim("#1D4A6E")) +
  stones(-500, 860, -196, 0, "#2B5F86", 62, 28) + slab(-500, -206, 1360, 26, "#33698C", 0) + wide(44, (x, i) => i % 2 ? star(x + 14, -192, 8, K.aqua, FLAT) : wash(`M${x + 6},-193 l8,-8 l8,8 l-8,8Z`, K.gold)) +
  /* the big machine that moves the platforms */
  cog(96, -122, 46, 12, "#C98B3A") + cog(163, -152, 27, 8, K.teal, -1) + cog(296, -112, 54, 14, "#C98B3A", -1) + cog(226, -160, 22, 8, K.coral) + cog(-80, -120, 50, 12, K.teal) + cog(470, -120, 50, 12, "#C98B3A") + tube("M-500,-232 H60 V-262 H330 V-232 H860", K.coral, 14, 7) + rows(9, 150, x => slab(x, -243, 20, 24, K.gold, 3), -420) +
  chain(28, -320, -168) + chain(82, -320, -168) + island(10, -168, 92, { top: K.gold, body: K.stone, way: "" }) + tokens([[34, -194], [56, -200], [78, -194]], .74) + chain(274, -320, -196) + chain(346, -320, -196) + island(262, -196, 98, { top: K.gold, body: K.stone }) + set(310, -198, .62, gems(0, 0, 1, K.pink, 2)) +
  /* a river of warm honey light, down where nobody can fall in */
  archway(30, 0, 62, 74, "#0F2540", bold("#33698C")) + archway(30, 0, 44, 58, "#F0922E", FLAT) + glowAt(30, -24, .7, K.gold) + archway(344, 0, 62, 74, "#0F2540", bold("#33698C")) + archway(344, 0, 44, 58, "#F0922E", FLAT) + glowAt(344, -24, .7, K.gold) + archway(-120, 0, 62, 74, "#F0922E", bold("#33698C")) + archway(500, 0, 62, 74, "#F0922E", bold("#33698C")) +
  shape(drips("#122B49", -318), "#122B49", rim("#122B49", .5)) + gems(112, 2, .46, K.aqua, 1) + gems(272, 2, .5, "#8C7BF0", 3) + spring(-30, 0, .6, K.gold) + ground("#C98B3A", "#255579", { block: 54, fringe: 24 }) +
  cut("M-1500,92 H1900 V150 H-1500Z", "#17375C") + shape("M-1500,112 " + rows(43, 1, () => "q20,-12 40,0 t40,0 ") + "V150 H-1500Z", "#F0922E", bold("#F0922E")) + scratch("M-1500,124 " + rows(43, 1, () => "q20,-9 40,0 t40,0 "), K.bright, 4) + [40, 128, 250, 330].map((x, i) => glint(x, 132, .8, i, K.bright)).join("");

/* ============================================================
   PUZZLE 4: UP IN THE SKY. A cloud road, a rainbow, and a peak
   ============================================================ */
const below = (color, snow) => wide(150, (x, i) => shape(`M${x - 96},260 L${x - 8},${150 - i % 3 * 16} L${x + 10},${158 - i % 3 * 16} L${x + 104},260Z`, color, rim(color, .14)) + shape(`M${x - 34},${178 - i % 3 * 16} L${x - 8},${150 - i % 3 * 16} L${x + 10},${158 - i % 3 * 16} L${x + 32},${180 - i % 3 * 16} l-12,-3 l-10,10 l-12,-9 l-12,9 l-10,-10Z`, snow, FLAT)) + wash("M-1500,262 " + rows(17, 1, () => "q100,-34 200,0 ") + "V2000 H-1500Z", paler(color, .28)) + wash("M-1500,316 " + rows(17, 1, () => "q100,28 200,0 ") + "V2000 H-1500Z", paler(color, .46)) + wash("M-1500,392 " + rows(17, 1, () => "q100,-26 200,0 ") + "V2000 H-1500Z", paler(color, .62));
const RAINBOW = ["#EF5B47", "#F79A35", "#FBD54A", "#6CC45A", "#3FA9D8", "#8A62C0"];
const bow = (x, y, r, w, see = 1) => `<g opacity="${see}">${RAINBOW.map((c, i) => `<path d="M${x - r + i * w},${y} A${r - i * w},${r - i * w} 0 0 1 ${x + r - i * w},${y}" fill="none" stroke="${c}" stroke-width="${w + 1}"/>`).join("")}</g>`;
/* A path made of cloud, with nothing but sky under it */
const cloudroad = (top = "#FFFFFF", shade = "#BFE3F2") => { let d = "M-1500,-5 H1900 V22", e = "M-1500,18 H1900 V22"; for (let x = 1900, i = 0; x > -1500; i++) { const w = [54, 38, 66, 44][i % 4]; d += ` a${w / 2},${w * .44} 0 0 1 ${-w},0`; e += ` a${w / 2},${w * .44} 0 0 1 ${-w},0`; x -= w; } return shape(d + "Z", shade, bold(shade, .3)) + shape(d.replaceAll("V22", "V8") + "Z", top, FLAT) + scratch("M-1500,-4 H1900", deeper(shade, .34), 3.6); };
/* A balloon ship drifting by */
const airship = (x, y, size, color) => set(x, y, size, `<g class="drift">${line("M-26,18 L-18,40 M26,18 L18,40 M0,20 V40", "#6B4A2E", 3)}${shape("M-64,0 C-60,-34 60,-34 66,0 C60,30 -60,30 -64,0Z", color, bold(color))}${paint("M-22,-25 C-34,-10 -34,10 -22,21 L22,21 C34,10 34,-10 22,-25Z", K.cream)}${star(0, 0, 15, K.gold, bold(K.gold))}${shape("M56,-6 L84,-24 V22 L56,8Z", K.gold, bold(K.gold))}${block3(-24, 38, 48, 18, K.brick, 7)}</g>`);
PAINTED.cloudroad = () => heavens("#2E9BE0", "#BDEBF7", -330, 170, 6) + rays(70, -250, "#FFF6CF", .14) + circle(70, -250, 30, K.bright, rim(K.gold)) + bow(210, 0, 196, 11, .92) + faraway(300, -170, .54, "#A9D6EE") + puffy(300, -156, .74, undefined, undefined, 3) + puffy(20, -170, .5, undefined, undefined, 6) + airship(136, -206, .5, K.coral) +
  below("#7FB7C9", "#EAF7FB") + puffy(60, 126, .9, "#F4FCFF", "#CDE9F4", 2) + puffy(320, 112, 1, "#F4FCFF", "#CDE9F4", 5) + puffy(-120, 130, 1, "#F4FCFF", "#CDE9F4", 1) + puffy(520, 120, 1, "#F4FCFF", "#CDE9F4", 4) +
  island(14, -108, 84, { way: "lift" }) + tokens([[36, -136], [56, -142], [76, -136]], .74) + island(278, -128, 78, { body: K.plum, top: K.pink, way: "glide" }) + set(316, -132, .5, lollytree(0, 0, 1, K.leaf, 1)) + blocks(228, -244, "bgb", .8) + island(-170, -120, 120, { way: "glide" }) + tubeway(-110, -122, 54, 34, K.coral) + island(430, -100, 120, { way: "lift" }) + set(490, -104, .8, lollytree(0, 0, 1, "#2E9A6E", 3)) + flitter(170, -122, K.bright, 1) +
  cloudroad() + spring(30, -2, .54, K.aqua) + bloom(352, 2, .6, K.coral) + glint(120, 10, .7, 1, K.gold) + glint(270, 8, .7, 3, K.gold);
PAINTED.rainbowroad = () => heavens("#3C8FE0", "#FBD9E4", -330, 170, 7) + faraway(66, -158, .62, "#A6B8EA") + puffy(66, -140, .8, "#FFF6FA", "#E9D4EC", 1) + puffy(300, -266, .6, "#FFF6FA", "#E9D4EC", 4) + puffy(-150, -220, 1, "#FFF6FA", "#E9D4EC", 2) + puffy(500, -190, 1, "#FFF6FA", "#E9D4EC", 6) +
  below("#8FA6D2", "#FFF3F8") + puffy(30, 150, 1, "#FFF6FA", "#E9D4EC", 3) + puffy(250, 138, .9, "#FFF6FA", "#E9D4EC", 1) + puffy(430, 150, 1, "#FFF6FA", "#E9D4EC", 5) +
  island(244, -166, 104, { way: "lift" }) + set(296, -170, .56, tower(0, 0, 52, 70, K.cream, K.coral, { lights: 1, top: K.aqua })) + island(-6, -96, 78, { top: K.gold, body: K.coral, way: "glide" }) + arcOf(120, 232, -216, 34, 5) + airship(-190, -130, .8, K.teal) + island(440, -110, 110, { way: "glide", body: K.plum, top: K.pink }) +
  /* the road itself, one color at a time */
  RAINBOW.map((c, i) => box(-1500, -5 + i * 10, 3400, 11, c, 0, FLAT)).join("") + scratch("M-1500,-5 H1900 M-1500,56 H1900", "#7A4B7E", 4) + wide(64, x => wash(`M${x},-3 h9 l-16,58 h-9Z`, "#FFFFFF", .28)) + wide(180, x => puffy(x, 66, .56, "#FFF6FA", "#E9D4EC", 2), -420) + [[34, 14], [110, 38], [268, 22], [340, 44]].map(([x, y], i) => glint(x, y, .8, i)).join("");
PAINTED.skypeak = () => heavens("#5C74DE", "#FFC4CF", -330, 90, 8) + circle(300, -70, 44, "#FFE9A6", FLAT) + circle(300, -70, 60, "#FFE9A6", `${FLAT} opacity=".35"`) + [[36, -282], [120, -304], [196, -270], [250, -312], [330, -270], [80, -236], [-90, -250], [460, -280]].map(([x, y], i) => glint(x, y, .8, i, "#FFF6CF")).join("") +
  faraway(306, -122, .8, "#8E7BC4") + puffy(306, -100, .9, "#FFE3D6", "#F2B9BE", 2) + puffy(50, -186, .7, "#FFE3D6", "#F2B9BE", 4) + puffy(-140, -160, 1, "#FFE3D6", "#F2B9BE", 1) + puffy(540, -200, 1, "#FFE3D6", "#F2B9BE", 6) + below("#8C78BE", "#FFE3D6") + puffy(100, 150, 1, "#FFE3D6", "#F2B9BE", 3) + puffy(330, 142, 1, "#FFE3D6", "#F2B9BE", 5) +
  island(8, -118, 88, { way: "lift" }) + set(52, -122, .5, lollytree(0, 0, 1, "#2E9A6E", 0)) + arcOf(116, 272, -190, 46, 7) + island(300, -172, 80, { body: K.teal, top: K.aqua, way: "glide" }) + portal(-130, -60, 34, K.gold) + blocks(430, -140, "bsbsb") +
  /* the last big island before the castle */
  shape("M-1500,20 H1900 V52 L700,60 L560,150 L470,74 L372,190 L300,96 L226,232 L150,104 L84,180 L20,80 L-70,160 L-160,64 L-1500,52Z", K.brick, bold(K.brick)) + wash("M40,44 l24,0 l-10,40Z M130,48 l30,0 l-8,34Z M222,52 l34,0 l-24,64Z M318,48 l26,0 l-6,44Z", deeper(K.brick, .2)) + `<g>${ground(K.grass, K.brick).match(/<path[^>]*d="M-1500,-4[^>]*>/)[0]}</g>` + scratch("M-1500,3 H1900", paler(K.grass, .35), 4) + bloom(24, 6, .7, K.pink) + bloom(110, 8, .6, "#FFFFFF") + bloom(286, 6, .7, K.coral) + bush(344, 0, .5, K.leaf);

/* ============================================================
   PUZZLE 5: THE CASTLE. The drawbridge, then the throne room
   ============================================================ */
PAINTED.castlegate = () => heavens("#3E8FDB", "#FFE1B8", -330, -10, 6) + rays(192, -150, "#FFF6CF", .2) + puffy(20, -286, .7, undefined, undefined, 2) + puffy(350, -250, .6, undefined, undefined, 5) + puffy(-170, -230, 1, undefined, undefined, 1) + puffy(560, -230, 1, undefined, undefined, 4) + hill(-150, 260, 90, "#7CC24A", "round", "bands") + hill(540, 260, 90, "#7CC24A", "round", "waves") +
  tower(96, -20, 46, 226, "#F2C48A", K.teal, { lights: 3, top: K.coral }) + tower(290, -20, 46, 226, "#F2C48A", K.teal, { lights: 3, top: K.coral }) + tower(192, -20, 84, 208, K.cream, K.coral, { lights: 0, top: K.gold }) + tower(42, -20, 40, 146, "#F4A98E", K.plum, { cap: "onion", lights: 2, top: K.aqua }) + tower(342, -20, 40, 146, "#F4A98E", K.plum, { cap: "onion", lights: 2, top: K.aqua }) +
  stones(-90, 474, -108, -20, "#F2C48A", 40, 20) + slab(-98, -116, 580, 12, paler("#F2C48A", .3)) + wide(30, x => slab(x, -128, 17, 14, paler("#F2C48A", .3), 1), -92, 478) + tower(-90, -20, 62, 176, K.cream, K.coral, { lights: 2, top: K.teal }) + tower(474, -20, 62, 176, K.cream, K.coral, { lights: 2, top: K.teal }) + tower(-160, -20, 44, 110, "#F4A98E", K.plum, { cap: "onion" }) + tower(544, -20, 44, 110, "#F4A98E", K.plum, { cap: "onion" }) +
  /* the rose window, the gate, and the bridge that comes down */
  circle(192, -186, 25, K.gold, bold(K.gold)) + circle(192, -186, 19, "#3F7FC0", rim("#3F7FC0")) + star(192, -185, 17, K.bright, rim(K.gold)) + banner(66, -100, 26, 58, K.coral) + banner(318, -100, 26, 58, K.coral) + banner(20, -96, 22, 48, K.teal) + banner(364, -96, 22, 48, K.teal) +
  archway(192, -18, 108, 142, K.coral, bold(K.coral)) + archway(192, -18, 88, 130, "#FFE9A6", bold(K.coral)) + rays(192, -60, "#FFFFFF", 0) + archway(192, -18, 60, 96, "#FFF6D8", FLAT) + set(192, -20, .5, star(0, -90, 24, K.gold, rim(K.gold))) +
  shape("M-1500,-22 H1900 V-2 H-1500Z", "#23B0B4", bold("#1F8F96")) + scratch("M-1500,-13 " + rows(57, 1, () => "q15,-7 30,0 t30,0 "), "#A8F2E4", 3.4) + [[14, -12], [70, -9], [118, -14], [270, -9], [330, -13], [368, -8]].map(([x, y], i) => glint(x, y, .9, i, "#E8FFF6")).join("") +
  `<g transform="translate(192,-18)"><g class="bridge">${piece3("M-44,0 V-86 A44,44 0 0 1 44,-86 V0Z", "#B9713C") + line("M-29,-2 V-118 M-14,-2 V-128 M0,-2 V-130 M14,-2 V-128 M29,-2 V-118", deeper("#B9713C", .34), 3) + slab(-44, -92, 88, 10, K.gold) + slab(-44, -30, 88, 10, K.gold) + star(0, -60, 17, K.bright, bold(K.gold))}</g></g>` +
  box(-1500, 0, 3400, 2000, "#F2D9A8", 0, FLAT) + paving("#F0CF95") + shape("M-1500,-5 H1900 V9 H-1500Z", K.coral, bold(K.coral)) + wide(40, x => box(x, -3, 20, 10, K.cream, 0, FLAT)) + shape("M146,9 H238 L330,2000 H54Z", K.coral, bold(K.coral)) + scratch("M154,9 L74,1200 M230,9 L310,1200", K.gold, 5) + bush(16, 34, .62, K.leaf) + bush(366, 34, .62, K.leaf) + bloom(52, 30, .8, K.pink) + bloom(330, 30, .8, "#FFFFFF") + stroller(-12, set(0, 0, 1, shape("M-14,0 C-14,-12 10,-13 14,-3 L24,-10 L23,4 L13,2 Q0,9 -14,0Z", K.gold, bold(K.gold)) + circle(-7, -4, 1.8, INK, FLAT)), .5, 40, 12);
PAINTED.throneroom = () => { const wall = "#4A67B4", pane = (x, y) => archway(x, y, 54, 112, K.gold, bold(K.gold)) + archway(x, y - 5, 42, 100, "#8FE0F2", rim("#3F7FC0")) + inside(`M${x - 21},${y - 5} V${y - 84} A21,21 0 0 1 ${x + 21},${y - 84} V${y - 5}Z`, box(x - 21, y - 40, 42, 40, "#6FBF3F", 0, FLAT) + circle(x - 10, y - 36, 17, "#9BD14F", FLAT) + star(x, y - 74, 15, K.bright, FLAT) + rays(x, y - 74, "#FFFFFF", 0) + box(x - 21, y - 16, 42, 14, K.coral, 0, FLAT)) + scratch(`M${x},${y - 104} V${y - 5} M${x - 21},${y - 40} H${x + 21} M${x - 21},${y - 72} H${x + 21}`, deeper(K.gold, .5), 3);
  return box(-1500, -2000, 3400, 4100, wall, 0, FLAT) + wide(48, (x, i) => i % 2 ? box(x, -2000, 24, 2000, "#435EA8", 0, FLAT) : "") + wide(48, x => star(x + 36, -40 - (x * 7 & 127) * 1.6, 5, "#7E97DA", FLAT)) + pane(62, -92) + pane(322, -92) + pane(-110, -92) + pane(494, -92) +
    slab(-1500, -74, 3400, 74, "#8A4C9C") + wide(46, x => slab(x, -66, 34, 52, "#9C5BAF", 3) + star(x + 17, -40, 7, K.gold, FLAT)) + slab(-1500, -80, 3400, 9, K.gold) +
    /* a great gold star over the throne, with light behind it */
    circle(192, -196, 96, K.bright, `${FLAT} opacity=".14" class="glimmer"`) + `<g transform="translate(192,-190)"><g class="whirl slow">${rows(12, 30, a => `<path d="M0,-34 L-9,-86 H9Z" transform="rotate(${a})" fill="${K.bright}" opacity=".5" ${FLAT}/>`)}</g></g>` +
    cut("M118,-24 V-196 Q118,-248 192,-250 Q266,-248 266,-196 V-24Z", K.coral) + scratch("M130,-28 V-194 Q132,-236 192,-238 Q252,-236 254,-194 V-28", K.gold, 5) + star(192, -206, 27, K.gold, bold(K.gold)) + star(192, -206, 14, K.bright, FLAT) +
    piece3("M146,-20 V-148 L160,-164 L176,-150 L192,-172 L208,-150 L224,-164 L238,-148 V-20Z", K.gold) + shape("M158,-46 V-136 Q192,-152 226,-136 V-46Z", K.teal, bold(K.teal)) + [[176, -118], [208, -118], [192, -96], [176, -74], [208, -74]].map(([x, y]) => circle(x, y, 3.4, K.gold, FLAT)).join("") + block3(136, -64, 22, 46, K.gold, 7) + block3(226, -64, 22, 46, K.gold, 7) + block3(150, -46, 84, 28, K.coral, 6) +
    slab(98, -20, 188, 11, K.cream) + slab(78, -10, 228, 12, paler("#F2C48A", .3)) +
    [6, 122 - 14, 276, 378, -64, 448].map((x, i) => i > 0 && i < 3 ? "" : set(x, 0, 1, slab(-17, -330, 34, 330, K.cream, 0) + rows(11, 34, y => paint(`M-15,${y} L15,${y - 18} v15 L-15,${y + 15}Z`, K.coral, FLAT), -310) + slab(-24, -16, 48, 17, K.gold) + slab(-24, -300, 48, 13, K.gold))).join("") +
    banner(120 - 8, -262, 30, 78, K.teal) + banner(272, -262, 30, 78, K.teal) + shape("M-1500,-2000 V-318 " + rows(38, 1, i => "q45,56 90,0 ") + "V-2000Z", K.coral, bold(K.coral)) + scratch("M-1500,-326 " + rows(38, 1, () => "q45,56 90,0 "), K.gold, 5) +
    [[44, -278], [340, -278]].map(([x, y]) => glowAt(x, y + 14, .6, K.bright) + scratch(`M${x},-330 V${y}`, K.gold, 4) + set(x, y + 12, .62, tokenArt)).join("") +
    roomArt({ near: "#8A4C9C", far: "#8A4C9C", ground: "#F4E3BE", tile: "#7CC7C4" }, -480, 860).replace(/^.*?(?=<rect x="-1500")/s, "") + shape("M146,0 H238 L330,2000 H54Z", K.coral, bold(K.coral)) + scratch("M154,2 L74,1200 M230,2 L310,1200", K.gold, 5) + motes(8, -300, -60, "#FFF1AE"); };
Object.assign(SCENERY, { bold, piece3, block3, ball, wide, late, heavens, rays, puffy, inside, bush, bloom, archway, glint, stroller, flitter });
}
