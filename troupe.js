/* ============================================================
   THE TROUPE'S COSTUMES. Five sets of clothes for the whole cast:
     the kingdom   princesses, mushrooms, turtles, a raccoon, a gorilla, a dinosaur
     the temple    a 1930s expedition looking for lost treasure

     the park      a day out: mouse ears, stripes, ball gowns
     the cove      a crew of pirates
     the shore     a day trip across the bay

   In those levels everybody wears theirs on their own
   ("everyone" in levels.js), and finishing the level wins it for good.

   TROUPE, at the end, is the list: who wears what. Above it are the
   sewing kit (pieces that fit any body), the hats, and the drawings.
   The shaggy one's first two are in wardrobe.js.
   ============================================================ */

{                                         // everything in here is only for this file
/* ---------- Everyone's measurements ----------
   body   the middle, the chin, half the width, and the bottom edge of the clothes
   head   where a hat sits: the middle, the height, half the width, and its tilt */
const FITS = {
  shaggy:     { body: [224, 320, 205, 444], head: [224, 118, 150, 0],  cloth: (c, i) => solid(ROUND_NECK, c, { inside: i }) },
  curly:      { body: [224, 320, 205, 444], head: [214, 90, 136, -3],  cloth: (c, i) => solid(ROUND_NECK, c, { inside: i }) },
  sunglasses: { body: [223, 318, 205, 442], head: [222, 78, 126, 3],   cloth: (c, i) => solid(HER_TOP, c, { inside: i }) },
  mustache:   { body: [224, 320, 208, 445], head: [240, 94, 134, 3],   cloth: (c, i) => solid(DAD_ROUND, c, { inside: i }) },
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
const SHAPE_OF = { shaggy: [ROUND_NECK], curly: [ROUND_NECK], sunglasses: [HER_TOP], mustache: [DAD_ROUND], catglasses: [NANA_TOP, NANA_X, NANA_Y, NANA_SIZE, 32], goatee: [ROLL_ROUND, ROLL_X, ROLL_Y, ROLL_SIZE, 32], aussie: [AUS_BODY, AUS_X, AUS_Y, AUS_SIZE, 9], chihuahua: [PUP_BODY, PUP_X, PUP_Y, PUP_SIZE, 28] };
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
   "s" is somebody's tailor, who puts it where it belongs on them. ("even" keeps round things round on a body that is stretched to its size.) In the paths, every pair is an x and a y. */
function tailor(who, even = false) {
  const [cx, top, half, hem] = FITS[who].body, u = half / 100, v = (hem - top) / 100, [wider, taller] = even ? buildOf(who).stretch : [1, 1], evenly = Math.sqrt(wider * taller);
  const at = (x, y) => [cx + x * u, top + y * v], put = d => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => at(+x, +y).map(n => n.toFixed(1)).join(","));
  const s = { who, u, v, at, put, cloth: FITS[who].cloth || bellCloth,
    cut: (d, color, inside = "", edge = 8) => trimmed(d, solid(put(d), color, { inside, edge })), line: (d, color, width) => trimmed(d, pen(put(d), color, width)), fill: (d, color) => paint(put(d), color),
    two: draw => draw(1) + draw(-1), set: (art, x, y, turn = 0, size = 1) => { const [px, py] = at(x, y); return even ? `<g transform="translate(${px},${py}) scale(${(evenly / wider).toFixed(3)},${(evenly / taller).toFixed(3)})">${move(art, 0, 0, turn, size * (half / 200))}</g>` : move(art, px, py, turn, size * (half / 200)); } };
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
const checksOn = (s, x0, x1, y0, y1, a = "#fff8ea", b = "#2a2522", step = 11) => { let art = ""; for (let r = 0, y = y0; y < y1; r++, y += step * s.u / s.v) for (let i = 0, x = x0; x < x1; i++, x += step) art += paint(s.put(`M${x},${y} L${x + step},${y} L${x + step},${y + step * s.u / s.v} L${x},${y + step * s.u / s.v}Z`), (r + i) % 2 ? a : b); return art; };
const clipTo = (s, d, art) => { const id = "clip" + ++clipCount; return `<g clip-path="url(#CLIP)"><clipPath id="${id}"><path d="${s.put(d)}"/></clipPath><g clip-path="url(#${id})">${art}</g></g>${EDGE}`; };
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

const HATS = {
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
const ON_TOP = ["pupflyer"];
/* The inside of the ones that wrap around the head */
const LININGS = { flyingcap: paint("M-84,90 C-100,40 -92,2 -76,-10 Q0,-34 76,-10 C92,2 100,40 84,90Z", "#5a331b") };
const LOWERED = "M-420,40 L-150,40 C-112,4 -60,-10 0,-10 C60,-10 112,4 150,40 L420,40 L420,900 L-420,900Z";

/* ---------- The kingdom's costumes ---------- */
const DRAW = {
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
  skypup: s => s.cloth("#7a4a2a", s.line("M-120,98 Q0,110 120,98", "#5a331b", 16)) + s.cut("M-28,24 L42,18 L38,112 L-24,112Z", "#fbe6bd") + s.line("M-28,30 L-22,112 M42,24 L38,112", "#e2ae45", 7) + every(0, 1, 9).map(i => { const t = i / 8 * 1.72 - .92; return s.set(dot(0, 0, 30, "#f3e2c0", 10), t * 74 + 2, 24 - 36 * t * t); }).join("") + every(0, 1, 9).map(i => { const t = i / 8 * 1.72 - .92; return s.set(dot(0, 0, 30, "#f3e2c0"), t * 74 + 2, 24 - 36 * t * t); }).join("") + s.cut("M-10,34 C6,28 20,30 26,38 L20,88 L4,80 L-12,92Z", "#fff8ea", s.line("M-12,76 L24,72", "#c23f2c", 9)) + s.set(solid("M-36,0 C-20,-12 -8,-8 0,0 C8,-8 20,-12 36,0 C20,9 10,10 0,8 C-10,10 -20,9 -36,0Z", "#f3c84a", { edge: 6 }), 68, 58, -6),
  trackerpup: s => s.cut("M-96,64 C-88,20 -70,-10 -60,-24 L60,-24 C74,-6 92,24 98,64 L92,92 Q0,112 -90,92Z", "#a8915a", s.line("M-110,82 Q0,104 110,82", "#7d6a3c", 12)) + s.two(k => s.set(bagArt("#8a5a34", "#a8743f"), 66 * k, 66, 5 * k, .92)) + s.line("M0,30 L0,96", "#7d6a3c", 6) + neckerchief(s, "#b8423a", "#d9614f", every(0, 1, 10).map(i => dot(...s.at(-46 + i * 10, 6 + (i % 2) * 9), 5, "#fff3d8")).join("")) + s.set(compassArt, 0, 74, 0, 1.15),
};

/* ============================================================
   DRESSED FOR THE PARK. All fifteen, drawn from one finished sheet of costumes.
   The names of these are in TROUPE.park, further down.
   ============================================================ */
const PARK = { red: "#d6322b", cream: "#fff1d2", gold: "#f4bd35", blue: "#2f62ad", teal: "#1c8a80", ear: "#2b2829" };
/* The same as s.line, for lines that are already inside a piece of cloth */
const thread = (s, d, color, width) => pen(s.put(d), color, width);
/* A piece that is allowed to be a little wider than the body, like a skirt or a puffy sleeve */
const loose = (s, d, color, inside = "", edge = 9) => solid(s.put(d), color, { inside, edge });
const dots = (s, color, size, across, down, y0 = -10) => every(0, 1, 60).map(i => { const r = Math.floor(i / 10), x = -112 + (i % 10) * across + (r % 2) * across / 2; return s.set(dot(0, 0, size, color), x, y0 + r * down); }).join("");
/* Round ears on a headband. They are behind the hair */
const roundEars = (x, y, r) => [-1, 1].map(k => dot(x * k, y, r, PARK.ear, 9) + pen(`M${x * k - r * .56},${y - r * .12} Q${x * k - r * .48},${y - r * .6} ${x * k - r * .02},${y - r * .66}`, "#5b5457", 6)).join("");
/* A little castle to print on things, 68 wide and 100 tall, standing on 0,0 */
const castleMark = (color, flags = color) => paint("M-36,0 V-24 H-31 V-38 L-26,-52 L-21,-38 V-28 H-17 V-48 L-12,-63 L-7,-48 V-56 L0,-86 L7,-56 V-48 L12,-63 L17,-48 V-28 H21 V-38 L26,-52 L31,-38 V-24 H36 V0 H8 V-11 A8,9 0 0 0 -8,-11 V0Z", color) + pen("M0,-84 V-99 M-12,-62 V-73 M12,-62 V-73 M-26,-52 V-61 M26,-52 V-61", color, 2.6) + paint("M0,-100 l12,5 l-12,5Z M-12,-74 l8,3.5 l-8,3.5Z M12,-74 l8,3.5 l-8,3.5Z M26,-62 l7,3 l-7,3Z", flags) + paint("M-14,-32 h4 v8 h-4Z M10,-32 h4 v8 h-4Z M-2,-44 h4 v9 h-4Z M-2,-28 h4 v7 h-4Z", "rgba(255,255,255,.4)");
const palmMark = (leaf, trunk) => pen("M0,0 Q5,-24 -1,-46", trunk, 6) + [-78, -36, 4, 44, 84].map(a => `<path d="M0,0 C6,-14 20,-22 34,-16 C28,-6 14,-4 0,0Z" transform="translate(-1,-46) rotate(${a - 62})" fill="${leaf}"/>`).join("");
/* Flowers with round petals, for hair and dresses */
const blossom = (color, size, middle = "#fff1d2", edge = 6) => `<g transform="scale(${size})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-15" rx="12" ry="15" transform="rotate(${a})" fill="${color}" ${edge ? `stroke="${INK}" stroke-width="${edge}"` : ""}/>`).join("")}${edge ? [0, 72, 144, 216, 288].map(a => `<ellipse cy="-15" rx="9.5" ry="12.5" transform="rotate(${a})" fill="${color}"/>`).join("") : ""}${dot(0, 0, 8.5, middle, edge ? 4 : 0)}</g>`;
/* The sprig on the yellow skirt */
const sprig = pen("M-34,6 Q-10,-10 26,2", "#2f7d55", 5) + paint("M-20,-2 q-4,-14 -16,-13 q3,12 16,13Z M4,-5 q0,-14 12,-16 q2,13 -12,16Z M10,-1 q12,2 13,14 q-13,-1 -13,-14Z M-14,1 q2,12 -8,16 q-5,-10 8,-16Z", "#3b74bd") + dot(-34, 8, 8, "#d6322b") + dot(28, 3, 8, "#e0503a") + paint("M-34,0 l5,-9 l5,8Z M28,-5 l5,-8 l4,9Z", "#d6322b");
/* A full skirt: from the waist to a wavy hem */
const SKIRT = (top, wide = 111, waist = 84) => `M${-waist},${top} Q0,${top + 9} ${waist},${top} C${waist + 12},${top + 14} ${wide - 6},76 ${wide},92 C${wide - 4},104 60,107 0,107 C-60,107 ${4 - wide},104 ${-wide},92 C${6 - wide},76 ${-waist - 12},${top + 14} ${-waist},${top}Z`;
const roundCollar = (s, color, points = 0) => s.two(k => loose(s, mirror(points ? "M0,4 C2,17 14,20 20,14 C27,22 41,19 44,10 C52,12 60,4 60,-6 L54,-20 L0,-14Z" : "M1,4 C8,17 22,20 36,16 C54,11 64,0 64,-10 L52,-22 L0,-14Z", k), color, "", 7));
/* Two of them sing in striped vests, straw hats, and bow ties */
const singer = (s, main, stripe, step, width, tie, { cuffs = PARK.cream, more = "" } = {}) => s.cloth("#fff8e8", thread(s, "M-120,82 L-80,82 M80,82 L120,82", cuffs, 58)) +
  s.cut("M-68,-20 C-52,14 -22,34 0,50 C22,34 52,14 68,-20 C66,20 78,60 78,112 L-78,112 C-78,60 -66,20 -68,-20Z", main, every(-90, step, 90).map(x => thread(s, `M${x * .86},-30 L${x * 1.02},116`, stripe, width)).join("")) +
  s.line("M-104,62 Q-90,66 -77,64 M77,64 Q90,66 104,62 M0,50 L-1,92 L-9,100 M-1,92 L8,100", INK, 7) + s.two(k => s.cut(mirror("M0,38 L20,20 L50,-24 L60,-18 C56,8 36,30 12,44Z", k), "#fff8e8", "", 7)) +
  s.set(dot(0, 0, 9, PARK.gold, 5), 9, 63) + s.set(dot(0, 0, 9, PARK.gold, 5), 9, 78) + more + s.set(solid("M-6,-8 L-44,-26 Q-58,-24 -56,-2 Q-58,22 -44,26 L-6,10 M6,-8 L44,-26 Q58,-24 56,-2 Q58,22 44,26 L6,10", tie, { edge: 8 }) + pen("M-20,-5 L-34,-10 M-20,6 L-34,11 M20,-5 L34,-10 M20,6 L34,11", deeper(tie, .4), 4) + solid("M-13,-13 H13 V14 H-13Z", tie, { edge: 7 }), 0, 26);
/* A straw hat, tipped to one side */
const straw = (tilt, top, bottom) => move(solid("M-70,-6 L-64,-66 Q0,-82 64,-66 L70,-6Z", "#f8dc9a", { edge: 9, inside: pen("M-74,-24 Q0,-38 74,-24", INK, 40) + pen("M-74,-35 Q0,-49 74,-35", top, 9) + pen("M-74,-20 Q0,-34 74,-20", bottom, 21) + pen("M-46,-62 Q0,-72 46,-62", "#e2bd70", 5) }) + solid("M-122,4 C-126,-18 -84,-22 -62,-18 C-24,-10 24,-10 62,-18 C84,-22 126,-18 122,4 C118,22 60,26 0,26 C-60,26 -118,22 -122,4Z", "#f8dc9a", { edge: 9, inside: pen("M-116,12 Q0,34 116,12", "#e2bd70", 9) }), (tilt < 0 ? -10 : 12), -30, tilt, 1.1);

Object.assign(HATS, {
  /* A tall blue hat with a moon on it. The ears are part of it */
  wizard: () => move(solid("M-76,-22 C-46,-60 -36,-122 -2,-150 C20,-168 56,-164 62,-134 C64,-116 50,-106 48,-90 C52,-64 62,-42 76,-22 Q0,-46 -76,-22Z", "#1f4fa6", { edge: 9, inside: pen("M38,-142 Q26,-128 34,-112 M52,-84 Q46,-60 58,-34", "#16387a", 6) }) + star3(26, -124, 15, PARK.gold, 0) + star3(-30, -60, 12, PARK.gold, 0) + star3(46, -70, 12, PARK.gold, 0) + paint("M17,-96 A29,29 0 1 0 36,-50 A25,25 0 0 1 17,-96Z", PARK.gold) +
    solid("M-136,34 C-138,-14 -72,-42 0,-42 C72,-42 138,-14 136,34 C112,4 62,-10 0,-10 C-62,-10 -112,4 -136,34Z", "#1f4fa6", { edge: 9, inside: pen("M-128,22 C-108,-4 -62,-18 0,-18 C62,-18 108,-4 128,22", "#16387a", 8) }), 0, -10, 0, .94),
  /* A soft little souvenir cap for a small dog */
  parkcap: () => move(solid("M-66,2 C-70,-66 -40,-92 0,-92 C40,-92 70,-66 66,2Z", PARK.cream, { edge: 13, inside: pen("M-76,-6 Q0,-22 76,-6", PARK.red, 24) }) + move(castleMark(PARK.red, PARK.red), 0, -14, -3, .82) + solid("M-106,6 C-110,-12 -80,-16 -60,-10 Q0,4 60,-10 C80,-16 110,-12 106,6 C100,22 50,28 0,28 C-50,28 -100,22 -106,6Z", PARK.cream, { edge: 13 }), 2, -4, 4, 1.16),
  /* Ears with a great big spotted bow */
  bowears: () => [-1, 1].map(k => `<g transform="scale(${k},1)">${solid("M8,-24 C20,-54 50,-92 74,-86 C90,-80 94,-20 86,2 C80,18 30,4 8,-8Z", PARK.red, { edge: 9, inside: [[36, -44], [66, -66], [62, -30], [78, -4], [40, -14], [84, -46]].map(([x, y]) => dot(x, y, 8, PARK.cream)).join("") + pen("M16,-18 Q34,-22 46,-34 M16,-12 Q34,-10 48,-12", "#8c1f1b", 5) })}</g>`).join("") + solid("M-19,-26 Q0,-36 19,-26 Q25,-14 19,0 Q0,8 -19,0 Q-25,-14 -19,-26Z", PARK.red, { edge: 8, inside: dot(-5, -16, 6, PARK.cream) + dot(9, -8, 5, PARK.cream) }),
  /* A blue cap with a gold castle between two leafy branches */
  castlecap: () => move(solid("M-96,4 C-104,-60 -62,-100 4,-102 C78,-102 116,-54 112,14 Q10,-22 -96,4Z", "#2460b4", { edge: 9, inside: pen("M44,-104 C78,-78 88,-36 86,20", "#173f7d", 6) }) + solid("M-16,-100 Q4,-114 24,-100 Q4,-94 -16,-100Z", "#2460b4", { edge: 7 }) + move(castleMark("#fbd98a", PARK.gold), -10, -26, 0, .66) + [-1, 1].map(k => `<g transform="translate(-10,-50) scale(${k},1)">${pen("M40,22 Q56,2 46,-22", PARK.gold, 4)}${[[50, 10, 40], [53, -4, 20], [51, -18, 0], [41, 14, -30], [44, -2, -40], [42, -16, -50]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="7.5" transform="rotate(${a} ${x} ${y})" fill="${PARK.gold}"/>`).join("")}</g>`).join("") +
    solid("M-108,8 C-150,6 -162,26 -146,36 C-110,48 -60,22 22,14 C62,10 96,14 112,18 C118,0 96,-10 70,-14 C0,-24 -70,-16 -108,8Z", "#2460b4", { edge: 9, inside: pen("M-140,28 C-100,34 -50,8 20,2 C60,0 84,4 104,10", "#173f7d", 9) }), 6, -20, 6, .96),
  /* Ears with flowers on the band */
  flowerears: () => pen("M-76,-6 C-62,-40 -36,-50 0,-50 C36,-50 62,-40 76,-6", INK, 25) + pen("M-76,-6 C-62,-40 -36,-50 0,-50 C36,-50 62,-40 76,-6", "#2f7d6b", 12) + move(blossom("#fff0d0", .72, "#f4bd35"), -62, -36, 20) + move(blossom("#ef8790", 1.16, "#ffe08a"), -34, -62) + move(blossom("#f4c544", 1.12, "#e2603c"), 38, -60, 14) + move(solid("M0,8 C-12,-6 -10,-18 0,-24 C10,-18 12,-6 0,8Z", "#4f9a62", { edge: 6 }), 4, -56, 4),
  boater: () => straw(-11, "#2a3f73", "#c9302b"), boatertoo: () => straw(14, "#c9302b", "#2a4c8f"),
  /* A striped cap with a gold locomotive on it */
  enginecap: () => { const lines = (n, w) => every(-130, 21, 140).map(x => pen(`M${x},-120 L${x * .96},20`, "#e9f0fa", w)).join(""); return move(solid("M-88,-24 L-106,-66 C-90,-94 -40,-102 0,-100 C50,-100 100,-92 112,-64 L96,-16 Q0,-44 -88,-24Z", "#4a72bd", { edge: 9, inside: lines(1, 6) }) + solid("M-92,2 C-94,-18 -90,-26 -84,-28 Q0,-50 92,-22 C98,-12 98,2 96,10 Q0,-16 -92,2Z", "#4a72bd", { edge: 8, inside: lines(1, 6) }) +
    solid("M-96,2 C-134,6 -148,26 -136,38 C-100,52 -60,22 0,18 C40,16 70,22 98,16 C100,4 40,-14 0,-14 C-40,-14 -70,-8 -96,2Z", "#4a72bd", { edge: 9, inside: every(-130, 20, 90).map(x => pen(`M${x + 14},-20 L${x - 8},50`, "#e9f0fa", 6)).join("") }) + `<g transform="translate(-4,8)">` + dot(0, -68, 33, PARK.gold, 8) + dot(0, -68, 27, "#f8cf5e") + paint("M-21,-58 V-72 H-3 V-84 H15 V-58Z M-17,-72 V-84 H-20 V-88 H-8 V-84 H-11 V-72Z M-24,-58 H20 L25,-52 H-20Z", "#27324a") + dot(-13, -50, 6, "#27324a") + dot(2, -50, 6, "#27324a") + dot(15, -50, 6, "#27324a") + paint("M1,-80 h9 v8 h-9Z", "#f8cf5e") + "</g>", 0, -14, 3, 1.02); },
  /* A racing cap with two cream stripes */
  stripecap: () => move(solid("M-70,-2 C-78,-62 -44,-100 14,-104 C80,-104 112,-60 108,12 Q20,-26 -70,-2Z", PARK.teal, { edge: 9, inside: pen("M-24,-104 C-42,-70 -46,-40 -44,10", PARK.cream, 14) + pen("M8,-112 C-10,-74 -14,-44 -10,10", PARK.cream, 22) + pen("M62,-100 C88,-70 92,-30 88,20", "#125e57", 6) }) +
    solid("M-88,2 C-134,2 -148,22 -136,34 C-104,48 -70,18 6,12 C50,8 84,12 108,18 C110,2 84,-12 40,-20 C0,-26 -52,-18 -88,2Z", PARK.teal, { edge: 9, inside: pen("M-128,22 C-92,30 -60,2 10,-4 C44,-6 70,-2 96,6", PARK.cream, 8) }), 13, -46, 7, .82),
  /* A gold tiara with jewels */
  tiara: () => move(solid("M-76,16 L-86,-30 L-60,-14 Q-66,-52 -44,-58 Q-32,-50 -30,-26 Q-34,-84 0,-108 Q34,-84 30,-26 Q32,-50 44,-58 Q66,-52 60,-14 L86,-30 L76,16 Q0,-8 -76,16Z", PARK.gold, { edge: 9, inside: pen("M-80,14 Q0,-10 80,14", "#d99a22", 12) + pen("M-14,-30 Q-16,-70 0,-90", "#ffe9a8", 5) }) + solid("M0,-78 C12,-62 13,-46 0,-34 C-13,-46 -12,-62 0,-78Z", "#7f8fd0", { edge: 6 }) + dot(-45, -34, 8, "#e0503a", 5) + dot(45, -34, 8, "#7f8fd0", 5) + dot(-70, -8, 5, "#7f8fd0", 4) + dot(70, -8, 5, "#e0503a", 4), 2, -30, 0, .74),
  /* A sun hat with castles and palm trees */
  buckethat: () => move(solid("M-88,0 L-66,-62 C-56,-92 -24,-98 4,-98 C44,-98 70,-88 78,-58 L98,4 Q0,-24 -74,0Z", "#fbe3ae", { edge: 9, inside: move(palmMark("#2a8a7a", "#a5502f"), -30, -20, 0, 1.08) + move(castleMark("#2f62ad"), 36, -16, 5, .74) + paint("M-4,-84 h16 v5 h-16Z M50,-84 l10,3 l-9,4Z M-62,-34 l14,4 l-13,4Z", "#e0633f") }) + solid("M-92,-6 C-116,10 -140,26 -142,42 C-136,54 -112,44 -92,34 C-50,16 50,20 100,50 C120,62 150,74 152,54 C146,34 120,16 100,0 Q0,-28 -92,-6Z", "#fbe3ae", { edge: 9, inside: pen("M-128,42 C-60,2 60,8 134,48", "#e5c27c", 6) }), 0, -14),
  /* Ears with a jeweled band, a row of gold flowers */
  jewelears: () => pen("M-64,-12 C-44,-42 44,-42 64,-12", INK, 22) + pen("M-64,-12 C-44,-42 44,-42 64,-12", "#e2ab2f", 11) + [[-58, -22, .58], [58, -22, .58], [-31, -38, .76], [31, -38, .76], [0, -48, .96]].map(([x, y, size], i) => move(blossom("#f7cf57", size, ["#5b62b8", "#3f9ab8", "#c23a5a", "#5b62b8", "#4a55b0"][i]), x, y)).join(""),
  /* Gold driving goggles, pushed up out of the way */
  goldgoggles: () => move(pen("M-84,14 Q0,-24 84,14", INK, 34) + pen("M-84,14 Q0,-24 84,14", "#7a4526", 20) + [-1, 1].map(k => `<g transform="translate(${k * 42},-14) scale(${k},1) rotate(-9)">${solid("M-38,2 C-40,-24 -14,-32 8,-31 C34,-30 44,-12 42,4 C38,28 12,30 -8,29 C-28,28 -36,18 -38,2Z", "#f0b23a", { edge: 9 })}${solid("M-27,2 C-28,-15 -10,-21 7,-20 C25,-19 32,-8 31,4 C28,18 9,20 -6,19 C-20,18 -26,12 -27,2Z", "#5a3524", { edge: 5 })}${pen("M-14,-6 Q-6,-13 6,-13", "#a5714d", 5)}</g>`).join("") + pen("M-6,-16 Q0,-20 6,-16", INK, 12), -2, -26, 0, .84),
  /* One very big spotted bow for one very good dog */
  pinkbow: () => move([-1, 1].map(k => `<g transform="scale(${k},1)">${solid("M8,-30 C22,-74 66,-128 98,-114 C118,-100 116,-26 106,4 C96,24 34,2 8,-8Z", "#f27f8b", { edge: 13, inside: [[44, -52], [82, -90], [78, -44], [96, -10], [50, -16], [104, -62]].map(([x, y]) => dot(x, y, 13, PARK.cream)).join("") + pen("M20,-20 Q42,-24 58,-40", "#b04a62", 7) })}</g>`).join("") + solid("M-24,-32 Q0,-44 24,-32 Q32,-16 24,2 Q0,12 -24,2 Q-32,-16 -24,-32Z", "#f27f8b", { edge: 12, inside: dot(-5, -18, 9, PARK.cream) }), 40, 2, 14, 1.2),
});
ON_TOP.push("bowears", "flowerears", "jewelears", "goldgoggles", "tiara", "pinkbow", "parkcap", "wizard", "boater", "boatertoo", "castlecap", "stripecap");
Object.assign(LININGS, { wizard: roundEars(112, -36, 47), bowears: roundEars(98, -28, 57), flowerears: roundEars(90, -56, 52), jewelears: roundEars(70, -48, 41) });

Object.assign(DRAW, {
  sorcerer: s => s.cloth("#2f3a5c", thread(s, "M0,70 L0,110", "#1d2541", 7)) +
    s.two(k => s.cut(mirror("M2,6 C30,2 58,-22 74,-30 L112,40 L114,112 L44,112 C44,72 26,36 2,20Z", k), "#cf2f29", thread(s, mirror("M4,16 C28,34 44,70 46,96 C64,102 90,102 118,92", k), PARK.gold, 13) + thread(s, mirror("M44,92 C66,95 90,91 108,76", k), PARK.gold, 13) + s.set(star3(0, 0, 20, PARK.gold, 0), 58 * k, 58, 8 * k) + s.set(star3(0, 0, 13, PARK.gold, 0), 85 * k, 46, -10 * k) + s.set(star3(0, 0, 8, "#e8893a", 0), 66 * k, 30) + s.set(star3(0, 0, 9, "#e8893a", 0), 88 * k, 78) + thread(s, mirror("M70,34 Q78,56 80,76", k), "#8c1f1b", 6))) +
    s.cut("M-56,-24 C-40,8 40,8 56,-24 L62,-8 C44,24 -44,24 -62,-8Z", "#b82822") +
    s.set([-1, 1].map(k => tube(`M${3 * k},4 Q${10 * k},40 ${15 * k},64`, PARK.gold, 7, 8) + solid(`M${15 * k - 8},62 h16 l3,20 q-11,8 -22,0Z`, PARK.gold, { edge: 6 }) + solid(`M${4 * k},0 C${20 * k},-26 ${54 * k},-24 ${54 * k},-6 C${52 * k},12 ${24 * k},16 ${4 * k},4Z`, PARK.gold, { edge: 7 }) + paint(`M${20 * k},-3 C${28 * k},-12 ${42 * k},-12 ${43 * k},-5 C${40 * k},3 ${28 * k},4 ${20 * k},-3Z`, "#cf2f29", `stroke="${INK}" stroke-width="4"`)).join("") + dot(0, 0, 11, PARK.gold, 7), 0, 22, 0, 1.28),
  /* Only a bandana, tied at the side, and the gold bone that is always there */
  parkpup: s => s.set([solid("M0,0 C16,-34 44,-50 66,-42 C58,-28 60,-20 68,-12 C48,-2 24,8 0,12Z", PARK.red, { edge: 8 }), solid("M0,6 C26,10 50,22 62,42 C48,44 40,48 34,58 C18,46 4,30 0,14Z", PARK.red, { edge: 8 })].join(""), 66, -4, 0, 1.25) + loose(s, "M-62,-14 C-40,22 40,22 72,-22 L82,-2 C64,30 24,62 2,64 C-24,60 -62,32 -74,4Z", PARK.red, every(0, 1, 34).map(i => s.set(dot(0, 0, 11, PARK.cream), -76 + (i % 7) * 27 + (Math.floor(i / 7) % 2) * 13, -4 + Math.floor(i / 7) * 19)).join(""), 9) + s.set(solid("M-14,-12 H12 V14 H-14Z", PARK.red, { edge: 8 }), 74, -4, 20, 1.2) +
    s.set(`<circle r="17" fill="none" stroke="${INK}" stroke-width="25"/><circle r="17" fill="none" stroke="${PARK.gold}" stroke-width="11"/>` + tube("M0,18 V44", PARK.gold, 11, 12) + solid("M-26,50 C-34,34 -62,38 -58,56 C-68,66 -56,84 -42,82 C-34,80 -28,74 -26,72 H26 C28,74 34,80 42,82 C56,84 68,66 58,56 C62,38 34,34 26,50Z", PARK.gold, { edge: 9 }), 2, 28, 0, 1.2),
  dotdress: s => s.cloth(PARK.red, dots(s, PARK.cream, 9, 28, 16, 4)) + loose(s, SKIRT(42, 112, 86), PARK.red, dots(s, PARK.cream, 11, 31, 16, 52) + thread(s, "M-52,60 Q-66,84 -72,108 M52,60 Q66,84 72,108", "#a3231e", 6)) + s.line("M-85,37 Q0,49 85,37", INK, 34) + s.line("M-85,37 Q0,49 85,37", "#3a2c2a", 19) + s.set(solid("M-28,-20 H28 V20 H-28Z", PARK.gold, { edge: 8 }) + solid("M-13,-7 H13 V8 H-13Z", "#3a2c2a", { edge: 5 }), 0, 43) + roundCollar(s, PARK.cream),
  castletee: s => s.cloth("#fff5df") + s.cut("M-120,66 Q0,80 120,66 L120,116 L-120,116Z", "#26a08f") + s.line("M0,74 L0,90 Q0,96 7,96 M-52,72 L-46,86 M52,72 L46,86", INK, 6) + s.two(k => s.line(mirror("M68,28 Q78,46 78,60 Q92,64 106,58", k), INK, 8)) + s.set(castleMark("#235d9c"), 2, 65, 0, .98) + s.two(k => s.cut(mirror("M0,8 L30,-6 L52,-24 L62,-16 C62,0 50,14 34,20Z", k), "#fff5df", "", 7)),
  storybook: s => s.cloth("#3a86d8", thread(s, "M-66,18 L-62,32 M66,18 L62,32", "#235a9c", 6)) + loose(s, SKIRT(38, 111, 84), "#fbdc7c", thread(s, "M-120,95 C-60,108 60,108 120,95", "#fff5df", 34) + thread(s, "M-120,101 C-60,114 60,114 120,101", "#3a86d8", 28) + thread(s, "M-24,50 L-28,84 M24,50 L28,84 M-86,54 L-94,80 M86,54 L94,80", "#e3b44e", 6) + s.set(sprig, -60, 67, 4, 1.1) + s.set(`<g transform="scale(-1,1)">${sprig}</g>`, 60, 67, -4, 1.1) + s.set(pen("M0,8 V34 M0,26 q-12,-10 -16,-2 M0,26 q12,-10 16,-2", "#2f7d55", 5) + blossom("#d6322b", .82, "#f4bd35", 0), 0, 63, 0, 1.05)) + roundCollar(s, "#fff8ea", 1) + s.set(blossom("#f7c948", 1.12, "#8f9bdc"), 0, 24),
  barberblue: s => singer(s, "#6f9fd4", "#eaf3fb", 13, 6, "#c9302b", { cuffs: "#b9cde2", more: s.line("M24,60 Q42,86 62,56", INK, 17) + s.line("M24,60 Q42,86 62,56", PARK.gold, 9) + s.set(dot(0, 0, 11, PARK.gold, 6), 24, 59) + s.set(dot(0, 0, 11, PARK.gold, 6), 62, 55) }),
  engineer: s => { const pin = (x0, x1) => every(x0, 11, x1).map(x => thread(s, `M${x},-40 L${x * 1.06},116`, "#dfe9f7", 5.5)).join(""); return s.cloth("#fff8e8") + s.line("M-104,64 Q-92,70 -80,68 M80,68 Q92,70 104,64", INK, 7) + s.two(k => s.cut(mirror("M40,-24 L62,-24 L66,40 L42,40Z", k), "#4a72bd", pin(-110, 110))) + s.cut("M-68,30 Q0,40 68,30 C72,52 78,80 78,116 L-78,116 C-78,80 -72,52 -68,30Z", "#4a72bd", pin(-88, 88)) + s.line("M0,76 L0,104", INK, 6) + s.set(solid("M-46,-14 H46 V24 Q46,38 32,38 H-32 Q-46,38 -46,24Z", "#4a72bd", { edge: 8, inside: [-30, -14, 2, 18, 34].map(x => pen(`M${x},-14 V38`, "#dfe9f7", 5)).join("") }) + pen("M-44,0 H44", INK, 6), 0, 58) + s.two(k => s.set(solid("M-13,-15 H13 V8 Q0,20 -13,8Z", "#4a72bd", { edge: 7 }) + dot(0, 0, 9, PARK.gold, 5), 53 * k, 32)) +
    s.set(solid("M0,0 C16,-30 52,-44 78,-30 C68,-20 66,-12 72,-2 C48,6 22,8 0,10Z", PARK.red, { edge: 9 }) + solid("M0,4 C30,8 62,26 72,54 C58,50 48,52 40,60 C22,48 4,30 0,14Z", PARK.red, { edge: 9 }) + pen("M16,-4 Q34,-16 50,-18 M16,14 Q32,22 42,34", "#8c1f1b", 5), 68, -8) + loose(s, "M-62,-30 C-44,-6 44,-6 66,-30 L74,-10 C54,22 20,32 0,32 C-24,32 -54,20 -70,-6Z", PARK.red, thread(s, "M-46,6 Q-20,18 6,18 M50,0 Q36,12 22,17", "#8c1f1b", 6)) + s.set(solid("M-14,-14 Q0,-20 14,-14 Q18,0 14,14 Q0,20 -14,14 Q-18,0 -14,-14Z", PARK.red, { edge: 8 }), 70, -8); },
  racesuit: s => s.cloth(PARK.teal, thread(s, "M-120,40 Q0,54 120,40", PARK.cream, 24) + thread(s, "M-120,56 Q0,70 120,56", PARK.cream, 7) + thread(s, "M-62,-8 L-86,38 M62,-8 L86,38", PARK.cream, 9)) + s.line("M-106,76 Q-60,84 -52,79 Q0,88 52,79 Q60,84 106,76 M-54,82 L-58,104 M54,82 L58,104", INK, 6) + s.line("M0,24 L0,82", INK, 20) + s.line("M0,24 L0,82", PARK.gold, 8) + s.set(solid("M-8,-12 Q0,-20 8,-12 L10,12 Q0,20 -10,12Z", "#f0dfb8", { edge: 6 }), 0, 32) + s.set(solid("M-27,-13 H27 V14 H-27Z", PARK.cream, { edge: 7 }) + pen("M-14,0 H14", "#c9b27c", 6), 0, 86) +
    s.two(k => s.cut(mirror("M0,24 C20,18 40,2 52,-26 L62,-20 C60,0 42,20 16,30Z", k), PARK.teal, "", 7)) + s.set(`<g transform="rotate(5)"><ellipse rx="43" ry="28" fill="#ee8b34" stroke="${INK}" stroke-width="7"/><ellipse rx="33" ry="19" fill="#fff8ea"/>${[[-22, -7], [-6, -11], [10, -9], [-14, 3], [2, 1], [18, 2], [-6, 12], [9, 11]].map(([x, y]) => paint(`M${x - 5},${y - 5} h11 v10 h-11Z`, "#2a2522")).join("")}</g>`, 50, 28),
  barberred: s => singer(s, "#fff3d8", "#d23a30", 21, 20, "#24477f", { more: s.two(k => s.set(solid("M-34,-13 L34,-9 V14 L-34,12Z", "#fff3d8", { edge: 7 }), 46 * k, 74, 3 * k)) }),
  ballgown: (s, skin) => s.cloth(skin, s.fill("M-120,34 L120,34 L120,120 L-120,120Z", "#8f9ce0")) + loose(s, "M-66,16 Q-34,10 0,26 Q34,10 66,16 L76,52 L-76,52Z", "#5d6cc0", thread(s, "M-70,15 Q-34,9 0,26 Q34,9 70,15", PARK.gold, 15)) + loose(s, SKIRT(40, 113, 84), "#8f9ce0", s.fill("M0,42 C-26,60 -48,88 -54,112 L54,112 C48,88 26,60 0,42Z", "#a9b3ec") + s.two(k => thread(s, mirror("M2,46 C22,56 38,84 66,88 C90,91 108,76 122,62", k), "#4b59ad", 23) + thread(s, mirror("M2,46 C22,56 38,84 66,88 C90,91 108,76 122,62", k), PARK.gold, 13) + thread(s, mirror("M54,44 C70,56 94,56 112,46", k), PARK.gold, 10)) + thread(s, "M-120,101 C-60,114 60,114 120,101", PARK.gold, 15) + [[-56, 66], [54, 66], [-16, 84], [18, 80], [-88, 68], [90, 68]].map(([x, y], i) => s.set(paint("M0,-12 Q2,-2 12,0 Q2,2 0,12 Q-2,2 -12,0 Q-2,-2 0,-12Z", "#f3dc9a"), x, y, i * 20, 1.2)).join("")) +
    s.two(k => s.set(solid("M-44,18 C-62,-14 -40,-46 0,-48 C40,-48 60,-16 44,18 C36,34 18,26 12,30 C2,36 -6,34 -14,28 C-26,32 -38,30 -44,18Z", "#a9bdec", { edge: 9, inside: [[-20, -20], [14, -28], [24, 0], [-8, 6]].map(([x, y]) => paint(`M${x},${y - 8} Q${x + 1},${y - 1} ${x + 8},${y} Q${x + 1},${y + 1} ${x},${y + 8} Q${x - 1},${y + 1} ${x - 8},${y} Q${x - 1},${y - 1} ${x},${y - 8}Z`, "#f3dc9a")).join("") }) + pen("M-14,26 Q-16,12 -10,4 M12,28 Q16,14 12,6", INK, 5), 80 * k, 20, 6 * k, 1.12)) + s.set(solid("M0,-26 L20,-8 Q24,2 18,12 L0,28 L-18,12 Q-24,2 -20,-8Z", PARK.gold, { edge: 8 }) + solid("M0,-12 L11,0 L0,13 L-11,0Z", "#f59a4a", { edge: 5 }), 0, 30),
  postcards: s => s.cloth("#fbe6b8", s.set(castleMark("#2f62ad"), -54, 88, 0, 1.0) + s.set(palmMark("#2a8a7a", "#a5502f"), 60, 90, 3, 1.45) + s.set(palmMark("#3a7fb0", "#a5502f"), 80, 38, 10, .8) + s.set(palmMark("#2a8a7a", "#e0633f"), -78, 48, -8, .85) + [[-34, 38, "#e0633f"], [-90, 66, "#e0633f"], [34, 40, "#5aa5b8"], [-26, 64, "#f0a53c"], [88, 66, "#f0a53c"], [40, 94, "#e0633f"], [-84, 88, "#5aa5b8"], [30, 60, "#e0633f"]].map(([x, y, c], i) => s.set(paint("M-14,0 q8,-9 14,-2 q9,-6 14,4 q-14,7 -28,-2Z", c), x, y, i * 24)).join("")) + s.line("M0,38 L0,102", INK, 7) + s.two(k => s.line(mirror("M80,56 Q84,74 80,92", k), INK, 7)) + s.set(dot(0, 0, 10, "#e9c579", 5), 9, 46) +
    s.two(k => s.line(mirror("M46,-22 Q38,30 28,66", k), INK, 17) + s.line(mirror("M46,-22 Q38,30 28,66", k), "#8a5230", 8)) + s.two(k => s.cut(mirror("M0,32 L38,-6 L52,-26 L64,-18 L60,16 L42,10 L32,26Z", k), "#fbe6b8", "", 7)) + s.set(solid("M-20,-38 H22 L26,-26 H-26Z", "#d8d2c4", { edge: 8 }) + solid("M-62,-26 H62 Q68,-26 68,-20 V34 Q68,42 60,42 H-60 Q-68,42 -68,34 V-20 Q-68,-26 -62,-26Z", "#4a4644", { edge: 9, inside: paint("M-80,-40 H80 V-10 H-80Z", "#ddd6c6") + pen("M-80,-9 H80", INK, 6) }) + dot(0, 11, 29, "#ddd6c6", 8) + dot(0, 11, 19, "#33302f", 6) + dot(-6, 5, 6, "#9fc4cf") + solid("M36,-21 h20 v9 h-20Z", "#9fc4cf", { edge: 4 }) + dot(-48, -17, 4, "#c9302b"), 0, 78, 0, 1.02),
  furcoat: s => { const puff = (list, r) => list.map(([x, y]) => s.set(dot(0, 0, r, "#fbe9c2", 9), x, y)).join("") + list.map(([x, y]) => s.set(dot(0, 0, r - 1, "#fbe9c2"), x, y)).join(""); return s.cloth("#c93442", thread(s, "M-40,70 q6,8 2,14 M30,76 q6,6 4,12", "#94222e", 6)) + s.line("M-66,42 Q-62,60 -60,76 M66,42 Q62,60 60,76", INK, 7) + s.line("M0,60 L0,102", INK, 31) + s.line("M0,60 L0,102", "#fbe9c2", 17) + s.line("M0,64 L0,102", PARK.gold, 7) +
    puff([[-100, 62], [-86, 70], [-72, 76], [-96, 78], [-80, 84]], 21) + puff([[100, 62], [86, 70], [72, 76], [96, 78], [80, 84]], 21) + s.fill("M-34,-20 L34,-20 L0,34Z", "#e8715a") + s.two(k => puff([[74, -4], [80, 12], [62, -14], [64, 6], [64, 22], [48, 0], [48, 16], [46, 30], [32, 14], [30, 30], [30, 42], [16, 34], [15, 48], [8, 56]].map(([x, y]) => [x * k, y]), 22)) + every(0, 1, 6).map(i => { const t = i / 3 - 1; return s.set(dot(0, 0, 11, "#fff6e6", 5), t * 24, 20 - 13 * t * t); }).join("") + s.set(`<g stroke="${INK}" stroke-width="13" stroke-linejoin="round">${castleMark(PARK.gold)}</g>` + castleMark(PARK.gold), 44, 80, 0, .82); },
  futuresuit: s => s.cloth("#fff3d6", thread(s, "M-120,60 Q-94,66 -78,64 M78,64 Q94,66 120,60", PARK.teal, 7) + thread(s, "M-120,80 Q-94,86 -78,84 M78,84 Q94,86 120,80", PARK.teal, 34) + s.two(k => s.fill(mirror("M62,-2 L78,2 L98,48 L88,46Z", k), "#ee8b34") + s.fill(mirror("M68,18 L72,14 L90,50 L84,50Z", k), "#ee8b34"))) + s.line("M-70,36 Q-78,64 -74,96 M70,36 Q78,64 74,96", INK, 7) + s.cut("M-9,40 L9,40 L9,116 L-9,116Z", PARK.teal, "", 6) + s.line("M-40,82 L-38,104 M40,82 L38,104", INK, 6) + s.cut("M-78,62 Q0,78 78,62 L79,76 Q0,92 -79,76Z", PARK.teal) + s.set(solid("M-30,-19 H30 V20 H-30Z", "#fff3d6", { edge: 8 }) + solid("M-15,-7 H15 V8 H-15Z", "#d3b06a", { edge: 5 }), 0, 77) +
    s.two(k => s.cut(mirror("M0,50 C12,42 22,26 26,14 C40,6 56,-6 64,-22 L52,-30 L28,-16 L0,14Z", k), PARK.teal, "", 8)) + s.fill("M-22,-24 L22,-24 L0,20Z", "#fff3d6") + s.set(solid("M8,-44 L-26,8 L-6,4 L-22,48 L24,-8 L4,-4 L22,-34Z", "#ee6a2c", { edge: 6 }) + solid("M-20,-14 L-4,-10 L6,-26 L8,-8 L28,-4 L10,6 L12,20 L-2,10 L-16,18 L-12,2Z", "#23788a", { edge: 4 }) + paint("M4,-20 L-14,10 L-2,8 L-10,28 L14,-2 L2,0Z", "#f7a83c"), 44, 38, 12, 1),
  atomjacket: s => s.cloth(PARK.teal, s.two(k => [["M34,22 L124,20 L124,34 L62,38Z"], ["M44,46 L124,46 L124,58 L62,54Z"], ["M38,58 L122,72 L118,84 L56,66Z"]].map(([d]) => s.fill(mirror(d, k), PARK.cream)).join("")) + thread(s, "M-120,98 Q0,110 120,98", PARK.cream, 28)) + s.line("M-66,46 Q-70,62 -62,76", INK, 7) + s.cut("M-66,-28 C-50,8 50,8 66,-28 L76,-14 C62,28 -62,28 -76,-14Z", "#fff6df") +
    s.set([0, 60, 120].map(a => `<ellipse rx="15" ry="39" transform="rotate(${a + 30})" fill="none" stroke="#8a4a1c" stroke-width="10"/>`).join("") + [0, 60, 120].map(a => `<ellipse rx="15" ry="39" transform="rotate(${a + 30})" fill="none" stroke="${PARK.gold}" stroke-width="6"/>`).join("") + dot(0, 0, 11, "#d6432c", 5), 0, 56),
  dotpup: s => loose(s, "M-62,-14 C-70,20 -98,56 -108,86 C-60,102 60,102 108,86 C98,56 70,20 62,-14Z", "#f27f8b", dots(s, PARK.cream, 18, 38, 22, 24)) + loose(s, "M-107,80 C-60,96 60,96 107,80 C116,86 118,94 112,98 " + [80, 48, 16, -16, -48, -80, -112].map(x => `C${x + 30},112 ${x + 6},113 ${x},${(103 - Math.abs(x) * .05).toFixed(1)}`).join(" ") + " C-118,94 -116,86 -107,80Z", PARK.cream) + loose(s, "M-64,-20 C-36,12 36,12 64,-20 C76,-10 82,4 74,14 C62,24 52,16 46,20 C36,34 20,28 15,26 C6,34 -8,34 -15,26 C-26,32 -40,30 -46,20 C-56,22 -68,20 -74,12 C-82,2 -74,-12 -64,-20Z", PARK.cream) + s.set(tube("M0,-22 V6", PARK.gold, 9, 11) + solid("M0,64 C-34,40 -46,22 -40,4 C-32,-12 -8,-10 0,8 C8,-10 32,-12 40,4 C46,22 34,40 0,64Z", "#f2617f", { edge: 13 }) + solid("M0,44 C-20,30 -28,20 -24,10 C-18,2 -6,6 0,18 C6,6 18,2 24,10 C28,20 20,30 0,44Z", "#fbb9b4", { edge: 0 }), 0, 28),
});
/* The wheel gets a deep teal cover with a gold star, and turns like it always does */
const starburst = every(0, 1, 15).map(i => { const a = i / 16 * Math.PI * 2, r = i % 2 ? 34 : i % 4 ? 142 : 196; return `${i ? "L" : "M"}${(Math.sin(a) * r).toFixed(1)},${(-Math.cos(a) * r).toFixed(1)}`; }).join("") + "Z";
CHAIR_TRIM.atomjacket = { behind: "", front: `<g transform="translate(1088,1332) scale(.75,1)"><g class="rim">${dot(0, 0, 208, "#0f5a68", 14)}<path d="M-150,-90 A175,175 0 0 1 30,-172" fill="none" stroke="#2a8391" stroke-width="13" stroke-linecap="round"/><path d="${starburst}" fill="${PARK.gold}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${dot(0, 0, 20, "#fbe08a")}</g></g>` };
/* ============================================================
   DRESSED FOR THE KINGDOM. All fifteen, drawn from one finished sheet of costumes.
   (The shaggy one's red cap and overalls are in wardrobe.js.) The names of these are in TROUPE.kingdom, further down.
   ============================================================ */
const KING = { gold: "#f8c22c", amber: "#ef8f1f", cream: "#fff1cf", blue: "#1f56a8", red: "#e23a2c", coral: "#ea5a41", green: "#25923c", teal: "#12a3a6", fur: "#7a4a2a", tan: "#f0b277", shell: "#1d8a45" };
/* One big petal, from where it is sewn on to its tip: a rim, and a second color inside it */
function petal(s, from, to, wide, rim, color, { inner = .8, more = "", edge = 9 } = {}) {
  const [ax, ay] = s.at(...from), [tx, ty] = s.at(...to), long = Math.hypot(tx - ax, ty - ay), ex = (tx - ax) / long, ey = (ty - ay) / long;
  const p = (l, n) => `${(ax + ex * l - ey * n).toFixed(1)},${(ay + ey * l + ex * n).toFixed(1)}`;
  const leaf = (l, w) => `M${p(0, -w * .3)} C${p(l * .4, -w * 1.15)} ${p(l * 1.02, -w * 1.3)} ${p(l, 0)} C${p(l * 1.02, w * 1.3)} ${p(l * .4, w * 1.15)} ${p(0, w * .3)}Z`;
  return solid(leaf(long, wide), rim, { edge, inside: paint(leaf(long * (inner + .06), wide * inner), color) + more });
}
/* Two round puffed sleeves */
const puffs = (s, color, { x = 62, y = 14, size = 1, shade = deeper(color, .2), more = "", frill = "" } = {}) => s.two(k => s.set(`<g transform="scale(${k},1)">${frill ? solid("M-50,8 C-58,30 -44,42 -30,38 C-16,48 12,48 26,38 C44,42 58,28 50,6Z", frill, { edge: 9 }) : ""}${solid("M-46,16 C-62,-10 -40,-40 -4,-40 C36,-42 60,-14 48,14 C34,28 -30,30 -46,16Z", color, { edge: 9, inside: more + pen("M-34,14 Q-30,2 -20,-4 M34,12 Q30,0 22,-6 M2,18 Q2,6 0,0", shade, 5) })}</g>`, x * k, y, 6 * k, size));
/* A hard round shell, worn on the back. It peeks out from behind on one side */
const shellBack = s => s.set(solid("M-70,-84 C-20,-104 62,-60 66,16 C68,74 20,104 -40,92 C-70,86 -90,-70 -70,-84Z", KING.shell, { edge: 10, inside: pen("M-6,-100 C40,-60 62,-10 56,40 C52,70 36,90 10,100", "#5fc04a", 20) + pen("M-20,-70 L14,-44 L18,2 L-10,26 M14,-44 L44,-62 M18,2 L70,8 M-10,26 L6,66 L-14,96 M6,66 L52,72", "#0f5a2c", 7) }) + move(solid("M-70,-88 C-34,-84 -4,-40 -4,16 C-4,60 -22,90 -44,98 L-78,90 C-54,40 -56,-40 -84,-76Z", KING.cream, { edge: 9 }), 24, 2), 84, 26, 8, 1.12);
/* A furry edge: a lock of hair between every two points, leaning the way the line goes */
const locks = (points, deep = 13) => points.map(([x, y], i) => { if (!i) return `M${x},${y}`; const [a, b] = points[i - 1], dx = x - a, dy = y - b, long = Math.hypot(dx, dy) || 1; return `Q${(a + dx * .62 + dy / long * deep * 1.5).toFixed(1)},${(b + dy * .62 - dx / long * deep * 1.5).toFixed(1)} ${(x + dy / long * deep * .5).toFixed(1)},${(y - dx / long * deep * .5).toFixed(1)} L${x},${y}`; }).join(" ");
/* The points for one side of something furry, copied to the other side. They all lean down */
const furSides = (s, color, points, back) => s.two(k => { const p = points.map(([x, y]) => s.at(x * k, y)); return `<g>${solid(locks(p, 11 * k) + " L" + back.map(([x, y]) => s.at(x * k, y).map(n => n.toFixed(1)).join(",")).join(" L"), color, { edge: 9 })}</g>`; });
const stitches = (s, x, y, w, h, color, turn = 0, inside = "") => s.set(solid(`M${-w},${-h} L${w},${-h + 4} L${w - 3},${h} L${-w + 4},${h - 3}Z`, color, { edge: 6, inside }) + pen([-.5, .1, .65].map(t => `M${w * t},${-h - 8} v15 M${w * t},${h - 8} v15`).join(" ") + [-.4, .4].map(t => `M${-w - 7},${h * t} h15 M${w - 8},${h * t} h15`).join(" "), INK, 4), x, y, turn);
const knot = (color, dark = deeper(color, .25)) => (s, y = 30) => s.cut(`M-62,-18 C-40,20 40,20 62,-18 L68,4 C44,40 -44,40 -68,4Z`, color, thread(s, "M-52,6 Q0,38 52,6", dark, 4)) +
  s.set([-1, 1].map(k => `<g transform="scale(${k},1)">${solid("M0,-4 C18,-2 40,18 44,40 C34,46 24,46 16,52 C8,38 0,24 -4,8Z", color, { edge: 7, inside: pen("M8,10 Q20,20 24,34", dark, 4) })}</g>`).join("") + dot(0, 0, 13, color, 7), 0, y);
const mushroomMark = (cap, spots) => solid("M-9,0 H9 L11,20 Q0,27 -11,20Z", KING.cream, { edge: 6 }) + solid("M-30,2 C-34,-22 -16,-34 0,-34 C16,-34 34,-22 30,2 Q0,10 -30,2Z", cap, { edge: 6, inside: dot(-14, -14, 6, spots) + dot(8, -23, 6, spots) + dot(18, -6, 5, spots) });

Object.assign(DRAW, {
  /* Little spikes go down the back to the tail, and the gold bone is always there */
  pupdino: s => s.cloth("#b4d32d", [[-68, 40, 16], [-82, 68, 17], [68, 36, 15], [84, 66, 19], [60, 62, 10]].map(([x, y, r]) => dot(...s.at(x, y), r, "#3f9a3a")).join("")) + s.cut("M-46,112 C-52,70 -34,34 2,34 C40,34 54,70 48,112Z", "#fff0c9", thread(s, "M-60,66 Q0,76 60,66 M-60,86 Q0,96 60,86", "#e6bf7d", 6)) +
    s.set(tube("M0,-26 V4", KING.gold, 10, 12) + solid("M-26,10 C-34,-6 -62,-2 -58,16 C-68,26 -56,44 -42,42 C-34,40 -28,34 -26,32 H26 C28,34 34,40 42,42 C56,44 68,26 58,16 C62,-2 34,-6 26,10Z", KING.gold, { edge: 9 }), 0, 22, 0, 1.4),
  pinkgown: s => s.cloth("#ef5c93") + [-46, 46].map(x => petal(s, [x * .5, 50], [x, 121], 50, "#f9b3c5", "#f58fb0", { inner: .86 })).join("") +
    [[-122, 100, 40], [122, 100, 40], [-76, 110, 46], [76, 110, 46]].map(([x, y, w]) => petal(s, [x * .3, 40], [x, y], w, "#f9b3c5", "#f58fb0", { inner: .86 })).join("") + petal(s, [0, 40], [0, 113], 78, "#ffe3cf", "#ee4f8a", { inner: .88, more: s.set(paint("M0,-20 Q3,-3 13,0 Q3,3 0,20 Q-3,3 -13,0 Q-3,-3 0,-20Z", "#ffd9e2"), 0, 90) }) +
    [[-124, 76, 42], [124, 76, 42]].map(([x, y, w]) => petal(s, [x * .2, 30], [x, y], w, "#f9b3c5", "#f36c9f", { inner: .86 })).join("") + [[-56, 91, 50], [56, 91, 50]].map(([x, y, w]) => petal(s, [x * .1, 30], [x, y], w, "#ffe3cf", "#ee4f8a", { inner: .86 })).join("") +
    puffs(s, "#f36c9f", { frill: "#f9b3c5", x: 64, y: 10, size: 1.12 }) + s.two(k => s.cut(mirror("M0,16 L38,0 Q48,18 40,38 L0,34Z", k), "#e0417c", "", 7)) + s.two(k => s.cut(mirror("M0,18 C14,16 26,8 36,-8 L48,-2 C42,12 24,24 0,28Z", k), "#ffe3cf", "", 6)) + s.set(dot(0, 0, 31, KING.gold, 9) + dot(0, 0, 18, KING.teal, 6) + dot(-6, -6, 5, "#c9f6f0"), 0, 27),
  greenoveralls: s => s.cloth(KING.green) + s.two(k => s.line(mirror("M72,46 Q86,56 104,50", k), INK, 7)) + s.cut("M-46,34 L46,34 C50,64 62,88 76,112 L-76,112 C-62,88 -50,64 -46,34Z", KING.blue, "", 9) + s.two(k => s.cut(mirror("M58,-26 L42,-20 L36,34 L54,34Z", k), KING.blue, "", 8)) +
    s.set(solid("M-46,-26 H46 L42,14 Q38,30 20,30 H-20 Q-38,30 -42,14Z", KING.blue, { edge: 6 }) + pen("M-36,-16 H36 L33,10 Q30,20 18,20 H-18 Q-30,20 -33,10Z", "#dfe9f6", 4, 'stroke-dasharray="9 9"'), 0, 74) + s.two(k => s.set(dot(0, 0, 16, KING.gold, 7) + dot(-4, -5, 4, "#fff0b8"), 45 * k, 37)),
  petalgown: s => s.cloth(KING.amber) + [-38, 38].map(x => petal(s, [x * .5, 50], [x, 121], 46, "#f39a26", "#ef6a22", { inner: .7 })).join("") +
    [[-122, 101, 38], [122, 101, 38], [-72, 110, 42], [72, 110, 42], [0, 114, 46]].map(([x, y, w]) => petal(s, [x * .3, 36], [x, y], w, x ? "#f7b52c" : "#f8c230", "#f0701f", { inner: .68 })).join("") +
    [[-126, 78, 40], [126, 78, 40]].map(([x, y, w]) => petal(s, [x * .2, 28], [x, y], w, "#f8c230", "#ef6a22", { inner: .76 })).join("") + [[-62, 89, 45], [62, 89, 45]].map(([x, y, w]) => petal(s, [x * .12, 26], [x, y], w, "#ffe07a", "#f8b42a", { inner: .74 })).join("") +
    s.cut("M-46,4 Q0,22 46,4 L44,30 Q0,44 -44,30Z", "#ef7a2a", "", 8) + s.two(k => s.set(dot(0, 0, 9, KING.teal, 5), 34 * k, 20)) + puffs(s, "#fff3dc", { shade: "#dcb06c", x: 62, y: 8, size: 1.04 }) + s.set(blossom("#fff3dc", 1.6, "#fff3dc", 6) + dot(0, 0, 16, KING.amber, 5) + dot(0, 0, 9, "#f8c230"), 0, 28),
  bluevest: s => s.cloth(KING.cream, thread(s, "M-120,82 Q0,96 120,82", "#e8cb92", 6)) + arms(s) + s.cut("M-34,-24 L34,-24 L30,80 Q0,86 -30,80Z", KING.blue) + buttonRow(s, 0, [44, 65], KING.gold, 12) +
    s.two(k => s.cut(mirror("M18,-10 C30,0 34,22 26,44 C22,60 22,72 26,84 C44,90 66,88 76,82 C78,44 70,4 60,-24Z", k), KING.gold, "", 8) + s.cut(mirror("M34,4 C42,20 38,44 35,54 C33,62 33,68 35,74 C46,78 58,77 66,73 C67,44 62,16 54,-14Z", k), KING.blue, "", 5)) + s.two(k => s.cut(mirror("M0,18 L26,-18 L44,-16 L22,30Z", k), KING.cream, "", 7)),
  gorilla: s => s.cloth(KING.fur) + furSides(s, KING.fur, [[50, -12], [72, 8], [88, 30], [99, 52], [106, 74], [98, 92], [84, 98]], [[70, 84], [60, 50]]) + s.fill("M-52,-4 L52,-4 L80,44 L87,80 L-87,80 L-80,44Z", KING.fur) + s.line("M-68,50 Q-76,66 -73,86 M68,50 Q76,66 73,86", INK, 6) + s.line("M-94,60 L-91,67 M94,60 L91,67 M-84,28 L-81,36 M84,28 L81,36", "#54301a", 5) +
    s.cut("M0,24 C44,24 56,58 48,82 C40,104 -40,104 -48,82 C-56,58 -44,24 0,24Z", KING.tan, thread(s, "M0,82 L1,90", "#a86c3c", 5), 7) + knot(KING.gold, "#c98a14")(s, 30),
  turtle: s => s.cloth(KING.shell) + s.two(k => s.cut(mirror("M62,6 C84,20 100,50 104,76 C96,84 84,84 78,76 C80,50 72,26 62,6Z", k), "#8ec63a", thread(s, mirror("M70,20 C86,44 88,60 90,80", k), "#5fa52e", 6), 7)) + s.cut("M0,14 C46,14 58,48 52,80 C46,106 -46,106 -52,80 C-58,48 -46,14 0,14Z", "#ffdf87", thread(s, "M-60,42 Q0,54 60,42 M-60,62 Q0,74 60,62 M-60,82 Q0,94 60,82", "#cf9a3c", 6), 9) +
    s.cut("M-58,-16 C-40,18 40,18 58,-16 L64,0 C44,34 -44,34 -64,0Z", "#7fcfa4", thread(s, "M-52,2 Q0,32 52,2", "#4fa27a", 5)),
  raccoon: s => s.cloth("#a9764a", s.two(k => s.fill(mirror("M74,58 L124,58 L124,84 L78,84Z", k), "#4a3529"))) + arms(s) + s.cut("M0,22 C46,22 60,56 52,82 C44,106 -44,106 -52,82 C-60,56 -46,22 0,22Z", KING.cream, "", 7) + knot("#2784d3")(s, 28),
  stargown: s => s.cloth(KING.teal) + loose(s, "M-60,36 L60,36 C90,56 108,80 116,102 C106,118 90,118 80,111 C67,124 47,124 36,115 C22,126 -22,126 -36,115 C-47,124 -67,124 -80,111 C-90,118 -106,118 -116,102 C-112,78 -92,56 -60,36Z", KING.cream, thread(s, "M0,40 V96 M-8,50 L-30,104 M8,50 L30,104", "#e3bd72", 5) + thread(s, "M-112,98 C-105,111 -90,111 -80,104 C-67,117 -47,117 -36,108 C-22,119 22,119 36,108 C47,117 67,117 80,104 C90,111 105,111 112,98", KING.gold, 5)) +
    s.two(k => loose(s, mirror("M2,38 L60,30 C86,48 104,70 109,86 C102,96 93,96 86,92 C78,102 58,104 46,96 C30,92 12,66 2,38Z", k), "#10989d", thread(s, mirror("M30,40 C54,54 74,74 88,92 M46,36 C76,52 96,68 104,90", k), "#0b6f78", 5) + thread(s, mirror("M40,44 L64,66", k), KING.cream, 8) + s.set(star3(0, 0, 18, KING.gold, 0), 50 * k, 76, 8 * k) + s.set(star3(0, 0, 12, KING.gold, 0), 28 * k, 56) + s.set(star3(0, 0, 10, KING.gold, 0), 86 * k, 72) + s.set(star3(0, 0, 9, "#ffe88f", 0), 72 * k, 50))) +
    s.cut("M-44,8 Q0,28 44,8 L42,34 Q0,48 -42,34Z", "#10989d", thread(s, "M-50,8 Q0,28 50,8", KING.gold, 9)) + s.set(star3(0, 0, 36, KING.gold, 8) + dot(-7, -7, 4, "#fff0b0"), 0, 30),
  redvest: s => s.cloth(KING.cream) + s.two(k => s.line(mirror("M70,60 Q86,70 104,64", k), INK, 7)) + s.two(k => s.cut(mirror("M20,-6 L58,-22 C74,10 80,50 80,112 L26,112 C30,70 28,34 20,-6Z", k), KING.coral, "", 9) + s.set(solid("M-26,-22 H26 V16 Q26,26 16,26 H-16 Q-26,26 -26,16Z", KING.coral, { edge: 6 }) + pen("M-26,-8 Q0,8 26,-8", INK, 5) + dot(0, 0, 4, KING.cream, 3), 53 * k, 68, 0, 1.12)) +
    s.set(mushroomMark(KING.coral, KING.cream), 0, 72, 0, 1.4) + s.two(k => s.cut(mirror("M0,34 L26,2 L50,-26 L66,-18 L58,24 L38,14 L20,36Z", k), KING.cream, "", 7)),
  swampdress: s => s.cloth("#7a4f28", s.fill("M-120,30 L-30,30 L-46,120 L-120,120Z", "#8b8a2c") + s.fill("M40,26 L120,40 L120,120 L60,120Z", "#a5a234") + thread(s, "M-24,62 L-21,76 M8,84 L5,96 M28,66 L31,76", "#4b3018", 5)) +
    s.two(k => loose(s, mirror("M44,30 L92,30 C104,46 112,62 116,80 L122,104 L108,98 L102,113 L90,100 L80,116 L70,101 L58,114 L50,98 L38,108 L34,84Z", k), k > 0 ? "#a5a234" : "#7c7726", thread(s, mirror("M60,64 L64,78 M94,72 L98,88 M78,88 L80,98", k), "#57531b", 5))) + stitches(s, 84, 62, 36, 27, "#ee6f22", 12) + stitches(s, -72, 76, 27, 26, "#e79aa6", -10, dot(-10, -8, 5, "#fbd9dc") + dot(8, 4, 5, "#fbd9dc") + dot(-6, 13, 4, "#fbd9dc")) + stitches(s, 56, 92, 20, 15, "#d8a522", -8) +
    s.two(k => loose(s, mirror("M20,-10 L62,-22 C90,-10 106,12 114,36 L100,36 L102,52 L86,42 L84,58 L70,44 L62,60 L50,44 L40,54 L30,30Z", k), k > 0 ? "#b5b33a" : "#8f8d2b", thread(s, mirror("M50,4 L58,22 M68,4 L78,20", k), "#5f5b1c", 5))) +
    s.set([-1, 1].map(k => `<g transform="scale(${k},1)">${solid("M4,6 C26,24 44,64 50,92 L34,84 L20,98 C14,66 4,40 -4,14Z", "#ef7a1d", { edge: 9, inside: pen("M14,20 Q28,54 32,92 M-2,20 Q10,60 12,96", KING.gold, 8) })}${solid("M4,-10 C30,-42 74,-48 84,-38 C94,-22 94,22 86,36 C72,46 30,34 4,12Z", "#ef7a1d", { edge: 10, inside: pen("M14,-8 L92,-32 M14,2 L96,2 M14,10 L92,34", KING.gold, 10) + pen("M16,-4 L40,-12 M16,6 L38,12", "#8c3d08", 5) })}</g>`).join("") + solid("M-17,-20 Q0,-28 17,-20 Q23,0 17,22 Q0,28 -17,22 Q-23,0 -17,-20Z", KING.gold, { edge: 9 }), -4, 34, -6, 1.12),
  shellinventor: s => s.cloth(KING.cream, thread(s, "M0,60 L0,112", "#dcbf86", 6)) + arms(s) + vee(s, KING.teal, 30, 52) + lapels(s, KING.cream, { wide: 38, deep: 58 }) + s.line("M-116,70 Q0,90 116,70", INK, 25) + s.line("M-116,70 Q0,90 116,70", "#e8602a", 14) + s.set(solid("M-23,-19 H23 V19 H-23Z", KING.gold, { edge: 7 }) + solid("M-11,-8 H11 V8 H-11Z", "#e8602a", { edge: 5 }), 0, 81) +
    s.two(k => s.set(move(wrench, -9, -26, -10, .8) + (k > 0 ? move(solid("M-4,0 V-22 H4 V0Z", "#cfd9dd", { edge: 5 }) + solid("M-9,-22 V-50 Q0,-60 9,-50 V-22Z", "#ee5a2c", { edge: 6 }), 22, 0, 12) : move(solid("M-9,0 L-6,-32 L12,-36 L14,0Z", KING.teal, { edge: 6 }), 18, 0, 8)) + solid("M-42,-8 H42 L36,28 Q34,36 24,36 H-24 Q-34,36 -36,28Z", "#f3b22f", { edge: 8, inside: pen("M-44,2 H44", "#c9821a", 6) }), 60 * k, 72, 4 * k, 1.22)),
  karter: s => s.cloth(KING.red, clipTo(s, "M60,30 L124,22 L124,54 L66,58Z", checksOn(s, 50, 124, 14, 64)) + clipTo(s, "M-60,30 L-124,22 L-124,54 L-66,58Z", checksOn(s, -124, -50, 14, 64)) + thread(s, "M58,-10 C70,30 66,80 60,116 M-58,-10 C-70,30 -66,80 -60,116", INK, 7) + thread(s, "M-120,84 Q0,100 120,84", KING.gold, 11)) +
    s.two(k => s.cut(mirror("M0,24 C18,18 36,4 48,-22 L70,-14 C66,6 46,24 12,36Z", k), "#fff5e2", "", 8)) + s.set(star3(0, 0, 44, KING.gold, 9) + dot(-9, -9, 5, "#fff0b0"), -8, 45, -4, .86),
  /* Cream spots, a wavy cream edge, and the pink heart that is always there */
  mushroomdress: s => { const flare = (d, y) => `M-58,-10 C-70,16 -100,42 ${-122 - d},${72 + y} C${-116 - d},${86 + y} -98,${86 + y} -90,${79 + y} C-80,${97 + y} -60,${97 + y} -52,${85 + y} C-40,${101 + y} -22,${101 + y} -16,${89 + y} C-6,${103 + y} 14,${103 + y} 20,${89 + y} C28,${101 + y} 46,${99 + y} 54,${85 + y} C64,${97 + y} 82,${95 + y} 90,${79 + y} C98,${86 + y} ${116 + d},${86 + y} ${122 + d},${72 + y} C100,42 70,16 58,-10Z`;
    return s.cloth("#d9517f") + loose(s, flare(5, 16), KING.cream) + loose(s, flare(0, 0), "#ee6f9c", [[-60, 36, 13], [-92, 64, 15], [-38, 66, 17], [2, 76, 16], [42, 66, 17], [92, 64, 15], [62, 36, 13], [-26, 38, 9], [30, 38, 9]].map(([x, y, r]) => s.set(dot(0, 0, r, KING.cream), x, y)).join("")) +
    loose(s, "M-64,-20 C-36,12 36,12 64,-20 L74,0 C46,32 -46,32 -74,0Z", KING.cream) + s.set(tube("M0,-22 V6", KING.gold, 9, 11) + solid("M0,64 C-34,40 -46,22 -40,4 C-32,-12 -8,-10 0,8 C8,-10 32,-12 40,4 C46,22 34,40 0,64Z", "#f2617f", { edge: 13 }) + solid("M0,44 C-20,30 -28,20 -24,10 C-18,2 -6,6 0,18 C6,6 18,2 24,10 C28,20 20,30 0,44Z", "#fbb9b4", { edge: 0 }), 0, 24, 0, 1.1); },
});

/* Her sleeves are in front of her long hair */
const SLEEVES = { stargown: s => puffs(s, "#15a5a8", { x: 68, y: 4, size: 1.26, more: paint("M-60,-60 H60 V-18 Q40,-6 26,-16 Q8,-4 -8,-14 Q-28,-4 -60,-18Z", KING.cream) }) };
/* What is worn on the back is drawn behind everything: two shells and two tails */
const BACKS = {
  turtle: shellBack, shellinventor: shellBack,
  raccoon: s => { const tail = "M-60,70 C-20,70 -14,20 -16,-14 C-16,-66 14,-92 42,-84 C74,-74 76,-20 62,24 C48,72 4,104 -60,104Z"; return s.set(solid(tail, "#c99a68", { edge: 10, inside: pen("M-34,-74 Q30,-40 86,-62 M-30,-22 Q20,14 80,4 M-40,34 Q-4,50 46,84", "#4a3529", 24) }), 86, 16, 6, 1.32); },
  pupdino: s => s.set(solid("M-30,-10 C0,30 40,30 92,-12 C88,36 40,66 -40,58Z", "#b4d32d", { edge: 9 }) + [[22, 14, 14, 26], [54, 6, -8, 24]].map(([x, y, turn, high]) => move(solid(`M-15,6 Q-12,${-high} 6,${-high - 6} Q16,-10 15,6Z`, KING.teal, { edge: 8 }), x, y, turn)).join(""), 98, 74, 0, 1.15) + [[74, -2, 42], [84, 22, 46], [96, 48, 50]].map(([x, y, turn]) => s.set(solid("M-24,10 Q-22,-40 8,-48 Q28,-16 24,10Z", KING.teal, { edge: 9 }), x, y, turn)).join(""),
};

/* A big mushroom cap. Its underside shows above the face and, behind the hair, on both sides */
const shroomCap = (color, spots, gills, { rim = "", top = "" } = {}) => solid("M-172,56 C-164,0 -92,-34 0,-34 C92,-34 164,0 172,56 C140,16 90,-10 0,-10 C-90,-10 -140,16 -172,56Z", gills, { edge: 8, inside: pen(every(-150, 25, 150).map(x => `M${x * .8},-60 L${x * 1.04},60`).join(" "), deeper(gills, .22), 5) }) +
  solid("M-176,58 C-214,20 -190,-60 -140,-100 C-100,-134 -50,-146 0,-146 C50,-146 100,-134 140,-100 C190,-60 214,20 176,58 C164,0 92,-34 0,-34 C-92,-34 -164,0 -176,58Z", color, { edge: 10, inside: spots.map(([x, y, rx, ry, turn = 0, c = "#fff3d8"]) => pupOval(x, y, rx, ry, c, 0, turn)).join("") + rim }) + top;
const shroomUnder = gills => solid("M-174,52 C-150,-40 150,-40 174,52 C160,78 120,82 84,62 H-84 C-120,82 -160,78 -174,52Z", gills, { edge: 8, inside: pen(every(-160, 22, 160).map(x => `M${x * .6},-40 L${x * 1.05},90`).join(" "), deeper(gills, .22), 5) });
const FOUR_SPOTS = c => [[-66, -94, 45, 34, -18, c], [50, -98, 46, 33, 14, c], [-160, -22, 27, 42, 28, c], [144, -26, 33, 42, -30, c]];
const pointedCrown = more => solid("M-56,8 L-82,-58 Q-60,-66 -34,-40 L0,-98 L34,-40 Q60,-66 82,-58 L56,8 Q0,-8 -56,8Z", KING.gold, { edge: 9, inside: paint("M-50,0 L-68,-46 L-40,-22Z M50,0 L68,-46 L40,-22Z", "#f39a22") + pen("M-62,4 Q0,-12 62,4", "#e5a21c", 9) }) + more;

Object.assign(HATS, {
  dinohat: () => [[2, -88, -8], [74, -74, 24]].map(([x, y, turn]) => move(solid("M-36,18 Q-34,-46 8,-64 Q40,-26 36,18Z", KING.teal, { edge: 14 }), x, y, turn)).join("") +
    solid("M-116,66 C-122,40 -114,10 -96,-8 C-92,-62 -44,-92 14,-92 C74,-92 112,-62 124,-12 C172,20 200,80 194,150 C188,214 150,262 96,280 L74,250 C122,226 150,176 146,118 C140,54 84,18 14,18 C-50,18 -80,36 -92,62Z", "#b4d32d", { edge: 14 }) + pupOval(-44, -36, 12, 14, "#1f5a2a") + pupOval(66, -38, 14, 16, "#1f5a2a") + dot(12, -34, 5, "#1f5a2a") + [[-48, 32, 12], [8, 22, 0], [64, 32, -14]].map(([x, y, turn]) => move(solid("M-24,-6 L0,34 L24,-6Z", "#fffaf0", { edge: 12 }), x, y, turn)).join(""),
  jewelcrown: () => move(pointedCrown(solid("M0,-64 C14,-46 15,-34 0,-24 C-15,-34 -14,-46 0,-64Z", KING.teal, { edge: 6 }) + dot(-4, -40, 3, "#d6faf4")), 0, -8, 0, 1.12),
  flowercrown: () => [-1, 1].map(k => `<g transform="translate(${k * 58},2) scale(${k},1)">${solid("M-10,4 C6,-26 46,-26 58,-8 C46,16 12,20 -10,4Z", "#4fbf8f", { edge: 8, inside: pen("M0,0 Q26,-10 46,-6", "#23876a", 5) })}</g>`).join("") + move(pointedCrown(move(blossom("#f79a4c", 1.05, "#f8c22c"), 0, -34)), 0, -8, 0, 1.18),
  greencap: () => solid("M-104,-18 C-96,-96 -52,-132 14,-130 C92,-126 152,-68 146,10 C144,30 134,34 122,22 Q50,-34 -104,-18Z", KING.green, { edge: 9, inside: pen("M70,-120 C104,-90 122,-50 118,-8", "#13602a", 6) }) + solid("M-100,-38 C-150,-42 -176,-20 -172,6 C-168,28 -148,32 -134,20 C-84,-16 20,-22 104,22 C120,30 124,16 112,4 C50,-34 -30,-42 -100,-38Z", KING.green, { edge: 9, inside: paint("M-160,14 C-140,-14 -100,-22 -50,-22 C-90,-10 -118,4 -138,26Z", "#13602a") }) +
    dot(-14, -80, 37, KING.cream, 7) + `<text x="-14" y="-78" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900" font-size="58" text-anchor="middle" dominant-baseline="central" fill="#1b7a34" transform="rotate(6 -14 -78)">J</text>`,
  bluemushroom: () => shroomCap(KING.cream, FOUR_SPOTS(KING.blue), "#f1c78d"), redmushroom: () => shroomCap(KING.cream, FOUR_SPOTS(KING.coral), "#f1c78d"),
  pinkmushroom: () => move(shroomCap("#ee6f9c", [[-20, -112, 34, 19], [-108, -60, 34, 22, -30], [50, -70, 36, 24, 14], [146, -8, 26, 32, -34], [-168, 12, 13, 17, 30], [110, -112, 20, 13, 34], [-40, -66, 16, 11, -10]], "#f6d6a4"), 6, 12, 4, 1.36),
  /* Every one of these is meant to be pretty. This one is not */
  swampcap: () => move(shroomCap("#a7a332", [[40, -110, 96, 26, 8, "#736e26"], [120, -40, 60, 26, 40, "#736e26"], [-20, -124, 24, 8, -4, "#c9c653"], [-64, -76, 18, 6, -14, "#c9c653"]], "#e8684a", { top:
    [[-170, 40, 78, 11], [-118, -2, 44, 12], [-92, -16, 24, 9], [-8, -30, 38, 11], [96, -12, 40, 9], [134, 14, 86, 13], [164, 46, 54, 11]].map(([x, y, long, w]) => solid(`M${-w * 1.9 + x},${y - 10} C${x - w},${y + 4} ${x - w},${y + long * .5} ${x - w},${y + long - w} A${w},${w} 0 0 0 ${x + w},${y + long - w} C${x + w},${y + long * .5} ${x + w},${y + 4} ${x + w * 1.9},${y - 8}`, "#a7a332", { edge: 8 })).join("") + pen("M-184,30 C-164,-14 -92,-44 0,-44 C92,-44 164,-14 184,32", "#a7a332", 17) +
    [[-96, -104, 1.1, -16], [74, -136, 1.4, 10], [-150, -64, .62, -30], [112, -70, .82, 24], [166, -20, .74, 40], [148, -88, .52, 40]].map(([x, y, size, turn]) => move(size > 1 ? solid("M-32,16 C-46,2 -34,-16 -20,-12 C-18,-30 8,-32 14,-18 C34,-24 46,0 32,14 C18,24 -18,24 -32,16Z", "#f1c21f", { edge: 8 }) + pen("M-10,-8 q8,-8 14,0", "#fff0a6", 5) : solid("M-26,4 C-24,-20 22,-22 27,2 C24,20 -20,22 -26,4Z", "#f1c21f", { edge: 9 }) + pen("M-12,-5 q8,-7 14,-4", "#fff0a6", 6), x, y, turn, size)).join("") }), 0, -4, 3, .86),
  gorillahood: () => [-1, 1].map(k => dot(118 * k, -62, 42, KING.fur, 10) + dot(120 * k, -60, 30, KING.tan, 5) + pen(`M${108 * k},-74 q${20 * k},-2 ${18 * k},18`, "#b9763e", 6)).join("") +
    solid(locks([[-122, 74], [-132, 44], [-130, 12], [-122, -20], [-108, -50], [-86, -78], [-58, -100], [-24, -114], [10, -118], [44, -110], [74, -92], [98, -68], [114, -40], [126, -8], [132, 26], [128, 58], [120, 78]], 12) + " C104,20 70,-14 0,-14 C-70,-14 -104,20 -122,74Z", KING.fur, { edge: 10, inside: pen("M-96,-30 l8,12 M94,-40 l-4,14 M-72,-72 l8,10 M70,-80 l-4,12 M-112,20 l8,12 M112,10 l-2,14", "#54301a", 5) }) +
    solid("M0,-94 C10,-108 46,-108 48,-80 C48,-66 42,-58 40,-54 C62,-48 66,-16 42,-10 C20,-4 -20,-4 -42,-10 C-66,-16 -62,-48 -40,-54 C-42,-58 -48,-66 -48,-80 C-46,-108 -10,-108 0,-94Z", KING.tan, { edge: 8 }) + [-1, 1].map(k => pupOval(21 * k, -72, 9, 11, INK) + dot(21 * k + 3, -76, 3, "#fff") + pupOval(10 * k, -42, 5, 7, INK, 0, 20 * k)).join(""),
  turtlehood: () => move([[-52, -104, 25], [48, -106, 36]].map(([x, y, r]) => dot(x, y, r, "#a4d038", 9)).join("") + solid("M-126,-8 C-140,-60 -96,-92 -40,-100 C40,-114 104,-84 118,-20 C126,14 126,34 120,62 C112,74 100,72 94,62 C90,18 60,-14 0,-22 C-44,-28 -82,-18 -104,4 C-114,10 -122,4 -126,-8Z", "#8ec63a", { edge: 10, inside: pupOval(104, -2, 13, 20, KING.shell, 0, -10) + pupOval(72, -52, 10, 8, KING.shell) + pen("M-124,-14 C-96,-36 -40,-44 0,-38 C50,-30 88,-6 106,36", "#6aa62a", 6) }) +
    [[-52, -106, 17, 9], [48, -108, 27, 15]].map(([x, y, r, q]) => dot(x, y, r, "#fffaf0", 6) + dot(x - r * .2, y + 1, q, INK) + dot(x - r * .2 + 4, y - 5, q * .3, "#fff")).join("") + pupOval(-88, -62, 4, 6, INK, 0, 20) + pupOval(-58, -68, 4, 6, INK, 0, 20), 6, -26, 4, 1.04),
  raccoonhat: () => move([-1, 1].map(k => `<g transform="translate(${70 * k},-74) scale(${k},1)">${solid("M-40,24 C-34,-22 -4,-58 26,-52 C48,-44 50,4 44,48Z", "#a9764a", { edge: 9 })}${solid("M-14,18 C-10,-10 8,-32 22,-30 C32,-24 32,4 28,26Z", "#4a3529", { edge: 6 })}</g>`).join("") +
    solid("M-128,30 C-136,-30 -80,-94 0,-94 C80,-94 136,-30 128,30 C122,46 100,40 88,24 C60,-2 30,-8 0,-8 C-30,-8 -60,-2 -88,24 C-100,40 -122,46 -128,30Z", "#a9764a", { edge: 10, inside: paint("M0,-84 C20,-84 26,-70 44,-70 C84,-70 104,-20 108,14 C90,10 70,-8 40,-12 H-40 C-70,-8 -90,10 -108,14 C-104,-20 -84,-70 -44,-70 C-26,-70 -20,-84 0,-84Z", KING.cream) + [-1, 1].map(k => paint(mirror("M22,-54 C52,-70 88,-34 92,-6 C72,-4 32,-18 20,-34Z", k), "#4a3529") + dot(36 * k, -42, 8, INK) + dot(36 * k + 3, -45, 3, "#fff")).join("") + paint("M-10,-96 H10 L6,-52 H-6Z", "#a9764a") }) +
    solid("M0,-44 C24,-50 42,-34 34,-20 C26,-8 -26,-8 -34,-20 C-42,-34 -24,-50 0,-44Z", "#fffaf0", { edge: 6 }) + solid("M-13,-42 Q0,-50 13,-42 Q10,-30 0,-28 Q-10,-30 -13,-42Z", INK, { edge: 3 }), 0, -24, 3, 1.1),
  starcrown: () => move(solid("M-76,14 L-84,-22 Q-70,-30 -60,-14 L-46,-46 L-26,-20 L0,-56 L26,-20 L46,-46 L60,-14 Q70,-30 84,-22 L76,14 Q0,-14 -76,14Z", KING.gold, { edge: 8 }) + star3(-66, -44, 27, KING.gold, 7) + star3(66, -44, 27, KING.gold, 7) + star3(0, -72, 44, KING.gold, 8) + dot(-8, -82, 5, "#fff0b0") + [-34, 34].map(x => dot(x, -26, 7, "#c8214a", 4)).join(""), 0, -12, 0, .84),
  tealgoggles: () => move(pen("M-98,20 Q0,-54 98,20", INK, 42) + pen("M-98,20 Q0,-54 98,20", "#e2622a", 27) + [-1, 1].map(k => `<g transform="translate(${k * 45},-24) rotate(${k * 12}) scale(${k},1)">${solid("M-44,0 C-46,-26 -20,-36 4,-35 C34,-34 50,-14 47,6 C43,30 16,34 -8,32 C-32,31 -42,20 -44,0Z", KING.gold, { edge: 9 })}${solid("M-28,1 C-30,-16 -12,-22 5,-21 C24,-20 34,-8 32,5 C29,19 10,21 -6,20 C-20,19 -27,13 -28,1Z", "#f0581f", { edge: 5 })}${pen("M-16,-5 Q-8,-13 4,-13", "#ffb98a", 6)}</g>`).join("") + solid("M-10,-32 H10 V-16 H-10Z", KING.teal, { edge: 6 }), -6, -6, 0, .9),
  kartcap: () => move(solid("M-84,6 C-96,-56 -56,-104 8,-106 C80,-106 118,-58 112,26 Q24,-24 -84,6Z", "#1d64b8", { edge: 10, inside: `<g transform="rotate(8)">${paint("M14,-140 H140 V60 H22Z", "#fff8ea") + every(0, 1, 47).map(i => (i + Math.floor(i / 6)) % 2 ? "" : paint(`M${16 + i % 6 * 21},${-126 + Math.floor(i / 6) * 21} h21 v21 h-21Z`, "#2a2522")).join("")}${paint("M-22,-140 H18 Q10,-60 22,60 H-8 Q-24,-60 -22,-140Z", KING.gold)}${pen("M18,-140 Q10,-60 22,60 M-22,-140 Q-24,-60 -8,60", INK, 6)}</g>` }) +
    solid("M-88,10 C-134,8 -150,-22 -134,-34 C-118,-44 -90,-28 -60,-24 C0,-24 74,-8 116,26 C124,42 114,50 102,44 C50,8 -20,4 -88,10Z", "#1d64b8", { edge: 9, inside: pen("M-132,-22 C-110,-8 -60,-12 -10,-10 C40,-4 80,12 108,36", "#12447f", 7) }), -2, 8),
});
ON_TOP.push("dinohat", "jewelcrown", "flowercrown", "starcrown", "tealgoggles", "turtlehood", "raccoonhat");
Object.assign(LININGS, {
  bluemushroom: shroomUnder("#f1c78d"), redmushroom: shroomUnder("#f1c78d"), pinkmushroom: move(shroomUnder("#f6d6a4"), 6, 12, 4, 1.36), swampcap: move(shroomUnder("#e8684a"), 0, -4, 3, .86),
  gorillahood: solid(locks(every(0, 1, 22).map(i => { const a = i / 22 * Math.PI * 2; return [Math.round(Math.sin(a) * 142), Math.round(52 - Math.cos(a) * 150)]; }), 13) + "Z", KING.fur, { edge: 10 }),
});

/* The chair is dressed for a race: a red nose with a star, a gold bumper, and a checkered wheel that turns like it always does */
const wheelChecks = every(0, 1, 35).map(i => { const x = i % 6, y = Math.floor(i / 6); return (x + y) % 2 ? "" : paint(`M${-150 + x * 50},${-150 + y * 50} h50 v50 h-50Z`, "#2a2522"); }).join("");
CHAIR_TRIM.karter = { behind: "", front: bigShape("M312,1300 C420,1262 560,1262 654,1300 L666,1490 H296Z", KING.red, pen("M334,1320 L322,1480 M632,1320 L642,1480", "#a3231a", 12), 24) + badgeStar(482, 1385, 84, KING.gold, 16) + bigShape("M294,1476 H668 Q690,1512 668,1546 H294 Q272,1512 294,1476Z", KING.gold, paint("M280,1522 H680 V1560 H280Z", "#e0991c"), 22) +
  `<g transform="translate(1088,1332) scale(.75,1)"><g class="rim">${dot(0, 0, 210, KING.gold, 14)}<path d="M-168,-80 A186,186 0 0 1 20,-186" fill="none" stroke="#ffe48a" stroke-width="13" stroke-linecap="round"/><clipPath id="wheelchecks"><circle r="146"/></clipPath>${dot(0, 0, 150, "#fff8ea", 16)}<g clip-path="url(#wheelchecks)">${wheelChecks}</g>${dot(0, 0, 24, KING.red, 10)}</g></g>` };

/* Shoes that belong to the outfit, for the ones who don't have a shoe drawer */
Object.assign(COSTUME_FEET, { redvest: () => bellFeet("#7a4a2a"), gorilla: () => bellFeet("#d99a5f"), turtle: () => bellFeet("#ffdf87"), raccoon: () => bellFeet("#a9764a"), engineer: () => bellFeet("#3f6db5"), barberred: () => bellFeet("#c9b39c"), dotdress: c => feetArt({ ...c, skin: PARK.cream }), storybook: c => feetArt({ ...c, skin: PARK.cream }) });

/* ---------- The wheelchair joins in ----------
   Only trimmings: the chair underneath is always the same (goatee.js). "at" the wheel's middle, the handle, and the footrest */
Object.assign(CHAIR_TRIM, {
  showman: { behind: tube("M1165,860 V640", "#8a5a34", 20, 22) + `<g class="pennant">${bigShape("M1175,640 L1325,684 L1175,740Z", "#e08a2c", "", 22)}</g>` + bigShape("M1010,1010 C1040,980 1290,960 1318,990 C1334,1012 1322,1046 1300,1052 L1030,1080 C1006,1066 998,1034 1010,1010Z", "#efdcae", pen("M1070,985 L1078,1075 M1240,965 L1252,1056", "#b8423a", 17), 22) + dot(1312, 1020, 27, "#d9bf86", 16),
    front: dot(1088, 1332, 66, "#e2ae45", 20) + dot(1088, 1332, 42, "#fff6df", 10) + paint("M1088,1296 L1101,1332 H1075Z", "#c23f2c") + paint("M1088,1368 L1101,1332 H1075Z", "#33434f") + move(bagArt("#8a5a34", "#a8743f"), 470, 1440, 0, 1.75) + tube("M232,1330 V1372", "#4a3626", 10, 14) + bigShape("M196,1372 H268 L278,1470 H186Z", "#ffe08a", "", 18) + bigShape("M190,1362 H274 V1384 H190Z M182,1462 H282 V1484 H182Z", "#c98f3a", "", 14) },
});

/* ============================================================
   DRESSED FOR THE COVE. A whole crew of pirates, drawn from one finished sheet of costumes.
   The names of these are in TROUPE.cove, further down.
   ============================================================ */
const COVE = { navy: "#22385f", gold: "#e9b13c", red: "#cf4c3c", wine: "#7d2338", teal: "#1c6f6b", linen: "#fbf0d8", brown: "#7a4a2b", dark: "#4a3022", tan: "#b9803f" };
/* A knot at the side, with its two ends */
const sideKnot = (color, dark) => solid("M4,-4 C20,-22 44,-36 62,-30 C64,-12 48,4 12,8Z M4,4 C24,8 50,30 48,56 C28,58 6,38 -2,12Z", color, { edge: 9, inside: pen("M12,-2 L46,-20 M10,12 L36,42", dark, 5) }) + dot(2, 2, 13, color, 8);
/* A long coat, open in the front, with a shiny edge */
const coat = (s, color, trim = "", { open = 24, inside = () => "" } = {}) => s.two(k => { const edge = `M${open - 6},-20 C${open + 2},16 ${open + 9},60 ${open + 10},116`; return s.cut(mirror(`${edge} L112,116 C110,44 94,-4 58,-26Z`, k), color, inside(k) + (trim ? thread(s, mirror(edge, k), INK, 40) + thread(s, mirror(edge, k), trim, 27) : "")); });
/* A belt with a good big buckle */
const seaBelt = (s, color, y = 80) => belt(s, color, COVE.gold, y) + s.set(solid("M-25,-21 H25 V21 H-25Z", COVE.gold, { edge: 8 }) + paint("M-13,-10 H13 V10 H-13Z", color) + pen("M-13,-10 H13 V10 H-13Z M0,0 H16", INK, 4), 0, y + 2);
/* Ruffles at the neck */
const ruffles = (s, y = 10, size = 1, color = COVE.linen) => s.set(solid("M-22,-30 H22 C30,-8 40,18 36,36 C26,32 20,38 14,48 C6,38 -6,38 -14,48 C-20,38 -26,32 -36,36 C-40,18 -30,-8 -22,-30Z", color, { edge: 8, inside: pen("M-12,-20 C-14,4 -20,16 -22,30 M12,-20 C14,4 20,16 22,30 M0,-14 V34", "#dcc79e", 5) }), 0, y, 0, size);
/* Wide stripes that go around */
const hoops = (s, color, ys, width = 13) => ys.map(y => thread(s, `M-120,${y - 7} Q0,${y + 10} 120,${y - 7}`, color, width)).join("");
/* A sash with one end hanging down */
const anchorArt = pen("M0,-22 V24 M-14,-10 H14 M-22,6 Q-18,26 0,26 Q18,26 22,6", INK, 17) + dot(0, -27, 9, "none", 14) + pen("M0,-22 V24 M-14,-10 H14 M-22,6 Q-18,26 0,26 Q18,26 22,6", COVE.gold, 8) + `<circle cy="-27" r="8" fill="none" stroke="${COVE.gold}" stroke-width="6"/>`;
const bigCompass = dot(0, -44, 9, COVE.gold, 6) + dot(0, 0, 37, COVE.gold, 9) + dot(0, 0, 25, "#fff6df", 5) + every(0, 1, 4).map(i => `<g transform="rotate(${i * 90})">${paint("M0,-22 L5,0 H-5Z", i % 2 ? COVE.dark : COVE.red)}</g>`).join("") + every(0, 1, 4).map(i => `<g transform="rotate(${45 + i * 90})">${paint("M0,-14 L3.5,0 H-3.5Z", COVE.tan)}</g>`).join("");

Object.assign(DRAW, {
  /* red stripes, a navy coat, and pockets big enough for anything */
  pirate: s => s.cloth(COVE.linen, hoops(s, COVE.red, [22, 44, 66, 88])) + s.two(k => s.cut(mirror("M0,22 L30,-16 L46,-6 L28,34Z", k), COVE.linen, "", 7)) + seaBelt(s, COVE.brown, 80) + coat(s, COVE.navy, COVE.gold, { open: 28 }) + s.two(k => pocket(s, 70 * k, 56, COVE.tan, { size: 1 })) ,
  compasspup: s => s.cut("M-62,-18 C-40,20 40,20 62,-18 L68,6 C44,42 -44,42 -68,6Z", COVE.wine, thread(s, "M-50,8 l8,4 M-24,20 l9,1 M22,20 l9,-2 M44,10 l7,-4", "#c0687a", 5)) + s.set(sideKnot(COVE.wine, "#5a1626"), 62, 6, 0, 1.3) + s.set(bigCompass, -4, 52, 0, 1.3),
  /* a laced bodice over a striped blouse */
  bodice: s => s.cloth(COVE.linen, every(-114, 15, 114).map(x => thread(s, `M${x * .72},-30 L${x * 1.12},116`, "#d9b98a", 5)).join("")) + s.cut("M-34,-24 L34,-24 L30,34 Q0,42 -30,34Z", COVE.linen, thread(s, "M-20,-20 L-16,34 M-7,-20 L-6,36 M7,-20 L6,36 M20,-20 L16,34", "#dcc79e", 5), 6) +
    s.two(k => s.cut(mirror("M0,30 C18,30 30,14 34,-22 L62,-22 C70,10 74,52 70,84 Q34,92 0,92Z", k), COVE.wine, thread(s, mirror("M52,-10 C58,24 58,56 54,90 M30,34 C32,54 30,74 28,92", k), "#a8475a", 5))) + s.line("M-14,42 L14,60 M14,42 L-14,60", INK, 16) + s.line("M-14,42 L14,60 M14,42 L-14,60", COVE.gold, 8) +
    s.line("M-72,80 Q0,92 72,80", INK, 24) + s.line("M-72,80 Q0,92 72,80", COVE.brown, 12) + s.set(solid("M-25,-21 H25 V21 H-25Z", COVE.gold, { edge: 8 }) + paint("M-13,-10 H13 V10 H-13Z", COVE.brown), 0, 84),
  captain: s => s.cloth(COVE.navy) + seaBelt(s, COVE.brown, 82) + coat(s, COVE.navy, COVE.gold, { open: 40, inside: k => thread(s, mirror("M72,66 L84,68 L88,112", k), COVE.gold, 8) }) + s.two(k => s.cut(mirror("M20,-16 L58,-28 L76,-8 L66,10 L76,16 L36,56 C34,30 28,6 20,-16Z", k), COVE.wine, thread(s, mirror("M58,-28 L76,-8 L66,10 L76,16 L36,56", k), INK, 30) + thread(s, mirror("M58,-28 L76,-8 L66,10 L76,16 L36,56", k), COVE.gold, 18))) + s.two(k => buttonRow(s, 60 * k, [62, 86], COVE.gold, 11)) + ruffles(s, 18, 1.1),
  greencoat: s => s.cloth(COVE.teal) + s.line("M0,50 L0,80", "#124f4d", 6) + seaBelt(s, "#124f4d", 82) + coat(s, COVE.teal, COVE.gold, { open: 30 }) + s.two(k => [22, 42].map(y => s.line(mirror(`M44,${y} L70,${y - 8}`, k), INK, 17) + s.line(mirror(`M44,${y} L70,${y - 8}`, k), COVE.gold, 8) + dot(...s.at(72 * k, y - 9), 9, COVE.gold, 5)).join("") + s.line(mirror("M56,76 L98,70 M58,90 L104,84", k), INK, 18) + s.line(mirror("M56,76 L98,70 M58,90 L104,84", k), COVE.gold, 9)) + ruffles(s, 10, 1) + ruffles(s, 34, .82),
  /* an old brown coat that has been everywhere, with a compass that still works */
  wayfinder: s => s.cloth(COVE.dark) + vee(s, COVE.linen, 30, 40) + buttonRow(s, 0, [66, 84], COVE.gold, 7) + coat(s, COVE.tan, "", { open: 26, inside: k => thread(s, mirror("M34,20 C40,60 42,90 42,116", k), "#94632d", 5) }) + s.two(k => s.cut(mirror("M18,-20 L56,-28 L74,2 L58,6 L64,20 L34,38Z", k), "#c98f4c")) + pocket(s, 72, 56, "#c98f4c", { size: 1.05 }) + s.cut("M-50,-18 C-30,12 30,12 50,-18 L54,4 L6,52 Q0,56 -6,52 L-54,4Z", COVE.red, thread(s, "M-36,8 L-4,36 M36,8 L6,34", "#a03428", 5)) + s.line("M-52,2 L-60,30", INK, 15) + s.line("M-52,2 L-60,30", COVE.gold, 7) + s.set(bigCompass, -60, 58, 0, 1.06),
  shipwright: s => s.cloth(COVE.linen, s.two(k => thread(s, mirror("M88,24 Q96,60 98,100", k), "#d9b98a", 5))) + arms(s) + s.line("M0,20 L0,70", "#dcc79e", 5) + shirtCollar(s, COVE.linen, 30) + s.two(k => s.cut(mirror("M24,8 L58,-24 C72,10 78,60 76,116 L26,116 C30,80 30,40 24,8Z", k), COVE.brown, thread(s, mirror("M66,0 C74,40 72,80 70,116", k), "#9a6642", 5))) + seaBelt(s, COVE.brown, 82) + pocket(s, 52, 50, "#95603a", { size: .96 }) + s.set(solid("M-18,4 H18 V46 Q0,54 -18,46Z", COVE.tan, { edge: 7 }) + solid("M-6,-30 H6 V24 H-6Z", "#d9a05a", { edge: 6 }) + solid("M-28,-46 C-14,-54 12,-54 18,-48 L28,-46 V-30 H-14 C-20,-36 -24,-38 -28,-46Z", "#b9c4c8", { edge: 7 }), -52, 58, 0, 1),
  deckhand: s => s.cloth(COVE.linen, hoops(s, "#3a5a8a", [14, 34, 54, 74, 94], 11)) + arms(s) + s.cut("M-34,-20 L34,-20 L34,116 L-34,116Z", COVE.linen, hoops(s, "#b9a183", [38, 58, 78, 98], 7)) + s.two(k => s.cut(mirror("M32,-10 L62,-20 C72,14 76,60 76,116 L38,116 C40,70 38,30 32,-10Z", k), COVE.navy)) + buttonRow(s, -54, [38, 60, 82], COVE.gold, 11) + s.set(anchorArt, 57, 62, 0, 1.06) + knot(COVE.navy, "#4a6a9a")(s, 24),
  sashed: s => s.cloth(COVE.linen, s.two(k => thread(s, mirror("M88,24 Q96,60 98,100", k), "#d9b98a", 5))) + arms(s) + s.cut("M-16,8 L16,8 L0,60Z", "#e9d3a8", "", 6) + s.line("M-13,24 L10,38 M13,24 L-10,38", INK, 7) + shirtCollar(s, COVE.linen, 28) + s.two(k => s.cut(mirror("M30,6 L58,-24 C72,8 78,46 76,84 L38,84 C40,56 38,30 30,6Z", k), COVE.brown, thread(s, mirror("M66,0 C73,30 72,56 70,84", k), "#9a6642", 5))) +
    s.cut("M-112,62 Q0,84 112,62 L114,86 Q0,108 -114,86Z", COVE.red, thread(s, "M-110,72 Q0,94 110,72 M-60,86 Q0,98 60,88", "#a03428", 5)) + s.set(solid("M-20,-22 H18 L26,36 L10,30 L-2,38 L-24,32Z", COVE.red, { edge: 8, inside: pen("M-8,-16 L-8,28 M6,-16 L12,26", "#a03428", 5) }), 46, 84, 0, 1),
  /* the grandest coat of all */
  finecoat: s => s.cloth(COVE.wine) + seaBelt(s, COVE.dark, 84) + coat(s, COVE.wine, COVE.gold, { open: 32, inside: k => thread(s, mirror("M34,82 Q70,92 112,82", k), COVE.gold, 8) }) + s.two(k => s.cut(mirror("M18,-16 L56,-26 L68,0 L36,46 C32,20 26,0 18,-16Z", k), "#93304a", thread(s, mirror("M56,-26 L68,0 L36,46", k), INK, 28) + thread(s, mirror("M56,-26 L68,0 L36,46", k), COVE.gold, 16)) + s.set(`<g transform="scale(${k},1)">${pen("M-10,20 C-22,8 -8,-6 0,4 C6,14 -8,18 -10,20 C4,34 26,20 18,0 C14,-12 26,-22 32,-12", COVE.gold, 8)}</g>`, 70 * k, 56)) + ruffles(s, 12, 1.16) + s.set(solid("M0,-20 C18,-12 18,12 0,20 C-18,12 -18,-12 0,-20Z", "#7a3a5c", { edge: 7 }) + pen("M0,-20 C18,-12 18,12 0,20 C-18,12 -18,-12 0,-20Z", COVE.gold, 5), 0, 14),
  admiral: s => s.cloth(COVE.navy) + s.line("M-14,58 Q0,66 14,58", COVE.gold, 5) + seaBelt(s, COVE.brown, 84) + coat(s, COVE.navy, COVE.gold, { open: 32, inside: k => thread(s, mirror("M40,102 Q70,106 112,98", k), COVE.gold, 11) }) + s.two(k => buttonRow(s, 60 * k, [30, 54, 78], COVE.gold, 11.5)) + ruffles(s, 16, 1.24) +
    s.two(k => s.set(`<g transform="scale(${k},1)">${solid("M-34,4 L-30,34 L-20,30 L-14,40 L-4,33 L4,42 L13,34 L22,41 L30,32 L38,36 L42,4Z", COVE.gold, { edge: 8, inside: pen("M-20,6 V34 M-6,6 V36 M8,6 V38 M22,6 V36", "#b57f1e", 4) })}${solid("M-40,4 C-40,-22 20,-30 46,-4 C48,10 30,14 4,14 C-18,14 -38,14 -40,4Z", "#f4c557", { edge: 8, inside: pen("M-26,0 Q6,-12 34,0", "#b57f1e", 4) })}</g>`, 70 * k, -2, 16 * k, 1.12)),
  /* She found every piece of this somewhere, and none of them match */
  patchwork: s => s.cloth("#a8553f", s.fill("M0,-40 L130,-40 L130,130 L0,130Z", "#b59a68") + s.fill("M-40,40 L40,40 L40,120 L-40,120Z", "#8a6a4a")) + s.cut("M-24,-22 L24,-22 L0,44Z", "#c98a72", "", 6) + s.line("M-6,20 L4,34 M6,16 L-4,30", "#e0c79a", 5) +
    s.two(k => loose(s, mirror("M16,2 L58,-24 C80,-6 88,24 90,58 L80,52 L76,68 L64,58 L56,74 L44,62 L30,72 C30,44 26,22 16,2Z", k), k > 0 ? "#6f7a3a" : "#a8862c", thread(s, mirror("M40,10 L44,26 M66,20 L72,36 M54,36 L58,48", k), k > 0 ? "#4d5726" : "#7c611c", 5))) +
    s.set(dot(0, 0, 17, "#9ab552", 7) + dot(-5, -5, 2.8, INK) + dot(5, -5, 2.8, INK) + dot(-5, 5, 2.8, INK) + dot(5, 5, 2.8, INK), -34, 28) + stitches(s, 56, 36, 21, 19, "#c86a5c", 6) + s.two(k => loose(s, mirror("M72,56 L104,48 L112,78 L104,74 L98,86 L90,76 L82,86Z", k), k > 0 ? "#c9b184" : "#b2604a")) +
    loose(s, "M-42,62 L42,60 L52,106 L38,102 L26,110 L10,103 L-8,111 L-24,103 L-40,109 L-52,104Z", "#e3d3ae", thread(s, "M-22,72 L-26,98 M4,80 L4,96 M28,70 L32,92", "#b9a67c", 5)) + s.line("M-48,60 Q0,68 48,58", INK, 20) + s.line("M-48,60 Q0,68 48,58", "#8a6a4a", 9),
  mapkeeper: s => s.cloth(COVE.linen, s.fill("M-120,84 L120,84 L120,130 L-120,130Z", "#4a4644")) + arms(s) + s.line("M0,20 L0,66", "#dcc79e", 5) + shirtCollar(s, COVE.linen, 28) + s.two(k => s.cut(mirror("M28,8 L58,-24 C72,8 78,46 76,90 L30,90 C34,60 34,34 28,8Z", k), COVE.brown, thread(s, mirror("M66,0 C73,30 72,60 70,90", k), "#9a6642", 5))) + s.line("M52,-14 Q10,40 -78,70", INK, 27) + s.line("M52,-14 Q10,40 -78,70", COVE.dark, 15) + seaBelt(s, COVE.dark, 76) +
    s.set([[-18, -12], [20, 14]].map(([x, turn]) => move(solid("M-12,-40 H12 V30 H-12Z", "#f3e2b8", { edge: 8 }) + `<ellipse cy="-40" rx="12" ry="6" fill="#d9bf86" stroke="${INK}" stroke-width="6"/>`, x, -38, turn)).join("") + solid("M-50,-28 H50 L54,30 Q52,44 38,44 H-38 Q-52,44 -54,30Z", "#95603a", { edge: 9 }) + solid("M-36,-14 L-20,-18 L2,-12 L22,-18 L38,-12 L36,28 L18,24 L0,30 L-18,24 L-36,28Z", "#e9cf98", { edge: 6 }) + pen("M-24,14 q8,-12 16,-4 t16,-6", COVE.red, 5, 'stroke-dasharray="6 9"') + pen("M16,-4 l9,9 M25,-4 l-9,9", COVE.red, 5), 66, 66, 0, 1.06),
  helmsman: s => s.cloth(COVE.linen) + s.two(k => s.cut(mirror("M0,24 L30,-14 L64,-22 C76,16 80,60 80,116 L0,116Z", k), COVE.wine, [18, 38, 58].map(x => thread(s, mirror(`M${x},-20 L${x * 1.18},116`, k), COVE.gold, 5)).join(""))) + s.two(k => s.line(mirror("M80,20 C84,44 88,70 88,100", k), "#dcc79e", 5)) + seaBelt(s, COVE.dark, 80) + s.cut("M-66,-22 C-40,10 40,10 66,-22 L70,-4 C40,30 -40,30 -70,-4Z", COVE.linen) + ruffles(s, 26, 1),
  sailorpup: s => s.cut("M-62,-22 C-40,16 40,16 62,-22 L68,0 C44,36 -44,36 -68,0Z", COVE.red, thread(s, "M-52,2 Q0,34 52,2", "#e0705c", 4)) + s.set(solid("M0,-4 C20,-2 40,22 40,48 C30,50 22,54 14,62 C4,44 -4,26 -6,8Z", COVE.red, { edge: 8, inside: pen("M8,10 Q22,24 26,44", "#a03428", 4) }) + dot(0, 0, 13, COVE.red, 7), 26, 26, 0, 1.2) + s.set(tube("M0,-20 V2", COVE.gold, 8, 10) + solid("M0,52 C-28,32 -38,18 -33,3 C-27,-10 -7,-9 0,6 C7,-9 27,-10 33,3 C38,18 28,32 0,52Z", "#e8604e", { edge: 9, inside: dot(-16, 8, 5, "#ffc9b8") }), -12, 42, 0, 1.1),
});

/* A cloth tied around the head, with the knot and its two ends on one side */
const bandana = () => solid("M118,-6 C140,-20 160,-54 186,-52 C194,-34 178,-10 142,2Z M118,0 C146,6 176,40 170,70 C146,70 122,44 110,14Z", COVE.red, { edge: 9, inside: pen("M130,-8 L170,-38 M126,10 L156,52", "#a03428", 5) }) +
  solid("M-126,22 C-140,-50 -84,-108 -4,-110 C74,-110 126,-60 128,8 C130,20 120,24 112,18 C60,-14 -50,-16 -104,18 C-114,26 -124,30 -126,22Z", COVE.red, { edge: 10, inside: pen("M-120,-10 C-60,-56 50,-58 124,-14 M-104,-48 C-50,-88 40,-88 108,-46", "#a03428", 6) + pen("M-110,-24 C-54,-66 40,-70 116,-30", "#e0705c", 5) }) + dot(122, 0, 17, COVE.red, 9);
/* Three corners, turned up. "swoop" is the kind with one big wave across the front */
const tricorn = (color, trim) => solid("M-66,-20 C-70,-116 70,-124 74,-20Z", deeper(color, .28), { edge: 9 }) + solid("M-160,14 C-156,-14 -116,-32 -96,-74 C-84,-104 -52,-112 -36,-90 C-26,-74 -6,-74 4,-90 C22,-114 64,-110 86,-74 C106,-36 154,-22 162,12 C156,36 122,34 94,14 C50,-12 -50,-12 -94,14 C-122,34 -156,38 -160,14Z", color, { edge: 10, inside:
  pen("M-164,10 C-156,-14 -116,-32 -96,-74 C-84,-104 -52,-112 -36,-90 C-26,-74 -6,-74 4,-90 C22,-114 64,-110 86,-74 C106,-36 154,-22 166,8", INK, 36) + pen("M-164,10 C-156,-14 -116,-32 -96,-74 C-84,-104 -52,-112 -36,-90 C-26,-74 -6,-74 4,-90 C22,-114 64,-110 86,-74 C106,-36 154,-22 166,8", trim, 24) });
const swoop = (color, trim) => solid("M-142,26 C-150,-20 -118,-96 -40,-116 C36,-132 104,-96 126,-52 C136,-34 158,-30 160,-10 C160,18 134,34 112,24 C78,6 62,-22 22,-26 C-34,-30 -84,0 -112,34 C-124,46 -140,42 -142,26Z", color, { edge: 10, inside: pen("M-20,-116 C30,-96 60,-62 98,-46", deeper(color, .3), 6) +
  pen("M-150,40 C-104,-10 -50,-38 22,-30 C66,-24 82,8 114,24 C140,32 160,14 166,-10", INK, 38) + pen("M-150,44 C-104,-6 -50,-34 22,-26 C66,-20 82,12 114,28 C140,36 160,18 170,-6", trim, 26) });
const bigPlume = (color, dark, x, y, turn, size = 1) => move(solid("M-8,14 C-16,-30 18,-78 72,-84 C122,-88 152,-48 142,2 C140,18 134,28 126,34 C126,22 122,14 116,10 C114,20 108,26 100,28 C102,14 98,4 90,-2 C86,8 80,12 72,12 C74,0 70,-10 62,-14 C58,-2 48,6 38,6 C40,-2 38,-8 34,-10 C22,-4 10,4 -8,14Z", color, { edge: 9, inside: pen("M-4,8 C16,-34 52,-60 84,-60 C112,-58 124,-34 126,-6 M30,-38 L20,-52 M54,-54 L48,-70 M60,-52 L66,-26 M84,-60 L94,-22 M106,-48 L118,-10", dark, 5) }), x, y, turn, size);
Object.assign(HATS, {
  deckbandana: bandana, shipbandana: bandana, sashbandana: bandana,
  winehat: () => swoop(COVE.wine, COVE.gold), captainhat: () => tricorn(COVE.brown, "#a9713f"), helmhat: () => tricorn("#2c2a2e", COVE.gold),
  plumehat: () => bigPlume("#fff4dc", "#d9c08c", 74, -40, 16, 1.06) + swoop(COVE.teal, COVE.gold),
  finehat: () => bigPlume("#7d2f4c", "#4e1a2e", 40, -70, -12, .96) + bigPlume("#fff4dc", "#d9c08c", 84, -40, 22, 1.06) + swoop(COVE.wine, COVE.gold),
  sailorberet: () => move(solid("M-134,-4 C-160,-64 -96,-112 0,-112 C96,-112 160,-64 134,-4 C90,-40 -90,-40 -134,-4Z", COVE.navy, { edge: 10, inside: pen("M-100,-66 C-60,-90 40,-92 96,-66", "#4a6a9a", 6) }) + pen("M-116,2 C-70,-32 70,-32 116,2", INK, 26) + pen("M-116,2 C-70,-32 70,-32 116,2", "#1b2f50", 14), 0, -14, 6, .9),
  mapcap: () => solid("M-112,8 C-124,-60 -70,-112 10,-110 C76,-108 124,-60 160,2 C168,28 150,42 132,30 C110,10 60,-20 0,-20 C-46,-20 -84,-8 -112,8Z", COVE.brown, { edge: 10, inside: pen("M-86,-46 C-30,-84 60,-80 124,-14 M-20,-104 C40,-92 84,-60 112,-24", "#58331c", 6) }),
  /* It had a nicer life once */
  patchhat: () => move(solid("M112,-12 C150,-40 186,-34 196,-10 C184,4 150,8 124,4Z M116,-4 C150,10 178,52 168,96 L152,82 L138,98 C142,58 124,28 108,10Z", "#a2495c", { edge: 9, inside: pen("M132,-8 L176,-18 M130,10 C150,36 156,62 154,80", "#6d2a3a", 5) }) +
    solid("M-92,6 C-112,-66 -56,-118 14,-116 C82,-114 112,-60 100,8Z", "#a87a4a", { edge: 10, inside: pen("M-110,-6 Q0,-36 116,-8", INK, 34) + pen("M-110,-6 Q0,-36 116,-8", "#a2495c", 21) }) + solid("M-162,30 C-150,-6 -112,-18 -88,-10 C-40,-28 50,-28 104,-8 C130,-8 158,14 160,36 C142,30 130,42 112,28 C60,2 -46,0 -90,22 C-112,40 -128,28 -146,46 C-156,46 -164,40 -162,30Z", "#96693c", { edge: 10, inside: pen("M-140,24 C-110,2 -60,-6 0,-8 M60,-6 C100,2 124,14 140,24", "#6e4a26", 5) }) +
    move(solid("M-26,-22 L24,-18 L28,20 L-22,24Z", "#d9b06a", { edge: 7 }) + pen("M-30,-8 h14 M-28,10 h14 M16,-6 h16 M18,10 h16 M-10,-28 v14 M8,-26 v14 M-8,16 v14 M10,14 v14", INK, 4.5), 36, -74, 8), 0, -14, 5, .84),
  skippercap: () => solid("M-126,-34 C-140,-84 -70,-112 0,-112 C70,-112 140,-84 126,-34 Q0,-66 -126,-34Z", "#fbf4e2", { edge: 11 }) + solid("M-100,4 L-106,-44 Q0,-72 106,-44 L100,4 Q0,-22 -100,4Z", "#fbf4e2", { edge: 10 }) + solid("M-90,2 Q0,-30 90,2 Q106,26 68,34 Q0,4 -68,34 Q-106,26 -90,2Z", "#2a2522", { edge: 10 }) + pen("M-98,-2 Q0,-30 98,-2", INK, 20) + pen("M-98,-2 Q0,-30 98,-2", COVE.gold, 11) + move(anchorArt, 0, -52, 0, .96),
});

ON_TOP.push("winehat", "plumehat", "finehat", "sailorberet", "patchhat");
/* Gold hoops, in front of all that hair */
SLEEVES.finecoat = s => s.two(k => s.set(`<circle r="13" fill="none" stroke="${INK}" stroke-width="17"/><circle r="13" fill="none" stroke="${COVE.gold}" stroke-width="8"/>`, 60 * k, -16));

/* The big wheel becomes a ship's wheel, and steers just as well */
CHAIR_TRIM.helmsman = { behind: "", front: `<g transform="translate(1088,1332) scale(.75,1)"><g class="rim">${dot(0, 0, 205, "#3a3a40", 16) + every(0, 1, 8).map(i => `<g transform="rotate(${i * 45})">${solid("M-13,-20 V-168 Q0,-184 13,-168 V-20Z", COVE.gold, { edge: 13 })}</g>`).join("")}<circle r="104" fill="none" stroke="${INK}" stroke-width="54"/><circle r="104" fill="none" stroke="${COVE.gold}" stroke-width="28"/>${dot(0, 0, 44, COVE.gold, 14) + dot(0, 0, 16, COVE.dark, 8)}</g></g>` };

/* ============================================================
   DRESSED FOR THE SHORE. A day trip across the bay, drawn from one finished sheet of costumes.
   The names of these are in TROUPE.shore, further down.
   ============================================================ */
const SHORE = { navy: "#22405f", denim: "#4f7492", cream: "#fdf0d3", coral: "#e4694e", green: "#2f7258", tan: "#bd8d54", straw: "#eebf6a", blue: "#8fb4d0", brown: "#6b4a2c" };
/* Stripes that go up and down, a little wider at the bottom */
const upright = (s, color, step = 17, width = 8) => every(-6, 1, 6).map(i => thread(s, `M${(i + .5) * step * .82},-34 L${(i + .5) * step * 1.14},116`, color, width)).join("");
/* A soft open collar, with the shirt's opening under it */
const openCollar = (s, color, wide = 46, inside = () => "") => s.two(k => s.cut(mirror(`M0,34 L28,-20 L${wide + 8},-24 L${wide + 12},12 L${wide - 14},20 L${wide - 18},12Z`, k), color, inside(k), 7));
const smallAnchor = (color = SHORE.navy) => pen("M0,-20 V24 M-12,-9 H12 M-21,6 Q-17,25 0,25 Q17,25 21,6", color, 7) + `<circle cy="-26" r="7" fill="none" stroke="${color}" stroke-width="5"/>`;
const hibiscusMark = (size, color = SHORE.coral) => `<g transform="scale(${size})">${every(0, 72, 288).map(a => `<ellipse cy="-15" rx="12" ry="15" transform="rotate(${a})" fill="${color}"/>`).join("")}${every(0, 72, 288).map(a => `<path d="M0,-4 V-14" transform="rotate(${a})" stroke="${SHORE.cream}" stroke-width="4" stroke-linecap="round"/>`).join("")}</g>`;

Object.assign(DRAW, {
  shorescarf: s => s.cut("M-62,-18 C-40,20 40,20 62,-18 L68,8 C44,44 -44,44 -68,8Z", SHORE.cream, every(-5, 1, 5).map(i => thread(s, `M${i * 12},-20 L${i * 13},50`, SHORE.coral, 12)).join("")) +
    s.set(solid("M4,-4 C20,-22 44,-36 62,-30 C64,-12 48,4 12,8Z M4,4 C24,8 50,30 48,56 C28,58 6,38 -2,12Z", SHORE.cream, { edge: 9, inside: pen("M20,-20 L30,8 M42,-34 L52,-4 M4,24 L30,10 M16,46 L46,28", SHORE.coral, 9) }) + dot(2, 2, 12, SHORE.coral, 8), 62, 6, 0, 1.3),
  /* a striped camp shirt, tucked into green shorts */
  shorestripes: s => s.cloth(SHORE.cream, upright(s, SHORE.coral, 16, 9)) + arms(s) + s.cut("M-120,66 Q0,88 120,66 L120,120 L-120,120Z", SHORE.green, thread(s, "M-46,78 L-47,98 M46,78 L47,98", "#1d5340", 9)) + s.line("M0,30 L0,68", "#d9b98a", 5) + s.set(dot(0, 0, 10, SHORE.coral, 6), 0, 52) +
    openCollar(s, SHORE.cream, 46, k => thread(s, mirror("M50,-20 L52,10", k), SHORE.coral, 6)) + s.set(solid("M-28,-22 H28 V22 H-28Z", SHORE.cream, { edge: 8 }) + solid("M-13,-9 H13 V9 H-13Z", SHORE.green, { edge: 6 }), 0, 82),
  /* a tan jacket with a pale collar, over ribbed navy */
  harborjacket: s => s.cloth(SHORE.tan, s.fill("M-34,-10 L34,-10 L42,120 L-42,120Z", SHORE.navy) + every(-4, 1, 4).map(i => thread(s, `M${i * 9},-10 L${i * 10},116`, "#35587c", 4)).join("") + s.fill("M-42,88 L42,88 L42,120 L-42,120Z", SHORE.cream) + every(-6, 1, 6).map(i => thread(s, `M${i * 7},90 L${i * 7},116`, "#c9b184", 4)).join("")) + s.line("M-60,87 Q0,92 60,87", INK, 6) + s.cut("M-13,24 L13,24 L11,54 L-11,54Z", SHORE.cream, "", 7) + dot(...s.at(0, 41), 6, SHORE.cream, 5) +
    s.two(k => s.cut(mirror("M30,-10 C38,30 40,70 40,116 L112,116 C110,44 94,-4 58,-26Z", k), SHORE.tan, thread(s, mirror("M86,30 Q96,66 98,110", k), "#96693a", 5))) + s.two(k => s.set(solid("M-28,-10 H28 V12 H-28Z", "#cb9c62", { edge: 7 }), 68 * k, 62, -4 * k)) + openCollar(s, SHORE.cream, 56, k => thread(s, mirror("M56,-16 L58,6 L36,12", k), "#d9b98a", 5)),
  /* green diamonds, knitted by somebody patient */
  shoreargyle: s => s.cloth(SHORE.green, s.two(k => thread(s, mirror("M84,52 Q96,58 116,50", k), "#1d5340", 6))) + arms(s) + s.cut("M-58,-24 C-70,16 -74,60 -76,116 L76,116 C74,60 70,16 58,-24 L30,-20 L0,42 L-30,-20Z", SHORE.cream, every(-2, 1, 2).map(i => s.fill(`M${i * 34},38 L${i * 34 + 15},60 L${i * 34},82 L${i * 34 - 15},60Z`, SHORE.green)).join("") + every(-3, 1, 3).map(i => thread(s, `M${i * 34 - 17},22 L${i * 34 + 51},100 M${i * 34 + 17},22 L${i * 34 - 51},100`, "#d4b06e", 3)).join("") + s.fill("M-90,92 L90,92 L90,120 L-90,120Z", SHORE.cream) + thread(s, "M-90,91 L90,91", "#d4b06e", 5) + every(-10, 1, 10).map(i => thread(s, `M${i * 8},94 L${i * 8},114`, "#d4b06e", 4)).join("")) +
    openCollar(s, SHORE.cream, 46) + s.line("M0,34 L0,42", INK, 7),
  /* a jean jacket over sailor stripes */
  denimcrew: s => s.cloth(SHORE.cream, hoops(s, SHORE.navy, [18, 38, 58, 78, 98], 12)) + s.two(k => s.cut(mirror("M32,-14 C38,30 40,70 40,116 L112,116 C110,44 94,-4 58,-26Z", k), SHORE.denim, thread(s, mirror("M48,20 L51,116 M92,36 Q99,70 100,110", k), SHORE.blue, 4)) + s.line(mirror("M88,40 Q94,68 95,96", k), INK, 7) + s.set(solid("M-24,-6 H24 V34 H-24Z", SHORE.denim, { edge: 6 }) + solid("M-29,-18 H29 V0 L0,12 L-29,0Z", "#6289a6", { edge: 7 }) + dot(0, -4, 6, SHORE.straw), 71 * k, 58)) + buttonRow(s, -45, [44, 64, 84], SHORE.straw, 8) +
    s.two(k => s.cut(mirror("M30,-18 L62,-28 L76,6 L42,24 L30,4Z", k), "#6289a6", thread(s, mirror("M58,-20 L68,4 L44,16", k), SHORE.blue, 4))),
  /* zipped up, with a yellow shirt under it */
  shorezip: s => s.cloth(SHORE.denim, s.two(k => thread(s, mirror("M52,40 L58,116", k), "#3c5c78", 4)) + s.fill("M60,66 L112,58 L114,68 L61,76Z M61,82 L114,74 L115,84 L62,92Z M-84,74 L-114,66 L-115,78 L-86,86Z", SHORE.cream)) + arms(s) + s.cut("M-38,-22 L38,-22 L0,72Z", "#f0b53f", thread(s, "M0,24 L0,70", INK, 5), 6) + s.two(k => s.cut(mirror("M0,34 L18,-18 L40,-20 L28,12Z", k), "#f0b53f", "", 6)) +
    s.two(k => s.cut(mirror("M0,84 L30,-20 L64,-26 L72,14 L42,20Z", k), SHORE.denim, "", 8) + s.line(mirror("M2,80 L36,14 L64,8 L60,-20", k), SHORE.cream, 9)) + s.line("M0,84 L0,116", INK, 8) + s.set(solid("M-8,-14 H8 L10,18 Q0,26 -10,18Z", SHORE.cream, { edge: 6 }) + dot(0, 9, 4, INK), 0, 86),
  /* red dots, and a scarf tied in a bow to go with them */
  shoredots: s => s.cloth(SHORE.cream, every(0, 1, 4).map(r => every(-5, 1, 5).map(i => s.set(dot(0, 0, 11, SHORE.coral), i * 23 + (r % 2) * 11, 6 + r * 20)).join("")).join("") + s.fill("M-120,86 Q0,104 120,86 L120,130 L-120,130Z", SHORE.cream)) + s.line("M-110,82 Q0,100 110,82", INK, 7) + openCollar(s, SHORE.cream, 52) + s.set(solid("M-26,-22 H26 V22 H-26Z", SHORE.cream, { edge: 8 }) + solid("M-12,-10 H12 V10 H-12Z", SHORE.brown, { edge: 6 }), 0, 90) +
    s.cut("M-40,-20 C-26,12 26,12 40,-20 L44,0 C28,28 -28,28 -44,0Z", SHORE.cream, thread(s, "M-36,-2 Q0,26 36,-2", SHORE.coral, 4), 7) + s.set(solid("M2,2 C22,-20 50,-22 66,-4 C64,20 42,26 6,12Z M-2,8 C-16,20 -34,36 -40,54 C-24,60 -6,40 4,18Z M4,10 C18,24 24,46 18,66 C0,62 -8,36 -4,14Z", SHORE.cream, { edge: 8, inside: dot(44, 0, 6, SHORE.coral) + dot(26, 6, 4, SHORE.coral) + dot(-22, 40, 5, SHORE.coral) + dot(10, 44, 6, SHORE.coral) }) + dot(2, 8, 11, SHORE.cream, 7), 18, 20, 0, 1.14),
  /* thin blue stripes, and glasses on a cord for reading the map */
  shorelinen: s => s.cloth(SHORE.cream, every(-13, 1, 13).map(i => thread(s, `M${i * 7},-34 L${i * 9.4},116`, SHORE.blue, 6)).join("")) + arms(s) + s.line("M0,34 L0,110", "#b9a076", 5) + buttonRow(s, 0, [88], SHORE.cream, 7) + s.set(solid("M-22,0 C-20,-22 14,-24 20,0Z", "#fffaf0", { edge: 6 }) + pen("M-26,2 H26", INK, 7), 64, 42) + openCollar(s, SHORE.cream, 46) + s.two(k => s.line(mirror("M36,-6 Q42,24 30,50", k), INK, 13) + s.line(mirror("M36,-6 Q42,24 30,50", k), SHORE.brown, 6)) +
    s.set(pen("M-10,-4 Q0,-12 10,-4", INK, 9) + [-1, 1].map(k => solid(`M${8 * k},-14 H${44 * k} Q${50 * k},20 ${28 * k},22 Q${8 * k},22 ${8 * k},-14Z`, "#e3eef0", { edge: 10 })).join(""), 0, 56, 0, 1.4),
  /* brown and gold squares, with everything she needs in one zipped pouch */
  shoresquares: s => s.cloth(SHORE.brown, every(0, 1, 3).map(r => every(-3, 1, 3).map(i => { const x = i * 36 + (r % 2 ? 18 : 0), y = 4 + r * 34; return s.set(solid("M-22,-24 H22 Q30,-24 30,-16 V18 Q30,26 22,26 H-22 Q-30,26 -30,18 V-16 Q-30,-24 -22,-24Z", (r + i) % 2 ? SHORE.straw : "#d9b04a", { edge: 0, inside: paint("M-10,-13 H10 Q16,-13 16,-7 V9 Q16,15 10,15 H-10 Q-16,15 -16,9 V-7 Q-16,-13 -10,-13Z", "#8f8a2c") }), x, y, 0, .86); }).join("")).join("")) + s.line("M0,34 L0,110", INK, 5) +
    openCollar(s, SHORE.straw, 52, k => thread(s, mirror("M50,-16 L54,4 L34,10", k), "#8f8a2c", 7)) + s.line("M-8,68 L20,64", INK, 30) + s.line("M-8,68 L20,64", "#ef8a78", 18) + s.set(solid("M-50,-26 H44 Q62,-24 62,-2 Q60,30 40,32 H-36 Q-58,28 -58,2 Q-60,-22 -50,-26Z", SHORE.coral, { edge: 10 }) + pen("M-34,-8 L40,-14", INK, 14) + pen("M-34,-8 L40,-14", SHORE.straw, 6) + solid("M-40,-10 h10 v22 q-5,6 -10,0Z", SHORE.straw, { edge: 5 }), 46, 64, -4),
  /* a vest with a pocket for everything, and the map sticking out */
  shorevest: s => s.cloth(SHORE.cream, hoops(s, SHORE.navy, [16, 38, 60, 82, 104], 12)) + arms(s) + s.two(k => s.cut(mirror("M16,6 L58,-24 C72,10 78,60 78,116 L22,116 C26,70 26,40 16,6Z", k), SHORE.tan, thread(s, mirror("M66,0 C74,40 74,80 72,116", k), "#96693a", 5))) + openCollar(s, SHORE.cream, 42) + pocket(s, -50, 40, "#cb9c62", { size: .84 }) + pocket(s, -52, 74, "#cb9c62", { size: .98 }) +
    s.set(solid("M-20,-52 L22,-46 L16,30 L-26,24Z", SHORE.cream, { edge: 8, inside: pen("M-10,-34 q10,6 4,16 t8,18 M10,-30 q-8,8 2,16", "#7fae9c", 5) }) + `<ellipse cx="1" cy="-49" rx="21" ry="8" transform="rotate(8 1 -49)" fill="#e9d3a0" stroke="${INK}" stroke-width="6"/>`, 56, 40, 4, .92) + pocket(s, 54, 72, "#cb9c62", { size: 1.12 }),
  shorewaves: s => s.cloth(SHORE.cream, upright(s, "#2f6f80", 19, 15)) + s.two(k => s.line(mirror("M80,20 C84,44 88,70 88,100", k), INK, 7)) + s.cut("M-9,28 L9,28 L10,116 L-10,116Z", SHORE.cream, "", 6) + [50, 76].map(y => s.set(dot(0, 0, 9, SHORE.coral, 6), 0, y)).join("") + s.set(dot(0, 0, 30, SHORE.cream) + smallAnchor(), 33, 48, 0, .8) + openCollar(s, SHORE.cream, 50),
  /* a square sailor's collar and a tie, with an anchor on the button */
  shorecollar: s => s.cut("M-74,-22 C-44,14 44,14 74,-22 L92,18 C50,50 -50,50 -92,18Z", SHORE.navy, thread(s, "M-96,2 C-50,38 50,38 96,2 M-90,-12 C-48,24 48,24 90,-12", SHORE.cream, 8)) + s.set([-1, 1].map(k => `<g transform="scale(${k},1)">${solid("M0,0 C22,4 40,30 40,62 L22,54 L10,74 C2,50 -4,26 0,0Z", SHORE.navy, { edge: 9, inside: pen("M14,14 Q28,34 30,58", SHORE.cream, 7) })}</g>`).join("") + dot(0, 0, 24, SHORE.coral, 9) + `<g transform="scale(.55)">${smallAnchor(SHORE.cream)}</g>`, 0, 34, 0, 1.6),
});

/* A visor: a band across the forehead and a brim in front, with all the hair showing on top */
/* The hair on top, showing over the band. It needs to be the color of whoever wears it */
const topHair = (color, dark) => solid("M-52,-30 C-50,-82 4,-108 58,-90 C104,-74 128,-32 126,24 L96,30 C60,-10 0,-30 -52,-30Z", color, { edge: 9, inside: pen("M-8,-88 C40,-74 76,-44 96,0 M36,-92 C78,-72 104,-36 114,8", dark, 6) });
const sunVisor = (stripe, hair, color = SHORE.cream) => hair + move(solid("M-98,2 C-90,-34 -52,-56 4,-56 C62,-54 106,-26 124,30 C120,40 112,40 104,34 C60,0 -40,-14 -98,2Z", color, { edge: 9, inside: pen("M-104,-12 C-56,-36 60,-36 126,28", stripe, 18) }) + solid("M-150,26 C-146,-4 -98,-22 -40,-26 C26,-28 82,-8 110,24 C56,4 -54,2 -108,32 C-128,42 -150,42 -150,26Z", color, { edge: 10, inside: pen("M-130,22 C-90,-4 -30,-14 40,-8", deeper(color, .16), 5) }), 0, 0, 4);
Object.assign(HATS, {
  shorevisor: () => sunVisor(SHORE.green, topHair("#f0ae45", "#b8772a")), argylevisor: () => sunVisor(SHORE.green, topHair("#c6c4c2", "#96938f")), wavevisor: () => sunVisor("#2f6f80", topHair("#6b3f26", "#3f2415")),
  /* The biggest visor on the beach, with a bow at the back */
  blossomvisor: () => solid("M-62,-30 C-84,-92 -36,-120 -6,-104 C22,-128 92,-112 92,-60 C106,-44 104,-24 98,-10Z", "#4a2a1c", { edge: 9, inside: pen("M-6,-104 C-30,-90 -36,-66 -30,-48 M-6,-104 C30,-96 56,-76 62,-46", "#2f180f", 6) }) + move(solid("M96,-6 C124,-50 168,-56 184,-30 C178,-10 150,0 118,8Z M104,4 C146,10 172,52 160,104 L144,88 L128,100 C134,62 116,28 98,16Z", "#ee8a7c", { edge: 9, inside: pen("M122,-12 L166,-34 M124,20 C146,42 150,64 148,84", "#b9503f", 5) }) +
    solid("M-162,52 C-142,8 -124,-28 -102,-44 C-40,-74 54,-70 100,-34 C114,-20 122,0 122,18 C60,-12 -56,-4 -112,38 C-134,56 -160,66 -162,52Z", SHORE.cream, { edge: 10, inside: move(hibiscusMark(.86), -100, 4) + move(hibiscusMark(1), -36, -28) + move(hibiscusMark(.82), 42, -34) + pen("M-136,36 l10,-8 M-68,4 l9,-6 M4,-10 l12,0 M84,-12 l10,7 M4,-54 l12,0", "#d9a94e", 7) }), 0, 4, 0, .86),
  harborcap: () => move(solid("M-134,-20 C-160,-70 -96,-118 0,-118 C96,-118 160,-70 134,-20 C90,-52 -90,-52 -134,-20Z", SHORE.navy, { edge: 10 }) + solid("M-118,6 L-128,-28 C-80,-62 80,-62 128,-28 L118,6 C70,-26 -70,-26 -118,6Z", SHORE.cream, { edge: 9, inside: pen("M-130,2 C-70,-34 70,-34 130,2", SHORE.navy, 14) }) + move(smallAnchor(SHORE.cream), 0, -80, 0, .9), 0, -8, 5, .84),
  rustcap: () => dot(16, -112, 11, "#c96a45", 8) + solid("M-84,4 C-92,-60 -46,-110 18,-110 C86,-110 126,-56 122,26 C60,-10 -20,-18 -84,4Z", "#c96a45", { edge: 10, inside: pen("M18,-110 C-14,-80 -26,-44 -26,-10 M18,-110 C58,-76 72,-34 74,8", "#94452a", 6) }) + solid("M-164,26 C-160,-14 -120,-40 -72,-38 C-26,-34 22,-10 46,18 C-4,2 -72,2 -112,28 C-138,44 -162,44 -164,26Z", "#d97a52", { edge: 10, inside: pen("M-140,18 C-112,-10 -66,-18 -20,-6", "#94452a", 5) }),
  /* A dotted scarf over the back of all that hair */
  shorekerchief: () => move(solid("M-46,-98 C10,-140 102,-116 126,-34 C132,-6 128,22 112,34 C92,-10 40,-62 -46,-98Z", SHORE.cream, { edge: 10, inside: [[0, -108, 9], [36, -110, 10], [66, -92, 10], [32, -76, 9], [92, -66, 10], [70, -52, 9], [110, -36, 9], [98, -14, 9], [118, 6, 8]].map(([x, y, r]) => dot(x, y, r, SHORE.coral)).join("") + pen("M-46,-98 C40,-80 100,-20 112,34", "#d9b98a", 5) }), -2, 38, 2, .9),
  shoreboater: () => move(solid("M-82,2 L-76,-78 C-60,-92 66,-92 82,-78 L88,2Z", SHORE.straw, { edge: 9, inside: pen("M-60,-70 l12,8 l12,-8 l12,8 l12,-8 l12,8 l12,-8 l12,8 l12,-8 l12,8 M-60,-52 l12,8 l12,-8 l12,8 l12,-8 l12,8 l12,-8 l12,8 l12,-8 l12,8", "#c9963e", 4) + pen("M-94,-18 Q0,-32 96,-18", INK, 38) + pen("M-94,-18 Q0,-32 96,-18", SHORE.navy, 26) }) + solid("M-156,14 C-150,-10 -110,-16 -84,-12 C-40,-24 44,-24 88,-12 C116,-16 152,-10 158,14 C154,32 116,30 94,20 C48,4 -46,4 -92,20 C-114,30 -154,32 -156,14Z", SHORE.straw, { edge: 9, inside: pen("M-134,12 C-90,-8 90,-8 136,12", "#c9963e", 5) }), 6, 0, 8),
  shorebucket: () => solid("M-90,6 L-72,-74 C-58,-104 58,-104 74,-74 L92,6Z", SHORE.tan, { edge: 10, inside: pen("M-84,-30 Q0,-48 88,-30 M-78,-62 Q0,-82 78,-62", "#8f6636", 5) + dot(20, -58, 8, "#e3c28e", 5) + dot(52, -52, 7, "#e3c28e", 5) + dot(-26, -62, 6, "#e3c28e", 5) }) + solid("M-150,50 C-146,10 -116,-14 -90,-14 C-50,-28 50,-28 92,-14 C118,-14 148,12 152,50 C140,60 118,40 94,26 C50,6 -50,6 -92,26 C-116,40 -140,62 -150,50Z", SHORE.tan, { edge: 10, inside: pen("M-132,34 C-90,0 90,0 134,34 M-116,16 C-70,-10 70,-10 118,16", "#8f6636", 5) }),
  sailorwhite: () => move(solid("M-92,-20 C-100,-84 -50,-116 4,-116 C62,-116 104,-80 96,-16Z", SHORE.cream, { edge: 11 }) + solid("M-120,10 C-138,-26 -122,-52 -96,-46 C-40,-70 44,-68 98,-40 C126,-44 142,-14 122,18 C70,-14 -70,-16 -120,10Z", SHORE.cream, { edge: 11, inside: pen("M-128,-2 C-60,-34 62,-32 130,6", SHORE.navy, 17) }) + move(smallAnchor(), 2, -82, 0, .92), 0, 4, 4, 1.16),
});
ON_TOP.push("shorevisor", "argylevisor", "wavevisor", "blossomvisor", "harborcap", "shorekerchief", "sailorwhite");
SLEEVES.shoredots = SLEEVES.finecoat;
/* A wave on the big wheel. It stays the right way up while the rim goes around */
CHAIR_TRIM.shorewaves = { behind: "", front: `<g transform="translate(1088,1332) scale(.75,1)">${dot(0, 0, 200, SHORE.cream, 16)}<g class="rim">${every(0, 45, 315).map(a => `<path d="M0,-178 V-160" transform="rotate(${a})" stroke="#b9a076" stroke-width="13" stroke-linecap="round"/>`).join("")}</g>` +
  `<clipPath id="wheelwave"><circle r="150"/></clipPath><g clip-path="url(#wheelwave)">${paint("M-170,40 C-130,40 -110,-20 -60,-60 C-10,-98 70,-90 92,-34 C70,-52 34,-50 26,-22 C20,8 60,40 170,22 V170 H-170Z", "#2f6f80")}${pen("M-150,78 q38,-34 76,0 t76,0 t76,0 t76,0 M-150,122 q38,-34 76,0 t76,0 t76,0 t76,0", SHORE.cream, 17)}</g></g>` };

/* ---------- Who wears what ----------
   [the outfit's name, the hat (or null), the shoes (or null), and glasses they are never without] */
const TROUPE = {
  kingdom: {
    chihuahua:  ["pupdino", "dinohat", null],
    sunglasses: ["pinkgown", "jewelcrown", null],
    mustache:   ["greenoveralls", "greencap", "greensneakers"],
    curly:      ["petalgown", "flowercrown", null],
    beard:      ["bluevest", "bluemushroom", "brown"],
    golfer:     ["gorilla", "gorillahood", null, "greenframes"],
    wavy:       ["turtle", "turtlehood"],
    stubble:    ["raccoon", "raccoonhat", null],
    redhead:    ["stargown", "starcrown", null, "greenshades"],
    jolly:      ["redvest", "redmushroom"],
    catglasses: ["swampdress", "swampcap", null, "leopard"],
    specs:      ["shellinventor", "tealgoggles", null, "clear"],
    goatee:     ["karter", "kartcap"],
    aussie:     ["mushroomdress", "pinkmushroom"],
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
  park: {
    shaggy:     ["sorcerer", "wizard", "robeshoes"],
    chihuahua:  ["parkpup", "parkcap", null],
    sunglasses: ["dotdress", "bowears", null],
    mustache:   ["castletee", "castlecap", "parksneakers"],
    curly:      ["storybook", "flowerears", null],
    beard:      ["barberblue", "boater", "brown"],
    golfer:     ["engineer", "enginecap", null, "greenframes"],
    wavy:       ["racesuit", "stripecap"],
    stubble:    ["barberred", "boatertoo", null],
    redhead:    ["ballgown", "tiara", null, "greenshades"],
    jolly:      ["postcards", "buckethat"],
    catglasses: ["furcoat", "jewelears", null, "leopard"],
    specs:      ["futuresuit", "goldgoggles", null, "clear"],
    goatee:     ["atomjacket", null],
    aussie:     ["dotpup", "pinkbow"],
  },
  cove: {
    shaggy:     ["pirate", "deckbandana", "brownboots"],
    chihuahua:  ["compasspup", null, null],
    sunglasses: ["bodice", "winehat", null],
    mustache:   ["captain", "captainhat", null],
    curly:      ["greencoat", "plumehat", null],
    beard:      ["wayfinder", null, null],
    golfer:     ["shipwright", "shipbandana", null, "greenframes"],
    wavy:       ["deckhand", "sailorberet"],
    stubble:    ["sashed", "sashbandana", null],
    redhead:    ["finecoat", "finehat", null, "greenshades"],
    jolly:      ["admiral", null],
    catglasses: ["patchwork", "patchhat", null, "leopard"],
    specs:      ["mapkeeper", "mapcap", null, "clear"],
    goatee:     ["helmsman", "helmhat"],
    aussie:     ["sailorpup", "skippercap"],
  },
  /* The other three wear shirts they already have: "tropical", "sunset", and "flowers", in wardrobe.js */
  shore: {
    chihuahua:  ["shorescarf", null, null],
    curly:      ["shorestripes", "shorevisor", null],
    beard:      ["harborjacket", null, null],
    golfer:     ["shoreargyle", "argylevisor", null, "greenframes"],
    wavy:       ["denimcrew", "harborcap"],
    stubble:    ["shorezip", "rustcap", null],
    redhead:    ["shoredots", "shorekerchief", null, "greenshades"],
    jolly:      ["shorelinen", "shoreboater"],
    catglasses: ["shoresquares", "blossomvisor", "mixedslides", "leopard"],
    specs:      ["shorevest", "shorebucket", null, "clear"],
    goatee:     ["shorewaves", "wavevisor"],
    aussie:     ["shorecollar", "sailorwhite"],
  },
};

/* ---------- Hang it all in the wardrobes ---------- */
/* Slides, one of each color: "main" on the left foot, "trim" on the right */
SHAPES.mixedslides = ({ main, trim }) => [[main, -60, 284], [trim, 224, 284]].map(([color, x, w]) => { const id = "clip" + ++clipCount; return `<clipPath id="${id}"><path d="M${x},380 h${w} v160 h${-w}Z"/></clipPath><g clip-path="url(#${id})">${SHAPES.nanashoes({ main: color, trim: paler(color, .45) })}</g>`; }).join("");
CLOSE_UP.mixedslides = CLOSE_UP.nanashoes;
const ROUND_ART = ["kingdom", "cove", "shore"];      // in these sets, buttons and badges stay round on the wider characters
const boots = { name: "trailboots", shape: "explorerboots", main: "#8a5a34", trim: "#4a3226" };
const newShoes = { greensneakers: { name: "greensneakers", shape: "sneakers", main: "#25923c", trim: "#fff8ea" }, trailboots: boots, parksneakers: { name: "parksneakers", shape: "sneakers", main: "#2f62ad", trim: "#fff8ea" }, mixedslides: { name: "mixedslides", shape: "mixedslides", main: "#7fc4a4", trim: "#ee8a7c" }, robeshoes: { name: "robeshoes", shape: "sneakers", main: "#d93a2c", trim: "#fff8ea" } };
for (const set in TROUPE) for (const who in TROUPE[set]) {
  const [name, hat, shoes, glasses] = TROUPE[set][who], mine = WARDROBE[who], [x, y, half, tilt] = FITS[who].head, size = half / 100;
  const hang = (list, item) => { const old = list.find(one => one.name === item.name); if (old) Object.assign(old, item); else list.push(item); };      // one that is already there gets the new drawing, and stays where it was
  hang(mine.outfit, { name, shape: name, main: "", trim: "", hat, ...(shoes && { shoes }), ...(glasses && { glasses }) });
  SHAPES[name] = (item, skin) => sew(who, DRAW[name](tailor(who, ROUND_ART.includes(set)), skin));
  if (newShoes[shoes]) hang(mine.shoes, newShoes[shoes]);
  if (SLEEVES[name]) FRONT_OF_HAIR[name] = () => SLEEVES[name](tailor(who, true));
  if (BACKS[name]) BEHIND_BODY[name] = () => BACKS[name](tailor(who, true));
  if (!hat) continue;
  hang(mine.hat ||= [], { name: hat, shape: hat, fitted: true });
  SHAPES[hat] = () => move(HATS[hat](), x, y, tilt, size);
  if (!ON_TOP.includes(hat)) { const a = tilt * Math.PI / 180; TUCKS_HAIR[hat] = LOWERED.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, px, py) => `${(x + size * (px * Math.cos(a) - py * Math.sin(a))).toFixed(1)},${(y + size * (px * Math.sin(a) + py * Math.cos(a))).toFixed(1)}`); }
  if (LININGS[hat]) BEHIND_HAIR[hat] = () => move(LININGS[hat], x, y, tilt, size);
  CLOSE_UP[hat] = [x - 180 * size, y - 160 * size, 360 * size, 220 * size].map(n => n.toFixed(0)).join(" ");
}
/* How far each hat reaches above its band, so nothing in the game bumps into it and every picture has room for it */
const TOPS = { dinohat: 156, jewelcrown: 124, flowercrown: 130, greencap: 140, bluemushroom: 152, redmushroom: 152, pinkmushroom: 196, swampcap: 164, gorillahood: 134, turtlehood: 184, raccoonhat: 172, starcrown: 118, tealgoggles: 72, kartcap: 116,
  pupflyer: 58, flyingcap: 110, cloche: 118,
  wizard: 166, parkcap: 112, bowears: 92, castlecap: 136, flowerears: 112, boater: 134, boatertoo: 142, enginecap: 128, stripecap: 134, tiara: 114, buckethat: 116, jewelears: 94, goldgoggles: 62, pinkbow: 160,
  deckbandana: 116, shipbandana: 116, sashbandana: 116, winehat: 128, captainhat: 116, helmhat: 116, plumehat: 176, finehat: 196, sailorberet: 118, mapcap: 116, patchhat: 124, skippercap: 122,
  shorevisor: 104, argylevisor: 104, wavevisor: 104, blossomvisor: 128, harborcap: 124, rustcap: 128, shorekerchief: 132, shoreboater: 106, shorebucket: 106, sailorwhite: 124 };
for (const who in FITS) {
  const c = CHARACTER_LAYERS[who], usual = c.hatRoom, [, y, half] = FITS[who].head, first = c.drawn[0] - (c.head ? c.headLift ?? HEAD_LIFT : 0);
  c.hatRoom = look => { const hat = findItem(who, "hat", look.hat); return hat?.fitted ? Math.max(usual(look), Math.round((first + (c.head ? c.headLift ?? HEAD_LIFT : 0) - y + (TOPS[hat.name] || 120) * half / 100) * SIZES[who].tall / (510 - first))) : usual(look); };
}
/* These two had no hats before, so their hats share a tab */
for (const who of ["wavy", "stubble"]) TABS[who].find(tab => tab.name === "glasses").lists.push("hat");
}
