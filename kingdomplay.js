/* ============================================================
   PLAYING IN THE JUMP-AND-RUN KINGDOM. How the things in the way
   look there, the drawbridge that comes down, the big finish in the
   throne room, the golden star cookie, and the block with the prize.
   The backgrounds are in kingdom.js.

   PROPS only changes how something looks. What fixes it, and how, is
   the same as everywhere else, so each drawing keeps the class names
   its ending moves around ("kid", "pile", "dark", and so on).
   ============================================================ */

const PROPS = {};
const ENDINGS = {};                       // something extra after a puzzle: leave() is how they go on, treat() is after everyone has had a bite

{                                         // everything in here is only for this file
const K = KINGDOM, thin = 'stroke-width="2.5"';
const recolor = (name, swaps) => () => swaps.reduce((art, [from, to]) => art.replaceAll(from, to), OBSTACLES[name].art());

/* ---------- The treat, and what the prize comes in ---------- */
const cookieStar = (r, color, more = "") => { const at = (a, q) => `${(q * Math.cos(a)).toFixed(1)},${(q * Math.sin(a)).toFixed(1)}`; let d = ""; for (let i = 0; i < 5; i++) { const a = Math.PI * (i * .4 - .5); d += `${i ? "L" : "M"}${at(a - .16, r * .9)} Q${at(a, r * 1.08)} ${at(a + .16, r * .9)} L${at(a + Math.PI * .2, r * .58)} `; } return shape(d + "Z", color, more); };
SNACKS.starcookie = `<g transform="translate(0,-29)">${cookieStar(33, "#E5A63C")}${cookieStar(25, "#FFD75A", thin)}${line("M-9,-9 L-4,-13 M12,2 l4,5 M-12,6 l-3,5", "#FFF3C4", 4)}${[[-4, 5], [6, -5], [3, 10], [-9, -2]].map(([x, y], i) => circle(x, y, 2.6, [K.coral, K.teal, K.coral, K.plum][i], FLAT)).join("")}</g>`;
BITES.crunch.push("starcookie");
ITEMS.starblock = box(-44, -44, 88, 88, K.gold, 14) + box(-34, -34, 68, 68, K.bright, 9, thin) + star(0, 2, 27, K.coral) + star(0, 2, 13, K.cream, FLAT) + [[-38, -38], [38, -38], [-38, 38], [38, 38]].map(([x, y]) => circle(x, y, 3, INK, FLAT)).join("");

/* ---------- Puzzle 1: the star is as golden as everything else to collect ---------- */
PROPS.fallenstar = { art: recolor("fallenstar", [[BUTTER, "#FFD23B"], [ORANGE, "#F0902E"]]) };

/* ---------- Puzzle 2: a break in the path, and a wall of blocks ---------- */
PROPS.gap = { art: () => shape("M-54,-6 H54 L46,24 L54,56 L45,95 L52,135 V2000 H-52 V135 L-45,95 L-54,56 L-46,24Z", "#33255F", FLAT) + shape("M-50,60 Q-24,44 0,58 T50,56 L45,95 L52,135 V2000 H-52 V135 L-45,95Z", "#261A4C", FLAT) +
    [[-26, 92, K.pink], [4, 118, K.aqua], [29, 84, K.gold]].map(([x, y, c]) => `<g transform="translate(${x},${y}) scale(.6)" opacity=".85">${shape("M-8,24 L-5,-4 H5 L8,24Z", K.cream, FLAT)}${shape("M-24,-2 C-24,-24 24,-24 24,-2 Q0,8 -24,-2Z", c, thin)}</g>`).join("") +
    line("M-54,0 L-46,24 L-54,56 L-45,95 L-52,135 V2000 M54,0 L46,24 L54,56 L45,95 L52,135 V2000", INK, 5) +
    [-1, 1].map(s => `<g transform="scale(${s},1)">${shape("M70,-6 H56 Q45,-5 45,6 Q46,24 58,24 Q70,23 70,10Z", "#4FB38A")}</g>`).join("") };
const wallBlock = (x, y, color, inside) => box(x, y, 31, 34, color, 5) + line(`M${x + 6},${y + 6} H${x + 16}`, WHITE, 3) + `<g transform="translate(${x + 15.5},${y + 18})">${inside}</g>`;
const crownMark = shape("M-9,7 L-11,-6 L-5,0 L0,-9 L5,0 L11,-6 L9,7Z", K.bright, thin), swirlMark = line("M0,0 q0,-4 4,-4 q6,1 5,7 q-2,7 -9,7 q-10,-1 -9,-11 q2,-9 11,-9", K.cream, 3.4), brickMark = line("M-13,-7 H13 M-13,5 H13 M0,-16 V-7 M-6,-7 V5 M7,-7 V5 M0,5 V14", INK, 2.4);
PROPS.wall = { art: () => wallBlock(-46, -34, K.brick, brickMark) + wallBlock(-15, -34, K.gold, star(0, 0, 10, K.cream, thin)) + wallBlock(16, -34, K.brick, brickMark) + wallBlock(-46, -68, K.aqua, swirlMark) + wallBlock(-15, -68, K.coral, crownMark) + wallBlock(16, -68, K.aqua, swirlMark) };

/* ---------- Puzzle 3: a dark tunnel, and a ring of fire that needs cooling down ---------- */
const spark = (x, y, r = 5) => shape(`M${x},${y - r} L${x + r * .7},${y} L${x},${y + r} L${x - r * .7},${y}Z`, WHITE, FLAT);
const jewel = (x, y, s, color, turn = 0) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${s})">${shape("M-12,2 L-15,-34 L0,-56 L15,-34 L12,2Z", color)}${line("M0,-52 L-3,0", WHITE, 3)}</g>`;
const mouth = "M-62,0 V-62 A62,56 0 0 1 62,-62 V0Z";
PROPS.cave = { art: () => shape("M-84,0 V-62 A84,80 0 0 1 84,-62 V0Z", "#3E789B") + [...Array(9)].map((_, i) => { const a = Math.PI * i / 8; return line(`M${-62 * Math.cos(a)},${-62 - 56 * Math.sin(a)} L${-84 * Math.cos(a)},${-62 - 80 * Math.sin(a)}`, INK, 3.4); }).join("") + line("M-84,-30 H-62 M62,-30 H84", INK, 3.4) + box(-13, -147, 26, 28, K.gold, 5) + star(0, -132, 9, K.cream, thin) +
    shape(mouth, "#F7DE9A") + jewel(-40, 0, .7, K.pink, -8) + jewel(42, 0, .8, K.aqua, 8) + [[-20, -8], [0, -8], [20, -8], [-10, -26], [10, -26], [0, -44]].map(([x, y]) => shape(`M${x - 5},${y - 9} h10 l5,9 l-5,9 h-10 l-5,-9Z`, K.gold, thin)).join("") + line("M-30,-84 l5,-9 M30,-84 l-5,-9 M0,-88 v-10", K.gold, 5) +
    `<g class="dark">${shape(mouth, "#0D1E36")}<g class="peek">${[[-28, -70], [24, -52], [-6, -30]].map(([x, y]) => `<g>${[-8, 8].map(d => circle(x + d, y, 6, CREAM, FLAT) + circle(x + d - 2, y, 2.6, INK, FLAT)).join("")}</g>`).join("")}</g></g>` + jewel(-80, 2, .62, "#8C7BF0", -14) + jewel(80, 2, .56, K.pink, 14) };
const tongue = (a, s) => `<g transform="translate(0,-92) rotate(${a}) translate(0,-46)"><g class="flicker" style="animation-delay:-${a / 300}s">${shape("M-13,6 C-18,-12 -6,-18 -2,-36 C10,-22 18,-10 13,6Z", K.coral).replace("<path", `<path transform="scale(${s})"`)}${shape("M-7,6 C-9,-6 -2,-10 0,-20 C6,-10 9,-4 7,6Z", K.bright, FLAT)}</g></g>`;
PROPS.hoop = { art: () => `<g class="kid">${box(-34, -20, 68, 20, "#4C7C9C", 5)}${[-20, 0, 20].map(x => circle(x, -10, 4.5, K.gold, thin)).join("")}${line("M-15,-22 L15,-28 L-15,-33 L12,-38", INK, 10)}${line("M-15,-22 L15,-28 L-15,-33 L12,-38", "#D7E2E6", 5)}
      <g class="flames">${[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a, i) => tongue(a, i % 2 ? .85 : 1)).join("")}</g>
      <circle cx="0" cy="-92" r="43" fill="none" stroke="${INK}" stroke-width="18"/><circle cx="0" cy="-92" r="43" fill="none" stroke="${K.gold}" stroke-width="11"/>${[...Array(8)].map((_, i) => circle(43 * Math.cos(i * Math.PI / 4), -92 + 43 * Math.sin(i * Math.PI / 4), 3.6, K.coral, thin)).join("")}</g>` };

/* ---------- Puzzle 4: a heap of cloud, a shaggy cloud creature, and a peak ---------- */
const curl = (x, y, r, color) => line(`M${x},${y} m${r},0 a${r},${r} 0 1 1 ${-r},${-r} a${r * .55},${r * .55} 0 0 1 ${r * .3},${r}`, color, 3.6);
PROPS.snowdrift = { art: () => OBSTACLES.snowdrift.art().replace(/(<g class="pile">)[\s\S]*?(<\/g>\s*<g class="cap">)/, (_, open, close) => open + shape("M-78,2 C-96,-2 -92,-34 -66,-32 C-70,-60 -44,-72 -30,-62 C-24,-98 28,-104 36,-68 C60,-74 70,-48 60,-36 C92,-38 96,0 78,2Z", "#FFFFFF") + shape("M-76,2 C-60,-14 -38,0 -20,-8 C4,-18 26,-2 44,-8 C60,-14 76,-6 78,2Z", "#BFE3F2", FLAT) + curl(-40, -34, 13, "#8CC6E0") + curl(10, -64, 14, "#8CC6E0") + curl(44, -30, 11, "#8CC6E0") + close) };
PROPS.yeti = { art: () => `<g opacity=".95">${shape("M-72,8 C-88,4 -80,-14 -62,-12 C-50,-24 -24,-20 -14,-12 C4,-24 34,-22 44,-12 C66,-20 86,2 70,8Z", "#FFFFFF")}</g>` + recolor("yeti", [["#f4f7f5", "#FFFAFC"], ["#c4d6de", "#F2A9C4"], ["#9cc3d3", "#8FD0F2"], [CORAL, "#F8C52F"]])() };
PROPS.mountain = { art: () => shape("M-80,0 L-62,-34 H-44 L-26,-78 Q-20,-88 -13,-78 L-4,-60 L9,-92 Q18,-104 27,-92 L44,-50 H58 L80,0Z", "#E0703C") + shape("M-62,-34 H-44 L-38,-49 L-30,-34 L-20,-46 L-12,-32 L-2,-46 L8,-32 L20,-46 L32,-34 L44,-50 H58 L66,-32 L72,-18 L-71,-18Z", "#F2994A", FLAT) + shape("M-34,-58 L-26,-78 Q-20,-88 -13,-78 L-5,-62 L-13,-54 L-20,-62 L-27,-52Z M1,-73 L9,-92 Q18,-104 27,-92 L38,-65 L30,-57 L22,-66 L12,-56Z", K.cream) + line("M-54,-12 q7,-8 14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t14,0", "#A9481F", 4) + star(-20, -30, 7, K.bright, thin) + star(22, -36, 7, K.bright, thin) +
    shape("M-86,5 V-4 Q-86,-10 -78,-9 H78 Q86,-10 86,-4 V5 " + "a10.75,9 0 0 1 -21.5,0 ".repeat(8) + "Z", K.grass) };

/* ---------- Puzzle 5: a frosty guard at the gate, and a friend in a very cold block ---------- */
PROPS.snowman = { art: () => `
    <g class="puddle" transform="scale(0)">${shape("M-52,2 Q-54,-9 -34,-9 Q-20,-15 2,-11 Q26,-15 36,-8 Q56,-7 50,3 Q30,10 0,7 Q-36,10 -52,2Z", "#8FD8EE")}${line("M-26,-3 H-10 M12,-1 H24", WHITE, 3)}</g>
    <g class="snow">
      ${line("M44,0 V-112", INK, 9) + line("M44,0 V-112", K.gold, 4) + shape("M44,-138 L53,-112 L44,-104 L35,-112Z", K.aqua)}
      ${circle(0, -34, 37, WHITE)}${circle(0, -88, 27, WHITE)}${shape("M-30,-13 Q0,0 30,-13 Q22,4 0,3 Q-22,4 -30,-13Z", "#CDE9F4", FLAT)}
      ${shape("M-46,-60 H-8 V-34 Q-10,-14 -27,-8 Q-44,-14 -46,-34Z", K.coral)}${star(-27, -37, 11, K.bright, thin)}${circle(39, -52, 8, WHITE)}
      ${shape("M-25,-73 Q0,-58 25,-73 L27,-63 Q0,-47 -27,-63Z", K.teal)}
      ${circle(-10, -92, 3.8, INK, FLAT) + circle(8, -92, 3.8, INK, FLAT)}${shape("M-2,-88 L-25,-81 L-2,-78Z", K.gold)}${line("M2,-74 Q9,-72 13,-78", INK, 3)}
    </g>
    <g class="hat">${shape("M0,-132 C-6,-156 -34,-158 -38,-142 C-26,-146 -20,-134 -8,-126Z", K.coral)}${shape("M-29,-100 C-30,-138 30,-138 29,-100 L20,-104 H-20Z", K.teal)}${box(-31, -108, 62, 10, K.gold, 4)}${circle(0, -133, 5, K.gold)}</g>` };
PROPS.ice = {
  art: () => OBSTACLES.ice.art() + box(-62, -5, 124, 9, K.gold, 4),
  front: () => `<g class="block">${shape("M-56,0 V-104 L-38,-126 H40 L57,-104 V0Z", "#8FE3F7", 'fill-opacity=".55"')}${shape("M-56,-104 L-38,-126 H40 L57,-104 L48,-88 L38,-104 L28,-84 L14,-104 L2,-90 L-10,-104 L-24,-82 L-36,-104 L-47,-90Z", WHITE)}${line("M-42,-74 V-36 M-30,-74 V-56 M42,-34 V-14", WHITE, 5)}${spark(38, -62, 8) + spark(-36, -20, 6)}${line("M-56,0 L-44,-14 M57,0 L45,-14", WHITE, 3)}</g>`,
};

/* ============================================================
   THE DRAWBRIDGE. It comes down over the moat, and in they go
   ============================================================ */
ENDINGS.castlegate = { async leave() {
  const bridge = $("background").querySelector(".bridge");
  const melted = $("obstacle");
  await animate(.45, t => melted.setAttribute("opacity", 1 - t));      // the puddle dries up, so there is room
  Sound.play("rumble");
  await animate(1.3, t => { const s = t * t; bridge.setAttribute("transform", `scale(${1 + .2 * s},${1 - 1.32 * s})`); });      // over the top, and down
  Sound.play("thud");
  burst(OBSTACLE_X, 14, 12, [K.cream, K.bright], { fast: 90, fall: 60, seconds: .7, size: 6 });
  await wait(.2);
  await blob.hopTo(OBSTACLE_X);
  Sound.play("sparkle");
  await animate(1.3, t => {                             // smaller and smaller, through the gate
    const s = smooth(t);
    blob.y = -26 * s - 5 * Math.abs(Math.sin(t * Math.PI * 4)) * (blob.rolls ? 0 : 1);
    blob.wide = blob.tall = 1 - .52 * s;
    blob.draw();
    $("blob").setAttribute("opacity", Math.min(1, (1 - t) * 6));
  });
  $("blob").removeAttribute("opacity");
  melted.innerHTML = "";
  melted.removeAttribute("opacity");
} };

/* ============================================================
   THE THRONE ROOM. Tokens rain down, stars go off, and everybody jumps
   ============================================================ */
const goldToken = (size, color) => "<g>" + shape(`M${-size * .5},${-size * .9} H${size * .5} L${size},0 L${size * .5},${size * .9} H${-size * .5} L${-size},0Z`, color, `stroke="${deeper(K.gold, .5)}" stroke-width="2"`) + star(0, 0, size * .46, K.cream, FLAT) + "</g>";
const firework = (x, y, colors) => { Sound.play("twinkle"); burst(x, y, 16, colors, { fast: 150, fall: 40, seconds: 1.2, size: 7, draw: (size, color) => star(0, 0, size, color, FLAT) }); };
ENDINGS.throneroom = { async treat() {
  const others = pals(), places = others.map(pal => pal.x), home = blob.x, top = Math.max(view.top + 40, -250);
  Sound.play("fanfare");
  for (const who of [blob, ...others]) who.mood("happy");
  const shows = [[92, top + 30, [K.coral, K.bright]], [292, top + 10, [K.aqua, WHITE]], [192, top + 46, [K.gold, K.bright, WHITE]], [60, top + 80, [K.pink, WHITE]], [326, top + 74, [K.gold, K.coral]]];
  let lit = 0, rained = 0;
  await animate(4, t => {
    if (t * 6 > lit && lit < shows.length) firework(...shows[lit++]);
    if (t * 9 > rained) { rained++; burst([192, 90, 300][rained % 3], view.top - 10, 8, [K.gold, K.bright], { fast: 210, fall: 210, seconds: 1.9, size: 9, draw: goldToken }); }
    /* Together: hop, hop, hop, and one enormous jump */
    const beatNow = t * 6, big = beatNow > 4, up = big ? Math.sin(Math.min(1, (beatNow - 4) / 2) * Math.PI) : Math.abs(Math.sin(beatNow * Math.PI));
    [blob, ...others].forEach((who, i) => {
      who.x = (i ? places[i - 1] : home) + (big ? 0 : 7 * Math.sin(beatNow * Math.PI) * (i % 2 ? -1 : 1));
      who.y = -(big ? 74 : 20) * up * (who.rolls ? .5 : 1);
      who.tilt = (big ? 0 : 8 * Math.sin(beatNow * Math.PI)) * (i % 2 ? -1 : 1);
      who.wide = 1.06 - .1 * up; who.tall = .95 + .1 * up;
      who.draw();
    });
  });
  [blob, ...others].forEach((who, i) => { Object.assign(who, { x: i ? places[i - 1] : home, y: 0, tilt: 0, wide: 1, tall: 1 }); who.draw(); });
  Sound.play("boing");
  burst(192, -60, 40, CONFETTI, { fast: 240, fall: 170, seconds: 2, paper: true });
  await Promise.all([blob, ...others].map(who => who.squish(.5)));
} };
}
