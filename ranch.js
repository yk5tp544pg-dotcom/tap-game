/* ============================================================
   THE RANCH'S SCENERY. A few slow days in the country, in six rounds:
   under the oaks, out in the field, the swings beside the house, and then
   inside: the living room, the kitchen, and the living room again at night.
   There is also a porch, where the present is opened.

   These work like the ones in bay.js. Every scene but the last has a way out on
   the right that opens onto the next one. What is in the way is in ranchplay.js.
   Big, plain shapes and a lot of open space, on purpose.
   0 is the ground, up is negative. This level is seen from a little farther away
   ("wide" in levels.js), so a phone shows about -35 to 395 across.
   ============================================================ */

const RANCHLAND = { sky: "#A9D2DA", peach: "#FBE2B2", sun: "#FFE3A0", dusk: "#E59A6A", grass: "#E2BF72", straw: "#CFA658", dirt: "#D9B98A", sage: "#A3AE78", oak: "#6F8A4E", leaf: "#8AA35C", bark: "#7A5840", lime: "#E6D8B8", stone: "#CDBB95", wood: "#A8744A", plank: "#C08E5C", dark: "#4A3428", roof: "#8D9A98", red: "#B5533F", cream: "#F7EBCF", wall: "#EBD3A3", teal: "#5E9A94", amber: "#FFD48A", night: "#3A4E6B" };

{                                         // everything in here is only for this file
const { heavens, puffy, archway } = SCENERY, R = RANCHLAND;

/* ---------- The kit ---------- */
const flat = (y, color) => box(-1500, y, 3400, 2000, color, 0, FLAT);
const day = () => heavens(R.sky, R.peach, -330, -90, 5) + puffy(20, -262, .42, "#FFFFFF", "#F3E6CC", 2) + puffy(420, -238, .5, "#FFFFFF", "#F3E6CC", 6) + puffy(-200, -226, .5, "#FFFFFF", "#F3E6CC", 4);
const sunset = () => heavens("#D9875F", "#FBDC9C", -330, -80, 6) + circle(60, -104, 46, R.sun, `${FLAT} opacity=".35"`) + circle(60, -104, 30, "#FFF0C0", FLAT);
/* Long, low hills, dotted with oaks that are far away */
const faraway = (list, color = "#8E9C68") => list.map(([x, y, r]) => cut(`M${x - r * 1.9},${y} C${x - r * 2.2},${y - r * 1.1} ${x - r},${y - r * 1.7} ${x - r * .4},${y - r * 1.3} C${x},${y - r * 2} ${x + r * 1.3},${y - r * 1.8} ${x + r * 1.2},${y - r * 1.1} C${x + r * 2.2},${y - r * 1.1} ${x + r * 2.1},${y} ${x + r * 1.9},${y}Z`, color)).join("");
const hills = () => cut("M-1500,-96 C-320,-142 -120,-150 40,-120 C170,-98 260,-146 400,-134 C620,-118 900,-150 1900,-120 V20 H-1500Z", R.sage) + faraway([[-90, -128, 7], [24, -114, 6], [214, -114, 7], [318, -130, 6], [470, -128, 8]]) + cut("M-1500,-62 C-260,-88 -60,-60 90,-76 C240,-92 420,-64 1900,-78 V20 H-1500Z", R.straw) + faraway([[-160, -70, 9], [150, -76, 7], [430, -72, 9]], R.oak);
/* The field, with long dry grass */
const field = () => flat(0, R.grass) + wash("M-1500,0 H1900 V9 H-1500Z", paler(R.grass, .34)) + wash("M-1500,70 C-200,50 60,86 260,70 S900,60 1900,78 V2000 H-1500Z", R.straw, .45);
const blades = list => list.map(([x, y, s]) => scratch(`M${x},${y} q${-3 * s},${-11 * s} ${-9 * s},${-17 * s} M${x + 3 * s},${y} q0,${-13 * s} ${1 * s},${-23 * s} M${x + 6 * s},${y} q${4 * s},${-10 * s} ${10 * s},${-15 * s}`, deeper(R.straw, .2), 2.6 * s)).join("");
const tufts = () => blades([[-24, 40, 1], [70, 96, 1.2], [352, 52, 1.1], [236, 112, 1.3], [-110, 90, 1.3], [520, 80, 1.2], [148, 150, 1.4], [390, 140, 1.4], [-10, 170, 1.5]]);
/* A stacked wall of pale stone */
const stonewall = (x0, count, y, tall = 26) => rows(count, 33, (x, i) => slab(x, y - tall, 31 - i % 3 * 2, tall * .52, i % 3 === 1 ? R.stone : R.lime, 5) + slab(x - 12, y - tall * .48, 32, tall * .5, i % 3 === 2 ? R.stone : R.lime, 5), x0);
const fence = (x0, count, y = 0) => scratch(`M${x0 - 20},${y - 34} H${x0 + count * 62} M${x0 - 20},${y - 16} H${x0 + count * 62}`, deeper(R.wood, .36), 9) + scratch(`M${x0 - 20},${y - 34} H${x0 + count * 62} M${x0 - 20},${y - 16} H${x0 + count * 62}`, R.plank, 4.5) + rows(count, 62, x => slab(x, y - 46, 9, 50, R.wood, 3), x0);
/* A big old oak: a leaning trunk, and a wide top */
const oakTop = (x, y, s, i = 0) => set(x, y, s, `<g class="swayer" style="animation-delay:-${i}s">${cut("M-104,18 C-136,10 -132,-28 -100,-30 C-104,-62 -62,-74 -44,-56 C-30,-88 24,-88 36,-58 C62,-76 104,-56 96,-28 C130,-24 130,14 100,18 C80,34 52,30 40,20 C16,36 -18,34 -30,20 C-50,34 -86,34 -104,18Z", R.oak) + wash("M-92,-8 C-88,-40 -56,-50 -40,-36 C-26,-64 18,-62 26,-38 C46,-52 76,-40 74,-20 C40,-30 20,-16 -4,-20 C-30,-26 -56,-6 -92,-8Z", R.leaf) + scratch("M-60,6 q9,8 18,0 M4,8 q9,8 18,0 M56,0 q9,8 18,0", deeper(R.oak, .22), 3.5)}</g>`);
const trunk = (x, tall, lean = 0) => cut(`M${x - 13},4 C${x - 7},${-tall * .4} ${x - 9 + lean},${-tall * .7} ${x - 24 + lean},${-tall - 12} L${x - 6 + lean},${-tall - 4} L${x + lean},${-tall * .82} L${x + 8 + lean},${-tall - 6} L${x + 25 + lean},${-tall - 14} C${x + 11 + lean},${-tall * .66} ${x + 7},${-tall * .4} ${x + 14},4Z`, R.bark) + scratch(`M${x - 2},-12 q-3,-18 1,-34 M${x + 4},-52 q-3,-14 0,-26`, deeper(R.bark, .24), 3);
/* The house: long and low, pale stone, a tin roof, and a porch */
const ranchhouse = (x, y, s) => set(x, y, s, slab(-84, -40, 168, 42, R.lime, 0) + scratch("M-76,-28 h16 M-50,-14 h18 M50,-30 h18 M30,-10 h16", R.stone, 4) + cut("M-96,-38 L-74,-72 H74 L96,-38Z", R.roof) + scratch("M-60,-70 L-72,-40 M-30,-71 L-36,-40 M0,-71 V-40 M30,-71 L36,-40 M60,-70 L72,-40", deeper(R.roof, .16), 3) + slab(42, -92, 17, 30, R.stone, 0) + [-54, 54].map(a => slab(a - 11, -30, 22, 18, R.amber, 1) + scratch(`M${a},-30 V-12`, deeper(R.wood, .2), 2.5)).join("") + slab(-10, -32, 20, 34, R.red, 1) + rows(4, 52, a => slab(a, -40, 6, 42, R.wood, 0), -81));
/* A hanging lantern, or a lamp */
const glow = (x, y, r, see = .22) => circle(x, y, r, R.amber, `${FLAT} opacity="${see}"`) + circle(x, y, r * .56, R.amber, `${FLAT} opacity="${see}"`);

/* A way out. "beyond" is what can be seen through it */
const EXIT_X = 316, SQUARE = "M-33,2 V-108 H33 V2Z";
const wayOut = (way, frame, leaf, { inside = SQUARE, beyond = "" } = {}) => { const id = "ranchexit" + ++clipCount; return `<g transform="translate(${EXIT_X},0)">${frame}<clipPath id="${id}"><path d="${inside}"/></clipPath><g clip-path="url(#${id})">${beyond}
  <g class="exit" data-way="${way}">${way === "pair" ? `<g class="leaf" data-side="-1">${leaf(-1)}</g><g class="leaf" data-side="1">${leaf(1)}</g>` : `<g class="leaf" data-side="-1">${leaf(0)}</g>`}</g></g>${shape(inside, "none", rim(R.dark, 0))}</g>`; };
const outside = box(-40, -120, 80, 130, R.peach, 0, FLAT) + cut("M-60,-58 Q0,-84 60,-60 V20 H-60Z", R.sage) + box(-40, -30, 80, 42, R.grass, 0, FLAT);
const warmRoom = box(-40, -120, 80, 130, R.wall, 0, FLAT) + box(-40, -26, 80, 40, R.plank, 0, FLAT) + glow(6, -84, 34, .5) + slab(-4, -96, 20, 15, R.amber, 3);
/* A solid front door, with a little window in it */
const frontDoor = color => () => box(-40, -120, 80, 130, color, 0, FLAT) + slab(-21, -98, 42, 32, R.amber, 3) + scratch("M0,-98 V-66 M-21,-82 H21", deeper(color, .4), 3) + slab(-22, -54, 18, 44, deeper(color, .1), 2) + slab(4, -54, 18, 44, deeper(color, .1), 2) + circle(25, -50, 4.5, "#E2A93F", rim("#E2A93F"));
const doorFrame = slab(-44, -119, 88, 123, R.wood, 3);

/* ---------- Round 1: under the oaks ---------- */
PAINTED.ranchoaks = () => day() + hills() + ranchhouse(24, -66, .5) + field() + fence(-560, 11, -2) + stonewall(134, 4, 0, 20) + fence(372, 14, -2) +
  /* the two trees that hold up the hammock */
  trunk(100, 150, -8) + trunk(264, 156, 4) + oakTop(74, -196, 1.06) + oakTop(276, -206, 1.12, 1.4) +
  /* stone posts, and a gate made of boards */
  wayOut("swing", slab(-52, -74, 19, 78, R.lime, 3) + slab(33, -74, 19, 78, R.lime, 3) + scratch("M-50,-50 h15 M-47,-26 h14 M35,-46 h14 M38,-20 h12", R.stone, 3.5) + slab(-56, -83, 27, 12, R.stone, 3) + slab(29, -83, 27, 12, R.stone, 3),
    () => rows(5, 14, x => slab(x, -58, 12, 60, R.plank, 4), -34) + scratch("M-32,-46 H34 M-32,-10 H34 M-30,-12 L30,-44", deeper(R.wood, .1), 7), { inside: "M-33,2 V-70 H33 V2Z", beyond: outside }) + tufts();

/* ---------- Round 2: out in the field ---------- */
PAINTED.ranchfield = () => day() + hills() + ranchhouse(318, -70, .42) + field() + stonewall(-560, 28, 0, 24) + oakTop(-70, -150, 1.02) + trunk(-62, 112) +
  wayOut("pair", slab(-44, -118, 12, 122, R.wood, 3) + slab(32, -118, 12, 122, R.wood, 3) + slab(-56, -128, 112, 13, R.wood, 4) + cut("M-9,-127 a9,9 0 0 1 18,0Z", R.red),
    side => { const a = side < 0 ? -34 : 1; return rows(3, 11, x => slab(x, -74, 10, 76, side < 0 ? R.cream : R.cream, 4), a) + scratch(`M${a + 2},-60 H${a + 30} M${a + 2},-14 H${a + 30}`, R.stone, 6); }, { beyond: outside }) + tufts();

/* ---------- Round 3: the swings, right beside the house ---------- */
const houseWall = slab(258, -178, 1700, 180, R.lime, 0) + rows(6, 26, (y, r) => rows(12, 52, (x, i) => (i * 7 + r * 5) % 4 ? "" : slab(x + (r % 2) * 24, y, 36, 17, R.stone, 5), 268), -164) + cut("M238,-172 L300,-236 H1900 V-172Z", R.roof) + scratch(rows(14, 46, x => `M${x},-234 L${x - 26},-176 `, 330), deeper(R.roof, .16), 4) + slab(236, -178, 1720, 10, R.wood, 2);
PAINTED.ranchswings = () => sunset() + hills() + field() + fence(-560, 13, -2) + oakTop(-86, -164, 1.1) + trunk(-78, 124) + houseWall +
  slab(262, -6, 110, 12, R.stone, 4) + glow(376, -112, 30) + slab(369, -122, 14, 20, R.amber, 3) + slab(366, -128, 20, 7, R.dark, 2) + wayOut("swing", doorFrame, frontDoor(R.teal), { beyond: warmRoom }) + slab(418, -122, 66, 58, R.amber, 3) + scratch("M451,-122 V-64 M418,-93 H484", R.wood, 5) + tufts();

/* ---------- The rooms ---------- */
const floorboards = () => flat(0, R.plank) + wash("M-1500,0 H1900 V8 H-1500Z", paler(R.plank, .2)) + scratch(rows(5, 34, y => `M-1500,${y} H1900 `, 34) + rows(24, 86, (x, i) => `M${x + i % 2 * 40},34 V68 M${x + 20},68 V102 `, -560), deeper(R.plank, .12), 3);
const room = color => flat(-2000, color) + rows(9, 190, x => slab(x, -330, 20, 128, R.wood, 0), -640) + slab(-1500, -212, 3400, 17, R.wood, 0) + slab(-1500, -30, 3400, 32, R.cream, 0) + scratch(rows(48, 38, x => `M${x},-28 V-2 `, -560), deeper(R.cream, .1), 3);
const windowOn = (x, y, w, h, sky, land) => { const id = "ranchpane" + ++clipCount; return slab(x - 7, y - 7, w + 14, h + 14, R.wood, 3) + `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${box(x, y, w, h, sky, 0, FLAT)}${land}</g>` + scratch(`M${x + w / 2},${y} V${y + h} M${x},${y + h / 2} H${x + w}`, R.wood, 5); };
const rug = (x, y, w, a, b) => ellipse(x, y, w, 20, a, rim(a)) + ellipse(x, y, w * .8, 14, b, FLAT) + ellipse(x, y, w * .55, 9, a, FLAT);
/* A stone chimney, with a small and friendly fire */
const fireplace = (x, lit = true) => slab(x - 44, -196, 88, 198, R.lime, 0) + rows(6, 30, (y, r) => slab(x - 40 + (r % 2) * 38, y, 38, 20, R.stone, 6), -190) + slab(x - 54, -102, 108, 12, R.wood, 3) + archway(x, 2, 58, 66, R.dark) + (lit ? glow(x, -20, 40, .3) + scratch(`M${x - 18},-3 H${x + 18}`, R.bark, 9) + `<g class="flicker" style="transform-box:fill-box;transform-origin:50% 100%">${shape(`M${x},-6 C${x - 20},-10 ${x - 14},-30 ${x - 4},-42 C${x - 2},-30 ${x + 6},-34 ${x + 6},-46 C${x + 20},-28 ${x + 18},-10 ${x},-6Z`, "#F0963E", rim("#F0963E")) + shape(`M${x},-7 C${x - 9},-10 ${x - 6},-20 ${x},-27 C${x + 8},-20 ${x + 9},-10 ${x},-7Z`, "#FFE7A0", FLAT)}</g>` : "");
const lamp = (x, y) => glow(x, y - 46, 46, .26) + slab(x - 3, y - 36, 6, 38, R.wood, 0) + slab(x - 14, y - 2, 28, 6, R.wood, 3) + cut(`M${x - 14},${y - 62} H${x + 14} L${x + 23},${y - 32} H${x - 23}Z`, "#FFE9B8");
/* Three seats. The back is behind whoever sits there, and so is the rest: they are up on the cushions */
SCENERY.ranchcouch = (x, y, color) => set(x, y, 1, slab(-86, -76, 172, 60, color, 16) + [-52, 0, 52].map(a => slab(a - 26, -72, 52, 40, paler(color, .08), 10)).join("") + slab(-80, -40, 160, 20, paler(color, .16), 8) + scratch("M-27,-38 V-22 M27,-38 V-22", deeper(color, .2), 3) + slab(-82, -22, 164, 22, color, 6) + slab(-98, -56, 24, 56, deeper(color, .08), 11) + slab(74, -56, 24, 56, deeper(color, .08), 11) + slab(-88, -1, 10, 8, R.dark, 2) + slab(78, -1, 10, 8, R.dark, 2));
const hallDoor = beyond => wayOut("swing", doorFrame, frontDoor("#B98352"), { beyond });

/* ---------- Round 4: movie time ---------- */
const eveningHills = (x, y, w, h) => circle(x + w * .3, y + h * .5, 15, "#FFF0C0", FLAT) + wash(`M${x - 5},${y + h * .7} q${w * .3},-14 ${w * .6},-4 t${w * .6},-4 V${y + h + 5} H${x - 5}Z`, R.oak);
PAINTED.ranchlounge = () => room(R.wall) + fireplace(-150) + windowOn(10, -176, 78, 62, "#F2AE74", eveningHills(10, -176, 78, 62)) + lamp(134, -8) + floorboards() + hallDoor(warmRoom) + rug(120, 44, 190, R.red, "#E9C88C") + lamp(396, 0) + windowOn(440, -170, 70, 62, "#F2AE74", eveningHills(440, -170, 70, 62));

/* ---------- Round 5: the kitchen table ---------- */
const shelf = (x, y) => slab(x, y, 104, 9, R.wood, 2) + [[12, R.red], [36, R.teal], [60, R.cream], [84, "#E2A93F"]].map(([a, c], i) => i % 2 ? slab(x + a - 9, y - 24, 18, 24, c, 4) + slab(x + a - 11, y - 28, 22, 7, R.wood, 2) : cut(`M${x + a - 11},${y - 18} H${x + a + 11} L${x + a + 7},${y} H${x + a - 7}Z`, c) + scratch(`M${x + a + 11},${y - 14} q8,2 1,10`, c, 4)).join("");
PAINTED.ranchkitchen = () => room("#DCD9B4") + windowOn(-24, -178, 76, 66, "#E88F5F", eveningHills(-24, -178, 76, 66)) + cut("M-36,-190 H64 V-172 Q50,-158 39,-172 Q27,-158 14,-172 Q2,-158 -11,-172 Q-24,-158 -36,-172Z", R.red) + shelf(-150, -124) + shelf(392, -124) + slab(-420, -62, 330, 64, R.cream, 3) + slab(-426, -72, 342, 13, R.wood, 3) + rows(4, 78, x => circle(x, -34, 4, "#E2A93F", rim("#E2A93F")), -380) + floorboards() + hallDoor(box(-40, -120, 80, 130, "#C99A6C", 0, FLAT) + box(-40, -26, 80, 40, R.plank, 0, FLAT) + glow(0, -70, 36, .5));

/* ---------- Round 6: the living room at night ---------- */
const stars5 = (x, y) => [[12, 14], [38, 9], [58, 24], [24, 34]].map(([a, b]) => star(x + a, y + b, 4.5, "#FFF0C0", FLAT)).join("");
PAINTED.ranchden = () => room("#DDB98A") + windowOn(170, -184, 78, 58, R.night, stars5(170, -184) + wash("M160,-134 q30,-12 60,-4 t40,-4 V-120 H160Z", "#2C3D4E")) + fireplace(-150) + lamp(118, -8) + floorboards() + rug(200, 40, 176, R.teal, R.cream) + fireplace(470);

/* ---------- Where the present is opened: the porch, with little lights ---------- */
const bulbs = y => scratch(`M-1500,${y} ` + rows(16, 110, () => `q55,40 110,0 `), R.dark, 2.5).replace(`M-1500,${y}`, `M-700,${y}`) + rows(16, 110, (x, i) => [28, 55, 82].map((a, k) => glow(x + a, y + (k === 1 ? 24 : 18), 13, .2) + circle(x + a, y + (k === 1 ? 25 : 19), 5, [R.amber, "#FFF0C0"][(i + k) % 2], rim("#D9A24A"))).join(""), -700);
PAINTED.ranchporch = () => sunset() + hills() + field() + oakTop(-60, -150, 1) + trunk(-52, 112) + oakTop(420, -156, 1) + trunk(414, 118) + fence(-560, 40, 2) + slab(-1500, 12, 3400, 14, R.wood, 0) + flat(24, R.plank) + scratch(rows(5, 30, y => `M-1500,${y} H1900 `, 52), deeper(R.plank, .12), 3) + rows(5, 290, x => slab(x, -330, 15, 346, R.wood, 0), -400) + bulbs(-250);

/* Only for this level's card */
PAINTED.ranchview = () => sunset() + hills() + field() + ranchhouse(206, -4, 1.02) + trunk(82, 116) + oakTop(88, -158, .94) + fence(-560, 11, 24) + fence(262, 16, 24) + blades([[120, 6, 1.1], [240, 8, 1]]);
}
