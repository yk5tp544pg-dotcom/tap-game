/* ============================================================
   THE TROUPE'S COSTUMES. Two sets of clothes for the whole cast:
     the kingdom   royalty, racers, builders, a mushroom, a dinosaur
     the temple    a 1930s expedition looking for lost treasure

   In those two levels everybody wears theirs on their own
   ("everyone" in levels.js), and finishing the level wins it for good.

   TROUPE, at the end, is the list: who wears what. Above it are the
   sewing kit (pieces that fit any body), the hats, and the drawings.
   The shaggy one already has both, in wardrobe.js.
   ============================================================ */

{                                         // everything in here is only for this file
/* ---------- Everyone's measurements ----------
   body   the middle, the chin, half the width, and the bottom edge of the clothes
   head   where a hat sits: the middle, the height, half the width, and its tilt */
const FITS = {
  curly:      { body: [224, 320, 205, 444], head: [214, 82, 136, -3],  cloth: (c, i) => solid(ROUND_NECK, c, { inside: i }) },
  sunglasses: { body: [223, 318, 205, 442], head: [222, 78, 126, 3],   cloth: (c, i) => solid(HER_TOP, c, { inside: i }) },
  mustache:   { body: [224, 320, 208, 445], head: [240, 74, 134, 3],   cloth: (c, i) => solid(DAD_ROUND, c, { inside: i }) },
  catglasses: { body: [223, 288, 186, 443], head: [230, 82, 148, 4],   cloth: (c, i) => onNana(bigShape(NANA_TOP, c, unfit(i, NANA_X, NANA_Y, NANA_SIZE), 32)) },
  goatee:     { body: [198, 262, 166, 396], head: [212, 62, 128, 5],   cloth: (c, i) => onRoller(bigShape(ROLL_ROUND, c, unfit(i, ROLL_X, ROLL_Y, ROLL_SIZE))) },
  beard:      { body: [224, 296, 198, 441], head: [214, 76, 122, 3] },
  golfer:     { body: [224, 288, 198, 441], head: [226, 74, 120, 3] },
  wavy:       { body: [224, 285, 198, 441], head: [214, 84, 134, 3] },
  stubble:    { body: [224, 280, 198, 441], head: [232, 70, 122, 3] },
  redhead:    { body: [224, 290, 198, 441], head: [220, 76, 138, -3] },
  specs:      { body: [224, 291, 198, 441], head: [220, 80, 132, 3] },
  jolly:      { body: [224, 291, 198, 441], head: [217, 62, 112, 3] },
  aussie:     { body: [224, 268, 152, 438], head: [214, 60, 84, 2],    cloth: (c, i) => onAus(ausShape(AUS_BODY, c, unfit(i, AUS_X, AUS_Y, AUS_SIZE))) },
  chihuahua:  { body: [222, 296, 156, 437], head: [210, 98, 72, -4],   cloth: (c, i) => onPup(pupShape(PUP_BODY, c, unfit(i, PUP_X, PUP_Y, PUP_SIZE))) },
};
const EDGE = "<!--edge-->";
/* The shape of somebody's body, as a clip and as an outline. (The outline leaves the collar alone.) */
const SHAPE_OF = { curly: [ROUND_NECK], sunglasses: [HER_TOP], mustache: [DAD_ROUND], catglasses: [NANA_TOP, NANA_X, NANA_Y, NANA_SIZE, 32], goatee: [ROLL_ROUND, ROLL_X, ROLL_Y, ROLL_SIZE, 32], aussie: [AUS_BODY, AUS_X, AUS_Y, AUS_SIZE, 9], chihuahua: [PUP_BODY, PUP_X, PUP_Y, PUP_SIZE, 28] };
function sew(who, art) {
  const parts = art.split(EDGE);
  if (parts.length === 1) return art;
  const [d, x = 0, y = 0, size = 1, edge = 11] = SHAPE_OF[who] || [BELL, BELL_X, BELL_Y, BELL_SIZE, 8], id = "clip" + ++clipCount, [, top, , hem] = FITS[who].body, last = parts.pop(), low = top + (hem - top) * .3;
  return (`<clipPath id="${id}"><path d="${d}" transform="translate(${x},${y}) scale(${size})"/></clipPath><clipPath id="${id}low"><path d="M-60,${low} H520 V560 H-60Z"/></clipPath>` + parts.join("") +
    `<g clip-path="url(#${id}low)"><path d="${d}" transform="translate(${x},${y}) scale(${size})" fill="none" stroke="${INK}" stroke-width="${edge}" stroke-linejoin="round"/></g>` + last).replaceAll("url(#CLIP)", `url(#${id})`);
}
const unfit = (art = "", x, y, size) => `<g transform="scale(${1 / size}) translate(${-x},${-y})">${art}</g>`;
const bellCloth = (c, i) => onBell(piece(BELL, c, unfit(i, BELL_X, BELL_Y, BELL_SIZE), 8));

/* ---------- The sewing kit ----------
   Every piece is drawn on a body that goes from -100 to 100 across and from the chin (0) to the bottom edge (100).
   "s" is somebody's tailor, who puts it where it belongs on them. In the paths, every pair is an x and a y. */
function tailor(who) {
  const [cx, top, half, hem] = FITS[who].body, u = half / 100, v = (hem - top) / 100;
  const at = (x, y) => [cx + x * u, top + y * v], put = d => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => at(+x, +y).map(n => n.toFixed(1)).join(","));
  const s = { who, u, v, at, put, cloth: FITS[who].cloth || bellCloth,
    cut: (d, color, inside = "", edge = 8) => trimmed(d, solid(put(d), color, { inside, edge })), line: (d, color, width) => trimmed(d, pen(put(d), color, width)), fill: (d, color) => paint(put(d), color),
    two: draw => draw(1) + draw(-1), set: (art, x, y, turn = 0, size = 1) => move(art, ...at(x, y), turn, size * (half / 200)) };
  /* Anything that reaches the bottom edge or the sides is cut to the shape of the body, and the outline is drawn again on top */
  const trimmed = (d, art) => [...d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].some(([, x, y]) => +y >= 95 || Math.abs(x) >= 103) ? `<g clip-path="url(#CLIP)">${art}</g>${EDGE}` : art;
  return s;
}
const mirror = (d, side) => side > 0 ? d : d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => `${-x},${y}`);

const arms = s => s.two(k => s.line(mirror("M66,48 Q72,70 74,94", k), INK, 7));
const buttonRow = (s, x, ys, color, size = 7) => ys.map(y => dot(...s.at(x, y), size, color, 5)).join("");
const shirtFront = (s, color, wide = 30, end = 104) => s.cut(`M${-wide},-30 L${wide},-30 L${wide * .62},${end} L${-wide * .62},${end}Z`, color);
const vee = (s, color, wide = 34, deep = 62) => s.cut(`M${-wide},-22 L${wide},-22 L0,${deep}Z`, color);
const lapels = (s, color, { wide = 40, deep = 66, notch = true } = {}) => s.two(k => s.cut(mirror(notch ? `M26,-14 L${wide + 8},-20 L${wide + 16},14 L${wide},16 L${wide + 5},26 L2,${deep} Q14,30 26,-14Z` : `M26,-14 L${wide + 6},-20 Q${wide + 16},22 2,${deep} Q14,30 26,-14Z`, k), color));
const shirtCollar = (s, color, spread = 28) => s.two(k => s.cut(mirror(`M0,14 L34,-18 L46,-8 L${spread},28Z`, k), color, "", 7));
const pocket = (s, x, y, color, { size = 1, flap = true } = {}) => s.set(solid("M-28,0 H28 V38 Q28,48 18,48 H-18 Q-28,48 -28,38Z", color, { edge: 7 }) + (flap ? solid("M-32,-6 H32 V12 L0,24 L-32,12Z", color, { edge: 7 }) + dot(0, 11, 5, "#e9c579", 4) : pen("M-28,12 H28", INK, 5)), x, y, 0, size);
const belt = (s, color, buckle = "#e0a93c", y = 76) => s.line(`M-104,${y - 6} Q0,${y + 14} 104,${y - 6}`, INK, 27) + s.line(`M-104,${y - 6} Q0,${y + 14} 104,${y - 6}`, color, 14) + s.set(`<rect x="-17" y="-15" width="34" height="30" rx="5" fill="${buckle}" stroke="${INK}" stroke-width="7"/><rect x="-6" y="-6" width="12" height="12" fill="${color}"/>`, 0, y + 4);
const strap = (s, color, k = 1) => s.line(mirror("M-60,-10 Q0,46 74,88", k), INK, 24) + s.line(mirror("M-60,-10 Q0,46 74,88", k), color, 13);
const bagArt = (color, flap, clasp = "#e2ae45") => solid("M-46,-34 H46 Q53,-34 53,-26 V26 Q53,40 40,40 H-40 Q-53,40 -53,26 V-26 Q-53,-34 -46,-34Z", color, { edge: 9 }) + solid("M-53,-36 H53 V-12 Q28,14 0,14 Q-28,14 -53,-12Z", flap, { edge: 8 }) + solid("M-9,0 H9 V24 H-9Z", clasp, { edge: 6 });
const satchel = (s, color, flap, k = 1, size = .92) => strap(s, color, k) + s.set(bagArt(color, flap), 62 * k, 76, 0, size);
const neckerchief = (s, color, trim, spots = "") => s.cut("M-56,-16 C-36,16 36,16 56,-16 L62,4 C40,38 -40,38 -62,4Z", color, spots) + s.two(k => s.cut(mirror("M2,24 C16,28 28,44 30,62 L14,56 L4,66 C2,50 -2,38 -4,28Z", k), color, "", 7)) + s.cut("M-9,18 Q0,12 9,18 L10,34 Q0,40 -10,34Z", trim, "", 7);
const longScarf = (s, color, stripe) => s.cut("M-60,-18 C-36,18 36,18 60,-18 L66,6 C40,42 -40,42 -66,6Z", color) + s.cut("M14,18 L38,14 C44,46 42,70 46,96 L18,98 C20,70 14,44 14,18Z", color, s.line("M10,82 L50,79 M10,72 L50,69", stripe, 8)) + s.line("M-54,2 C-30,28 30,28 54,2", stripe, 5);
const bow = (s, color, y = 18, size = 1) => s.set(solid("M-6,-6 L-46,-24 Q-54,0 -46,24 L-6,8 M6,-6 L46,-24 Q54,0 46,24 L6,8", color, { edge: 8 }) + solid("M-11,-12 H11 V13 H-11Z", color, { edge: 7 }), 0, y, 0, size);
const woolCollar = (s, color, size = 21) => { const spots = every(0, 1, 11).map(i => { const t = i / 10 * 2 - 1; return s.at(t * 62, 14 - 32 * t * t); }); return spots.map(([x, y]) => dot(x, y, size, color, 10)).join("") + spots.map(([x, y]) => dot(x, y, size, color)).join(""); };
const pearls = (s, y = 34, wide = 44, color = "#fff6e6") => every(0, 1, 11).map(i => { const t = i / 10 * 2 - 1; return dot(...s.at(t * wide, y - (y + 10) * t * t), 8, color, 5); }).join("");
const cape = (s, color, lining, clasp) => s.two(k => s.cut(mirror("M20,4 C52,-12 66,-24 76,-14 C96,20 110,70 106,106 L66,106 C66,66 54,34 20,4Z", k), color, s.line(mirror("M20,4 C58,36 68,66 68,108", k), lining, 16))) + (clasp ? s.line("M-26,8 Q0,22 26,8", clasp, 7) + dot(...s.at(-24, 9), 9, clasp, 5) + dot(...s.at(24, 9), 9, clasp, 5) : "");
const bib = (s, color, { stud = "#f8c52f", pocketColor = color, y = 34 } = {}) => s.two(k => s.line(mirror(`M30,${y + 4} L46,-16`, k), INK, 27) + s.line(mirror(`M30,${y + 4} L46,-16`, k), color, 14)) + s.cut(`M-38,${y} L38,${y} L44,72 L112,66 L112,112 L-112,112 L-112,66 L-44,72Z`, color).replace("/>", "/>") + s.two(k => dot(...s.at(30 * k, y + 7), 8, stud, 5)) + s.set(solid("M-24,-14 H24 V12 Q24,22 14,22 H-14 Q-24,22 -24,12Z", pocketColor, { edge: 6 }), 0, y + 24);
const checksOn = (s, x0, x1, y0, y1, a = "#fff8ea", b = "#2a2522", step = 11) => { let art = ""; for (let r = 0, y = y0; y < y1; r++, y += step * s.u / s.v) for (let i = 0, x = x0; x < x1; i++, x += step) art += paint(s.put(`M${x},${y} L${x + step},${y} L${x + step},${y + step * s.u / s.v} L${x},${y + step * s.u / s.v}Z`), (r + i) % 2 ? a : b); return art; };
const clipTo = (s, d, art) => { const id = "clip" + ++clipCount; return `<g clip-path="url(#CLIP)"><clipPath id="${id}"><path d="${s.put(d)}"/></clipPath><g clip-path="url(#${id})">${art}</g></g>${EDGE}`; };
const gearArt = (r, color) => solid([...Array(32)].map((_, i) => { const a = (i + .5) / 32 * Math.PI * 2, q = i % 4 < 2 ? r : r * .78; return `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)},${(Math.sin(a) * q).toFixed(1)}`; }).join("") + "Z", color, { edge: 7 }) + dot(0, 0, r * .3, "#fff3d8", 5);
const compassArt = dot(0, 0, 20, "#e2ae45", 7) + dot(0, 0, 12, "#fff6df", 3) + paint("M0,-10 L4,0 H-4Z", "#c23f2c") + paint("M0,10 L4,0 H-4Z", "#33434f");
const binoculars = solid("M-34,-20 H-8 V-8 H8 V-20 H34 L40,24 H6 V8 H-6 V24 H-40Z", "#3b3430", { edge: 8 }) + dot(-23, 24, 12, "#8fc7d8", 6) + dot(23, 24, 12, "#8fc7d8", 6);
const wrench = solid("M-6,40 V-10 C-20,-18 -20,-36 -8,-44 V-28 H8 V-44 C20,-36 20,-18 6,-10 V40 Q0,48 -6,40Z", "#cfd9dd", { edge: 7 });
const daisy = (color, size = 1) => `<g transform="scale(${size})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-15" rx="12" ry="15" transform="rotate(${a})" fill="${color}" stroke="${INK}" stroke-width="6"/>`).join("")}${dot(0, 0, 9, "#f8c52f", 5)}</g>`;

/* ---------- Hats ----------
   A hat goes from -100 to 100 across the head, and its band sits at 0. It is moved to fit whoever wears it. */
const goggles = (frame, lens, band, y = 0) => pen(`M-98,${y + 12} Q0,${y - 26} 98,${y + 12}`, INK, 30) + pen(`M-98,${y + 12} Q0,${y - 26} 98,${y + 12}`, band, 17) + [-36, 36].map(x => dot(x, y - 6, 31, frame, 8) + dot(x, y - 6, 20, lens, 5) + pen(`M${x - 10},${y - 12} q5,-7 12,-6`, "#fff", 5)).join("") + solid(`M-10,${y - 12} H10 V${y + 1} H-10Z`, frame, { edge: 5 });
const CROWN_PINCH = "M-90,8 C-96,-52 -84,-104 -48,-114 C-24,-120 -12,-104 4,-102 C22,-102 36,-120 62,-112 C90,-102 96,-52 90,8Z", CROWN_ROUND = "M-92,8 C-96,-66 -58,-108 0,-108 C58,-108 96,-66 92,8Z";
const brimmed = (color, bandColor, { crown = CROWN_PINCH, brim = 1, droop = 0, band = 26 } = {}) => solid(crown, color, { inside: pen("M-110,-8 Q0,-34 110,-8", INK, band + 12) + pen("M-110,-8 Q0,-34 110,-8", bandColor, band) + pen("M-28,-108 Q-22,-86 -6,-74 M46,-108 Q40,-88 24,-76", deeper(color, .3), crown === CROWN_PINCH ? 5 : 0), edge: 9 }) +
  solid(`M${-160 * brim},${10 + droop} C${-160 * brim},-10 -128,-8 -108,-4 C-60,-28 60,-28 108,-4 C128,-8 ${160 * brim},-10 ${160 * brim},${10 + droop} C${150 * brim},${36 + droop} 116,30 94,18 C50,0 -50,0 -94,18 C-116,30 ${-150 * brim},${36 + droop} ${-160 * brim},${10 + droop}Z`, color, { edge: 9 }) + pen(`M${-140 * brim},${6 + droop} Q-110,10 -84,0`, paler(color, .3), 5);
const plume = (color, x = 70, y = -20, turn = 0) => move(solid("M0,6 C-22,-20 -20,-70 10,-96 C34,-70 30,-24 0,6Z", color, { edge: 7 }) + pen("M0,2 C-2,-30 2,-62 10,-88 M-2,-26 l-10,-10 M0,-46 l-10,-10 M0,-22 l13,-10 M4,-44 l12,-10", deeper(color, .4), 4), x, y, turn);
const crownArt = (gold, gems, velvet, high = 1) => (velvet ? solid(`M-74,-14 C-84,-70 -30,${-84 * high} 0,${-78 * high} C30,${-84 * high} 84,-70 74,-14Z`, velvet, { edge: 8 }) : "") + solid(`M-84,14 L-96,${-62 * high} L-52,-26 L-40,${-90 * high} L0,-34 L40,${-90 * high} L52,-26 L96,${-62 * high} L84,14 Q0,34 -84,14Z`, gold, { edge: 9, inside: pen("M-90,8 Q0,28 90,8", deeper(gold, .16), 16) }) + [[-96, -66], [-40, -94], [40, -94], [96, -66]].map(([x, y], i) => dot(x, y * high, 9, gems[i % gems.length], 6)).join("") + [-46, 0, 46].map((x, i) => `<path d="M${x},-20 l13,15 l-13,15 l-13,-15Z" transform="translate(0,${i === 1 ? 8 : 2})" fill="${gems[(i + 1) % gems.length]}" stroke="${INK}" stroke-width="6"/>`).join("");

const HATS = {
  petalcrown: () => pen("M-100,12 Q0,-34 100,12", INK, 26) + pen("M-100,12 Q0,-34 100,12", "#e9b73a", 13) + [-1, 1].map(k => [[-84, -8, -40], [-28, -28, -14]].map(([x, y, a]) => `<g transform="scale(${k},1)">${move(solid("M0,4 C-14,-10 -12,-34 0,-46 C12,-34 14,-10 0,4Z", "#f3c84a", { edge: 7 }), x, y, a)}</g>`).join("")).join("") + move(daisy("#f58ca6", 1.15), -58, -14) + move(daisy("#f58ca6", 1.15), 58, -14) + move(daisy("#ffffff", 1.5), 0, -32),
  racegoggles: () => goggles("#ef5b47", "#8fdcf0", "#fff3d8", -8),
  railcap: () => solid("M-100,0 C-112,-52 -90,-92 -30,-96 L40,-98 C98,-92 112,-48 100,0Z", "#1f8f96", { edge: 9, inside: every(-120, 24, 130).map(x => pen(`M${x},-110 L${x * 1.05},10`, "#fff3d8", 7)).join("") }) + solid("M-104,10 C-104,-10 -100,-14 -92,-16 Q0,-34 92,-16 C100,-14 104,-10 104,10 Q0,-10 -104,10Z", "#17646a", { edge: 9 }) + solid("M-88,6 Q-140,18 -146,38 Q-80,36 -20,-2Z", "#17646a", { edge: 9 }) + move(gearArt(25, "#f8c52f"), 0, -50),
  toadstool: () => solid("M-158,22 C-176,-66 -92,-134 0,-134 C92,-134 176,-66 158,22 Q80,44 0,44 Q-80,44 -158,22Z", "#8e55b4", { edge: 10, inside: [[-96, -40, 27], [2, -84, 32], [100, -34, 28], [-36, -8, 16], [48, -14, 19], [-140, 12, 15], [148, 14, 14]].map(([x, y, r]) => dot(x, y, r, "#fff3d8") + pen(`M${x + r * .1},${y} q${-r * .4},${-r * .4} ${r * .2},${-r * .5} q${r * .6},${r * .3} ${r * .1},${r * .9} q${-r * .7},${r * .2} ${-r * .8},${-r * .5}`, "#f3a6c8", 6)).join("") + paint("M-170,20 Q-80,34 0,34 Q80,34 170,20 V60 H-170Z", "#6d3d92") }),
  bigcrown: () => crownArt("#f8c52f", ["#ef5b47", "#46c0bc"], "#b8343f"),
  racehelmet: () => solid("M-112,26 C-122,-70 -66,-122 0,-122 C66,-122 122,-70 112,26 Q86,8 76,-14 Q0,-40 -76,-14 Q-86,8 -112,26Z", "#2f63a9", { edge: 10, inside: paint("M-30,-140 H30 L38,0 H-38Z", "#fff3d8") + pen("M-31,-140 L-39,0 M31,-140 L39,0", INK, 6) }) + star3(0, -72, 24, "#ef5b47") + solid("M-104,-6 Q-96,-26 -76,-24 Q0,-52 76,-24 Q96,-26 104,-6 Q0,-24 -104,-6Z", "#f8c52f", { edge: 8 }),
  brassgoggles: () => goggles("#d99a3a", "#a8e6d8", "#6b4a34", -10) + move(gearArt(15, "#c9ced0"), 92, 0),
  dinohood: () => [[-104, -26, -72, 40], [-78, -84, -46, 48], [-30, -118, -14, 54], [28, -120, 14, 54], [78, -88, 44, 48], [106, -30, 70, 40]].map(([x, y, a, h]) => move(solid(`M-21,10 L0,${-h} L21,10Z`, "#f79a35", { edge: 8 }), x, y, a)).join("") + solid("M-118,60 C-138,-60 -80,-124 0,-124 C80,-124 138,-60 118,60 L92,40 C100,-10 60,-26 0,-26 C-60,-26 -100,-10 -92,40Z", "#8e55b4", { edge: 10, inside: [[-84, -40, 12], [82, -48, 14], [-108, 10, 10], [108, 16, 10], [40, -108, 9], [-34, -106, 8]].map(([x, y, r]) => dot(x, y, r, "#6d3d92")).join("") }) + [-44, 44].map(x => dot(x, -72, 25, "#fff8ea", 8) + dot(x + 5, -68, 12, INK) + dot(x + 9, -73, 4, "#fff")).join("") + [-12, 12].map(x => pupOval(x, -42, 4, 6, INK)).join(""),
  startiara: () => solid("M-92,14 C-96,-6 -90,-24 -84,-36 L-60,-18 L-42,-62 L-16,-30 L0,-60 L16,-30 L42,-62 L60,-18 L84,-36 C90,-24 96,-6 92,14 Q0,-14 -92,14Z", "#f8c52f", { edge: 8 }) + star3(0, -78, 34, "#ffe57e") + star3(-46, -66, 15, "#f48fa8") + star3(46, -66, 15, "#f48fa8") + [-62, -22, 22, 62].map(x => dot(x, -8, 6, "#ef5b47", 4)).join(""),
  schemerhat: () => solid("M-78,2 L-92,-128 C-50,-142 50,-142 92,-128 L78,2Z", "#3a2a52", { edge: 10, inside: pen("M-100,-20 Q0,-42 100,-20", INK, 46) + pen("M-100,-20 Q0,-42 100,-20", "#9bd14f", 34) + pen("M-66,-126 L-56,-46", "#5d4880", 9) }) + solid("M-140,2 C-150,-26 -110,-22 -88,-16 C-40,-30 40,-30 88,-16 C110,-22 150,-26 140,2 C120,30 86,20 0,4 C-86,20 -120,30 -140,2Z", "#3a2a52", { edge: 10 }) + solid("M8,-62 L-22,-22 H-2 L-12,12 L24,-30 H4Z", "#f8c52f", { edge: 7 }),
  spinnercap: () => solid(CROWN_ROUND, "#ef5b47", { edge: 9, inside: paint("M-40,-120 Q-60,-50 -52,20 H0 V-120Z", "#f8c52f") + paint("M40,-120 Q60,-50 52,20 H110 V-120Z", "#46c0bc") + pen("M-36,-104 Q-58,-50 -52,20 M36,-104 Q58,-50 52,20 M0,-110 V20", INK, 5) }) + solid("M-104,14 Q-100,-10 -92,-12 Q0,-32 92,-12 Q100,-10 104,14 Q0,-10 -104,14Z", "#2f63a9", { edge: 9 }) + pen("M0,-108 V-132", INK, 10) + `<g transform="translate(0,-136)"><g class="spinner">${solid("M-4,0 C-20,-20 -60,-20 -66,-4 C-56,10 -20,10 -4,0Z", "#f8c52f", { edge: 7 })}${solid("M4,0 C20,-20 60,-20 66,-4 C56,10 20,10 4,0Z", "#46c0bc", { edge: 7 })}</g></g>` + dot(0, -138, 8, "#ef5b47", 6),
  hardhat: () => solid("M-100,4 C-104,-74 -56,-112 0,-112 C56,-112 104,-74 100,4Z", "#f79a35", { edge: 10, inside: pen("M-44,-110 Q-62,-60 -60,10 M44,-110 Q62,-60 60,10", "#c9701c", 7) }) + solid("M-19,-120 H19 L24,-16 H-24Z", "#fbb35c", { edge: 8 }) + solid("M-134,20 C-134,0 -114,-8 -100,-10 Q0,-32 100,-10 C114,-8 134,0 134,20 Q0,-12 -134,20Z", "#f79a35", { edge: 10 }) + `<g transform="translate(0,-52)">${solid("M-22,-20 H22 V20 H-22Z", "#46c0bc", { edge: 7 })}${star3(0, 1, 14, "#fff3d8", 4)}</g>`,
  pupcrown: () => crownArt("#f8c52f", ["#ef5b47", "#46c0bc"], "#8e55b4", 1.1),
  pupgoggles: () => goggles("#2f63a9", "#ffe57e", "#ef5b47", -8),
  /* the expedition */
  flowerbrim: () => brimmed("#d9c28e", "#5f7d4a", { crown: CROWN_ROUND, brim: 1.12, droop: 8 }) + move(daisy("#f2a03d", 1.05), 62, -30) + move(daisy("#ffffff", .85), 36, -14) + move(solid("M0,0 C-8,-18 6,-34 22,-34 C24,-16 16,-2 0,0Z", "#5f7d4a", { edge: 6 }), 82, -10, 40),
  slouchhat: () => brimmed("#f3e3c0", "#2f2a28", { brim: 1.08, droop: 12, band: 32 }) + move(solid("M-16,14 L0,-22 L16,14Z", "#e2ae45", { edge: 6 }), 60, -24),
  flyingcap: () => solid("M-112,96 C-128,20 -118,-66 -62,-98 Q0,-122 62,-98 C118,-66 128,20 112,96 L84,86 C94,40 92,2 76,-10 Q0,-34 -76,-10 C-92,2 -94,40 -84,86Z", "#7a4a2a", { edge: 10, inside: pen("M-18,-120 Q-26,-60 -22,-20 M18,-120 Q26,-60 22,-20", "#5a331b", 6) + pen("M-84,86 C-94,40 -92,2 -76,-10 Q0,-34 76,-10 C92,2 94,40 84,86", "#f3e2c0", 15) }) + goggles("#d9a54a", "#a9d6dc", "#4a3024", -48),
  cloche: () => solid("M-112,40 C-122,-60 -76,-112 0,-112 C76,-112 122,-60 112,40 Q60,2 0,0 Q-60,2 -112,40Z", "#7d3553", { edge: 10, inside: pen("M-124,8 Q0,-42 124,8", INK, 40) + pen("M-124,8 Q0,-42 124,8", "#e2b56a", 27) }) + plume("#2f8f8a", 74, -10, 14) + plume("#e9c579", 62, -8, -10) + dot(68, -10, 13, "#fff6e6", 7),
  pinnedhat: () => brimmed("#8c7a4e", "#4a3626", { crown: CROWN_ROUND, brim: 1.06 }) + solid("M60,14 C80,-40 100,-78 150,-92 C168,-60 160,-10 124,18 Q92,26 60,14Z", "#9c8a5c", { edge: 9 }) + star3(116, -40, 15, "#e2ae45", 6) + plume("#d8d2c4", -76, -14, -24),
  newsboy: () => solid("M-126,-4 C-150,-66 -90,-106 0,-106 C90,-106 150,-66 126,-4 Q0,-30 -126,-4Z", "#7a8590", { edge: 10, inside: every(-140, 26, 150).map(x => pen(`M${x},-120 L${x * 1.1},10`, "#5d6872", 4)).join("") + every(-100, 24, 10).map(y => pen(`M-150,${y} Q0,${y - 20} 150,${y}`, "#97a2ab", 4)).join("") + pen("M0,-108 Q-46,-60 -50,-10 M0,-108 Q46,-60 50,-10", INK, 5) }) + solid("M-90,-10 Q0,-36 90,-10 Q98,20 70,24 Q0,-4 -74,22 Q-98,18 -90,-10Z", "#5d6872", { edge: 9 }) + dot(0, -106, 9, "#5d6872", 6),
  professorhat: () => solid("M-14,-104 C-14,-120 14,-120 14,-104Z", "#efe0b8", { edge: 8 }) + solid("M-98,0 C-98,-70 -56,-106 0,-106 C56,-106 98,-70 98,0Z", "#efe0b8", { edge: 9, inside: pen("M-50,-20 C-48,-56 -34,-84 -20,-100 M50,-20 C48,-56 34,-84 20,-100", "#cdb987", 5) + pen("M-110,-6 Q0,-32 110,-6", "#8a5a34", 18) }) + solid("M-150,34 C-150,0 -116,-12 -94,-14 Q0,-38 94,-14 C116,-12 150,0 150,34 C142,46 130,42 120,30 Q0,-14 -120,30 C-130,42 -142,46 -150,34Z", "#efe0b8", { edge: 9 }) + pen("M-128,18 Q-110,0 -72,-6", "#fffaf0", 5),
  captaincap: () => solid("M-126,-34 C-136,-78 -70,-104 0,-104 C70,-104 136,-78 126,-34 Q0,-62 -126,-34Z", "#fbf4e2", { edge: 10 }) + solid("M-100,4 L-106,-42 Q0,-70 106,-42 L100,4 Q0,-22 -100,4Z", "#22344f", { edge: 9 }) + solid("M-88,0 Q0,-28 88,0 Q100,22 66,28 Q0,0 -66,28 Q-100,22 -88,0Z", "#2a2522", { edge: 9 }) + pen("M-96,-2 Q0,-28 96,-2", "#e2ae45", 8) + move(pen("M0,-16 V14 M-10,-6 H10 M-15,4 Q-12,16 0,16 Q12,16 15,4", INK, 14) + pen("M0,-16 V14 M-10,-6 H10 M-15,4 Q-12,16 0,16 Q12,16 15,4", "#f3c84a", 6), 0, -38),
  drifterhat: () => brimmed("#5b4334", "#c9a45c", { brim: 1.02, band: 16 }) + move(solid("M-9,10 L-14,-16 L0,-30 L14,-16 L9,10Z", "#e8dcc0", { edge: 6 }), 66, -16, 14),
  glamhat: () => brimmed("#f7ecd4", "#c98f3a", { crown: CROWN_ROUND, brim: 1.1, droop: 6, band: 34 }) + every(0, 1, 7).map(i => pupOval(-84 + i * 24, -24 - 8 * Math.sin(i / 7 * Math.PI) + (i % 2) * 8, 6, 5, "#5a3218", 0, i * 40)).join("") + plume("#1f8f78", 78, -16, 24) + dot(72, -18, 13, "#d8435a", 6),
  panama: () => brimmed("#fbf1d8", "#7a2f45", { brim: 1.04 }) + pen("M-92,-12 Q0,-38 92,-12", "#f2c14e", 5) + plume("#e9a13c", 74, -14, 20),
  widebrim: () => brimmed("#c9ab6c", "#f3e6c8", { crown: CROWN_ROUND, brim: 1.14, droop: 4, band: 34 }) + pen("M-94,-14 Q0,-40 94,-14 M-92,-2 Q0,-28 92,-2", "#a8854a", 4) + solid("M84,2 C104,16 112,44 106,72 L90,60 L78,70 C84,44 80,22 70,6Z", "#f3e6c8", { edge: 7 }),
  pupflyer: () => goggles("#d9a54a", "#a9d6dc", "#4a3024", -20),
  pupranger: () => brimmed("#a9834c", "#b8423a", { brim: 1.12, band: 24 }),
};
const star3 = (x, y, r, color, edge = 7) => badgeStar(x, y, r, color, edge);
/* Which hats sit on top of the hair. The others tuck it underneath. */
const ON_TOP = ["petalcrown", "racegoggles", "bigcrown", "brassgoggles", "startiara", "pupcrown", "pupgoggles", "pupflyer", "dinohood", "racehelmet"];
/* The inside of the ones that wrap around the head */
const LININGS = { flyingcap: paint("M-84,90 C-100,40 -92,2 -76,-10 Q0,-34 76,-10 C92,2 100,40 84,90Z", "#5a331b"), racehelmet: paint("M-104,20 C-104,-60 104,-60 104,20 Q0,-10 -104,20Z", "#1d3f6e"), dinohood: paint("M-92,40 C-110,-60 110,-60 92,40 Q0,-20 -92,40Z", "#5a3079") };
const LOWERED = "M-420,40 L-150,40 C-112,4 -60,-10 0,-10 C60,-10 112,4 150,40 L420,40 L420,900 L-420,900Z";

/* ---------- The kingdom's costumes ---------- */
const TOKEN = (s, x, y, size = 1) => s.set(solid("M-16,-28 H16 L31,0 L16,28 H-16 L-31,0Z", "#f8c52f", { edge: 7 }) + star3(0, 1, 13, "#ffe57e", 4), x, y, 0, size);
const DRAW = {
  gardenqueen: s => s.cloth("#2fa89b", [70, 86, 102].map((y, i) => s.line(`M-110,${y - 4} ${every(-100, 25, 100).map(x => `Q${x + 6},${y + 16} ${x + 25},${y - 2}`).join(" ")}`, i % 2 ? "#ffe9b0" : "#f8c52f", 7)).join("")) + s.two(k => s.cut(mirror("M58,8 C92,4 108,34 96,58 C78,66 62,54 54,34Z", k), "#fff3d8", s.line(mirror("M66,14 L70,52 M82,14 L86,54", k), "#e9d3a4", 5))) +
    [-68, -46, -23, 0, 23, 46, 68].map(x => s.set(solid("M0,-20 C-26,-8 -26,34 0,52 C26,34 26,-8 0,-20Z", x % 2 ? "#f58ca6" : "#fbb7c6", { edge: 8 }), x, 14 - Math.abs(x) * .26, -x * .5)).join("") + s.set(daisy("#ffffff", 1.1), 0, 44) + s.line("M-40,64 Q0,76 40,64", "#f8c52f", 9),
  starracer: s => s.cloth("#fff6e2", s.two(k => s.fill(mirror("M52,-30 L120,-30 L120,120 L62,120 Q66,50 52,-30Z", k), "#1f8f96")) + s.two(k => s.line(mirror("M50,-30 Q66,50 60,120", k), "#ef5b47", 16)) + clipTo(s, "M-120,84 L120,84 L120,120 L-120,120Z", checksOn(s, -110, 110, 84, 112))) + s.line("M-110,82 Q0,86 110,82", INK, 6) + s.line("M0,20 L0,84", INK, 6) + s.cut("M-46,-20 C-24,14 24,14 46,-20 L50,2 C28,32 -28,32 -50,2Z", "#ef5b47") + s.set(star3(0, 0, 32, "#f8c52f"), -30, 50) + s.set(solid("M-22,-14 H22 V14 H-22Z", "#1f8f96", { edge: 6 }) + pen("M-10,0 H10", "#fff6e2", 7), 30, 48) + arms(s),
  pitcrew: s => s.cloth("#e8833a") + arms(s) + s.line("M0,14 L0,74", INK, 15) + s.line("M0,14 L0,74", "#e9e2d2", 6) + s.set(solid("M-8,0 H8 V20 H-8Z", "#f8c52f", { edge: 5 }), 0, 36) + s.two(k => s.cut(mirror("M0,12 L40,-18 L56,2 L24,34Z", k), "#1f8f96")) + s.set(solid("M-32,-22 H32 V22 H-32Z", "#fff3d8", { edge: 7 }) + gearArt(17, "#1f8f96"), 42, 46) + pocket(s, -42, 40, "#e8833a", { flap: false }) + s.set(wrench, -42, 34, 12, .8) + belt(s, "#6b4630", "#f8c52f", 82) + s.set(solid("M-20,-12 H20 L16,26 H-16Z", "#6b4630", { edge: 7 }), 58, 88),
  toadstooldress: s => s.cloth("#fff3d8", s.fill("M-120,72 Q0,96 120,72 L120,130 L-120,130Z", "#8e55b4") + every(-90, 30, 100).map((x, i) => dot(...s.at(x, 93 - (i % 2) * 8), 12, "#f3a6c8")).join("")) + s.line("M-112,70 Q0,96 112,70", INK, 7) + every(-84, 14, 90).map(x => s.line(`M${x * .5},${10 - Math.abs(x) * .14} L${x},${44 - Math.abs(x) * .22}`, "#d9bf92", 5)).join("") + s.line("M-88,20 Q0,72 88,20", "#8e55b4", 15) + s.line("M-88,14 Q0,64 88,14 M-88,27 Q0,80 88,27", INK, 5) + buttonRow(s, 0, [60, 74], "#8e55b4", 9) + arms(s),
  goodking: s => s.cloth("#b8343f", s.line("M-120,98 Q0,112 120,98", "#f8c52f", 18)) + shirtFront(s, "#2f63a9", 27) + s.line("M-22,40 L22,40 M-21,56 L21,56 M-19,72 L19,72", "#f8c52f", 6) + s.two(k => s.cut(mirror("M20,-6 C28,34 24,70 22,108 L44,108 C48,70 50,34 48,-10Z", k), "#fff8ea", [18, 42, 66, 90].map(y => s.set(paint("M-5,-9 L0,9 L5,-9Z", INK), 36 * k, y)).join(""))) + s.cut("M-74,-20 C-40,22 40,22 74,-20 L86,10 C50,52 -50,52 -86,10Z", "#fff8ea", [[-62, 10], [-34, 24], [0, 30], [34, 24], [62, 10]].map(([x, y]) => s.set(paint("M-6,-10 L0,11 L6,-10Z", INK), x, y)).join("")) + TOKEN(s, 0, 54, 1.1) + arms(s),
  champion: s => s.cloth("#f8c52f", s.two(k => s.fill(mirror("M56,-30 L120,-30 L120,120 L78,120Z", k), "#2f63a9"))) + s.two(k => s.line(mirror("M54,-20 L78,112", k), INK, 6)) + clipTo(s, "M-70,-14 L-46,-24 L84,92 L62,112Z", checksOn(s, -80, 100, -30, 116, "#fff8ea", "#2a2522", 9)) + s.line("M-70,-14 L62,112 M-46,-24 L84,92", INK, 7) + s.cut("M-46,-18 C-24,16 24,16 46,-18 L50,0 C28,30 -28,30 -50,0Z", "#2f63a9") + s.set(solid("M-30,-40 L-12,-6 L0,-14 L12,-6 L30,-40Z", "#ef5b47", { edge: 6 }) + dot(0, 14, 27, "#ffe57e", 8) + star3(0, 14, 14, "#ef5b47", 4), 44, 44) + arms(s),
  inventor: s => s.cloth("#fbf6ea") + s.cut("M-34,-30 L34,-30 L26,108 L-26,108Z", "#1f8f96", s.line("M-14,-30 L-10,110 M14,-30 L10,110", "#167178", 6)) + buttonRow(s, 0, [46, 64, 82], "#f8c52f") + shirtCollar(s, "#fff8ea") + bow(s, "#ef5b47", 20, .9) + lapels(s, "#fbf6ea", { wide: 44, deep: 86 }) + pocket(s, -58, 44, "#fbf6ea", { flap: false }) + s.set(pen("M-10,0 V-26 M6,0 V-32", INK, 14) + pen("M-10,0 V-26", "#ef5b47", 7) + pen("M6,0 V-32", "#f8c52f", 7), -58, 42) + s.set(gearArt(25, "#f8c52f"), 60, 54) + s.set(gearArt(16, "#c9ced0"), 72, 74) + arms(s),
  dinosaur: s => s.cloth("#8e55b4", [[-78, 40, 15], [82, 46, 14], [-88, 78, 12], [70, 22, 9], [90, 84, 12], [-66, 14, 8]].map(([x, y, r]) => dot(...s.at(x, y), r, "#6d3d92")).join("")) + s.cut("M0,-16 C46,-16 58,40 54,112 L-54,112 C-58,40 -46,-16 0,-16Z", "#ffe0a3", [30, 48, 66, 84].map(y => s.line(`M-60,${y} Q0,${y + 12} 60,${y}`, "#e9b45f", 7)).join("")) + s.two(k => s.cut(mirror("M56,-18 L78,-10 L70,6 L94,12 L82,26 L60,14Z", k), "#f79a35", "", 7)) + arms(s) + s.two(k => [0, 1, 2].map(i => s.set(solid("M-6,0 L0,14 L6,0Z", "#fff8ea", { edge: 5 }), k * (64 + i * 7), 92)).join("")),
  starempress: s => s.cloth("#7d3a8c", every(0, 1, 22).map(i => s.set(star3(0, 0, 7 + i % 3 * 3, "#f8c52f", 0), -96 + (i * 37) % 194, 42 + (i * 23) % 60)).join("")) + s.two(k => [0, 1, 2, 3].map(i => s.cut(mirror(`M${16 + i * 12},${8 - i * 5} L${40 + i * 18},${-34 + i * 4} L${60 + i * 15},${-22 + i * 12} L${30 + i * 13},${16 - i * 2}Z`, k), i % 2 ? "#ffe57e" : "#f8c52f", "", 6)).join("")) + s.cut("M-46,10 Q0,42 46,10 L40,36 Q0,66 -40,36Z", "#f48fa8", s.line("M-44,24 Q0,54 44,24", "#fff3d8", 6)) + s.set(star3(0, 0, 32, "#f8c52f") + dot(0, 1, 9, "#ef5b47", 5), 0, 40) + s.cut("M-104,84 Q0,104 104,84 L112,116 L-112,116Z", "#f8c52f") + arms(s),
  schemer: s => s.cloth("#3a2a52") + s.cut("M-32,-30 L32,-30 L24,110 L-24,110Z", "#9bd14f", every(-30, 14, 40).map(x => s.line(`M${x},-30 L${x * .8},110`, "#3a2a52", 8)).join("")) + buttonRow(s, 0, [52, 72], "#f8c52f", 9) + s.two(k => s.cut(mirror("M8,20 L50,-40 L84,-46 C84,-10 70,22 40,44Z", k), "#d8344a", "", 9) + s.cut(mirror("M42,42 C74,20 88,-10 88,-34 C104,20 108,70 104,112 L58,112 C62,84 56,60 42,42Z", k), "#5d3f86")) + s.set(solid("M-34,-10 C-14,-26 14,-26 34,-10 C14,4 -14,4 -34,-10Z", "#d8344a", { edge: 7 }) + dot(0, -10, 10, "#f8c52f", 6), 0, 26),
  overallstar: s => s.cloth("#f8c52f", every(-10, 17, 110).map(y => s.line(`M-120,${y - 4} Q0,${y + 14} 120,${y - 4}`, "#ef5b47", 12)).join("")) + arms(s) + bib(s, "#46a7c4", { stud: "#f8c52f" }) + s.set(star3(0, 0, 21, "#fff3d8", 6), 0, 58) + s.set(solid("M-18,-15 L17,-18 L20,14 L-16,17Z", "#ef5b47", { edge: 5 }) + pen("M-22,-6 L-12,-5 M12,8 L24,7", "#fff3d8", 4), -60, 90),
  blockbuilder: s => s.cloth("#7d4fa0", every(-90, 26, 100).map(x => s.line(`M${x},-40 L${x * 1.1},120`, "#9a6fbd", 6)).join("") + every(0, 16, 110).map(y => s.line(`M-120,${y} L120,${y}`, "#9a6fbd", 6)).join("")) + shirtCollar(s, "#7d4fa0") + arms(s) + bib(s, "#a8cf45", { stud: "#ef5b47", y: 36 }) + s.set(solid("M-20,-20 H20 V20 H-20Z", "#f8c52f", { edge: 6 }) + star3(0, 1, 12, "#fff3d8", 3), 0, 62) + s.set(pen("M-14,16 L12,-22", INK, 15) + pen("M-14,16 L12,-22", "#c98a4a", 7) + solid("M-2,-34 L34,-14 L28,-2 L-8,-22Z", "#cfd9dd", { edge: 6 }), 66, 82),
  /* ---------- the expedition's costumes ---------- */
  botanist: s => s.cloth("#9aa86c", s.line("M-120,96 Q0,108 120,96", "#7c8a50", 9)) + arms(s) + s.line("M0,20 L0,110", "#6b7843", 6) + buttonRow(s, 0, [56, 74], "#8a5a34") + pocket(s, -48, 40, "#a8b67a") + s.set(pen("M-8,2 C-10,-14 -4,-24 0,-34 M6,2 C8,-10 12,-18 16,-26", "#4f6f36", 6) + solid("M0,-30 C-14,-34 -14,-50 -4,-56 C8,-50 10,-36 0,-30Z", "#5f8f42", { edge: 5 }) + move(daisy("#f2a03d", .5), 18, -30), -48, 38) + satchel(s, "#8a5a34", "#a8743f", 1, .86) + neckerchief(s, "#e8a13c", "#f3c06a", every(0, 1, 12).map(i => dot(...s.at(-52 + i * 9.5, 6 + (i % 3) * 7), 4.5, "#fff6df")).join("")),
  silverscreen: s => s.cloth("#f7ecd4", s.line("M-60,30 Q-54,70 -64,110 M60,30 Q54,70 64,110", "#e0cda4", 6)) + s.two(k => s.cut(mirror("M46,-20 C86,-14 104,30 106,112 L62,112 C66,70 60,30 40,6Z", k), "#8a4b2a", s.line(mirror("M46,8 C64,34 70,70 66,112", k), "#e7c793", 12))) + s.cut("M-44,62 Q0,80 44,62 L46,96 Q0,112 -46,96Z", "#5a3320") + s.line("M-20,72 L-6,96 M-6,76 L-20,94 M20,72 L6,96 M6,76 L20,94", "#e2ae45", 5) + s.cut("M-54,-16 C-32,18 32,18 54,-16 L58,4 C36,36 -36,36 -58,4Z", "#1f8f78", s.line("M-54,0 C-30,26 30,26 54,0", "#63c4ac", 5)) + s.cut("M4,22 C22,28 30,50 26,72 L10,64 L0,74 C0,54 -4,38 -8,26Z", "#1f8f78") + arms(s) + s.set(compassArt, -24, 50, 0, .9),
  flyer: s => s.cloth("#7a4a2a", s.line("M-120,98 Q0,110 120,98", "#5a331b", 16)) + shirtFront(s, "#e6d6b0", 22) + s.line("M0,30 L0,110", "#c4ad78", 5) + s.line("M-23,20 L-14,110 M23,20 L14,110", "#e2ae45", 6) + s.cut("M-30,-10 Q0,18 30,-10 L22,34 Q0,46 -22,34Z", "#fff8ea", s.line("M-22,10 Q0,26 22,10 M-20,22 Q0,36 20,22", "#e0d2b2", 5)) + woolCollar(s, "#f3e2c0", 22) + pocket(s, -58, 58, "#7a4a2a", { size: .9 }) + s.set(solid("M-34,0 C-20,-12 -8,-8 0,0 C8,-8 20,-12 34,0 C20,8 10,10 0,8 C-10,10 -20,8 -34,0Z", "#f3c84a", { edge: 6 }) + star3(0, 1, 9, "#c23f2c", 3), 56, 48, 0, 1.05) + arms(s),
  grandtour: s => s.cloth("#5d2f47", s.line("M0,20 L0,120", "#442034", 7)) + s.cut("M-108,50 C-70,10 -52,-8 -46,-20 L46,-20 C52,-8 70,10 108,50 L98,72 Q0,104 -98,72Z", "#8a4868", s.line("M-98,64 Q0,94 98,64", "#e2b56a", 9)) + woolCollar(s, "#c9a27c", 23) + pearls(s, 50, 38) + s.set(dot(0, 0, 17, "#2f8f8a", 7) + pen("M-5,-6 q5,-5 9,-3", "#bff0e4", 4), -44, 34) + buttonRow(s, 0, [74, 90], "#e2b56a", 9),
  trailguide: s => s.cloth("#c2a873", s.two(k => s.line(mirror("M74,20 Q88,60 92,110", k), "#a88d58", 6))) + s.line("M0,20 L0,110", "#a0824a", 6) + s.two(k => s.cut(mirror("M18,2 L56,-14 C66,30 70,70 66,112 L20,112 C24,70 24,40 18,2Z", k), "#6d6a3e") + pocket(s, 43 * k, 34, "#7d7a4a", { size: .72 }) + pocket(s, 45 * k, 70, "#7d7a4a", { size: .84 })) + neckerchief(s, "#b8423a", "#d9614f", every(0, 1, 10).map(i => dot(...s.at(-46 + i * 10, 8 + (i % 2) * 8), 4, "#fff3d8")).join("")) + s.set(compassArt, 0, 74) + arms(s),
  photographer: s => s.cloth("#8a5f3a") + s.cut("M-36,-26 L36,-26 L28,110 L-28,110Z", "#d9c79c", every(0, 1, 12).map(i => s.set(paint("M0,-20 L14,0 L0,20 L-14,0Z", i % 2 ? "#6f8a8f" : "#b5563c"), -24 + (i % 3) * 24, 26 + Math.floor(i / 3) * 26)).join("")) + shirtCollar(s, "#fff8ea") + bow(s, "#2f5f73", 18, .85) + lapels(s, "#a5744a", { wide: 46, deep: 90 }) + s.line("M-52,-16 Q-26,46 -14,66 M52,-16 Q26,46 14,66", INK, 14) + s.line("M-52,-16 Q-26,46 -14,66 M52,-16 Q26,46 14,66", "#4a3024", 7) + s.set(solid("M-40,-24 H-18 L-12,-36 H12 L18,-24 H40 Q46,-24 46,-18 V24 Q46,30 40,30 H-40 Q-46,30 -46,24 V-18 Q-46,-24 -40,-24Z", "#33302e", { edge: 8 }) + dot(0, 3, 21, "#cfd3d2", 7) + dot(0, 3, 12, "#4f8fa3", 5) + dot(-5, -2, 4, "#fff") + dot(32, -13, 5, "#e2ae45", 4), 0, 72) + arms(s),
  professor: s => s.cloth("#8b6b45", every(0, 1, 60).map(i => s.fill(`M${-104 + (i * 29) % 208},${-10 + (i * 17) % 118} l0,0`, "#6f5334")).join("") + every(-104, 19, 104).map(x => s.line(`M${x},-40 L${x * 1.05},120`, "#9d7c54", 3)).join("") + every(-10, 15, 110).map(y => s.line(`M-120,${y} L120,${y}`, "#75583a", 3)).join("")) + s.cut("M-34,-26 L34,-26 L26,110 L-26,110Z", "#b0483a", s.line("M-10,-30 L-8,110 M10,-30 L8,110", "#983a2e", 5)) + shirtCollar(s, "#fff8ea") + bow(s, "#e2ae45", 18, .92) + lapels(s, "#a07e55", { wide: 46, deep: 84 }) + buttonRow(s, 0, [56, 72, 88], "#e9c579", 6) + pocket(s, -56, 46, "#8b6b45", { flap: false }) + s.set(pen("M-10,4 L-14,-30", INK, 14) + pen("M-10,4 L-14,-30", "#c98a4a", 7) + solid("M-24,-30 L-4,-32 L-6,-54 L-24,-52Z", "#f3e2b8", { edge: 6 }) + solid("M4,2 H26 V-24 H4Z", "#f3e6c4", { edge: 5 }) + pen("M9,-15 H21 M9,-7 H18", "#8a6a44", 3), -58, 44) + s.set(dot(0, 0, 17, "#cfe9ee", 8) + pen("M12,13 L28,32", INK, 13) + pen("M12,13 L28,32", "#c98a4a", 6), 56, 56) + arms(s),
  rivercaptain: s => s.cloth("#2b4468") + arms(s) + longScarf(s, "#f7efdc", "#b8423a") + s.two(k => s.cut(mirror("M20,16 L54,-18 L64,6 L36,50Z", k), "#355684")) + buttonRow(s, -26, [58, 78, 96], "#e9b948", 9) + buttonRow(s, 60, [58, 78, 96], "#e9b948", 9) + s.two(k => s.line(mirror("M74,84 L102,80 M74,93 L104,89", k), "#e9b948", 6)) + s.set(solid("M-46,-12 L36,-20 L42,12 L-40,20Z", "#efdcae", { edge: 8 }) + dot(-43, 4, 14, "#d9bf86", 6) + pen("M-20,2 q12,-12 22,-2 t20,-6", "#b8423a", 4), -62, 84, -14, .86),
  wayfarer: s => s.cloth("#d8c7a0", s.line("M0,-20 L0,60", "#b8a478", 5)) + buttonRow(s, 0, [28, 44], "#8a5a34") + s.two(k => s.line(mirror("M36,-16 L30,112", k), INK, 21) + s.line(mirror("M36,-16 L30,112", k), "#5d3d28", 11)) + s.two(k => s.cut(mirror("M50,-20 C88,-6 106,50 106,112 L64,112 C70,70 66,24 50,-20Z", k), "#6a4a34", s.line(mirror("M56,-10 C72,34 74,72 70,112", k), "#8b674a", 6))) + neckerchief(s, "#2f7f86", "#4fa3a8") + belt(s, "#4a3226", "#d9a54a", 82) + s.set(pen("M-24,0 a24,24 0 1 0 48,0 a24,24 0 1 0 -48,0 M-15,0 a15,17 0 1 0 30,0", INK, 15) + pen("M-24,0 a24,24 0 1 0 48,0 a24,24 0 1 0 -48,0 M-15,0 a15,17 0 1 0 30,0", "#d9b26c", 7), 58, 90, 0, .9),
  adventuress: s => s.cloth("#1f7a68", s.line("M0,20 L0,120", "#155a4c", 6)) + arms(s) + pearls(s, 34, 40, "#f3c84a") + s.two(k => s.cut(mirror("M4,66 C20,40 26,10 36,-18 L70,-16 C74,18 56,52 8,80Z", k), "#d9a05a", every(0, 1, 12).map(i => s.set(pen("M-6,-4 q6,-8 12,0 q2,8 -5,9", "#4a2a14", 6), k * (22 + (i * 11) % 44), -8 + (i * 13) % 62)).join(""))) + belt(s, "#3a2a22", "#f3c84a", 82) + pocket(s, -62, 56, "#248a76", { size: .84 }) + s.set(solid("M0,-24 C20,-14 20,14 0,24 C-20,14 -20,-14 0,-24Z", "#d8435a", { edge: 7 }) + pen("M-5,-9 V3", "#fbb7c0", 5), 0, 58, 0, .8),
  showman: s => s.cloth("#f3e6c6", every(-120, 17, 120).map(x => s.line(`M${x},-60 L${x * 1.06},130`, "#dcc48e", 5)).join("")) + s.cut("M-32,-26 L32,-26 L24,110 L-24,110Z", "#7a2f45", s.line("M-11,-30 L-9,110 M11,-30 L9,110", "#93405a", 5)) + buttonRow(s, 0, [58, 78], "#f2c14e", 8) + lapels(s, "#fff6df", { wide: 46, deep: 74 }) + s.cut("M-40,-14 Q0,18 40,-14 L36,24 C22,48 -22,48 -36,24Z", "#e08a2c", every(0, 1, 11).map(i => dot(...s.at(-30 + (i * 17) % 62, 2 + (i * 7) % 34), 5.5, i % 2 ? "#7a2f45" : "#fff6df")).join("")) + s.set(dot(0, 0, 11, "#d8435a", 6), 0, 22) + s.set(solid("M-30,-4 L-20,-30 L-4,-10 L8,-34 L16,-8 L32,-24 L26,8Z", "#7a2f45", { edge: 6 }), -58, 46),
  quartermaster: s => s.cloth("#cdb27a") + s.line("M0,20 L0,110", "#a88d58", 6) + shirtCollar(s, "#dcc592") + s.two(k => s.cut(mirror("M22,4 L58,-14 C68,30 72,70 70,112 L22,112 C26,70 26,40 22,4Z", k), "#8a7a45") + pocket(s, 46 * k, 72, "#9b8b55", { size: .9 })) + s.line("M-40,-12 Q-18,30 -8,44 M40,-12 Q18,30 8,44", INK, 12) + s.line("M-40,-12 Q-18,30 -8,44 M40,-12 Q18,30 8,44", "#4a3024", 6) + s.set(binoculars, 0, 52, 0, 1.02) + s.set(solid("M-16,-16 H16 L13,18 H-13Z", "#e8efe9", { edge: 7 }) + pen("M16,-8 q14,2 0,18", INK, 7) + pen("M-14,-10 H14", "#2f63a9", 5), 46, 32, 0, .82) + s.set(pen("M0,-22 V20", INK, 13) + pen("M0,-22 V20", "#cfd9dd", 6) + pupOval(0, -28, 11, 14, "#cfd9dd", 6), -46, 34, 8, .9) + arms(s),
  /* ---------- the dogs' ---------- */
  pupqueen: s => s.cloth("#8e55b4", s.line("M-110,94 Q0,112 110,94", "#f8c52f", 18)) + s.cut("M-34,30 C-18,60 -16,86 -26,112 L42,112 C40,80 40,54 46,22Z", "#fbe6bd") + every(0, 1, 9).map(i => { const t = i / 8 * 1.72 - .92; return s.set(dot(0, 0, 30, "#fff8ea", 10), t * 74 + 2, 26 - 38 * t * t); }).join("") + every(0, 1, 9).map(i => { const t = i / 8 * 1.72 - .92; return s.set(dot(0, 0, 28, "#fff8ea") + paint("M-5,-8 L0,10 L5,-8Z", INK), t * 74 + 2, 26 - 38 * t * t); }).join("") + TOKEN(s, 4, 50, 1.2),
  kartpup: s => s.cloth("#ef5b47", s.fill("M-34,-30 L34,-30 L30,120 L-30,120Z", "#fff6e2") + clipTo(s, "M-120,82 L120,82 L120,120 L-120,120Z", checksOn(s, -110, 110, 82, 120))) + s.line("M-35,20 L-30,82 M35,20 L30,82 M-110,80 Q0,86 110,80", INK, 7) + s.set(star3(0, 0, 38, "#f8c52f"), 0, 58) + s.cut("M-70,-20 C-40,28 40,28 74,-20 L82,4 C50,54 -46,54 -80,4Z", "#2f63a9", every(-70, 22, 80).map((x, i) => s.set(paint("M-9,-9 H9 V9 H-9Z", "#fff6e2"), x, 14 + (i % 2) * 12 - Math.abs(x) * .28)).join("")) + s.cut("M-76,0 L-104,-10 L-100,10 L-112,22 L-78,20Z", "#2f63a9"),
  skypup: s => s.cloth("#7a4a2a", s.line("M-120,98 Q0,110 120,98", "#5a331b", 16)) + s.cut("M-28,24 L42,18 L38,112 L-24,112Z", "#fbe6bd") + s.line("M-28,30 L-22,112 M42,24 L38,112", "#e2ae45", 7) + every(0, 1, 9).map(i => { const t = i / 8 * 1.72 - .92; return s.set(dot(0, 0, 30, "#f3e2c0", 10), t * 74 + 2, 24 - 36 * t * t); }).join("") + every(0, 1, 9).map(i => { const t = i / 8 * 1.72 - .92; return s.set(dot(0, 0, 30, "#f3e2c0"), t * 74 + 2, 24 - 36 * t * t); }).join("") + s.cut("M-10,34 C6,28 20,30 26,38 L20,88 L4,80 L-12,92Z", "#fff8ea", s.line("M-12,76 L24,72", "#c23f2c", 9)) + s.set(solid("M-36,0 C-20,-12 -8,-8 0,0 C8,-8 20,-12 36,0 C20,9 10,10 0,8 C-10,10 -20,9 -36,0Z", "#f3c84a", { edge: 6 }), 68, 58, -6),
  trackerpup: s => s.cut("M-96,64 C-88,20 -70,-10 -60,-24 L60,-24 C74,-6 92,24 98,64 L92,92 Q0,112 -90,92Z", "#a8915a", s.line("M-110,82 Q0,104 110,82", "#7d6a3c", 12)) + s.two(k => s.set(bagArt("#8a5a34", "#a8743f"), 66 * k, 66, 5 * k, .92)) + s.line("M0,30 L0,96", "#7d6a3c", 6) + neckerchief(s, "#b8423a", "#d9614f", every(0, 1, 10).map(i => dot(...s.at(-46 + i * 10, 6 + (i % 2) * 9), 5, "#fff3d8")).join("")) + s.set(compassArt, 0, 74, 0, 1.15),
};

/* ---------- The wheelchair joins in ----------
   Only trimmings: the chair underneath is always the same (goatee.js). "at" the wheel's middle, the handle, and the footrest */
Object.assign(CHAIR_TRIM, {
  schemer: { behind: tube("M1165,840 V600", "#d9a53a", 20, 22) + `<g class="pennant">${bigShape("M1175,600 L1330,640 L1262,672 L1330,712 L1175,735Z", "#d8344a", "", 22)}</g>` + dot(1165, 590, 26, "#f8c52f", 18) + bigShape("M1050,1080 L1335,985 L1275,1100 L1345,1145 L1240,1230Z", "#9bd14f", "", 22),
    front: dot(1088, 1332, 62, "#d8344a", 20) + badgeStar(1088, 1336, 48, "#f8c52f", 14) + bigShape("M330,1405 L640,1405 L600,1455 L370,1455Z", "#5d3f86", "", 18) + [400, 485, 570].map(x => dot(x, 1430, 13, "#f8c52f", 9)).join("") + bigShape("M700,1300 L770,1230 L752,1300 L812,1300 L716,1400 L742,1330 L686,1330Z", "#f8c52f", "", 14) },
  showman: { behind: tube("M1165,860 V640", "#8a5a34", 20, 22) + `<g class="pennant">${bigShape("M1175,640 L1325,684 L1175,740Z", "#e08a2c", "", 22)}</g>` + bigShape("M1010,1010 C1040,980 1290,960 1318,990 C1334,1012 1322,1046 1300,1052 L1030,1080 C1006,1066 998,1034 1010,1010Z", "#efdcae", pen("M1070,985 L1078,1075 M1240,965 L1252,1056", "#b8423a", 17), 22) + dot(1312, 1020, 27, "#d9bf86", 16),
    front: dot(1088, 1332, 66, "#e2ae45", 20) + dot(1088, 1332, 42, "#fff6df", 10) + paint("M1088,1296 L1101,1332 H1075Z", "#c23f2c") + paint("M1088,1368 L1101,1332 H1075Z", "#33434f") + move(bagArt("#8a5a34", "#a8743f"), 470, 1440, 0, 1.75) + tube("M232,1330 V1372", "#4a3626", 10, 14) + bigShape("M196,1372 H268 L278,1470 H186Z", "#ffe08a", "", 18) + bigShape("M190,1362 H274 V1384 H190Z M182,1462 H282 V1484 H182Z", "#c98f3a", "", 14) },
});

/* ---------- Who wears what ----------
   [the outfit's name, the hat (or null), the shoes (or null), and glasses they are never without] */
const TROUPE = {
  kingdom: {
    curly:      ["gardenqueen", "petalcrown", "whitesneakers"],
    sunglasses: ["starracer", "racegoggles", "navysneakers"],
    mustache:   ["pitcrew", "railcap", "dressshoes"],
    catglasses: ["toadstooldress", "toadstool", "gold", "leopard"],
    beard:      ["goodking", "bigcrown", "brown"],
    golfer:     ["champion", "racehelmet"],
    wavy:       ["inventor", "brassgoggles"],
    stubble:    ["dinosaur", "dinohood", null],
    redhead:    ["starempress", "startiara", null],
    specs:      ["blockbuilder", "hardhat", "blue", "clear"],
    goatee:     ["schemer", "schemerhat"],
    jolly:      ["overallstar", "spinnercap"],
    aussie:     ["kartpup", "pupgoggles"],
    chihuahua:  ["pupqueen", "pupcrown", null],
  },
  temple: {
    curly:      ["botanist", "flowerbrim", "trailboots"],
    sunglasses: ["silverscreen", "slouchhat", "boots"],
    mustache:   ["flyer", "flyingcap", "trailboots"],
    catglasses: ["grandtour", "cloche", "brown", "leopard"],
    beard:      ["trailguide", "pinnedhat", "brown"],
    golfer:     ["photographer", "newsboy"],
    wavy:       ["rivercaptain", "captaincap"],
    stubble:    ["wayfarer", "drifterhat", null],
    redhead:    ["adventuress", "glamhat", null],
    specs:      ["professor", "professorhat", "brown", "clear"],
    goatee:     ["showman", "panama"],
    jolly:      ["quartermaster", "widebrim"],
    aussie:     ["trackerpup", "pupranger"],
    chihuahua:  ["skypup", "pupflyer", null],
  },
};

/* ---------- Hang it all in the wardrobes ---------- */
const boots = { name: "trailboots", shape: "explorerboots", main: "#8a5a34", trim: "#4a3226" };
for (const set in TROUPE) for (const who in TROUPE[set]) {
  const [name, hat, shoes, glasses] = TROUPE[set][who], mine = WARDROBE[who], [x, y, half, tilt] = FITS[who].head, size = half / 100;
  mine.outfit.push({ name, shape: name, main: "", trim: "", hat, ...(shoes && { shoes }), ...(glasses && { glasses }) });
  SHAPES[name] = () => sew(who, DRAW[name](tailor(who)));
  if (shoes === "trailboots" && !mine.shoes.includes(boots)) mine.shoes.push(boots);
  (mine.hat ||= []).push({ name: hat, shape: hat, fitted: true });
  SHAPES[hat] = () => move(HATS[hat](), x, y, tilt, size);
  if (!ON_TOP.includes(hat)) { const a = tilt * Math.PI / 180; TUCKS_HAIR[hat] = LOWERED.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, px, py) => `${(x + size * (px * Math.cos(a) - py * Math.sin(a))).toFixed(1)},${(y + size * (px * Math.sin(a) + py * Math.cos(a))).toFixed(1)}`); }
  if (LININGS[hat]) BEHIND_HAIR[hat] = () => move(LININGS[hat], x, y, tilt, size);
  CLOSE_UP[hat] = [x - 180 * size, y - 160 * size, 360 * size, 220 * size].map(n => n.toFixed(0)).join(" ");
}
/* How far each hat reaches above its band, so nothing in the game bumps into it and every picture has room for it */
const TOPS = { petalcrown: 64, racegoggles: 46, toadstool: 140, bigcrown: 104, racehelmet: 128, brassgoggles: 48, dinohood: 172, startiara: 114, schemerhat: 144, spinnercap: 150, hardhat: 126, pupcrown: 112, pupgoggles: 46, pupflyer: 58, flyingcap: 110, cloche: 118 };
for (const who in FITS) {
  const c = CHARACTER_LAYERS[who], usual = c.hatRoom, [, y, half] = FITS[who].head, first = c.drawn[0] - (c.head ? c.headLift ?? HEAD_LIFT : 0);
  c.hatRoom = look => { const hat = findItem(who, "hat", look.hat); return hat?.fitted ? Math.max(usual(look), Math.round((first + (c.head ? c.headLift ?? HEAD_LIFT : 0) - y + (TOPS[hat.name] || 120) * half / 100) * SIZES[who].tall / (510 - first))) : usual(look); };
}
/* These two had no hats before, so their hats share a tab */
for (const who of ["wavy", "stubble"]) TABS[who].find(tab => tab.name === "glasses").lists.push("hat");
}
