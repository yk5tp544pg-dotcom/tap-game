/* ============================================================
   THE BAY'S SCENERY. One sunny day out across the water, in six painted scenes:
   a ferry dock, a little golf course, a road over the harbor, the inside of a
   submarine, an old movie palace, and a ballroom for roller skating.
   There are two more for the rides in between: the crossing, and the way down the hill.

   These work like the ones in harbor.js. Every scene but the last has a way out on
   the right that opens onto the next one. What is in the way is in bayplay.js.
   Big, plain shapes and a lot of open space, on purpose.
   0 is the ground, up is negative, and a phone shows about 0 to 360 across.
   ============================================================ */

const BAY = { sky: "#A9D6E2", haze: "#F4E9D2", ocean: "#3F8CAE", deep: "#2F6F92", foam: "#BFE1E6", gold: "#D9B878", dry: "#C9A262", sage: "#9BAF7C", green: "#7C9A62", cream: "#F6EAD0", white: "#FBF6EA", clay: "#C8714F", stone: "#CFC0A3", navy: "#28506F", wine: "#7E2F3C", brass: "#D8A648", honey: "#D79A4E", teal: "#3E8C8A", amber: "#FFCB75", wood: "#8A5F3E", dark: "#3E3230" };

{                                         // everything in here is only for this file
const { heavens, puffy, glint, archway } = SCENERY, B = BAY;

/* ---------- The kit ---------- */
const flat = (y, color) => box(-1500, y, 3400, 2000, color, 0, FLAT);
const ripples = (y, count, color = B.foam) => rows(count, 27, (b, r) => `<g class="drift" style="animation-delay:-${r * 3}s" opacity=".6">${scratch(rows(9, 190, (x, i) => `M${x + r * 74},${b} q11,-6 22,0 t22,0 `, -560), color, 3.5)}</g>`, y);
const daylight = () => heavens(B.sky, B.haze, -330, -110, 4) + puffy(70, -262, .42, "#FFFFFF", "#DDEFF2", 2) + puffy(470, -230, .5, "#FFFFFF", "#DDEFF2", 6) + puffy(-190, -220, .5, "#FFFFFF", "#DDEFF2", 4);
/* Dry golden hills with a few round bushes */
const bushes = (list, color = B.green) => list.map(([x, y, r]) => cut(`M${x - r * 1.5},${y} C${x - r * 1.7},${y - r * 1.2} ${x - r * .3},${y - r * 1.7} ${x},${y - r * 1.2} C${x + r * .6},${y - r * 1.8} ${x + r * 1.8},${y - r} ${x + r * 1.5},${y}Z`, color)).join("");
/* Cream walls and clay roofs */
const cottage = (x, y, w, h, wall = B.cream) => slab(x, y - h, w, h + 3, wall, 0) + cut(`M${x - 5},${y - h + 2} L${x + 5},${y - h - 11} H${x + w - 5} L${x + w + 5},${y - h + 2}Z`, B.clay) + archway(x + w * .5, y - h * .28, 8, h * .45, B.navy);
/* The big round hall on the point: white arches, a clay roof, and a little lookout on top */
const roundhall = (x, y, size) => set(x, y, size, slab(-60, -36, 120, 40, B.white, 4) + rows(7, 16.6, a => archway(a, 2, 11, 27, "#7FA3B4"), -50) + slab(-64, -42, 128, 8, B.cream, 3) + slab(-50, -68, 100, 28, B.white, 2) + rows(6, 15, a => archway(a, -45, 7, 16, "#7FA3B4"), -37.5) +
  cut("M-58,-67 Q-40,-88 -16,-93 H16 Q40,-88 58,-67Z", B.clay) + scratch("M-38,-70 Q-30,-84 -13,-90 M0,-70 V-92 M38,-70 Q30,-84 13,-90", deeper(B.clay, .16), 2.5) + slab(-12, -106, 24, 15, B.white, 2) + cut("M-17,-104 Q0,-122 17,-104Z", B.clay) + scratch("M0,-114 V-127", B.dark, 3));
const sailboat = (x, y, size, sail = B.white, i = 0) => set(x, y, size, `<g class="bobbing" style="animation-delay:-${i}s">${scratch("M0,-4 V-50", B.wood, 3.5) + cut("M4,-48 L28,-10 H4Z", sail) + cut("M-4,-40 L-20,-10 H-4Z", B.clay) + cut("M-28,-6 H32 Q26,8 16,8 H-16 Q-26,6 -28,-6Z", B.white) + scratch("M-22,0 H26", B.navy, 3)}</g>`);
const gull = (x, y, size, i = 0) => set(x, y, size, `<g class="bobber" style="animation-delay:-${i}s">${scratch("M-18,-4 Q-9,-13 0,0 Q9,-13 18,-4", "#FFFFFF", 5)}</g>`);

/* A way out. "beyond" is what can be seen through it. The leaves slide or swing out of the way.
   way: "swing" is one door, and "pair" is two */
const EXIT_X = 316, ARCH = "M-33,2 V-74 Q-33,-108 0,-108 Q33,-108 33,-74 V2Z", SQUARE = "M-33,2 V-108 H33 V2Z";
const wayOut = (way, frame, leaf, { inside = ARCH, beyond = "", x = EXIT_X } = {}) => { const id = "bayexit" + ++clipCount; return `<g transform="translate(${x},0)">${frame}<clipPath id="${id}"><path d="${inside}"/></clipPath><g clip-path="url(#${id})">${box(-40, -120, 80, 130, B.deep, 0, FLAT)}${beyond}
  <g class="exit" data-way="${way}">${way === "pair" ? `<g class="leaf" data-side="-1">${leaf(-1)}</g><g class="leaf" data-side="1">${leaf(1)}</g>` : `<g class="leaf" data-side="-1">${leaf(0)}</g>`}</g></g>${shape(inside, "none", rim(B.dark, 0))}</g>`; };
const side$ = side => [side < 0 ? -40 : side ? 0 : -40, side ? 40 : 80];      // where a leaf begins, and how wide it is

/* ---------- The ferry ----------
   0,0 is the bottom of its door. It is 540 long, and points to the right */
const portholes = (y, from, count, step) => rows(count, step, x => box(x, y, 26, 21, "#5F9DB8", 6, rim("#5F9DB8")) + scratch(`M${x + 6},${y + 14} l7,-8`, "#D7EEF2", 3), from);
const FERRY = {
  behind: cut("M-104,-2 H444 Q414,50 366,78 H-84 Q-102,50 -104,-2Z", B.white) + cut("M-103,20 H432 Q424,34 414,45 H-98Z", B.navy) + wash("M-94,60 H392 L366,78 H-84Z", "#4E8FB0") +
    slab(-84, -92, 440, 92, B.white, 8) + slab(-84, -26, 452, 11, B.ocean, 0) + portholes(-76, 58, 7, 40) + slab(-96, -101, 466, 11, B.navy, 3) +
    slab(96, -152, 224, 52, B.white, 8) + portholes(-139, 120, 5, 38) + slab(86, -160, 246, 10, B.navy, 3) + slab(176, -198, 48, 40, B.ocean, 4) + slab(172, -204, 56, 11, B.navy, 3) + slab(180, -186, 40, 10, B.white, 0),
  /* the rail of the open deck, in front of whoever is standing there */
  rail: scratch("M-84,-128 H88 M-84,-112 H88", B.white, 5) + rows(6, 34, x => scratch(`M${x},-128 V-101`, B.white, 5), -82),
};
SCENERY.ferry = FERRY;

/* ---------- Round 1: the ferry dock ---------- */
PAINTED.ferrydock = () => daylight() + gull(58, -214, .7) + gull(98, -196, .5, 1) +
  cut("M-1500,-84 H-60 Q40,-104 130,-88 T330,-84 H1900 V0 H-1500Z", "#A9C3C4") + flat(-78, B.ocean) + ripples(-60, 3) + sailboat(46, -58, .8) +
  `<g transform="translate(${EXIT_X},-14)">${FERRY.behind}${FERRY.rail}</g><g transform="translate(0,-14)">` +
  wayOut("swing", slab(-41, -87, 82, 90, B.navy, 6), () => box(-40, -120, 80, 130, B.ocean, 0, FLAT) + circle(0, -52, 14, B.foam, rim(B.navy)) + slab(20, -30, 7, 16, B.brass), { inside: "M-33,2 V-80 H33 V2Z", beyond: box(-40, -120, 80, 130, "#F3D9A0", 0, FLAT) + slab(-34, -24, 40, 26, B.ocean, 5) }) + "</g>" +
  /* the ramp, and the edge of the dock */
  box(-1500, 0, 3400, 92, "#C9A67C", 0, FLAT) + scratch(rows(26, 74, x => `M${x},4 l-12,84 `, -560), deeper("#C9A67C", .13), 3) + cut("M254,14 L284,-13 H352 L372,14Z", "#9FB3B8") + scratch("M272,6 H362 M282,-3 H354", "#7C9299", 3) +
  slab(-1500, 86, 3400, 16, B.wood, 0) + flat(102, B.deep) + ripples(126, 5);

/* ---------- The crossing: from the dock to the island ---------- */
const village = (x, y) => set(x, y, 1, cottage(0, 0, 30, 24) + cottage(38, 3, 26, 34, B.white) + cottage(70, 0, 34, 22, "#EBCFA8") + cottage(20, -34, 28, 20, B.white) + cottage(58, -40, 26, 20));
PAINTED.crossing = () => daylight() + gull(96, -206, .8) + gull(134, -190, .55, 1) +
  cut("M150,-70 C190,-86 206,-140 252,-150 C300,-160 316,-196 372,-190 C470,-180 520,-128 1900,-120 V-60 H150Z", B.gold) + cut("M196,-68 C230,-84 262,-118 306,-116 C372,-112 420,-90 1900,-86 V-60 H196Z", B.sage) + bushes([[270, -122, 8], [322, -150, 9], [420, -128, 9]]) +
  flat(-70, B.ocean) + village(262, -66) + roundhall(206, -64, .5) + ripples(-48, 7) + slab(290, -58, 200, 8, B.wood, 0) + rows(5, 30, x => slab(x, -52, 6, 20, B.wood, 0), 298);

/* ---------- Round 2: a little golf course on the hill ---------- */
PAINTED.golfgarden = () => daylight() + cut("M-1500,-120 C-300,-150 -120,-206 20,-176 C130,-154 190,-214 300,-190 C420,-164 600,-120 1900,-140 V20 H-1500Z", B.gold) +
  cut("M-1500,-74 C-200,-96 -40,-122 70,-104 C180,-84 260,-124 380,-104 C520,-84 900,-90 1900,-80 V20 H-1500Z", B.sage) + bushes([[-30, -108, 11], [152, -98, 9], [214, -178, 9], [440, -100, 12], [-160, -100, 12]]) + cottage(74, -98, 40, 32) + cottage(24, -106, 32, 26, B.white) + cottage(-120, -96, 44, 34) +
  /* a low stone wall, with flowers on it */
  slab(-1500, -36, 3400, 38, B.stone, 0) + scratch(rows(24, 70, (x, i) => `M${x},-36 V-18 M${x + 34},-18 V0 `, -520) + " M-1500,-18 H1900", deeper(B.stone, .14), 2.5) + bushes([[-14, -34, 9], [118, -34, 9], [420, -34, 10]], "#5F9068") + [[-20, -44], [-8, -47], [112, -45], [124, -44], [414, -46], [428, -45]].map(([x, y]) => circle(x, y, 4.5, "#E46F8A", rim("#E46F8A"))).join("") +
  wayOut("pair", slab(-50, -92, 17, 96, B.cream, 0) + slab(33, -92, 17, 96, B.cream, 0) + cut("M-56,-88 Q-52,-134 0,-134 Q52,-134 56,-88 H33 Q30,-108 0,-108 Q-30,-108 -33,-88Z", B.cream) + cut("M-60,-104 Q-48,-146 0,-146 Q48,-146 60,-104 Q44,-132 0,-132 Q-44,-132 -60,-104Z", B.clay),
    side => { const [x, w] = side$(side); return box(x, -120, w, 130, B.teal, 0, FLAT) + scratch(rows(3, 12, a => `M${x + a},-120 V6 `, 8), deeper(B.teal, .2), 3) + circle(side * 7, -50, 4.5, B.brass, rim(B.brass)); }, { beyond: box(-40, -120, 80, 130, B.sky, 0, FLAT) + box(-40, -60, 80, 30, B.ocean, 0, FLAT) + box(-40, -30, 80, 40, B.gold, 0, FLAT) }) +
  /* the lane, with stones along both sides */
  flat(0, B.sage) + box(-1500, -4, 3400, 70, "#5FA36B", 0, FLAT) + wash("M-1500,14 H1900 V36 H-1500Z", "#6FB27A") + rows(70, 34, (x, i) => slab(x, -13 + i % 2, 31, 12, i % 3 ? B.stone : B.cream, 6) + slab(x + 9, 62 + i % 2, 31, 16, i % 3 ? B.cream : B.stone, 7), -860) + bushes([[40, 134, 12], [250, 150, 14]]);

/* ---------- Round 3: the road over the harbor ---------- */
const harborview = () => daylight() + flat(-128, B.ocean) + cut("M-1500,-128 V-150 C-300,-200 -80,-190 20,-160 C70,-146 96,-134 128,-126Z", B.gold) + cut("M-1500,-122 V-134 C-160,-160 -60,-146 50,-122Z", B.sage) + bushes([[-40, -146, 8], [24, -140, 7]]) + slab(168, -132, 146, 9, B.stone, 4) + roundhall(238, -130, .62) + ripples(-104, 3);
PAINTED.hillroad = () => harborview() + sailboat(120, -84, .62, B.white, 1) + sailboat(286, -88, .7, "#F2D9A0", 2) + sailboat(20, -76, .7, B.white, .5) + sailboat(420, -80, .8) +
  cut("M-1500,-50 C-200,-70 -60,-50 60,-42 C200,-34 300,-58 460,-50 C700,-40 1200,-60 1900,-50 V20 H-1500Z", B.gold) + bushes([[-70, -46, 11], [318, -44, 11], [22, -34, 9]]) +
  slab(-1500, -25, 3400, 8, B.white, 0) + rows(26, 62, x => slab(x, -30, 9, 34, B.white, 2), -520) +
  flat(0, "#8F9396") + wash("M-1500,0 H1900 V7 H-1500Z", "#B4B5B0") + scratch(rows(20, 86, x => `M${x},48 h40 `, -560), B.cream, 7) + cut("M-1500,92 H1900 V2000 H-1500Z", B.gold) + bushes([[60, 134, 13], [300, 142, 15]]);
/* Only for this level's card: the hall, up close */
PAINTED.bayview = () => daylight() + flat(-92, B.ocean) + cut("M-1500,-92 V-130 C-40,-190 60,-176 110,-150 C160,-128 196,-104 240,-90Z", B.gold) + bushes([[84, -140, 9]]) + slab(66, -98, 150, 10, B.stone, 4) + roundhall(136, -96, 1.05) + ripples(-66, 4) + sailboat(262, -52, 1.15, "#F2D9A0", 1);
/* The way down to the water. The road goes along the edge of the hill (ROAD in bayplay.js), and there is something round and yellow at the pier */
PAINTED.downhill = () => harborview() + sailboat(96, -92, .6, B.white, 1) + sailboat(300, -84, .6, "#F2D9A0", 2) + flat(-52, B.ocean) + ripples(-20, 5) +
  set(318, 22, .84, `<g class="bobbing">${slab(-16, -52, 34, 26, "#F0C050", 7) + scratch("M4,-52 V-68 H16", B.dark, 5) + cut("M-62,-6 C-62,-34 62,-34 74,-6 C62,20 -62,20 -62,-6Z", "#F0C050") + [-32, -4, 24].map(x => circle(x, -8, 9, "#7CC4D0", rim(B.dark))).join("")}</g>`) + wash("M-1500,30 H1900 V200 H-1500Z", B.ocean, .55) +
  cut("M-1500,-96 H-40 C60,-96 80,-20 190,2 L262,4 L262,20 L236,20 C220,90 120,120 90,2000 H-1500Z", B.gold) + scratch("M-1500,-88 H-40 C64,-88 84,-12 190,10 L262,12", deeper("#8F9396", .25), 25) + scratch("M-1500,-88 H-40 C64,-88 84,-12 190,10 L262,12", "#A3A6A6", 19) + bushes([[-20, -30, 13], [60, 60, 15], [-90, 60, 15], [130, 90, 12]]) + rows(2, 40, x => slab(x, 20, 8, 60, B.wood, 0), 206);

/* ---------- Round 4: inside the submarine ---------- */
const weed = (x, y, tall, i = 0) => `<g transform="translate(${x},${y})"><g class="swayer" style="animation-delay:-${i * .7}s">${scratch(`M0,0 Q-10,${-tall * .35} 2,${-tall * .6} T0,${-tall}`, "#4E8B5C", 5)}${rows(Math.floor(tall / 15), 15, (d, k) => ellipse(k % 2 ? 8 : -8, -d, 9, 4.5, "#6BA565", `${rim("#6BA565")} transform="rotate(${k % 2 ? -26 : 26} ${k % 2 ? 8 : -8} ${-d})"`), 10)}</g></g>`;
SCENERY.weed = weed;
const seaWindow = (x, y, w, h, more) => { const id = "bayglass" + ++clipCount; return slab(x - 9, y - 9, w + 18, h + 18, B.navy, 26) + `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="19"/></clipPath><g clip-path="url(#${id})">${box(x, y, w, h, "#49B0BE", 0, FLAT)}${wash(`M${x + w * .2},${y} h${w * .18} l${-w * .26},${h} h${-w * .2}Z M${x + w * .6},${y} h${w * .12} l${-w * .26},${h} h${-w * .12}Z`, "#FFFFFF", .14)}${wash(`M${x},${y + h - 13} q${w / 4},-12 ${w / 2},0 t${w / 2},0 V${y + h} H${x}Z`, "#D9C08C")}${more}</g>` + box(x, y, w, h, "none", 19, rim(B.navy, 0)); };
SCENERY.seaWindow = seaWindow;
const bolts = (y, from = -520) => rows(24, 58, x => circle(x, y, 3.6, "#2B5F86", FLAT), from);
PAINTED.submarine = () => flat(-2000, "#4C8DB5") + flat(-196, "#3F7EA8") + slab(-1500, -204, 3400, 14, "#2F678F", 0) + bolts(-197) + scratch("M-1500,-228 H1900", "#D8A648", 7) + scratch("M-1500,-228 H1900", "#F0C878", 2.5) +
  seaWindow(-6, -160, 98, 92, weed(16, -66, 74, 1) + weed(78, -66, 52, 2)) + seaWindow(-150, -160, 98, 92, weed(-120, -66, 70)) + seaWindow(392, -160, 98, 92, weed(440, -66, 70)) +
  slab(-1500, -28, 3400, 30, "#2F678F", 0) + bolts(-14, -500) +
  wayOut("swing", slab(-44, -119, 88, 123, "#2B5F86", 34) + rows(2, 74, x => rows(3, 34, y => circle(x, y, 3.4, B.brass, FLAT), -88), -37), () => box(-40, -120, 80, 130, "#E9B44C", 0, FLAT) + circle(0, -56, 19, "none", `stroke="${B.dark}" stroke-width="10"`) + circle(0, -56, 19, "none", `stroke="${B.clay}" stroke-width="5"`) + scratch("M-19,-56 H19 M0,-75 V-37", B.clay, 5), { beyond: box(-40, -120, 80, 130, B.sky, 0, FLAT) + box(-40, -34, 80, 44, B.gold, 0, FLAT) + circle(12, -84, 10, "#FBE3A0", FLAT) }) +
  flat(0, "#27577A") + wash("M-1500,0 H1900 V8 H-1500Z", "#5D9DC2") + scratch(rows(24, 64, x => `M${x},22 h30 M${x + 32},50 h30 M${x},78 h30 `, -560), "#336C94", 6) + slab(-1500, 100, 3400, 14, "#1F4967", 0);

/* ---------- Round 5: the old movie palace ---------- */
/* Steps and fans, in gold: the shapes that go with old movies */
const fan = (x, y, r, color = B.brass) => set(x, y, r / 40, cut("M-40,0 A40,40 0 0 1 40,0Z", B.teal) + scratch("M0,0 L-34,-14 M0,0 L-22,-31 M0,0 V-38 M0,0 L22,-31 M0,0 L34,-14", color, 3) + shape("M-13,0 A13,13 0 0 1 13,0Z", color, rim(color)));
const sconce = (x, y, size = 1) => circle(x, y - 6, 42 * size, B.amber, `${FLAT} class="glimmer" opacity=".2"`) + set(x, y, size, cut("M-12,-20 H12 L6,8 H-6Z", "#FFE2A6") + slab(-9, 6, 18, 6, B.brass, 1) + cut("M-5,12 H5 L0,23Z", B.brass) + scratch("M-4,-18 L-2,6 M4,-18 L2,6", B.brass, 2));
SCENERY.sconce = sconce;
const SCREEN = { x: 100, y: -190, w: 164, h: 100 };
SCENERY.screen = SCREEN;
const seat = (x, y, s) => set(x, y, s, cut("M-24,4 V-30 Q-24,-46 0,-46 Q24,-46 24,-30 V4Z", B.wine) + scratch("M-13,-4 V-30 M0,-4 V-34 M13,-4 V-30", deeper(B.wine, .25), 3) + slab(-28, -16, 8, 22, B.brass, 3) + slab(20, -16, 8, 22, B.brass, 3));
PAINTED.moviepalace = () => { const { x, y, w, h } = SCREEN, m = x + w / 2; return flat(-2000, "#5A2430") + flat(-262, "#6B2C38") + rows(9, 150, a => sconce(a, -86, .9), -512) + rows(9, 150, a => scratch(`M${a - 30},0 V-200 M${a + 30},0 V-200`, "#7E3A44", 7), -512) +
  /* the arch around the screen, in three steps */
  [[46, 44, "#8A5A36"], [32, 30, "#B98743"], [18, 16, "#E7C98F"]].map(([o, r, c]) => cut(`M${x - o},0 V${y - o * .3} Q${x - o},${y - o} ${m},${y - o * 1.15} Q${x + w + o},${y - o} ${x + w + o},${y - o * .3} V0Z`, c)).join("") + box(x - 6, y - 4, w + 12, -y + 4, "#3A1820", 0, FLAT) + fan(m, y - 10, 17) +
  slab(x - 4, y - 4, w + 8, h + 8, "#2A1418", 6) + box(x, y, w, h, "#EFE3C6", 4, FLAT) +
  [-1, 1].map(s => cut(`M${m + s * (w / 2 + 14)},${y - 6} H${m + s * (w / 2 - 5)} Q${m + s * (w / 2 + 6)},-120 ${m + s * (w / 2 - 1)},0 H${m + s * (w / 2 + 14)}Z`, B.wine)).join("") + slab(x - 12, -70, w + 24, 72, "#8A5A36", 0) + rows(5, 36, a => fan(a, -20, 13), x + 10) +
  wayOut("pair", slab(-46, -124, 92, 128, B.brass, 4) + slab(-40, -118, 80, 122, "#5A2430", 2) + fan(0, -124, 24), side => { const [a, b] = side$(side); return box(a, -120, b, 130, B.teal, 0, FLAT) + scratch(`M${side * 9},-98 H${side * 25} V-14 H${side * 9}Z M${side * 17},-98 V-14`, B.brass, 3) + slab(side * 5 - 2, -62, 4, 20, B.brass, 1); }, { inside: SQUARE, beyond: box(-40, -120, 80, 130, "#F6C878", 0, FLAT) + box(-40, -26, 80, 40, B.honey, 0, FLAT) + circle(0, -84, 22, "#FFE9B8", `${FLAT} opacity=".7"`) }) +
  flat(0, "#8E3442") + wash("M-1500,0 H1900 V7 H-1500Z", "#A9505A") + scratch(rows(16, 96, a => `M${a},34 l14,-10 l14,10 l-14,10Z `, -560), "#B5662F", 3) + rows(22, 58, a => seat(a, 104, 1.02), -600) + rows(22, 58, a => seat(a, 150, 1.16), -630) + flat(152, "#5A2430"); };

/* ---------- Round 6: the ballroom ---------- */
const tallWindow = x => archway(x, -34, 58, 150, B.brass) + archway(x, -38, 48, 140, "#2F5F86") + wash(`M${x - 24},-74 H${x + 24} V-38 H${x - 24}Z`, "#234C70") + scratch(`M${x + 4},-66 h10 M${x - 2},-58 h20`, B.cream, 2.5) + scratch(`M${x},-176 V-38 M${x - 24},-112 H${x + 24} M${x - 24},-74 H${x + 24}`, B.brass, 3.5);
const decoPanel = x => slab(x - 19, -190, 38, 156, B.teal, 2) + scratch(`M${x - 11},-182 V-42 M${x + 11},-182 V-42`, "#F0A050", 3.5) + cut(`M${x},-176 l13,16 l-13,16 l-13,-16Z`, "#F0A050") + sconce(x, -92, .78);
PAINTED.ballroom = () => flat(-2000, "#E9D3A8") + flat(-206, "#F3E3C0") + slab(-1500, -212, 3400, 9, B.brass, 0) + scratch(rows(30, 46, a => `M${a},-212 l12,-13 l12,13 `, -560), B.teal, 4) +
  rows(9, 164, a => tallWindow(a) , -582 + 14) + rows(9, 164, a => decoPanel(a), -500 + 14 + 0) + slab(-1500, -36, 3400, 38, "#A8683C", 0) + slab(-1500, -40, 3400, 8, B.brass, 0) +
  flat(0, B.honey) + scratch(rows(43, 1, i => { const a = -640 + i * 40; return `M${180 + (a - 180) * .72},0 L${180 + (a - 180) * 1.9},190 `; }), deeper(B.honey, .13), 2.5) + wash("M-1500,0 H1900 V7 H-1500Z", "#EDBB74") +
  [[-80, "#4FB0A8"], [84, "#F0934A"], [248, "#4FB0A8"], [412, "#F0934A"]].map(([a, c]) => ellipse(a, 50, 74, 20, c, `${FLAT} opacity=".26" class="glimmer"`)).join("") + wash("M-20,14 q50,-6 100,0 q-50,6 -100,0Z M170,92 q70,-8 140,0 q-70,8 -140,0Z", "#FBE0AE", .7) + glint(120, 60, 1.2, 1) + glint(300, 34, 1, 2);

/* ---------- Where the present is opened: the edge of the harbor ---------- */
PAINTED.seafront = () => harborview() + sailboat(80, -80, .8, B.white, 1) + sailboat(330, -84, .7, "#F2D9A0", 2) + slab(-1500, -24, 3400, 9, B.white, 0) + rows(26, 62, x => slab(x, -29, 9, 32, B.white, 2), -520) + flat(0, "#E3C79C") + wash("M-1500,0 H1900 V8 H-1500Z", "#F0DCB6") + scratch(rows(18, 90, x => `M${x},36 h44 M${x + 45},66 h44 `, -560), deeper("#E3C79C", .1), 4) + slab(-1500, 96, 3400, 14, B.clay, 0) + flat(110, "#F0DCB6");
}
