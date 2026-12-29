/* ============================================================
   THE PIRATES' SCENERY. One night by the sea, in five painted scenes:
   a cave of treasure, two ships at play, a town, a market, and an old jail.
   The water goes through all of them, and so do the doors: every scene but
   the last has an "exit" on the right that opens onto the next one (pirateplay.js).

   PAINTED holds the scenes. A place in theme.js uses one with paint: "its name".
   Everything here is big, plain, and a little faded on purpose, with only a few
   things in each scene. What is in the way has to be the first thing anybody sees.
   0 is the ground, up is negative, and a phone shows about 0 to 360 across.
   ============================================================ */

const HARBOR = { navy: "#1F3450", dusk: "#35566B", sea: "#3E7478", deep: "#2C5A63", foam: "#9CC7BE", gold: "#D9A441", glow: "#FFD98A", wood: "#80603F", plank: "#9A7750", dark: "#4B3728", stone: "#8A8577", sand: "#CDB083", cream: "#F2E2BC", red: "#B5533F" };

{                                         // everything in here is only for this file
const { heavens, puffy, veil, wide } = SCENERY, H = HARBOR;

/* ---------- The kit ---------- */
const sea = (y, color = H.sea, light = H.foam, lines = 3) => box(-1500, y, 3400, 2000, color, 0, FLAT) + rows(lines, 26, (b, r) => `<g class="drift" style="animation-delay:-${r * 3}s">${scratch(rows(11, 150, (x, i) => `M${x + r * 62},${b} q11,-7 22,0 t22,0 `, -560), light, 3.5).replace("<path", '<path opacity=".55"')}</g>`, y + 18);
const lamplight = (x, y, size = 1) => circle(x, y, 46 * size, H.glow, `${FLAT} opacity=".16"`) + circle(x, y, 26 * size, H.glow, `${FLAT} opacity=".22"`);
const lamp = (x, y, size = 1) => lamplight(x, y, size) + set(x, y, size, scratch("M0,-17 V-26", H.dark, 4) + slab(-11, -13, 22, 26, H.glow, 5, 'stroke-width="3"') + cut("M-13,-12 L0,-22 L13,-12Z M-12,12 H12 V18 H-12Z", H.dark));
const moon = (x, y) => circle(x, y, 38, H.cream, `${FLAT} opacity=".2"`) + circle(x, y, 25, H.cream, rim(H.gold));
const cobbles = color => box(-1500, 0, 3400, 92, color, 0, FLAT) + wash(rows(3, 28, (y, r) => rows(12, 96, (x, i) => (i * 5 + r * 3) % 4 === 3 ? "" : `M${x + r * 37},${y} q0,-9 14,-9 h22 q14,0 14,9 q0,10 -14,10 h-22 q-14,0 -14,-10Z `, -420), 18), paler(color, .13), .8);
/* The edge of the quay, and the water below it */
const quay = color => cobbles(color) + slab(-1500, 88, 3400, 15, deeper(color, .16), 0) + sea(104);

/* A way through. The inside is a dark passage with a little warm light at the end, and the leaves slide or swing out of the way.
   way: "swing" is one door, "pair" is two, and "lift" goes up */
const EXIT_X = 316, INSIDE = "M-33,2 V-74 Q-33,-108 0,-108 Q33,-108 33,-74 V2Z";
const exit = (way, frame, leaf, { inside = INSIDE } = {}) => `<g transform="translate(${EXIT_X},0)">${frame}<clipPath id="exitway"><path d="${inside}"/></clipPath>${wash(inside, "#101C2B")}<g clip-path="url(#exitway)">${circle(0, -34, 44, H.glow, `${FLAT} opacity=".16"`) + circle(0, -26, 24, H.glow, `${FLAT} opacity=".3"`)}
  <g class="exit" data-way="${way}">${way === "pair" ? `<g class="leaf" data-side="-1">${leaf(-1)}</g><g class="leaf" data-side="1">${leaf(1)}</g>` : `<g class="leaf" data-side="-1">${leaf(0)}</g>`}</g></g>${shape(inside, "none", rim(H.dark))}</g>`;
const planks = (color, x0, x1, step = 16) => box(x0, -112, x1 - x0, 116, color, 0, FLAT) + scratch(rows(Math.floor((x1 - x0) / step), step, x => `M${x},-112 V4 `, x0 + step), deeper(color, .22), 2.5) + slab(x0 - 4, -86, x1 - x0 + 8, 10, H.dark, 0) + slab(x0 - 4, -26, x1 - x0 + 8, 10, H.dark, 0);

/* ---------- Round 1: the cave of old bones ---------- */
PAINTED.bonecave = () => box(-1500, -2000, 3400, 4100, "#2F5F66", 0, FLAT) + ellipse(150, -90, 330, 150, "#4B8A86", `${FLAT} opacity=".55"`) +
  /* moonlight comes in over the water, at the back */
  wash("M-70,0 V-96 Q-60,-168 30,-172 Q112,-168 118,-96 V0Z", "#8FC4B8", .5) + box(-1500, -38, 3400, 60, H.sea, 0, FLAT) + scratch("M-40,-24 q10,-6 20,0 t20,0 M34,-14 q10,-6 20,0 t20,0 M84,-28 q10,-6 20,0 t20,0", "#CFE8DC", 3.5) +
  cut("M-1500,-2000 H1900 V-150 L700,-150 L640,-190 L560,-148 L470,-206 L402,-150 L400,0 H250 V-168 L214,-216 L176,-184 L140,-236 L92,-196 L48,-232 L4,-188 L-52,-222 L-110,-150 L-180,-196 L-260,-130 V0 H-1500Z", "#24474F") +
  cut("M-1500,-2000 H1900 V-250 L520,-250 L460,-292 L392,-240 L340,-288 L280,-250 L226,-296 L160,-262 L104,-300 L40,-256 L-20,-296 L-90,-244 L-170,-290 L-1500,-250Z", "#1B373F") +
  /* a stone door in the rock */
  exit("lift", cut("M-52,4 V-84 L-40,-118 L-10,-134 L26,-128 L48,-104 L54,4Z", "#3A6468"), () => box(-40, -114, 80, 120, "#7C8A7E", 0, FLAT) + wash("M-40,-114 H-12 V6 H-40Z", "#98A595", .5) + set(0, -58, 1, circle(0, -6, 15, H.cream, rim(H.stone)) + slab(-8, 4, 16, 11, H.cream, 3) + circle(-5, -7, 3.6, H.dark, FLAT) + circle(6, -7, 3.6, H.dark, FLAT))) +
  box(-1500, 0, 3400, 2000, "#5E7A70", 0, FLAT) + wash("M-1500,0 H1900 V9 H-1500Z", "#7E9A8A") + sea(98, H.deep, H.foam, 2) + wash("M-1500,92 Q-200,82 60,96 T480,90 T1900,94 V104 H-1500Z", "#4C665E") +
  cut("M-20,30 q4,-24 28,-20 q24,2 26,20Z M330,40 q4,-20 26,-18 q22,2 24,18Z", "#4C665E");

/* ---------- Round 2: two ships at play ---------- */
/* A ship far away. "way" turns it around. The puffs come out of its side now and then */
const ship = (x, y, size, way, hull, sail, flag) => `<g transform="translate(${x},${y}) scale(${size})"><g class="bobbing" style="animation-delay:-${(x % 3).toFixed(1)}s"><g transform="scale(${way},1)">${scratch("M-26,-20 V-150 M34,-20 V-128", H.dark, 7)}${cut("M-62,-132 H8 Q18,-92 6,-54 H-62 Q-48,-92 -62,-132Z", sail)}${cut("M6,-114 H60 Q68,-84 58,-50 H8 Q18,-84 6,-114Z", sail)}${cut("M-26,-152 L-62,-164 L-26,-176Z", flag)}
  ${cut("M-92,-44 H-56 V-24 H52 V-36 L104,-46 Q92,0 62,18 H-66 Q-92,-4 -92,-44Z", hull)}${scratch("M-86,-14 H88", H.gold, 5)}${[-46, -14, 18, 48].map(a => circle(a, 0, 6, H.dark, FLAT)).join("")}</g></g></g>`;
const smoke = (x, y, size, wait) => set(x, y, size, `<g class="cannonpuff" style="animation-delay:${wait}s">${circle(0, 0, 15, "#D8E0DC", FLAT) + circle(17, -7, 18, "#E6ECE8", FLAT) + circle(36, 2, 12, "#D8E0DC", FLAT)}</g>`);
const plop = (x, y, wait) => `<g transform="translate(${x},${y})"><g class="faraway-splash" style="animation-delay:${wait}s">${shape("M-14,4 Q-16,-22 -22,-28 Q-8,-24 -5,-8 Q-3,-30 2,-42 Q6,-26 5,-8 Q10,-22 22,-26 Q15,-14 14,4Z", "#CFE8DC", FLAT)}</g></g>`;
const deck = (x0, x1, edge) => slab(x0, -3, x1 - x0, 15, H.plank, 2) + cut(edge > 0 ? `M${x0},12 H${x1 - 3} Q${x1 - 6},62 ${x1 - 34},112 H${x0}Z` : `M${x1},12 H${x0 + 3} Q${x0 + 6},62 ${x0 + 34},112 H${x1}Z`, H.wood) + scratch(edge > 0 ? `M${x0},44 H${x1 - 7}` : `M${x1},44 H${x0 + 7}`, H.gold, 6) + scratch(edge > 0 ? `M${x0},78 H${x1 - 18}` : `M${x1},78 H${x0 + 18}`, deeper(H.wood, .24), 4);
PAINTED.seabattle = () => heavens("#22405C", "#C99A78", -330, -60, 6) + moon(192, -268) + puffy(40, -246, .6, "#6C8494", "#5B7384", 2) +
  sea(-74, "#4A7F86", H.foam, 2) + ship(66, -74, .74, 1, "#6B4A3A", "#E9DCBC", H.red) + ship(250, -82, .62, -1, "#3F5468", "#DCC9A2", H.gold) + smoke(134, -96, .6, 0) + smoke(172, -104, .5, -3.6) + plop(158, -66, -1.7) + veil("#5F7F8C", .16) +
  sea(-16, H.sea, H.foam, 6) +
  /* the wall of the big ship, with its hatch */
  cut("M262,0 V-176 H1900 V0Z", H.wood) + scratch("M262,-140 H1900 M262,-100 H1900 M262,-60 H1900", deeper(H.wood, .16), 3) + slab(254, -190, 1650, 18, H.plank, 3) + lamp(268, -122, .8) +
  exit("pair", slab(-41, -118, 82, 122, H.dark, 6), side => planks(H.plank, side < 0 ? -40 : 0, side < 0 ? 0 : 40, 13) + circle(side * 8, -52, 4.5, H.gold), { inside: "M-33,2 V-108 H33 V2Z" }) +
  deck(-1500, 142, 1) + deck(242, 1900, -1) + sea(110, H.deep, H.foam, 2);

/* ---------- Round 3: the old town by the water ---------- */
const window2 = (x, y, lit = true) => slab(x - 15, y - 21, 30, 42, lit ? H.glow : "#5B7384", 3) + scratch(`M${x},${y - 21} V${y + 21} M${x - 15},${y} H${x + 15}`, H.dark, 3) + slab(x - 20, y + 20, 40, 7, H.plank, 2);
const house = (x, w, h, wall, roof, more = "") => slab(x, -h, w, h + 2, wall, 0) + scratch(rows(Math.floor(h / 34) - 1, 34, y => `M${x},${y} H${x + w} `, -h + 34), deeper(wall, .1), 2.5) + cut(`M${x - 14},${-h + 4} L${x + 12},${-h - 50} H${x + w - 12} L${x + w + 14},${-h + 4}Z`, roof) + more;
const evening = () => heavens("#2B4A66", "#E0AC82", -330, -60, 6);
const farmast = x => scratch(`M${x},-70 V-186 M${x - 24},-156 H${x + 24}`, "#5F6F78", 5) + cut(`M${x - 22},-152 H${x + 22} Q${x + 14},-122 ${x + 22},-100 H${x - 22} Q${x - 14},-122 ${x - 22},-152Z`, "#B9A78C") + cut(`M${x - 48},-78 H${x + 48} L${x + 34},-52 H${x - 34}Z`, "#5F6F78");
PAINTED.harbortown = () => evening() + moon(196, -262) + sea(-62, "#5A8C8C", H.foam, 2) + farmast(178) + veil("#E8C9A0", .14) +
  house(-46, 128, 176, "#A98F72", "#5E4A44", window2(-10, -110) + window2(46, -110)) + house(-230, 160, 150, "#7F9490", "#6B4A44", window2(-150, -90)) + house(440, 170, 188, "#A98F72", "#5E4A44", window2(500, -120)) +
  house(270, 156, 196, "#8FA09A", "#7A4B40", window2(300, -158) + window2(350, -158, false)) + lamp(276, -96, .8) +
  exit("swing", slab(-42, -84, 84, 88, H.plank, 0) + cut("M-42,-74 Q-42,-118 0,-118 Q42,-118 42,-74Z", H.plank), () => planks("#4F7F80", -40, 40) + circle(22, -54, 5, H.gold)) + quay("#8D8272");

/* ---------- Round 4: the market ---------- */
const awning = (x, y, w, color) => { const n = 5, s = w / n; return rows(n, s, (a, i) => cut(`M${a},${y} H${a + s} V${y + 26} Q${a + s / 2},${y + 42} ${a},${y + 26}Z`, i % 2 ? H.cream : color), x); };
PAINTED.chickenmarket = () => heavens("#233E5A", "#B98A78", -330, -60, 6) + sea(-62, "#4A7A80", H.foam, 2) + farmast(24) + veil("#D8B590", .12) +
  /* the auction stage */
  slab(84, -196, 9, 196, H.dark, 0) + slab(232, -196, 9, 196, H.dark, 0) + box(92, -180, 142, 134, "#33506A", 0, FLAT) + awning(76, -206, 172, "#A6533F") + slab(82, -52, 160, 54, H.wood, 3) + scratch("M82,-34 H242 M82,-16 H242", deeper(H.wood, .2), 3) +
  house(268, 160, 188, "#A98F72", "#5E4A44", window2(300, -154) + window2(350, -154)) + house(-250, 160, 160, "#7F9490", "#6B4A44", window2(-170, -100)) + house(470, 160, 160, "#7F9490", "#6B4A44", window2(540, -100)) + lamp(276, -100, .8) +
  exit("pair", slab(-42, -84, 84, 88, H.stone, 0) + cut("M-42,-74 Q-42,-118 0,-118 Q42,-118 42,-74Z", H.stone), side => planks("#A6533F", side < 0 ? -40 : 0, side < 0 ? 0 : 40, 13) + circle(side * 8, -50, 4.5, H.gold)) + quay("#8D8272");

/* ---------- Round 5: the old jail ---------- */
PAINTED.oldjail = () => stones(-520, 900, -420, 0, "#77756B", 92, 52) + box(-1500, -2000, 3400, 1585, "#5E5D57", 0, FLAT) +
  /* a wide window over the water */
  cut("M-14,-74 V-150 Q-14,-196 44,-196 Q102,-196 102,-150 V-74Z", "#5E5D57") + `<clipPath id="jailview"><path d="M-2,-80 V-148 Q-2,-184 44,-184 Q90,-184 90,-148 V-80Z"/></clipPath><g clip-path="url(#jailview)">${box(-10, -200, 110, 130, "#35566B", 0, FLAT)}${circle(62, -158, 13, H.cream, FLAT)}${sea(-116, H.sea, H.foam, 2)}</g>` + slab(-22, -80, 132, 12, "#96938A", 3) + lamp(140, -160, .9) + lamp(-90, -150) + lamp(470, -150) +
  box(-1500, 0, 3400, 2000, "#6A675D", 0, FLAT) + wash("M-1500,0 H1900 V8 H-1500Z", "#8D8A7E") + scratch("M-1500,42 H1900 M-300,0 L-340,42 M-120,0 L-140,42 M60,0 L50,42 M240,0 L250,42 M420,0 L440,42", deeper("#6A675D", .18), 3) + slab(-1500, 88, 3400, 14, "#5A584F", 0) + sea(102, H.deep, H.foam, 2);
}
