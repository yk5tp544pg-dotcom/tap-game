/* ============================================================
   THE OLD MANSION'S SCENERY. One mysterious and very silly night, in five
   painted scenes: the front of the house, a hall full of portraits, a parlor
   with a round table, a ballroom, and the garden wall under the moon.

   These work like the ones in harbor.js. Every scene but the last has a way out
   that opens onto the next one: the big front doors, then one on the right in each room.
   What is in the way is in mansionplay.js.
   Big, plain shapes and a lot of open space, on purpose. Dim, but never scary.
   0 is the ground, up is negative, and a phone shows about 0 to 360 across.
   ============================================================ */

const MANOR = { night: "#26364D", haze: "#4B6072", cloud: "#33475C", teal: "#4A716D", dim: "#24403F", navy: "#2C3A50", char: "#2B2729", moss: "#6F7A45", sage: "#8D977B", wine: "#6B2B39", ruby: "#8A3A46", gold: "#C7983F", glow: "#FFDC8E", moon: "#F6E3B4", cream: "#F6EBD0",
                stone: "#8A8784", slate: "#5F6467", path: "#5A5759", wood: "#7C4F45", bark: "#54383A", wax: "#F4EAD2" };

{                                         // everything in here is only for this file
const { heavens, puffy, archway } = SCENERY, M = MANOR;

/* ---------- The kit ---------- */
const dark = color => `stroke="${deeper(color, .56)}"`;                 // these have darker outlines than the other levels
const P = (d, color, more = "") => shape(d, color, dark(color) + " " + more);
const S = (x, y, w, h, color, round = 2) => box(x, y, w, h, color, round, dark(color));
const flat = (y, color) => box(-1500, y, 3400, 2000, color, 0, FLAT);
const glowing = (x, y, r, see = .16) => circle(x, y, r, M.glow, `${FLAT} opacity="${see}"`) + circle(x, y, r * .58, M.glow, `${FLAT} opacity="${see * 1.3}"`);
const bigMoon = (x, y, r = 32) => circle(x, y, r * 1.5, M.moon, `${FLAT} opacity=".14"`) + circle(x, y, r, M.moon, dark(M.gold)) + circle(x - r * .3, y - r * .2, r * .2, "#E9D29C", FLAT) + circle(x + r * .34, y + r * .3, r * .14, "#E9D29C", FLAT);
const nightSky = () => heavens(M.night, M.haze, -330, -70, 4) + puffy(-110, -214, .55, M.cloud, "#2C3F53", 3) + puffy(478, -232, .6, M.cloud, "#2C3F53", 6);
const bush = (x, y, r, color = M.moss) => P(`M${x - r * 1.7},${y} C${x - r * 2.1},${y - r} ${x - r * 1.1},${y - r * 1.5} ${x - r * .7},${y - r * 1.1} C${x - r * .5},${y - r * 2.1} ${x + r * .6},${y - r * 2} ${x + r * .6},${y - r * 1.2} C${x + r * 1.3},${y - r * 1.6} ${x + r * 2},${y - r * .8} ${x + r * 1.7},${y}Z`, color);
/* Far away treetops, all in one piece */
const treetops = (y, color = "#2F4552") => shape(`M-1500,${y + 60} V${y} ${rows(43, 1, i => `q${16 + i % 3 * 5},${-34 - i % 4 * 7} 40,${-6 + i % 2 * 12} t40,${i % 2 ? -6 : 6} `)} V${y + 60}Z`, color, FLAT);
const flame = `<g class="flicker">${shape("M0,1 C-8,-3 -7,-12 0,-22 C7,-12 8,-3 0,1Z", "#F0A33E", dark("#C9762B")) + shape("M0,0 C-4,-3 -3,-8 0,-12 C3,-8 4,-3 0,0Z", "#FFF0BF", FLAT)}</g>`;
const candle = (x, y, size = 1, tall = 26) => glowing(x, y - 12 * size, 30 * size) + set(x, y, size, S(-6, 0, 12, tall, M.wax, 2) + scratch(`M-3,3 v7 M3,3 v4`, "#D9C79E", 3) + scratch("M0,0 V-4", M.char, 2.5) + `<g transform="translate(0,-4)">${flame}</g>`);
const sconce = (x, y, size = 1) => candle(x, y, size, 22) + set(x, y, size, P("M-11,21 H11 L7,30 H-7Z", M.gold) + scratch("M0,31 V40 Q0,46 -6,45", deeper(M.gold, .5), 7) + scratch("M0,31 V40 Q0,46 -6,45", M.gold, 3.5));
/* A candle that nobody is holding up */
const floater = (x, y, size = 1, i = 0) => `<g transform="translate(${x},${y})"><g class="lift" style="animation-delay:-${i * 1.4}s">${candle(0, 0, size, 28)}</g></g>`;
const litWindow = (x, y, w, h, on = true) => (on ? glowing(x, y - h / 2, w * .95, .1) : "") + archway(x, y, w + 9, h + 7, M.sage, dark(M.sage)) + archway(x, y - 1, w, h, on ? M.glow : M.navy, dark(M.sage)) + scratch(`M${x},${y - 1} V${y - h} M${x - w / 2},${y - h * .52} H${x + w / 2}`, deeper(M.sage, .56), 2.6) + S(x - w / 2 - 7, y - 2, w + 14, 6, M.sage);
const spikes = (x0, x1, y, step = 12) => scratch(`M${x0},${y} H${x1}`, M.char, 3) + rows(Math.floor((x1 - x0) / step) + 1, step, x => scratch(`M${x},${y} V${y - 7}`, M.char, 2.6) + shape(`M${x},${y - 14} l3.4,6 l-3.4,3 l-3.4,-3Z`, M.char, FLAT), x0);

/* A way out. "beyond" is what can be seen through it. The leaves slide or swing out of the way.
   way: "swing" is one door, and "pair" is two */
const EXIT_X = 316, ARCH = "M-33,2 V-74 Q-33,-108 0,-108 Q33,-108 33,-74 V2Z";
const warmHall = box(-60, -140, 120, 150, "#3B2A2C", 0, FLAT) + shape("M4,-140 H60 V10 H-6Z", "#E3A860", FLAT) + shape("M22,-140 H60 V10 H16Z", "#F8D08A", FLAT);
const wayOut = (way, frame, leaf, { inside = ARCH, beyond = warmHall, x = EXIT_X, edge = M.char } = {}) => { const id = "manorexit" + ++clipCount; return `<g transform="translate(${x},0)">${frame}<clipPath id="${id}"><path d="${inside}"/></clipPath><g clip-path="url(#${id})">${beyond}
  <g class="exit" data-way="${way}">${way === "pair" ? `<g class="leaf" data-side="-1">${leaf(-1)}</g><g class="leaf" data-side="1">${leaf(1)}</g>` : `<g class="leaf" data-side="-1">${leaf(0)}</g>`}</g></g>${shape(inside, "none", `class="doorline" stroke="${edge}"`)}</g>`; };
/* Half of a pair of old doors, with panels */
const oldDoor = (side, wide, top, foot, knob) => { const a = side < 0 ? -wide : 0, y0 = top + 26, h = foot - y0; return box(a, top - 6, wide, foot - top + 12, M.wine, 0, FLAT) + S(a + wide * .22, y0 + h * .54, wide * .58, h * .36, M.ruby, 2) + P(`M${a + wide * .22},${y0 + h * .44} V${y0 + (side < 0 ? 4 : -12)} L${a + wide * .8},${y0 + (side < 0 ? -12 : 4)} V${y0 + h * .44}Z`, M.ruby) + scratch(`M${side < 0 ? -1 : 1},${top} V${foot}`, deeper(M.wine, .5), 3) + knob; };

/* ---------- Round 1: the front of the house ---------- */
/* The door knockers are two old friends. They are asleep until somebody has the right key */
const knocker = x => `<g transform="translate(${x},-62)"><g class="knocker">${circle(0, 13, 8, "none", `stroke="${deeper(M.gold, .56)}" stroke-width="7"`) + circle(0, 13, 8, "none", `stroke="${M.gold}" stroke-width="3.4"`) + circle(0, 0, 11, M.gold, dark(M.gold))}<g class="dozing">${scratch("M-6.5,-1 q2.5,3 5,0 M1.5,-1 q2.5,3 5,0", M.char, 2.4)}</g><g class="cheery" visibility="hidden">${circle(-4, -2, 2.2, M.char, FLAT) + circle(4, -2, 2.2, M.char, FLAT)}</g>${scratch("M-4,5 Q0,8 4,5", M.char, 2.2)}</g></g>`;
const lantern = (x, y, way) => { const arm = `M${x + way * 22},${y - 20} Q${x + way * 20},${y - 40} ${x + way * 6},${y - 40} Q${x},${y - 40} ${x},${y - 25}`; return glowing(x, y, 34, .2) + scratch(arm, deeper(M.gold, .56), 7) + scratch(arm, M.gold, 3) +
  set(x, y, 1, P("M-9,-14 H9 L12,12 H-12Z", M.glow) + `<g transform="translate(0,9) scale(.72)">${flame}</g>` + P("M-13,-13 L0,-25 L13,-13Z", M.gold) + S(-13, 11, 26, 6, M.gold)); };
const DOORSTEP = -13, FRONT = "M-40,-12 V-66 Q-40,-106 0,-106 Q40,-106 40,-66 V-12Z";
PAINTED.mansionfront = () => nightSky() + bigMoon(256, -232, 27) + treetops(-60) + flat(-3, "#4B5647") +
  P("M-1500,-18 Q-200,-40 -40,-24 T400,-26 Q800,-40 1900,-20 V20 H-1500Z", "#4E5C48") +
  `<g transform="translate(192,0)">` +
  /* the towers, the middle, and their steep old roofs */
  [-1, 1].map(k => S(k * 102 - 29, -156, 58, 46, M.teal, 0) + litWindow(k * 102, -118, 19, 28) + P(`M${k * 102 - 39},-156 Q${k * 102 - 26},-170 ${k * 102 - 23},-198 H${k * 102 + 23} Q${k * 102 + 26},-170 ${k * 102 + 39},-156Z`, M.navy) + S(k * 102 - 27, -203, 54, 7, M.sage) + spikes(k * 102 - 20, k * 102 + 20, -203, 20) + S(k * 102 - 40, -160, 80, 8, M.sage)).join("") +
  S(-46, -172, 92, 66, M.teal, 0) + P("M-58,-172 Q-40,-190 -36,-228 H36 Q40,-190 58,-172Z", M.navy) + S(-60, -177, 120, 9, M.sage) + S(-41, -234, 82, 8, M.sage) + spikes(-32, 32, -234, 32) + glowing(0, -203, 24, .1) + circle(0, -203, 16, M.sage, dark(M.sage)) + circle(0, -203, 11.5, M.glow, dark(M.sage)) + scratch("M0,-214 V-192 M-11,-203 H11", deeper(M.sage, .56), 2.6) +
  S(-152, -112, 304, 114, M.teal, 0) + S(-160, -118, 320, 10, M.sage) + spikes(-152, -104, -118, 16) + spikes(104, 152, -118, 16) + litWindow(-122, -36, 26, 50) + litWindow(122, -36, 26, 50) +
  /* the porch, and the doors */
  P("M-94,-112 L0,-164 L94,-112Z", M.sage) + P("M-70,-117 L0,-155 L70,-117Z", paler(M.sage, .12)) + [[0, -136], [0, -124], [-6, -130], [6, -130]].map(([x, y]) => circle(x, y, 5, M.sage, FLAT)).join("") + S(-97, -115, 194, 9, M.sage) +
  S(-96, -6, 192, 9, M.stone) + S(-86, -14, 172, 9, paler(M.stone, .1)) + [-1, 1].map(k => S(k * 62 - 8, -100, 16, 88, M.sage, 0) + S(k * 62 - 12, -108, 24, 9, M.sage) + S(k * 62 - 12, -22, 24, 9, M.sage)).join("") +
  wayOut("pair", P("M-47,-12 V-68 Q-47,-113 0,-113 Q47,-113 47,-68 V-12Z", M.sage), side => oldDoor(side, 40, -106, -12, knocker(side * 14)), { inside: FRONT, x: 0 }) + lantern(-92, -62, 1) + lantern(92, -62, -1) +
  bush(-150, 2, 19) + bush(154, 2, 20) + bush(-118, 4, 11, "#7E8850") + bush(122, 4, 11, "#7E8850") + "</g>" + bush(-60, 4, 24) + bush(420, 4, 26) +
  flat(2, M.path) + wash("M-1500,2 H1900 V11 H-1500Z", paler(M.path, .12)) + wash(rows(3, 34, (y, r) => rows(12, 104, (x, i) => (i * 5 + r * 3) % 4 === 1 ? `M${x + r * 41},${y} h34 q8,0 8,7 t-8,7 h-34 q-8,0 -8,-7 t8,-7Z ` : "", -420), 30), paler(M.path, .09));

/* ---------- Everybody who lives here ---------- */
/* A round, friendly ghost, 84 tall, floating over 0,0. eyes: "open" ones follow the player around, and "happy" ones are shut */
const EYES = { open: (r = 8) => [-10, 10].map(x => ellipse(x, -57, r * .82, r, "#FFFDF4", 'stroke-width="2.4"') + `<g class="gaze">${circle(x, -56, r * .46, INK, FLAT)}</g>`).join(""), happy: () => line("M-16,-55 Q-10,-65 -4,-55 M4,-55 Q10,-65 16,-55", INK, 3.4), dots: () => ellipse(-9, -56, 4.4, 6.4, INK, FLAT) + ellipse(9, -56, 4.4, 6.4, INK, FLAT) + circle(-7.6, -58, 1.7, WHITE, FLAT) + circle(10.4, -58, 1.7, WHITE, FLAT) };
const spook = (eyes = "dots", { mouth = "M-6,-42 Q0,-35 6,-42", color = M.cream, arms = true, more = "" } = {}) => (arms ? shape("M-24,-44 C-38,-48 -46,-40 -45,-32 C-42,-24 -32,-28 -25,-26Z M24,-44 C38,-52 48,-52 49,-43 C46,-32 32,-28 25,-26Z", color) : "") + shape("M-28,-4 C-30,-30 -34,-86 0,-86 C34,-86 30,-30 28,-4 Q21,-13 14,-3 Q7,6 0,-3 Q-7,-13 -14,-3 Q-21,6 -28,-4Z", color) + EYES[eyes]() + (mouth.includes("Z") ? shape(mouth, "#8A3A46", 'stroke-width="2.6"') : line(mouth, INK, 3)) + ellipse(-19, -45, 4.4, 2.8, "#E9A08C", `${FLAT} opacity=".75"`) + ellipse(19, -45, 4.4, 2.8, "#E9A08C", `${FLAT} opacity=".75"`) + more;
const tie = (y = -26, size = 1) => `<g transform="translate(0,${y}) scale(${size})">${shape("M-4,0 L-16,-8 V8Z M4,0 L16,-8 V8Z", M.wine) + circle(0, 0, 4.4, M.wine)}</g>`;
const highHat = shape("M-17,-78 L-20,-112 H20 L17,-78Z", M.char) + shape("M-18,-88 H18 L17,-79 H-17Z", M.wine) + shape("M-29,-80 Q0,-68 29,-80 Q28,-71 0,-69 Q-28,-71 -29,-80Z", M.char);
const gardenHat = shape("M-22,-80 C-22,-104 22,-104 22,-80Z", M.sage) + shape("M-40,-76 Q0,-96 40,-76 Q30,-66 0,-70 Q-30,-66 -40,-76Z", M.sage) + rows(5, 72, a => `<ellipse cy="-6" rx="4.6" ry="6" transform="translate(18,-90) rotate(${a})" fill="#F6EBD0"/>`) + circle(18, -90, 4, M.gold);
const laceTrim = rows(5, 10.5, x => circle(x, -24, 6.5, "#FFFDF4", 'stroke-width="2.2"'), -21);
Object.assign(SCENERY, { spook, tie, highHat, gardenHat, laceTrim });

/* Gold frames. Whoever is inside can lean out of it */
const ovalFrame = (x, y, size, back, who) => { const id = "oval" + ++clipCount; return `<g transform="translate(${x},${y}) scale(${size})"><g class="picture">${ellipse(0, 0, 40, 51, M.gold, dark(M.gold)) + P("M-12,-50 Q-14,-62 0,-66 Q14,-62 12,-50Z M-9,50 Q-8,60 0,62 Q8,60 9,50Z", M.gold) + circle(0, -56, 4, paler(M.gold, .4), FLAT) + ellipse(0, 0, 31, 42, back, dark(M.gold))}<clipPath id="${id}"><path d="M-31,0 A31,42 0 0 0 31,0 V-120 H-31Z"/></clipPath><g clip-path="url(#${id})"><g class="sitter">${inked(who, 3)}</g></g></g></g>`; };
const sitting = (art, y = 50, size = .8) => `<g transform="translate(0,${y}) scale(${size})">${art}</g>`;
const cat = shape("M-24,-4 C-30,-26 -22,-40 0,-40 C22,-40 30,-26 24,-4Z", M.char) + shape("M-22,-48 L-24,-76 L-8,-66 H8 L24,-76 L22,-48 C24,-28 -24,-28 -22,-48Z", M.char) + [-9, 9].map(x => ellipse(x, -52, 6.5, 7.5, "#E7D27A", 'stroke-width="2"') + `<g class="gaze">${ellipse(x, -52, 2.6, 4.6, INK, FLAT)}</g>`).join("") + shape("M-3,-43 h6 l-3,4Z", "#D98B82", FLAT) + line("M-12,-40 H-26 M-12,-37 L-25,-33 M12,-40 H26 M12,-37 L25,-33", M.cream, 1.8);

/* ---------- Round 2: the hall of portraits ---------- */
const wainscot = (x0, x1) => S(x0, -46, x1 - x0, 48, deeper(M.wine, .2), 0) + S(x0, -50, x1 - x0, 8, M.bark, 0) + rows(Math.floor((x1 - x0) / 62), 62, x => S(x, -35, 46, 25, M.wine, 2), x0 + 8) + S(x0, -6, x1 - x0, 9, M.bark, 0);
const floorboards = (y, color, lines = .16) => flat(y, color) + scratch(rows(23, 40, x => `M${180 + (x - 180) * .8},${y + 1} L${180 + (x - 180) * 6},${y + 1000} `, -260) + ` M-1500,${y + 30} H1900 M-1500,${y + 78} H1900 M-1500,${y + 140} H1900 M-1500,${y + 226} H1900 M-1500,${y + 340} H1900`, deeper(color, lines), 2.6) + scratch(`M-1500,${y} H1900`, deeper(color, .5), 3.4);
const hallWall = box(-1500, -2000, 3400, 2004, "#743341", 0, FLAT) + rows(40, 44, x => wash(`M${x},-2000 h16 V0 h-16Z`, "#6B2E3C"), -640);
PAINTED.portraithall = () => hallWall + wash("M-1500,-2000 H1900 V-292 H-1500Z", "#3F2A32") + S(-1500, -298, 3400, 12, M.bark, 0) + wainscot(-1500, 283) + wainscot(349, 1900) +
  ovalFrame(110, -150, .94, "#5E7C76", sitting(spook("open", { arms: false, more: tie(-24) }) + `<g class="hat">${highHat}</g>`, 50, .74)) +
  ovalFrame(262, -160, .8, "#5E7C76", sitting(spook("open", { arms: false, more: laceTrim }) + `<g class="hat">${gardenHat}</g>`, 46, .8)) +
  ovalFrame(24, -160, .7, "#7A6A4A", sitting(cat, 46, 1.06)) + ovalFrame(-78, -158, .84, "#5E7C76", sitting(spook("open", { arms: false, mouth: "M-9,-42 H9 Q8,-32 0,-32 Q-8,-32 -9,-42Z", more: `<g class="hat">${shape("M-7,-84 Q-12,-100 -24,-98 Q-20,-86 -7,-84Z M7,-84 Q12,-100 24,-98 Q20,-86 7,-84Z", M.wine) + circle(0, -86, 5, M.wine)}</g>` }), 48, .82)) + ovalFrame(424, -158, .84, "#7A6A4A", sitting(cat, 48, 1.1)) +
  sconce(64, -128, .8) + sconce(-24, -128, .8) +
  /* a piece of the wall that isn't what it looks like */
  wayOut("swing", "", () => box(-40, -120, 80, 130, "#743341", 0, FLAT) + wash("M-24,-120 h16 V0 h-16Z M20,-120 h16 V0 h-16Z", "#6B2E3C") + S(-44, -46, 88, 48, deeper(M.wine, .2), 0) + S(-44, -50, 88, 8, M.bark, 0) + S(-23, -35, 46, 25, M.wine, 2) + S(-44, -6, 88, 9, M.bark, 0) + `<g class="lever">${sconce(0, -88, .72)}</g>`, { edge: "#5C2632" }) +
  floorboards(3, M.wood);

/* ---------- Round 3: the parlor ---------- */
const drape = (x, way, color = "#3F6661") => `<g transform="translate(${x},0) scale(${way},1)">` + P("M-74,-2000 H118 C112,-250 72,-196 4,-172 C-10,-166 -48,-166 -56,-172 C-70,-230 -74,-400 -74,-2000Z", color) + scratch("M84,-420 C78,-262 44,-206 -6,-184 M40,-420 C36,-280 14,-214 -20,-190 M-6,-420 C-8,-290 -18,-230 -32,-190", deeper(color, .3), 3) + P("M-54,-170 H4 C20,-110 6,-60 18,6 H-72 C-58,-60 -70,-110 -54,-170Z", color) + scratch("M-6,-158 C2,-110 -8,-60 -2,2 M-22,-158 C-18,-100 -26,-60 -22,2 M-40,-158 C-44,-100 -40,-60 -46,2", deeper(color, .3), 3) + P("M-56,-178 H4 Q14,-170 4,-160 H-56 Q-64,-170 -56,-178Z", M.gold) + circle(4, -169, 8, M.gold, dark(M.gold)) + "</g>";
PAINTED.crystalparlor = () => box(-1500, -2000, 3400, 2004, M.dim, 0, FLAT) + ellipse(200, -120, 230, 150, "#2F5250", `${FLAT} opacity=".7"`) + S(-1500, -22, 3400, 26, M.bark, 0) + S(-1500, -28, 3400, 8, deeper(M.bark, .2), 0) +
  floater(70, -176, .95, 0) + floater(262, -180, .85, 1) + floater(146, -226, .75, 2.2) + floater(-120, -170, .9, 1.6) + floater(478, -176, .9, .6) +
  wayOut("swing", P("M-50,4 V-74 Q-50,-128 0,-128 Q50,-128 50,-74 V4Z", M.stone) + scratch("M-50,-40 H-34 M34,-40 H50 M-49,-84 L-33,-80 M49,-84 L33,-80 M-28,-117 L-20,-101 M28,-117 L20,-101", deeper(M.stone, .4), 3) + S(-54, -8, 21, 11, M.stone) + S(33, -8, 21, 11, M.stone) + circle(0, -122, 11, M.stone, dark(M.stone)),
    () => box(-40, -120, 80, 130, "#EFC877", 0, FLAT) + wash("M-40,-120 H-6 V10 H-40Z", "#FBE2A4") + scratch("M0,-112 V4 M-34,-52 H34 M-34,-22 H34 M-34,-78 Q0,-92 34,-78", M.char, 4) + circle(23, -40, 5.5, M.gold, `stroke="${M.char}"`)) +
  flat(3, "#50474C") + ellipse(200, 58, 250, 40, "#6B3440", FLAT) + ellipse(200, 58, 226, 32, "none", `stroke="${M.gold}" stroke-width="4" opacity=".6"`) + drape(0, 1) + drape(372, -1);

/* ---------- Round 4: the ballroom ---------- */
const tallWindow = (x, w = 58, h = 146) => archway(x, -24, w + 10, h + 8, M.char, FLAT) + archway(x, -26, w, h, "#3B5570", dark(M.navy)) + `<clipPath id="tallwin${x}"><path d="M${x - w / 2},-26 V${-26 - h} H${x + w / 2} V-26Z"/></clipPath><g clip-path="url(#tallwin${x})">${circle(x - 14, -36, 20, "#2E4450", FLAT) + circle(x + 12, -32, 18, "#2E4450", FLAT)}</g>` + scratch(`M${x},-26 V${-26 - h} M${x - w / 2},-64 H${x + w / 2} M${x - w / 2},-104 H${x + w / 2} M${x - w / 2},${-h + 2} Q${x - 6},${-h + 2} ${x},${-26 - h} Q${x + 6},${-h + 2} ${x + w / 2},${-h + 2}`, M.char, 3) + S(x - w / 2 - 9, -28, w + 18, 8, M.bark);
const column = x => S(x - 10, -2000, 20, 2002, M.sage, 0) + S(x - 16, -206, 32, 12, M.sage) + S(x - 13, -196, 26, 7, M.sage) + S(x - 16, -16, 32, 19, M.sage) + scratch(`M${x + 4},-186 V-22`, deeper(M.sage, .2), 4);
const chandelier = (x, y) => scratch(`M${x},-900 V${y - 42}`, M.char, 5) + glowing(x, y - 14, 84, .1) + set(x, y, 1, scratch("M0,-44 C-6,-24 -10,-12 -26,-4 M0,-44 C6,-24 10,-12 26,-4", deeper(M.gold, .56), 8) + scratch("M0,-44 C-6,-24 -10,-12 -26,-4 M0,-44 C6,-24 10,-12 26,-4", M.gold, 4) + P("M-54,-4 H54 Q50,12 24,13 Q12,20 0,20 Q-12,20 -24,13 Q-50,12 -54,-4Z", M.gold) + circle(0, 25, 6, M.gold, dark(M.gold)) + circle(0, -45, 7, M.gold, dark(M.gold)) + [-48, -24, 24, 48].map(a => set(a, -18, .74, S(-6, 0, 12, 20, M.wax, 2) + scratch("M0,0 V-3", M.char, 2.5) + `<g transform="translate(0,-3)">${flame}</g>`)).join(""));
/* The dancers. They never stop, and they are always a tiny bit early */
const dancer = (x, y, size, i, art) => `<g class="dancer" transform="translate(${x},${y}) scale(${size})" data-spot="${x},${y},${size}"><g class="waltzing" style="animation-delay:-${i * 1.3}s" opacity=".93">${inked(art, 3.2)}</g></g>`;
const pumps = [-1, 1].map(k => shape(`M${k * 12 - 9},4 q0,-9 9,-9 q10,1 13,9Z`, M.char, 'stroke-width="2.4"')).join("");
const nightOutside = box(-60, -140, 120, 150, "#33485E", 0, FLAT) + circle(14, -84, 13, M.moon, FLAT) + shape("M-60,10 V-24 Q-30,-40 0,-26 T60,-24 V10Z", "#4E5C48", FLAT) + shape("M-22,10 V-16 Q-22,-30 -10,-30 Q2,-30 2,-16 V10Z", M.stone, FLAT);
PAINTED.ghostball = () => box(-1500, -2000, 3400, 2004, "#4A3D45", 0, FLAT) + wash("M-1500,-2000 H1900 V-262 H-1500Z", "#3C3239") + [-150, -72, 52, 126, 200, 452].map(x => tallWindow(x, 54)).join("") + S(-1500, -14, 3400, 18, M.bark, 0) + [-10, 392].map(column).join("") +
  chandelier(126, -170) +
  wayOut("pair", P("M-46,4 V-74 Q-46,-122 0,-122 Q46,-122 46,-74 V4Z", M.gold) + circle(0, -122, 11, M.gold, dark(M.gold)) + P("M-12,-120 q-20,-10 -28,6 q12,2 14,10Z M12,-120 q20,-10 28,6 q-12,2 -14,10Z", M.gold), side => oldDoor(side, 33, -108, 2, circle(side * 8, -48, 4.6, M.gold, dark(M.gold))), { beyond: nightOutside }) +
  floorboards(3, "#83584A", .13) + dancer(48, -112, .68, 0, pumps + spook("happy", { mouth: "M-8,-43 H8 Q7,-33 0,-33 Q-7,-33 -8,-43Z", more: tie(-25, .9) })) + dancer(246, -124, .66, 1, pumps + spook("happy", { more: laceTrim }) + gardenHat);

/* ---------- Round 5: the garden wall ---------- */
const headstone = (x, y, size, color = M.stone, more = "") => set(x, y, size, P("M-24,2 V-36 Q-24,-60 0,-60 Q24,-60 24,-36 V2Z", color) + scratch("M-15,-2 V-34 Q-15,-49 0,-49 Q15,-49 15,-34", deeper(color, .25), 3.4) + S(-30, -5, 60, 9, color) + more);
const bigTree = x => set(x, 0, 1, P("M-34,4 C-16,-30 -22,-90 -44,-130 L-28,-142 C-20,-126 -10,-112 -4,-110 C2,-130 2,-160 -8,-190 L14,-190 C20,-160 20,-134 24,-118 C36,-130 50,-150 58,-170 L74,-160 C62,-120 34,-96 26,-60 C24,-34 30,-14 40,4Z", M.bark) + scratch("M2,-20 C6,-40 4,-60 -2,-76 M12,-60 q6,-12 4,-24", deeper(M.bark, .3), 3.4) +
  P("M-190,-170 C-220,-210 -170,-250 -140,-236 C-130,-276 -60,-286 -40,-256 C-10,-290 60,-286 70,-252 C110,-268 150,-232 130,-204 C150,-180 120,-154 96,-164 C80,-140 40,-142 30,-160 C10,-142 -30,-142 -44,-162 C-60,-140 -110,-138 -124,-160 C-144,-144 -180,-148 -190,-170Z", "#3E605A") + scratch("M-90,-210 q14,-16 32,-6 M10,-220 q16,-14 32,-2 M70,-196 q12,-10 24,-2", deeper("#3E605A", .26), 3.4));
PAINTED.moonyard = () => nightSky() + bigMoon(330, -178, 30) + treetops(-54) + S(-1500, -64, 3400, 68, M.slate, 0) + scratch(rows(24, 78, (x, i) => `M${x},-42 V-20 M${x + 39},-20 V0 M${x + 20},-60 V-42 `, -560) + " M-1500,-42 H1900 M-1500,-20 H1900", deeper(M.slate, .22), 2.6) + S(-1500, -72, 3400, 11, paler(M.slate, .1), 2) +
  bigTree(8) + bush(-96, 4, 20) + flat(2, "#4F5848") + wash("M-1500,2 H1900 V11 H-1500Z", "#646E54") + headstone(330, 4, .92) + headstone(-46, 10, 1.05, "#97918B") + headstone(404, 8, .8, "#97918B") + bush(362, 8, 13) + bush(60, 6, 9, "#7E8850") + bush(-10, 88, 12) + bush(330, 112, 13, "#7E8850");
Object.assign(SCENERY, { manorFloor: DOORSTEP });
}
