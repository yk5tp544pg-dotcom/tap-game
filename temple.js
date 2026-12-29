/* ============================================================
   THE LOST TEMPLE. What is in the way there, the objects that
   help, and how each one is solved. The backgrounds are in ruins.js.

   It works just like scenes.js: "half" is how much room it needs on
   each side, "friend" is where a stuck friend sits, "art" is behind
   the friend and "front" is in front, and "solve" plays the ending.
   ============================================================ */

{                                         // everything in here is only for this file
const T = TEMPLE, GLOW = "#FFE08A", CROC = "#7F9350", CROC_DARK = "#66783F";
const thin = 'stroke-width="2.5"';

/* ---------- New objects to choose from ---------- */

const triangle = shape("M0,-46 L50,38 H-50Z", T.gold) + shape("M0,-24 L30,26 H-30Z", T.bright, thin) + circle(0, 11, 8, T.red, thin) + scratch("M0,-6 V-3 M-15,20 l3,-2 M15,20 l-3,-2 M-13,4 l3,2 M13,4 l-3,2", INK, 3);
const leverArt = shape("M-15,30 H15 L11,48 H-11Z", T.bronze) + tube("M0,28 V-24", T.bronze, 11, 8) + scratch("M-9,14 H9 M-9,4 H9", INK, 3) + circle(0, -34, 16, T.red) + ellipse(-6, -40, 5, 4, "#D98A6E", FLAT);
const chestBody = shape("M-44,0 V-34 H44 V0Z", T.wood) + line("M-40,-11 H40 M-40,-22 H40", deeper(T.wood, .3), 2.5) + box(-34, -34, 12, 34, T.gold) + box(22, -34, 12, 34, T.gold) + shape("M-44,0 v-12 l12,12Z M44,0 v-12 l-12,12Z", T.gold);
const chestTop = shape("M-48,-34 V-42 Q-46,-70 0,-70 Q46,-70 48,-42 V-34Z", deeper(T.wood, .08)) + shape("M-35,-34 V-62 L-23,-67 V-34Z M35,-34 V-62 L23,-67 V-34Z", T.gold) + box(-50, -40, 100, 10, T.gold, 3) + box(-12, -46, 24, 26, T.bright, 4) + `<g transform="translate(0,-33)">${scratch("M-6,1 Q0,-6 6,1 Q0,7 -6,1Z", INK, 2.5)}</g>`;
const chestOpen = `<g class="shine">${shape("M-40,-40 L-86,-128 L86,-128 L40,-40Z", GLOW, FLAT + ' opacity=".45"')}</g>` + shape("M-46,-46 Q-50,-92 0,-94 Q50,-92 46,-46Z", deeper(T.wood, .3)) + shape("M-37,-46 Q-40,-83 0,-85 Q40,-83 37,-46Z", "#4a3222", thin) + shape("M-42,-32 Q-34,-50 -18,-46 Q-8,-62 8,-50 Q24,-58 30,-44 Q42,-46 42,-32Z", T.gold) + [[-26, -38], [-8, -46], [10, -40], [26, -38], [-2, -36]].map(([x, y]) => ellipse(x, y, 8, 5, T.bright, thin)).join("") + chestBody + box(-48, -38, 96, 9, T.gold, 3);

Object.assign(ITEMS, {
  plank: `<g transform="rotate(-24)">${shape("M-54,-13 L-48,-15 H46 L54,-10 L49,-2 L54,6 L47,14 H-49 L-54,8 L-49,0Z", "#B98A56")}${line("M-40,-5 H-6 M8,-6 H36 M-34,6 H-16 M-2,7 H38", "#8A6236", 3)}${circle(-40, 1, 2.5, INK, FLAT) + circle(42, 1, 2.5, INK, FLAT)}</g>`,
  fish: `<g transform="translate(-4,0)">${shape("M26,-4 L54,-28 Q48,-4 54,22 L26,6Z", ORANGE)}${shape("M-4,-22 Q10,-44 26,-34 L22,-12Z", ORANGE)}${shape("M-50,2 C-34,-32 14,-34 34,0 C14,32 -34,32 -50,2Z", TEAL)}${line("M-4,-10 q8,9 0,19 M10,-10 q8,9 0,19", INK, 3)}${circle(-28, -4, 5, INK, FLAT)}${line("M-42,9 Q-34,13 -28,9", INK, 3)}${shape("M-10,10 Q-2,26 10,18 Q4,10 -10,10Z", ORANGE, thin)}</g>`,
  lever: leverArt,
  goldtriangle: triangle,
  goldkey: [...Array(8)].map((_, i) => `<g transform="rotate(${i * 45} 0 -24)">${shape("M-6,-42 L0,-54 L6,-42Z", T.bright, thin)}</g>`).join("") + tube("M0,-8 V42", T.gold, 9, 8) + shape("M4,22 H20 V31 H4Z M4,35 H24 V45 H4Z", T.gold) + circle(0, -24, 19, T.gold) + circle(0, -24, 9, T.red, thin) + line("M-7,2 H7", INK, 3.5),
  treasure: `<g transform="translate(0,38) scale(1.12)">${chestBody}${chestTop}</g>`,
  treasureopen: `<g transform="translate(0,38) scale(1.12)">${chestOpen}</g>`,
});

/* Chocolate coins in gold wrappers. One is already peeled at the corner */
const coin = (x, y, r = 15) => circle(x, y, r, T.gold) + circle(x, y, r * .68, T.bright, 'stroke-width="2"') + scratch(`M${x - r * .3},${y + r * .22} L${x},${y - r * .36} L${x + r * .3},${y + r * .22}Z`, "#9C6B22", 2.2);
SNACKS.goldcoins = coin(-21, -16) + coin(2, -40) + circle(20, -17, 16, "#6A4028") + circle(20, -17, 10.5, "#80523A", 'stroke-width="2"') + shape("M4,-15 l6,5 l5,-6 l6,6 l5,-6 l5,5 l5,-5 Q37,-1 20,-1 Q3,-1 4,-15Z", T.gold) + line("M12,-6 l3,-3 M22,-5 l2,-4", "#9C6B22", 2);

/* ---------- Little moves the endings share ---------- */

/* The whole room trembles. More fun than scary */
const tremble = (seconds, much = 2.4) => animate(seconds, t => $("background").setAttribute("transform", t < 1 ? `translate(${much * Math.sin(t * seconds * 70) * (1 - t * .6)},${much * .5 * Math.sin(t * seconds * 53)})` : ""));
/* Every wheel in the old machine turns at once */
const turnCogs = seconds => animate(seconds, t => { for (const wheel of $("background").querySelectorAll(".cog")) wheel.setAttribute("transform", `rotate(${wheel.dataset.way * 170 * smooth(t)})`); });
const dust = (x, y, count = 14) => burst(x, y, count, ["#D9C08C", "#BFA071", CREAM], { fast: 90, fall: 40, seconds: 1.1, size: 7 });
const goldBurst = (x, y, count = 26) => burst(x, y, count, [T.gold, T.bright, WHITE], { fast: 170, fall: 90, seconds: 1.6, size: 7, draw: (size, color) => star(0, 0, size, color) });
/* Beams of golden light that turn slowly behind something wonderful */
function sunburst(x, y, long = 260) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.innerHTML = [...Array(12)].map((_, i) => `<path transform="rotate(${i * 30})" d="M-7,-20 L-${long * .13},${-long} H${long * .13} L7,-20Z" fill="${GLOW}" opacity=".34"/>`).join("");
  $("obstacle").prepend(g);
  animate(3.4, t => { g.setAttribute("transform", `translate(${x},${y}) rotate(${40 * t}) scale(${smooth(Math.min(1, t * 5))})`); g.setAttribute("opacity", Math.min(1, 4 - 4 * t)); }).then(() => g.remove());
}

/* ============================================================
   PUZZLE 1: a friend up in a vine
   ============================================================ */
const UP = -74, vineStrands = "M-58,-900 C-40,-500 -66,-330 -50,-240 Q-40,-160 -34,-106 M58,-900 C70,-520 40,-340 52,-240 Q42,-160 34,-106", vineLeaf = (x, y, turn) => `<g transform="translate(${x},${y}) rotate(${turn})">${shape("M0,0 Q10,-15 26,-6 Q16,9 0,0Z", T.olive, thin)}</g>`;
addScene("vine", {
  half: 52, friend: [0, UP], tall: true,
  art: () => `<g class="vine">${tube(vineStrands, "#5F7A3E", 7, 6)}${[[-52, -290, 170], [52, -270, 10], [-48, -226, 10], [49, -214, 170], [-42, -168, 170], [42, -156, 0], [-37, -130, 190], [37, -124, -12]].map(([x, y, a]) => vineLeaf(x, y, a)).join("")}</g>`,
  front: () => `<g class="loop">${tube("M-34,-106 Q0,-88 34,-106", "#5F7A3E", 7, 6)}${vineLeaf(-22, -100, 120)}${vineLeaf(14, -96, 60)}${vineLeaf(34, -106, 10)}</g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X - 36, y: -110, size: .9 }, .6);
    await prop.move({ y: -40, turn: 12 }, .3);
    Sound.play("thud");
    $("obstacle").append(prop.el);
    friend.mood("happy");
    await wait(.35);
    Sound.play("creak");
    front$("loop").remove();                           // the vine lets go, and swings up out of the way
    animate(.8, t => part$("vine").setAttribute("transform", `translate(0,${-420 * t * t}) rotate(${5 * Math.sin(t * 9)})`));
    for (let step = 0; step < 4; step++) {             // down, down, down, down
      Sound.play("bop");
      await animate(.32, t => { const s = (step + smooth(t)) / 4; friend.x = OBSTACLE_X - 44 * s; friend.y = UP * (1 - s); friend.tilt = (step % 2 ? 7 : -7) * arc(t); friend.draw(); });
    }
    await hooray();
  },
});

/* ============================================================
   PUZZLE 2: the broken bridge, and the cart that can't roll
   ============================================================ */
const board = (x, y, turn, long = 34) => `<g transform="translate(${x},${y}) rotate(${turn})">${shape(`M0,-7 H${long - 6} l6,5 l-7,3 l5,6 H0Z`, "#A97B4A")}${line(`M5,0 H${long - 12}`, "#7E5930", 2.5)}</g>`;
addScene("oldbridge", {
  half: 56,
  art: () => `<g class="gap">${ellipse(0, 34, 44, 30, "#26403F", FLAT + ' opacity=".55"')}</g>` + board(-62, 2, 4, 36) + `<g transform="scale(-1,1)">${board(-62, 2, 6, 34)}</g>` +
    `<g class="dangle"><g transform="translate(-30,8)"><g class="swaying">${tube("M0,0 L4,30", "#C9A468", 3, 5)}${board(4, 32, 62, 44)}</g></g><g transform="translate(34,8)"><g class="swaying late">${tube("M0,0 L-3,20", "#C9A468", 3, 5)}${board(-3, 24, 112, 40)}</g></g></g>` +
    tube("M-58,-62 Q-44,-54 -34,-30 L-38,-20 M-34,-30 L-28,-19 M58,-62 Q44,-54 36,-34 L30,-24 M36,-34 L41,-23", "#C9A468", 4, 5),
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X, y: -100, size: 1.2, turn: 24 }, .6);
    await prop.move({ y: -3, size: 1.24 }, .25);
    Sound.play("clunk");
    $("obstacle").append(prop.el);                     // the plank stays, behind the blob
    dust(OBSTACLE_X, 4, 10);
    await wait(.3);
    Sound.play("bridge");
    await animate(1.1, t => { const sway = 3.4 * Math.sin(t * Math.PI * 5) * (1 - t); for (const g of [$("obstacle"), $("background")]) g.setAttribute("transform", t < 1 ? `translate(0,${sway})` : ""); });      // the whole bridge bounces. It holds!
  },
});

const cartWheel = (x, kind) => `<g transform="translate(${x},-12)"><g class="${kind}">${circle(0, 0, 13, "#5B5650") + circle(0, 0, 5, T.gold, thin) + scratch("M0,-11 V11 M-11,0 H11", INK, 2.5)}</g></g>`;
addScene("minecart", {
  half: 66,
  art: () => `<g class="cart" transform="rotate(9 -28 0)">
    ${shape("M-46,-68 Q-40,-86 -24,-80 L-14,-96 L4,-90 L12,-102 L30,-92 L34,-80 Q46,-84 50,-68Z", T.gold)}${shape("M-14,-96 L4,-90 L-2,-74 L-24,-80Z", T.bright, thin)}${shape("M12,-102 L30,-92 L22,-76 L6,-82Z", T.bright, thin)}
    ${shape("M-60,-70 H60 L48,-22 H-48Z", T.wood)}${line("M-54,-54 H54 M-51,-38 H51", deeper(T.wood, .3), 3)}${box(-66, -76, 132, 12, T.bronze, 4)}${shape("M-38,-64 H-26 L-22,-22 H-33Z M38,-64 H26 L22,-22 H33Z", T.bronze)}${circle(0, -45, 12, T.gold)}${glyph(1, 0, -45, .62, INK, 3)}
    ${box(-52, -24, 104, 9, "#5B5650", 3)}${cartWheel(-30, "spinner")}${circle(30, -14, 5, T.bronze)}<g class="fixed" visibility="hidden">${cartWheel(30, "spinner")}</g></g>${shape("M34,0 l5,-9 l10,2 l5,7Z M58,0 l4,-6 l8,6Z", T.stone)}`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X + 40, y: -120, size: .5 }, .55);
    await prop.move({ x: OBSTACLE_X + 32, y: -10, size: .3, turn: 400 }, .4);
    Sound.play("clunk");
    prop.el.remove();
    showPart("fixed");
    burst(OBSTACLE_X + 30, -14, 8, [T.bright, WHITE], { fast: 80, fall: 60, seconds: .6, size: 5, draw: (size, color) => star(0, 0, size, color) });
    await animate(.35, t => part$("cart").setAttribute("transform", `rotate(${9 * (1 - smooth(t))} -28 0) translate(0,${-6 * arc(t)})`));
    await wait(.35);
    Sound.play("rattle");
    await animate(1.7, t => {                          // clackety, clackety, all the way down the track
      const x = -9 * arc(Math.min(1, t * 3)) + (view.right - OBSTACLE_X + 100) * t * t;
      part$("cart").setAttribute("transform", `translate(${x},${-2.4 * Math.abs(Math.sin(t * 60))}) rotate(${1.6 * Math.sin(t * 46)})`);
      for (const wheel of $("obstacle").querySelectorAll(".spinner")) wheel.setAttribute("transform", `rotate(${x * 4.4})`);
    });
  },
});

/* ============================================================
   PUZZLE 3: a hungry crocodile, and quicksand
   ============================================================ */
addScene("crocodile", {
  half: 78,
  art: () => `<g class="kid">
    ${shape("M84,-46 C92,-24 80,0 52,0 H2 C-8,-14 -4,-44 22,-48 C46,-52 60,-32 84,-46Z", CROC)}${shape("M8,-46 l7,-13 l9,11 l8,-13 l8,14 l9,-9 l6,13 l9,-5 l4,9", CROC_DARK)}${shape("M4,-2 C0,-16 14,-20 26,-15 C40,-10 52,-12 60,0Z", "#D8CF94", thin)}
    ${shape("M-14,-18 L-66,-24 L-60,-58 L-8,-40Z", T.red)}${shape("M-14,-15 Q-36,-24 -58,-19 Q-54,-29 -36,-29 Q-20,-28 -10,-22Z", "#D98A7A", thin)}
    ${shape("M8,-1 H-58 Q-78,-4 -76,-18 Q-60,-23 -44,-17 Q-20,-12 6,-24Z", CROC)}${[-66, -50, -34].map(x => shape(`M${x - 5},-18 l5,-10 l5,11Z`, WHITE, thin)).join("")}
    <g class="jaw"><g class="yawning">${shape("M14,-26 C6,-34 -12,-38 -30,-44 L-64,-56 Q-82,-62 -78,-74 Q-72,-84 -58,-79 L-30,-70 C-22,-88 -2,-86 2,-70 C14,-62 20,-44 14,-26Z", CROC)}${[-66, -50, -34].map(x => shape(`M${x - 5},${-56 + (x + 66) * .34} l5,11 l6,-7Z`, WHITE, thin)).join("")}${circle(-68, -75, 2.6, INK, FLAT)}
      <g class="sad">${circle(-12, -73, 9, WHITE)}${circle(-15, -72, 4.2, INK, FLAT)}</g><g class="glad" visibility="hidden">${line("M-21,-70 Q-12,-82 -3,-70", INK, 4)}</g></g></g>
    ${shape("M30,-12 q14,-2 14,12 h-26 q0,-10 12,-12Z M-6,-10 q12,-2 12,10 h-24 q0,-9 12,-10Z", CROC_DARK)}</g>`,
  async solve(prop) {
    const jaw = turn => part$("jaw").setAttribute("transform", `rotate(${turn} 8 -30)`);
    jaw(8);
    Sound.play("whee");
    await prop.move({ x: OBSTACLE_X - 44, y: -42, size: .5, turn: -340 }, .8, 90);
    prop.el.remove();
    part$("yawning").classList.remove("yawning");
    Sound.play("munch");
    await animate(.12, t => jaw(8 - 34 * t));          // snap!
    cheerUp();
    burst(OBSTACLE_X - 60, -42, 8, [CORAL, RED], { fast: 60, fall: -40, seconds: 1.1, size: 6, draw: heart });
    await animate(1, t => { jaw(-26 + 7 * Math.abs(Math.sin(t * Math.PI * 4))); posePart("kid", 0, -7 * Math.abs(Math.sin(t * Math.PI * 3))); });
    Sound.play("splash");                              // and into the water for a nap
    burst(OBSTACLE_X, -14, 16, ["#A9BC95", WHITE], { fast: 90, fall: 260, seconds: .8 });
    await stepAside();
    await animate(.5, t => { part$("kid").setAttribute("transform", `translate(${6 * smooth(t)},${-16 + 6 * smooth(t)}) scale(${.84 - .06 * smooth(t)})`); });
  },
});

const SAND = "#B9935A", sandTop = "M-68,12 Q-54,2 -42,10 Q-28,0 -13,9 Q2,0 17,9 Q31,0 44,10 Q56,2 68,12 Q66,40 0,40 Q-66,40 -68,12Z";
addScene("quicksand", {
  half: 68, friend: [0, 26],
  art: () => `<g class="pool">${ellipse(0, 12, 82, 28, deeper(SAND, .2))}${ellipse(0, 12, 68, 23, SAND)}</g>${shape("M-88,8 L-92,-16 L-76,-24 L-66,2Z M70,4 L76,-22 L92,-14 L94,10Z", T.stone)}${glyph(0, -79, -6, .55, INK, 3)}${glyph(2, 83, -5, .55, INK, 3)}`,
  front: () => `<g class="pool">${shape(sandTop, SAND)}${line("M-42,24 Q0,38 42,24 M-26,16 Q0,24 26,16", deeper(SAND, .26), 3.5)}</g><g class="bubbling">${circle(-48, 6, 5, paler(SAND)) + circle(51, 4, 6, paler(SAND))}</g>`,
  solve: prop => SOLVE.mud(prop, [SAND, paler(SAND, .3)]),
});

/* ============================================================
   PUZZLE 4: the dark tunnel, the giant boulder, and the secret door
   ============================================================ */
const bat = (x, y) => `<g transform="translate(${x},${y})">${shape("M0,-2 Q-14,-14 -30,-4 Q-24,-2 -23,6 Q-16,2 -12,9 Q-6,5 0,10 Q6,5 12,9 Q16,2 23,6 Q24,-2 30,-4 Q14,-14 0,-2Z", "#6B5470")}${shape("M-9,-10 L-7,-20 L-1,-13 H1 L7,-20 L9,-10 Q12,4 0,9 Q-12,4 -9,-10Z", "#7F6685")}${circle(-3.6, -5, 2, INK, FLAT) + circle(3.6, -5, 2, INK, FLAT)}${line("M-3,1 Q0,4 3,1", INK, 2)}</g>`;
addScene("darktunnel", {
  half: 72, tall: true,
  art: () => `${shape("M-72,0 V-92 Q-72,-162 0,-164 Q72,-162 72,-92 V0Z", T.stone)}${line("M-72,-28 H-50 M-72,-58 H-50 M-71,-92 H-50 M-58,-128 L-40,-114 M-30,-154 L-22,-134 M72,-28 H50 M72,-58 H50 M71,-92 H50 M58,-128 L40,-114 M30,-154 L22,-134", deeper(T.stone, .4), 3.5)}
    ${shape("M-50,0 V-90 Q-50,-138 0,-140 Q50,-138 50,-90 V0Z", "#A87C46")}${[0, 1, 2, 3].map(i => box(-50 + i * 6, -8 - i * 8, 100 - i * 12, 8, i % 2 ? "#B98D55" : "#C99C62", 0, thin)).join("")}${glyph(1, -28, -72, .9, T.bright, 4)}${glyph(3, 28, -72, .9, T.bright, 4)}${bat(0, -102)}${set(-34, -92, .5, torch(0, 0))}${set(34, -92, .5, torch(0, 0))}
    <g class="dark">${shape("M-50,0 V-90 Q-50,-138 0,-140 Q50,-138 50,-90 V0Z", "#1C1512")}<g class="peek">${[[-24, -86], [22, -104], [6, -58]].map(([x, y]) => `<g>${circle(x - 7, y, 5, GLOW, FLAT) + circle(x + 7, y, 5, GLOW, FLAT) + circle(x - 6, y, 2, INK, FLAT) + circle(x + 8, y, 2, INK, FLAT)}</g>`).join("")}</g></g>
    ${shape("M-20,-134 L-16,-170 H16 L20,-134Z", paler(T.stone))}${glyph(3, 0, -152, .9, INK, 3.5)}${growth([[-70, -118, 34], [24, -154, 36]])}`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X - 104, y: -112, size: .75, turn: 34 }, .7);
    Sound.play("tap");
    const beam = addEffect(shape(`M${OBSTACLE_X - 72},-110 L${OBSTACLE_X + 50},-124 V-2 H${OBSTACLE_X - 48}Z`, GLOW, FLAT));
    await animate(.3, t => beam.setAttribute("opacity", t * .7));
    Sound.play("magic");
    await animate(1, t => { part$("dark").setAttribute("opacity", 1 - t); beam.setAttribute("opacity", .7 - .7 * t); });      // it was only a hallway, and a very small bat
    beam.remove();
    prop.vanish();
    goldBurst(OBSTACLE_X, -80, 12);
    await wait(.5);
  },
});

const BOULDER = { x: 28, y: -66, r: 66 };
addScene("boulder", {
  half: 80,
  art: () => `${ellipse(28, 0, 60, 8, "#241A14", FLAT + ' opacity=".4"')}<g class="rolling"><g transform="translate(${BOULDER.x},${BOULDER.y})"><g class="stone">${shape("M-64,-12 C-66,-46 -36,-66 -4,-66 C34,-68 64,-42 66,-4 C68,34 40,64 4,66 C-34,68 -62,40 -64,-12Z", "#A58A60")}${shape("M-4,-66 C34,-68 64,-42 66,-4 C68,34 40,64 4,66 C34,50 48,24 46,-6 C44,-36 24,-56 -4,-66Z", deeper("#A58A60", .14), FLAT)}
      ${circle(0, 0, 45, "none", thin)}${circle(0, 0, 25, "#B79B6E", thin)}${[...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return glyph(i, Math.cos(a) * 35, Math.sin(a) * 35, .56, INK, 3); }).join("")}${glyph(1, 0, 0, 1.1, INK, 3.5)}${line("M-58,-26 l14,8 l-4,12 M30,52 l-6,-12 l8,-8 M-20,-62 l4,12", INK, 3)}${growth([[-46, -46, 40]])}</g></g></g>
    ${shape("M-6,0 l4,-14 l14,-4 l8,18Z M74,0 l3,-10 l12,-2 l8,12Z", T.stone)}
    ${shape("M-86,0 L-80,-22 H-32 L-26,0Z", T.bronze)}${box(-72, -30, 32, 10, T.gold, 3)}${box(-63, -28, 14, 6, INK, 2, FLAT)}${glyph(2, -56, -10, .5, INK, 3)}<g class="lamp">${circle(-76, -10, 3.5, "#6b4a2a", thin)}${circle(-36, -10, 3.5, "#6b4a2a", thin)}</g>`,
  async solve(prop) {
    const slot = { x: OBSTACLE_X - 56, y: -72 };
    await prop.move({ x: slot.x, y: -130, size: .9, turn: -24 }, .65);
    await prop.move({ y: slot.y, turn: -24 }, .22);
    Sound.play("clunk");
    await wait(.35);
    const lever = turn => prop.el.setAttribute("transform", `translate(${slot.x},-26) rotate(${turn}) translate(0,-46) scale(.9)`);
    Sound.play("creak");
    effort(blob);
    await animate(.6, t => lever(mix(-24, 34, smooth(t))));      // heave!
    Sound.play("clunk");
    for (const lamp of part$("lamp").children) lamp.setAttribute("fill", GLOW);
    $("obstacle").append(prop.el);
    await wait(.25);
    Sound.play("stone");
    turnCogs(4.4);
    await tremble(1);
    dust(OBSTACLE_X + 28, -4, 16);
    Sound.play("rumble");
    tremble(1.7, 1.8);
    const far = view.right - OBSTACLE_X + 60;
    await animate(1.8, t => {                          // and away it rolls
      const x = -8 * arc(Math.min(1, t * 3.4)) + far * t * t;
      part$("rolling").setAttribute("transform", `translate(${x},${-2 * Math.abs(Math.sin(t * 24))})`);
      part$("stone").setAttribute("transform", `rotate(${x / BOULDER.r * 57})`);
    });
    showPart("rolling", false);
    Sound.play("thud");
  },
});

const DOOR_SIGNS = [[-54, -138], [54, -138], [-54, -104], [54, -104], [-54, -70], [54, -70], [-54, -36], [54, -36]];
const doorHalf = side => `<g class="half${side < 0 ? "L" : "R"}"><g transform="scale(${side},1)">${shape("M0,-150 H46 V0 H0Z", "#B08F5E")}${shape("M8,-142 H38 V-116 L8,-116Z M8,-34 H38 V-8 H8Z", "#9C7C4E", thin)}${line("M20,-134 v10 h10 M20,-26 v10 h10", INK, 3)}${line("M40,-108 l-7,10 l6,8 l-8,12", deeper("#B08F5E", .4), 3)}</g></g>`;
addScene("secretdoor", {
  half: 78, tall: true,
  art: () => `${shape("M-74,0 L-70,-162 H70 L74,0Z", "#8F744C")}${box(-46, -150, 92, 150, "#F3C65A", 0)}<g class="glimmer">${shape("M-46,0 V-150 H46 V0Z", GLOW, FLAT)}${shape("M-28,0 V-104 Q0,-134 28,-104 V0Z", "#FFF6D0", FLAT)}</g>${[0, 1, 2, 3].map(i => box(-46 + i * 7, -8 - i * 8, 92 - i * 14, 8, i % 2 ? "#DDAA48" : "#EDC063", 0, thin)).join("")}
    ${doorHalf(-1)}${doorHalf(1)}
    <g class="plaque">${circle(0, -76, 34, T.bronze)}${circle(0, -76, 27, "#8F744C", thin)}<g transform="translate(0,-74) scale(.44)">${shape("M0,-46 L50,38 H-50Z", "#2A1E16", 'stroke-width="7"')}</g><g class="placed" visibility="hidden" transform="translate(0,-74) scale(.44)">${triangle}</g></g>
    ${shape("M-86,-150 L-80,-176 H80 L86,-150Z", "#A5875A")}${shape("M-18,-152 L0,-184 L18,-152Z", T.gold)}${circle(0, -163, 4.5, T.red, thin)}
    ${DOOR_SIGNS.map(([x, y], i) => `<g transform="translate(${x * 1.09},${y})">${circle(0, 0, 11, deeper("#8F744C", .16), thin)}${glyph(i, 0, 0, .56, INK, 3.4)}<g class="lit" visibility="hidden">${circle(0, 0, 11, GLOW, thin)}${glyph(i, 0, 0, .56, INK, 3.4)}</g></g>`).join("")}${growth([[-84, -150, 40], [46, -150, 34]])}`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X, y: -150, size: .8, turn: 360 }, .8, 20);
    await prop.move({ y: -74, size: .44 }, .4);
    Sound.play("clunk");                               // a perfect fit
    prop.el.remove();
    showPart("placed");
    burst(OBSTACLE_X, -76, 10, [T.bright, WHITE], { fast: 90, fall: 0, seconds: .8, size: 6, draw: (size, color) => star(0, 0, size, color) });
    await wait(.45);
    const signs = [...$("obstacle").querySelectorAll(".lit")].reverse();
    for (let i = 0; i < 4; i++) {                      // the old signs wake up, from the floor to the top
      signs[i * 2].setAttribute("visibility", "visible"); signs[i * 2 + 1].setAttribute("visibility", "visible");
      Sound.play("sign" + (i + 1));
      await wait(.3);
    }
    blob.mood("wow");
    Sound.play("stone");
    turnCogs(3);
    tremble(2.2, 2.6);
    dust(OBSTACLE_X, -150, 18);
    await animate(.7, t => part$("placed").setAttribute("transform", `translate(0,-74) rotate(${120 * smooth(t)}) scale(.44)`));
    animate(.5, t => part$("plaque").setAttribute("transform", `translate(0,${-76 * smooth(t)}) scale(${1 - .98 * smooth(t)})`)).then(() => showPart("plaque", false));
    Sound.play("stone");
    sunburst(OBSTACLE_X, -80);
    await animate(1.7, t => {                          // a thousand years of dust, and it opens
      const s = smooth(t);
      part$("halfL").setAttribute("transform", `translate(${-46 * s},0) scale(${1 - .92 * s},1)`);
      part$("halfR").setAttribute("transform", `translate(${46 * s},0) scale(${1 - .92 * s},1)`);
    });
    Sound.play("fanfare");
    goldBurst(OBSTACLE_X, -80);
    await wait(1.5);
  },
});

/* ============================================================
   PUZZLE 5: a very sleepy guardian, and the golden cage
   ============================================================ */
const GUARD = "#A88F68";
addScene("guardian", {
  half: 76, tall: true,
  art: () => `<g class="kid"><g class="breath snooze">
    ${shape("M-58,-4 V-58 Q-60,-92 -40,-98 H40 Q60,-92 58,-58 V-4Z", GUARD)}${shape("M-20,-96 H20 L12,-70 H-12Z", T.gold)}${circle(0, -84, 5.5, T.red, thin)}${line("M-34,-62 H34 M-34,-52 H34", deeper(GUARD, .34), 3.5)}
    ${shape("M-72,-86 Q-78,-98 -62,-102 L-42,-98 L-46,-40 H-70Z M72,-86 Q78,-98 62,-102 L42,-98 L46,-40 H70Z", paler(GUARD, .08))}${box(-74, -58, 32, 9, T.gold, 2, thin)}${box(42, -58, 32, 9, T.gold, 2, thin)}
    ${shape("M-76,0 V-26 Q-74,-42 -56,-42 H-20 Q-8,-40 -8,-26 V0Z M76,0 V-26 Q74,-42 56,-42 H20 Q8,-40 8,-26 V0Z", paler(GUARD, .1))}${line("M-60,-2 v-9 M-46,-2 v-9 M-32,-2 v-9 M60,-2 v-9 M46,-2 v-9 M32,-2 v-9", INK, 3)}
    <g class="head"><g class="nod">${shape("M-44,-140 L-48,-172 L-26,-164 L-14,-184 L0,-168 L14,-184 L26,-164 L48,-172 L44,-140Z", T.gold)}${circle(0, -153, 6, T.red, thin)}${shape("M-46,-142 H46 L42,-98 Q0,-86 -42,-98Z", paler(GUARD, .16))}${circle(-48, -120, 9, T.gold)}${circle(48, -120, 9, T.gold)}${shape("M-6,-126 L-10,-110 Q0,-104 10,-110 L6,-126Z", GUARD, thin)}
      <g class="asleep">${line("M-32,-122 Q-22,-114 -13,-122 M13,-122 Q22,-114 32,-122", INK, 4)}${ellipse(0, -100, 5, 4, INK, FLAT)}</g>
      <g class="awake" visibility="hidden">${[-22, 22].map(x => circle(x, -122, 8, GLOW) + circle(x + 1, -121, 3.8, INK, FLAT)).join("")}${line("M-32,-134 L-14,-136 M32,-134 L14,-136", INK, 3.5)}${line("M-15,-103 Q0,-93 15,-103", INK, 4)}</g></g></g>
    ${growth([[-72, -98, 34], [26, -138, 24], [40, -42, 32]])}</g></g>
    <g class="zs">${[0, .8, 1.6].map(d => `<g transform="translate(44,-168)"><g class="zzz" style="animation-delay:-${d}s">${line("M-7,-7 H7 L-7,7 H7", INK, 8)}${line("M-7,-7 H7 L-7,7 H7", CREAM, 4)}</g></g>`).join("")}</g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X - 62, y: -128, size: .8 }, .6);
    Sound.play("ring");
    const x = prop.x;
    await animate(1, t => { prop.x = x + Math.sin(t * 70) * 4; prop.turn = Math.sin(t * 55) * 14; prop.draw(); });
    prop.vanish();
    showPart("zs", false); showPart("asleep", false); showPart("awake");
    part$("breath").classList.remove("snooze");
    dust(OBSTACLE_X, -150, 16);                        // it hasn't moved in quite a while
    Sound.play("yawn");
    await animate(.9, t => posePart("kid", 0, -5 * arc(t), 2.4 * Math.sin(t * Math.PI * 4)));
    Sound.play("hello");
    await animate(.8, t => part$("head").setAttribute("transform", `translate(0,${7 * Math.abs(Math.sin(t * Math.PI * 2))})`));      // a very polite nod. Go right ahead
    Sound.play("stone");
    tremble(1.1, 1.8);
    await animate(1.1, t => part$("kid").setAttribute("transform", `translate(${3 * Math.sin(t * 40) * (1 - t)},${-20 * smooth(t)}) scale(${1 - .18 * smooth(t)})`));
    Sound.play("thud");
    dust(OBSTACLE_X, -8, 14);
  },
});

const CAGE_TOP = -132, goldBar = d => tube(d, T.gold, 6, 6);
addScene("goldcage", {
  half: 68, friend: [0, -18], tall: true,
  art: () => `${shape("M-78,0 L-70,-12 H70 L78,0Z", "#A58A60")}${box(-66, -22, 132, 12, T.gold, 3)}${[-48, -24, 0, 24, 48].map(x => glyph(Math.abs(x) / 24 + 1, x, -5, .34, INK, 4)).join("")}
    ${shape(`M-54,-22 V${CAGE_TOP} H54 V-22Z`, "#7A5426", 'fill-opacity=".35"')}${[-32, 0, 32].map(x => tube(`M${x},${CAGE_TOP} V-22`, deeper(T.gold, .3), 4, 4)).join("")}`,
  front: () => `<g class="bars">${[-54, -27, 0, 27, 54].map(x => goldBar(`M${x},${CAGE_TOP} V-20`)).join("")}${goldBar("M-54,-28 H54")}</g>
    ${shape(`M-62,${CAGE_TOP + 4} Q-54,-172 -14,-180 H14 Q54,-172 62,${CAGE_TOP + 4}Z`, T.gold)}${line(`M-30,${CAGE_TOP} Q-28,-164 -8,-178 M30,${CAGE_TOP} Q28,-164 8,-178`, "#A87A24", 3.5)}${box(-68, CAGE_TOP - 4, 136, 14, T.bright, 4)}${[-48, -24, 0, 24, 48].map(x => circle(x, CAGE_TOP + 3, 3.4, T.red, 'stroke-width="2"')).join("")}
    ${[...Array(8)].map((_, i) => `<g transform="rotate(${i * 45} 0 -192)">${shape("M-4,-204 L0,-213 L4,-204Z", T.bright, thin)}</g>`).join("")}${circle(0, -192, 12, T.gold)}${circle(0, -192, 5, T.red, thin)}
    <g transform="translate(38,-34) scale(.86)"><g class="lock">${tube("M-10,-14 V-24 Q-10,-36 0,-36 Q10,-36 10,-24 V-14", T.bronze, 5, 6)}${box(-19, -16, 38, 34, T.bright, 7)}${shape("M-3.5,2 L-5,11 H5 L3.5,2Z", INK, FLAT)}${circle(0, -1, 5.5, INK, FLAT)}</g></g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X + 38, y: -34, size: .5, turn: 60 }, .7, 40);
    Sound.play("unlock");
    await prop.move({ turn: 150 }, .3);
    prop.vanish();
    animate(.4, t => front$("lock").setAttribute("transform", `translate(0,${t * 40}) scale(${1 - t})`));
    await wait(.3);
    Sound.play("creak");
    await animate(.7, t => front$("bars").setAttribute("transform", `translate(0,${CAGE_TOP * .95 * smooth(t)}) scale(1,${1 - .95 * smooth(t)})`));
    stepOut();
    friend.mood("happy");
    await friend.hopTo(OBSTACLE_X - 44, true);
    goldBurst(OBSTACLE_X - 60, -90, 16);
    await hooray();
  },
});

/* ============================================================
   THE TREASURE CHEST waits where the treat should be. It opens once everyone is safe
   ============================================================ */
globalThis.closedChest = () => inked(`<g class="treasure"><g class="lid">${chestTop}</g>${chestBody}</g>`, 3.5);
globalThis.openChest = async snack => {
  Sound.play("creak");
  const spot = $("snack"), lid = spot.querySelector(".lid"), all = spot.querySelector(".treasure");
  await animate(.9, t => { all.setAttribute("transform", `rotate(${3 * Math.sin(t * 34)})`); lid.setAttribute("transform", `translate(0,${-5 * Math.abs(Math.sin(t * 17))})`); });
  sunburst(SNACK_X, -40, 230);
  const open = document.createElementNS("http://www.w3.org/2000/svg", "g");
  open.innerHTML = inked(chestOpen, 3.5);
  $("obstacle").append(open);                          // the chest stays, a little farther back
  Sound.play("fanfare");
  goldBurst(SNACK_X, -60, 34);
  spot.innerHTML = `<g transform="translate(${SNACK_X},0)">${snackArt(snack)}</g>`;
  const treat = spot.firstChild;
  await animate(.9, t => {
    open.setAttribute("transform", `translate(${SNACK_X + 4},${-16 * smooth(t)}) scale(${1 + .1 * arc(t)})`);
    treat.setAttribute("transform", `translate(${SNACK_X},${mix(-34, 0, t) - 90 * arc(t)}) scale(${mix(.3, 1, smooth(t))})`);
  });
  treat.setAttribute("transform", `translate(${SNACK_X},0)`);
  Sound.play("sparkle");
  await wait(.5);
};
/* The present at the end of the level: a chest big enough for new clothes */
globalThis.openBigChest = (x, y) => {
  const open = document.createElementNS("http://www.w3.org/2000/svg", "g");
  open.innerHTML = inked(chestOpen, 3);
  $("obstacle").append(open);
  $("snack").innerHTML = "";                           // room for the big moment
  sunburst(x, -70, 320);
  goldBurst(x, -80, 40);
  Sound.play("fanfare");
  return animate(.7, t => open.setAttribute("transform", `translate(${x},${mix(y + 40, -10, smooth(t))}) scale(${mix(1.4, 1.95, smooth(t))})`));
};
}
