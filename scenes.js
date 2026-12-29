/* ============================================================
   MORE SCENES. Each one is a whole puzzle piece in one place:

     addScene("name", {
       half    how far it reaches to the left and right
       art     the picture, standing on the ground at 0,0
       friend  only for rescues: where the friend is stuck
       front   only for rescues: what is drawn over the friend
       tall    true if it needs a bigger window on the puzzle cards
       solve   what happens when the right object is picked
     });

   To add your own, copy one, change it, and use its name in
   levels.js. The new objects to choose from are at the top.
   ============================================================ */

function addScene(name, { half, art, friend, front, tall, solve }) {
  OBSTACLES[name] = { half, art, friend, front, tall };
  SOLVE[name] = solve;
}

const FUZZ = "#9c86c4", ALIEN_GREEN = "#9ed36a", STRAW = "#d9a94e", STEELY = "#c9d3d8", PINK = "#f7a8a0";

/* ---------- Pieces used more than once ---------- */

/* A flying saucer, about 120 wide, with its middle at 0,0. Someone can ride in the dome. */
const saucerArt = (rider = "") => shape("M-30,-8 Q-30,-46 0,-46 Q30,-46 30,-8Z", "#d5eef2") + rider + `<path d="M-30,-8 Q-30,-46 0,-46 Q30,-46 30,-8Z" fill="#d5eef2" fill-opacity=".35"/>` + line("M-19,-20 Q-18,-32 -8,-37", WHITE, 4) +
  shape("M-60,2 Q-46,-14 0,-14 Q46,-14 60,2 Q44,20 0,20 Q-44,20 -60,2Z", BLUE) + shape("M-60,2 Q0,16 60,2 Q44,20 0,20 Q-44,20 -60,2Z", NAVY) + [[-40, 0], [-14, 5], [14, 5], [40, 0]].map(([x, y], i) => circle(x, y, 5, i % 2 ? CORAL : BUTTER, 'stroke-width="2.5"')).join("");

const alienHead = (y, happy) => line(`M-9,${y - 20} Q-14,${y - 32} -20,${y - 34} M9,${y - 20} Q14,${y - 32} 20,${y - 34}`, INK, 3.5) + circle(-21, y - 35, 4.5, CORAL) + circle(21, y - 35, 4.5, CORAL) +
  shape(`M0,${y + 21} C-18,${y + 19} -32,${y + 2} -29,${y - 9} C-25,${y - 26} 25,${y - 26} 29,${y - 9} C32,${y + 2} 18,${y + 19} 0,${y + 21}Z`, ALIEN_GREEN) +
  ellipse(-12, y - 3, 8, 10, INK, 'stroke="none" transform="rotate(-14 -12 ' + (y - 3) + ')"') + ellipse(12, y - 3, 8, 10, INK, 'stroke="none" transform="rotate(14 12 ' + (y - 3) + ')"') + circle(-10, y - 7, 3, WHITE, FLAT) + circle(14, y - 7, 3, WHITE, FLAT) +
  (happy ? line(`M-7,${y + 10} Q0,${y + 17} 7,${y + 10}`, INK, 3) : line(`M-6,${y + 14} Q0,${y + 8} 6,${y + 14}`, INK, 3) + line(`M-20,${y - 17} L-10,${y - 20} M20,${y - 17} L10,${y - 20}`, INK, 3));
const smallAlien = `<g transform="translate(0,-17) scale(.62)">${alienHead(-14, true)}</g>`;

/* A chicken facing left. Her feet are at 0,0. */
const chickenArt = (face = "glad") => `
  <g class="legs">${tube("M-6,-14 V-2 H-14 M10,-14 V-2 H2", ORANGE, 4, 5)}</g>
  ${shape("M-28,-36 C-30,-12 -12,-8 6,-8 C32,-8 46,-26 48,-60 C38,-60 34,-54 26,-48 C16,-42 2,-44 -6,-50Z", WHITE)}${shape("M4,-36 C16,-44 28,-40 32,-32 C24,-18 8,-18 4,-36Z", "#ece0c8", 'stroke-width="3"')}
  ${shape("M-22,-84 C-30,-96 -20,-100 -17,-93 C-17,-104 -5,-104 -6,-93 C0,-101 8,-94 2,-84Z", RED)}
  ${shape("M-30,-30 C-32,-50 -32,-60 -30,-68 C-28,-88 2,-90 6,-68 C8,-58 4,-50 2,-44", WHITE)}
  ${shape("M-29,-72 L-45,-65 L-28,-60Z", ORANGE, 'stroke-width="3"')}${ellipse(-26, -53, 5, 8, RED, 'stroke-width="3"')}
  ${face === "glad" ? circle(-15, -71, 4, INK, FLAT) : circle(-15, -71, 5.5, WHITE, 'stroke-width="2.5"') + circle(-16, -70, 2.6, INK, FLAT) + line("M-24,-81 L-10,-76", INK, 3.5)}`;
const chickArt = `${tube("M-4,-6 V-1 M4,-6 V-1", ORANGE, 2, 3)}${circle(0, -16, 12, BUTTER)}${shape("M-11,-18 L-19,-15 L-11,-12Z", ORANGE, 'stroke-width="2.5"')}${circle(-5, -19, 2.3, INK, FLAT)}${line("M0,-28 l-3,-6 M1,-28 l3,-6", INK, 2.5)}${shape("M2,-16 Q12,-18 12,-10 Q4,-6 2,-16Z", ORANGE, 'stroke-width="2.5"')}`;

const nestShape = shape("M-46,-8 Q0,8 46,-8 Q44,30 0,32 Q-44,30 -46,-8Z", STRAW) + line("M-38,4 L-12,16 M-30,18 L4,6 M-6,24 L26,8 M10,24 L38,4 M-18,2 L16,18", BROWN, 3) + line("M-44,-6 L-54,-14 M44,-6 L55,-12 M-34,20 L-44,26 M34,20 L45,24", INK, 3);
const chestBase = box(-40, -34, 80, 34, BROWN, 4) + box(-40, -34, 14, 34, BUTTER, 3) + box(26, -34, 14, 34, BUTTER, 3) + line("M-22,-16 H22", INK, 2.5);
const chestLid = shape("M-42,-32 V-40 Q-42,-62 -20,-62 H20 Q42,-62 42,-40 V-32Z", TAN) + shape("M-42,-32 V-40 Q-42,-59 -28,-61 V-32Z M42,-32 V-40 Q42,-59 28,-61 V-32Z", BUTTER);
const chestLock = box(-9, -42, 18, 20, ORANGE, 4) + circle(0, -34, 3.5, INK, FLAT);
const teddyArt = circle(-22, -36, 11, TAN) + circle(22, -36, 11, TAN) + circle(-22, -36, 5, BUTTER, FLAT) + circle(22, -36, 5, BUTTER, FLAT) + ellipse(-28, 12, 10, 15, TAN, 'transform="rotate(35 -28 12)"') + ellipse(28, 12, 10, 15, TAN, 'transform="rotate(-35 28 12)"') +
  ellipse(0, 20, 26, 26, TAN) + ellipse(0, 22, 14, 15, BUTTER, FLAT) + ellipse(-17, 42, 12, 9, TAN) + ellipse(17, 42, 12, 9, TAN) + circle(0, -20, 28, TAN) + ellipse(0, -11, 13, 10, CREAM, FLAT) + circle(-11, -25, 3.8, INK, FLAT) + circle(11, -25, 3.8, INK, FLAT) + ellipse(0, -15, 5, 3.5, INK, FLAT) + line("M-6,-8 Q0,-3 6,-8", INK, 3) + shape("M0,6 L-14,-1 V13Z M0,6 L14,-1 V13Z", RED, 'stroke-width="3"');
const ringArt = `<circle r="34" fill="none" stroke="${INK}" stroke-width="29"/><circle r="34" fill="none" stroke="${WHITE}" stroke-width="20"/><circle r="34" fill="none" stroke="${RED}" stroke-width="20" stroke-dasharray="26.7 26.7" stroke-dashoffset="13"/>`;
/* The pizza box seen from the side, floating flat like a raft */
const raftArt = shape("M-44,-4 L-34,-15 H34 L44,-4Z", CREAM) + shape("M-9,-6 L0,-13 L11,-7Z", RED, 'stroke-width="2"') + box(-44, -5, 88, 9, WHITE, 2);
const batBody = happy => ellipse(0, -14, 14, 16, FUZZ) + shape("M-19,-30 L-18,-51 L-5,-41Z M19,-30 L18,-51 L5,-41Z", FUZZ) + circle(0, -30, 18, FUZZ) +
  (happy ? line("M-12,-31 Q-7,-38 -2,-31 M2,-31 Q7,-38 12,-31", INK, 3) + shape("M-6,-24 H6 Q5,-16 0,-16 Q-5,-16 -6,-24Z", INK, FLAT) : circle(-7, -33, 5.5, WHITE, 'stroke-width="2.5"') + circle(7, -33, 5.5, WHITE, 'stroke-width="2.5"') + circle(-6, -32, 2.6, INK, FLAT) + circle(6, -32, 2.6, INK, FLAT) + line("M-5,-20 Q0,-24 5,-20 M-14,-43 L-5,-41 M14,-43 L5,-41", INK, 3)) +
  shape("M-4,-22 h3 l-1.5,4Z M2,-22 h3 l-1.5,4Z", WHITE, FLAT);
const batWings = shape("M-10,-20 Q-30,-42 -48,-26 Q-42,-22 -40,-12 Q-32,-18 -27,-9 Q-20,-15 -10,-8Z M10,-20 Q30,-42 48,-26 Q42,-22 40,-12 Q32,-18 27,-9 Q20,-15 10,-8Z", "#7d68a8");
const thought = inside => `<g class="sad">${circle(20, -112, 3.5, WHITE, 'stroke-width="2.5"') + circle(29, -121, 5.5, WHITE, 'stroke-width="2.5"')}${ellipse(44, -144, 27, 20, WHITE)}<g transform="translate(44,-144)">${inside}</g></g>`;
const bigTear = (x, y, s) => `<g transform="translate(${x},${y})"><g class="tear" style="animation-delay:-${s}s">${shape("M0,-8 Q7,2 0,6 Q-7,2 0,-8Z", WATER, 'stroke-width="2.5"')}</g></g>`;

/* ---------- New objects to choose from (each about 100 x 100, centered) ---------- */

Object.assign(ITEMS, {
  nose: `<path d="M-32,0 C-56,-6 -52,-42 0,-42 C52,-42 56,-6 32,0" fill="none" stroke="${INK}" stroke-width="4"/>` + circle(0, 8, 34, RED) + ellipse(-12, -6, 10, 7, "#f7a08c", 'stroke="none" transform="rotate(-35 -12 -6)"'),
  saucer: `<g transform="translate(0,12) scale(.8)">${tube("M-24,16 L-34,36 M24,16 L34,36", STEELY, 5, 6)}${saucerArt()}</g>`,
  chest: `<g transform="translate(0,34) scale(1.12)">${chestBase}${chestLid}${chestLock}</g>`,
  teddy: teddyArt,
  plunger: `<g transform="rotate(14)">${tube("M0,-48 V6", TAN, 8, 7)}${shape("M-9,4 H9 Q12,14 27,22 Q32,30 30,42 H-30 Q-32,30 -27,22 Q-12,14 -9,4Z", RED)}${line("M-28,33 H28", INK, 3)}</g>`,
  nest: `<g transform="translate(0,-4)">${ellipse(0, -8, 46, 13, BROWN)}${nestShape}</g>`,
  pizzabox: shape("M-42,-6 L-32,-48 H32 L42,-6Z", WHITE) + shape("M-16,-38 H16 L0,-13Z", BUTTER, 'stroke-width="3"') + circle(-4, -32, 3.5, RED, FLAT) + circle(5, -28, 3.5, RED, FLAT) + shape("M-42,-6 H42 L50,32 H-50Z", CREAM) + ellipse(0, 12, 27, 9, "#ecd3a0", FLAT) + circle(-18, 20, 2.5, TAN, FLAT) + circle(22, 8, 2.5, TAN, FLAT) + box(-50, 32, 100, 12, WHITE, 2),
  lifering: ringArt,
  remote: `<g transform="rotate(16)">${tube("M10,-34 V-50", BLUE, 3, 5)}${circle(10, -52, 5, RED)}${box(-22, -38, 44, 84, NAVY, 10)}${circle(0, -18, 12, RED)}${[[-9, 6, BUTTER], [9, 6, TEAL], [-9, 24, MINT], [9, 24, CORAL]].map(([x, y, c]) => circle(x, y, 6, c, 'stroke-width="3"')).join("")}</g>`,
});

/* ---------- Little moves the endings share ---------- */

const showPart = (name, on = true) => part$(name).setAttribute("visibility", on ? "visible" : "hidden");
const posePart = (name, x = 0, y = 0, turn = 0, size = 1) => part$(name).setAttribute("transform", `translate(${x},${y}) rotate(${turn}) scale(${size})`);
/* Rocks from foot to foot, all the way off the screen */
async function waddleOff(name, seconds = 1.8) {
  const far = view.right - OBSTACLE_X + 90;
  await animate(seconds, t => posePart(name, far * t, -10 * smooth(Math.min(1, t * 4)) - 7 * Math.abs(Math.sin(t * Math.PI * 7)), 7 * Math.sin(t * Math.PI * 7)));
}
/* A face that is sad now, and glad once it is helped (cheerUp switches them). "apart" is from the middle to each eye. */
const moodFace = (x, y, apart = 12, r = 5, mouth = 16) => `<g transform="translate(${x},${y})"><g class="sad">${[-apart, apart].map(e => circle(e, 0, r, INK, FLAT) + circle(e + r * .35, -r * .4, r * .36, WHITE, FLAT)).join("")}${line(`M${-apart - r},${-r * 1.9} L${-apart + r * .8},${-r * 2.6} M${apart + r},${-r * 1.9} L${apart - r * .8},${-r * 2.6}`, INK, 3)}${line(`M${-r * 1.3},${mouth + 2} Q0,${mouth - 5} ${r * 1.3},${mouth + 2}`, INK, 3)}</g>
  <g class="glad" visibility="hidden">${[-apart, apart].map(e => line(`M${e - r * 1.3},2 Q${e},${-r * 2} ${e + r * 1.3},2`, INK, 3.5)).join("")}${shape(`M${-r * 2},${mouth - 5} Q0,${mouth} ${r * 2},${mouth - 5} Q${r * 1.6},${mouth + 7} 0,${mouth + 7} Q${-r * 1.6},${mouth + 7} ${-r * 2},${mouth - 5}Z`, RED, 'stroke-width="3"')}</g></g>`;
/* The object goes over there, and is used up */
async function handOver(prop, to, seconds = .7, jump = 50) { await prop.move(to, seconds, jump); prop.el.remove(); }
const hideEvery = name => { for (const it of $("obstacle").querySelectorAll("." + name)) it.setAttribute("visibility", "hidden"); };
const showEvery = name => { for (const it of $("obstacle").querySelectorAll("." + name)) it.setAttribute("visibility", "visible"); };
const jumpForJoy = (times = 2, high = 24, tip = 8, seconds = times * .4) => animate(seconds, t => posePart("kid", 0, -high * Math.abs(Math.sin(t * Math.PI * times)), tip * Math.sin(t * Math.PI * times * 2)));

/* A rescued friend: move there, with a wobble. "also" can move something along with them. */
async function bringFriend(to, seconds, wobble = 0, jump = 0, also = () => {}) {
  const x = friend.x, y = friend.y;
  await animate(seconds, t => {
    friend.x = mix(x, to.x ?? x, smooth(t)); friend.y = mix(y, to.y ?? y, smooth(t)) - jump * arc(t);
    friend.tilt = wobble * Math.sin(t * Math.PI * 4) * (1 - t); friend.draw(); also(t);
  });
}
async function shakeDry(who = friend, x = who.x) {
  Sound.play("drip");
  burst(x, -50, 18, [WATER, WHITE], { fast: 130, fall: 260, seconds: .8 });
  await animate(.7, t => { who.x = x + Math.sin(t * 75) * 5 * (1 - t); who.tilt = 9 * Math.sin(t * 60) * (1 - t); who.draw(); });
  Object.assign(who, { x, tilt: 0 });
}

/* ============================================================
   IN THE WAY
   ============================================================ */

addScene("clown", {
  half: 50,
  art: () => `<g class="kid">
    ${ellipse(-24, -7, 24, 9, RED) + ellipse(24, -7, 24, 9, RED)}
    ${shape("M-32,-14 C-40,-44 -24,-62 0,-62 C24,-62 40,-44 32,-14 Q0,-4 -32,-14Z", BUTTER)}${[[-19, -28, CORAL], [18, -40, TEAL], [2, -22, BLUE], [-10, -46, TEAL], [22, -20, CORAL]].map(([x, y, c]) => circle(x, y, 5, c, FLAT)).join("")}
    ${[-30, -18, -6, 6, 18, 30].map(x => circle(x, -60 + Math.abs(x) * .12, 9, WHITE, 'stroke-width="3"')).join("")}
    ${[[-34, -104, 14], [-41, -88, 13], [-32, -76, 10], [34, -104, 14], [41, -88, 13], [32, -76, 10]].map(([x, y, r]) => circle(x, y, r, ORANGE)).join("")}
    ${circle(0, -92, 31, CREAM)}
    ${shape("M-12,-120 L2,-152 L16,-119Z", TEAL)}${circle(2, -153, 6.5, RED)}
    ${ellipse(-19, -80, 6, 4, PINK, FLAT) + ellipse(19, -80, 6, 4, PINK, FLAT)}
    <g class="sad">${line("M-22,-109 L-10,-113 M22,-109 L10,-113", INK, 3.5)}${circle(-12, -99, 5, INK, FLAT) + circle(12, -99, 5, INK, FLAT) + circle(-10, -101, 1.8, WHITE, FLAT) + circle(14, -101, 1.8, WHITE, FLAT)}
      <ellipse cx="0" cy="-89" rx="7" ry="7" fill="none" stroke="#b7ad9d" stroke-width="2.5" stroke-dasharray="4 4"/>${shape("M-15,-68 Q0,-86 15,-68 Q0,-75 -15,-68Z", RED, 'stroke-width="3"')}${bigTear(-16, -88, 0) + bigTear(17, -88, .45)}</g>
    <g class="glad" visibility="hidden">${line("M-19,-99 Q-12,-108 -5,-99 M5,-99 Q12,-108 19,-99", INK, 4)}${shape("M-19,-82 Q0,-72 19,-82 Q15,-62 0,-62 Q-15,-62 -19,-82Z", RED, 'stroke-width="3"')}${shape("M-12,-77 Q0,-71 12,-77 Q8,-69 0,-69 Q-8,-69 -12,-77Z", WHITE, FLAT)}</g>
    <g class="newnose" visibility="hidden">${circle(0, -89, 11, RED)}${circle(-4, -93, 3, WHITE, FLAT)}</g>
  </g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X, y: -92, size: .33 }, .7, 60);
    prop.el.remove();
    showPart("newnose");
    cheerUp();
    Sound.play("squeak");
    await animate(.9, t => { const s = 1 + .5 * arc(t) * Math.abs(Math.sin(t * Math.PI * 2)); part$("newnose").setAttribute("transform", `translate(0,${-89 * (1 - s)}) scale(${s})`); });      // honk, honk!
    burst(OBSTACLE_X, -100, 16, CONFETTI, { fast: 130, fall: 200, seconds: 1, paper: true });
    Sound.play("squeak");
    await animate(.8, t => posePart("kid", 0, -30 * Math.abs(Math.sin(t * Math.PI * 2)), 12 * Math.sin(t * Math.PI * 4)));
    await stepAside();
  },
});

addScene("alien", {
  half: 46, tall: true,
  art: () => `<g class="kid">
    ${tube("M-9,-20 V-3 H-15 M9,-20 V-3 H15", ALIEN_GREEN, 7, 6)}${shape("M-18,-52 Q-24,-16 0,-14 Q24,-16 18,-52Z", TEAL)}${circle(0, -34, 6, BUTTER, 'stroke-width="2.5"')}
    ${tube("M-17,-46 Q-30,-38 -26,-24", ALIEN_GREEN, 6, 6)}
    <g class="sad">${tube("M17,-46 Q32,-52 26,-66", ALIEN_GREEN, 6, 6)}</g>
    <g transform="translate(0,-26) scale(1.18)"><g class="sad">${alienHead(-50, false)}</g><g class="glad" visibility="hidden">${alienHead(-50, true)}</g></g>
    ${thought(circle(-2, 0, 10, CORAL, 'stroke-width="2.5"') + `<ellipse cx="-2" cy="0" rx="18" ry="5" fill="none" stroke="${INK}" stroke-width="5" transform="rotate(-18)"/><ellipse cx="-2" cy="0" rx="18" ry="5" fill="none" stroke="${BUTTER}" stroke-width="2" transform="rotate(-18)"/>` + star(16, -10, 4, BUTTER, 'stroke-width="1.5"'))}
  </g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X, y: -160, size: 1 }, .8, 30);
    Sound.play("saucer");
    cheerUp();
    await prop.move({ y: -172, turn: 0 }, .3);
    prop.el.remove();
    const ship = addEffect(inked(saucerArt(), 3.5)), fly = (x, y, turn = 0, size = 1) => ship.setAttribute("transform", `translate(${x},${y}) rotate(${turn}) scale(${size})`);
    await animate(.5, t => { fly(OBSTACLE_X, mix(-172, -150, smooth(t))); });
    await animate(.5, t => posePart("kid", 0, -100 * smooth(t), 0, 1 - .85 * smooth(t)));          // up he goes
    showPart("kid", false);
    showPart("glad", false);
    Sound.play("pop");
    ship.innerHTML = inked(saucerArt(smallAlien + `<g transform="translate(19,-20)"><g class="waving">${tube("M0,0 L15,-18", ALIEN_GREEN, 5, 5)}</g></g>`), 3.5);
    await animate(1.1, t => fly(OBSTACLE_X, -150 + 5 * Math.sin(t * Math.PI * 2), 8 * Math.sin(t * Math.PI * 4)));      // bye-bye!
    Sound.play("saucer");
    await animate(1, t => fly(OBSTACLE_X + 200 * t * t, -150 - 330 * t * t, 18 * t, 1 - .55 * t));
    ship.remove();
  },
});

addScene("pirate", {
  half: 54,
  art: () => `<g class="kid">
    ${box(-22, -18, 17, 17, NAVY, 4) + tube("M14,-18 V-3", TAN, 7, 6)}
    ${shape("M-31,-16 Q-38,-62 0,-64 Q38,-62 31,-16Z", RED)}${shape("M-13,-62 H13 L16,-17 H-16Z", WHITE)}${line("M-14,-50 H14 M-15,-38 H15 M-15,-26 H15", BLUE, 5)}${box(-32, -26, 64, 9, BROWN, 2) + box(-7, -28, 14, 13, BUTTER, 2)}
    ${circle(0, -86, 28, "#f0c18c")}${shape("M-28,-84 Q-34,-52 0,-50 Q34,-52 28,-84 Q16,-72 0,-74 Q-16,-72 -28,-84Z", "#3a2a22")}
    ${shape("M-46,-104 Q-30,-108 -26,-126 Q0,-150 26,-126 Q30,-108 46,-104 Q24,-94 0,-94 Q-24,-94 -46,-104Z", NAVY)}${star(0, -114, 9, BUTTER, 'stroke-width="2.5"')}
    ${line("M-28,-98 L26,-88", INK, 3)}${ellipse(11, -89, 9, 8, INK, FLAT)}${ellipse(-2, -80, 7, 5.5, PINK, 'stroke-width="3"')}
    <g class="sad">${circle(-13, -89, 4.5, INK, FLAT)}${line("M-21,-99 L-6,-94", INK, 4.5)}${line("M-9,-63 Q0,-69 9,-63", CREAM, 3.5)}
      ${tube("M29,-52 Q44,-44 36,-34 M-29,-52 Q-46,-46 -36,-36", RED, 9, 7)}
      <g transform="translate(-2,-32) rotate(-4)">${shape("M-34,-15 L-12,-19 L12,-14 L34,-18 V15 L12,19 L-12,14 L-34,18Z", CREAM)}${line("M-24,6 l6,-4 M-12,0 l6,2 M1,4 l6,-4", BROWN, 3) + line("M14,-8 l12,12 M26,-8 l-12,12", RED, 4.5)}</g></g>
    <g class="glad" visibility="hidden">${line("M-19,-88 Q-13,-96 -7,-88", INK, 4)}${shape("M-10,-68 H10 Q9,-56 0,-56 Q-9,-56 -10,-68Z", WHITE, 'stroke-width="3"')}</g>
    <g class="cheer" visibility="hidden">${tube("M29,-52 Q48,-62 46,-84 M-29,-52 Q-48,-62 -46,-84", RED, 9, 7)}</g>
    <g class="carry" visibility="hidden"><g transform="translate(0,-10)">${chestBase}${chestLid}${chestLock}</g>${tube("M29,-52 Q48,-40 34,-28 M-29,-52 Q-48,-40 -34,-28", RED, 9, 7)}</g>
  </g>
  <g class="open" visibility="hidden" transform="translate(-6,6)"><g class="lid" transform="translate(0,-10)">${shape("M-42,-32 L-36,-66 H36 L42,-32Z", BROWN)}${shape("M-36,-37 L-31,-60 H31 L36,-37Z", "#5e3218", FLAT)}</g>${shape("M-36,-32 Q-30,-46 -18,-42 Q-8,-54 4,-44 Q18,-52 24,-42 Q36,-44 36,-32Z", BUTTER)}${circle(-16, -40, 5, CORAL, 'stroke-width="2.5"') + circle(12, -42, 5, TEAL, 'stroke-width="2.5"')}${chestBase}</g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X - 6, y: -92, size: .9 }, .7, 30);
    await prop.move({ y: -30 }, .25);
    Sound.play("thud");
    await wait(.25);
    Sound.play("creak");
    prop.el.remove();
    showPart("open");
    showPart("cheer");
    cheerUp();
    await animate(.3, t => part$("lid").setAttribute("transform", `translate(0,${-32 * (1 - smooth(t)) - 10}) scale(1,${smooth(t)})`));
    Sound.play("magic");
    burst(OBSTACLE_X, -60, 22, [BUTTER, ORANGE, "#ffe092"], { fast: 150, fall: 280, seconds: 1.2, size: 7 });
    await animate(1.2, t => posePart("kid", 0, -20 * Math.abs(Math.sin(t * Math.PI * 3)), 8 * Math.sin(t * Math.PI * 6)));       // yo ho ho!
    showPart("open", false);
    showPart("cheer", false);
    showPart("carry");
    Sound.play("pop");
    await wait(.25);
    Sound.play("bop");
    await waddleOff("kid");
  },
});

const HORNS = shape("M-30,-104 Q-46,-112 -42,-130 Q-30,-124 -18,-112Z", CREAM) + shape("M30,-104 Q46,-112 42,-130 Q30,-124 18,-112Z", CREAM);
addScene("monster", {
  half: 66,
  art: () => `<g class="kid">
    <g class="up">${ellipse(-20, -7, 19, 9, FUZZ) + ellipse(20, -7, 19, 9, FUZZ)}
      ${HORNS}${shape("M-46,-12 L-52,-24 L-46,-32 L-54,-46 L-46,-54 L-50,-70 L-42,-76 Q-42,-118 0,-118 Q42,-118 42,-76 L50,-70 L46,-54 L54,-46 L46,-32 L52,-24 L46,-12 Q0,-2 -46,-12Z", FUZZ)}${ellipse(0, -34, 28, 23, "#c4b3e0", FLAT)}
      ${line("M-8,-24 h5 M6,-34 h5 M-14,-40 h5", "#9c86c4", 3.5)}
      <g class="sad">${circle(-16, -84, 13, WHITE) + circle(16, -84, 13, WHITE)}${circle(-15, -80, 5, INK, FLAT) + circle(17, -80, 5, INK, FLAT)}${shape("M-30,-83 A14,14 0 0 1 -2,-83Z M2,-83 A14,14 0 0 1 30,-83Z", "#7d68a8", 'stroke-width="3"')}${line("M-26,-67 Q-16,-62 -7,-67 M7,-67 Q16,-62 26,-67", "#6a5594", 3.5)}${line("M-31,-103 L-9,-96 M31,-103 L9,-96", INK, 5)}
        ${shape("M-16,-48 Q0,-64 16,-48 Q0,-54 -16,-48Z", INK, 'stroke-width="3"')}${shape("M-10,-53 l3,-7 l4,6Z M5,-55 l3,-7 l4,8Z", WHITE, FLAT)}
        ${tube("M-44,-54 Q-60,-42 -52,-26 M44,-54 Q60,-42 52,-26", FUZZ, 12, 7)}
        <g transform="translate(62,-122)">${line("M-7,-7 H5 L-7,7 H5", INK, 4.5)}${line("M-14,12 L13,-13", INK, 9) + line("M-14,12 L13,-13", RED, 4.5)}</g></g>
      <g class="glad" visibility="hidden">${line("M-27,-82 Q-16,-72 -6,-82 M6,-82 Q16,-72 27,-82 M-9,-61 Q0,-53 9,-61", INK, 4)}<g transform="translate(0,-32) scale(.62)">${teddyArt}</g>${tube("M-45,-54 Q-50,-28 -16,-24 M45,-54 Q50,-28 16,-24", FUZZ, 12, 7)}</g></g>
    <g class="down" visibility="hidden"><g class="belly">
      ${ellipse(50, -15, 9, 16, FUZZ) + ellipse(62, -13, 9, 15, FUZZ)}${shape("M-22,-6 L-14,-12 Q-16,-56 22,-62 Q58,-58 58,-14 L52,-3 Q10,4 -22,-6Z", FUZZ)}
      <g transform="translate(14,-58) rotate(-8) scale(.5)">${teddyArt}</g>${tube("M-8,-40 Q8,-58 30,-50", FUZZ, 12, 7)}</g>
      <g transform="translate(-34,54) rotate(-14)">${HORNS}${circle(0, -84, 31, FUZZ)}${line("M-20,-88 Q-13,-80 -5,-88 M5,-88 Q13,-80 20,-88", INK, 4)}<g class="snout">${ellipse(0, -69, 9, 8, INK, FLAT)}</g>${shape("M-6,-76 h5 l-2,5Z M3,-76 h5 l-2,5Z", WHITE, FLAT)}</g>
      ${[0, .8, 1.6].map((s, i) => `<g transform="translate(${-50 - i * 5},${-74 - i * 4}) scale(${1 + i * .25})"><g class="zzz" style="animation-delay:-${s}s">${line("M-8,-8 H8 L-8,8 H8", INK, 4.5)}</g></g>`).join("")}</g>
  </g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X, y: -34, size: .62 }, .7, 50);
    prop.el.remove();
    cheerUp();
    Sound.play("pop");
    burst(OBSTACLE_X, -110, 6, [CORAL, RED], { fast: 50, fall: -50, seconds: 1.1, size: 6, draw: heart });
    await animate(1, t => posePart("kid", 0, 0, 6 * Math.sin(t * Math.PI * 4)));                   // big hug
    Sound.play("yawn");
    await animate(.8, t => part$("up").setAttribute("transform", `scale(${1 + .06 * arc(t)},${1 + .1 * arc(t)})`));
    await animate(.45, t => posePart("up", 0, 0, -70 * t * t));                                    // timber!
    part$("up").setAttribute("visibility", "hidden");
    showPart("glad", false);
    showPart("down");
    Sound.play("thud");
    burst(OBSTACLE_X, -4, 10, [WHITE, CREAM], { fast: 80, fall: 60, seconds: .6 });
    for (let i = 0; i < 2; i++) {                      // the whole monster shakes with every snore
      Sound.play("snore");
      await animate(1.05, t => {
        part$("belly").setAttribute("transform", `scale(${1 + .05 * arc(t)},${1 + .18 * arc(t)})`);
        const back = i ? 1 : smooth(t);                // scooting off the path in the middle of the first one
        posePart("kid", t > .5 ? Math.sin(t * 90) * 1.6 : 0, -16 * back, 0, 1 - .12 * back);
      });
    }
  },
});

const tubDuck = `<g transform="scale(.34)">${ITEMS.duck}</g>`;
addScene("toilet", {
  half: 66,
  art: () => `<g class="kid">
    <g class="flood">${shape("M-70,2 Q-72,-10 -48,-10 Q-20,-15 4,-11 Q36,-15 50,-9 Q74,-8 68,3 Q30,11 0,8 Q-44,11 -70,2Z", WATER)}</g>
    ${box(-36, -122, 72, 46, WHITE, 8)}${box(-41, -130, 82, 13, WHITE, 5)}${tube("M-26,-108 H-14", STEELY, 4, 5)}
    ${shape("M-24,-34 H24 L30,-2 H-30Z", WHITE)}${shape("M-46,-68 H46 Q44,-26 0,-24 Q-44,-26 -46,-68Z", WHITE)}${ellipse(0, -70, 50, 13, WHITE)}${ellipse(0, -70, 37, 7.5, WATER, 'stroke-width="3"')}
    <g class="flood"><g class="ripple">${shape("M-34,-72 Q-20,-92 0,-86 Q20,-92 34,-72 Q0,-62 -34,-72Z", WATER)}</g>
      ${shape("M-49,-72 Q-60,-68 -58,-42 V-6 H-42 V-44 Q-42,-58 -34,-68Z M49,-72 Q60,-68 58,-42 V-6 H42 V-44 Q42,-58 34,-68Z", WATER)}${line("M-50,-52 V-22 M50,-46 V-16", WHITE, 3.5)}</g>
    ${[["duckA", -20, -92, -12], ["duckB", 14, -96, 10], ["duckC", -50, -14, -6], ["duckD", 44, -12, 8]].map(([name, x, y, a], i) => `<g class="${name}"><g transform="translate(${x},${y}) rotate(${a})"><g class="hover" style="animation-delay:-${i * .4}s">${tubDuck}</g></g></g>`).join("")}
    <g class="lastduck" visibility="hidden">${tubDuck}</g>
  </g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X, y: -150, size: .95, turn: -14 }, .7, 30);
    for (let i = 0; i < 3; i++) {                      // plunge, plunge, plunge
      Sound.play("squelch");
      await animate(.42, t => { prop.y = -150 + 48 * arc(t); prop.draw(); part$("kid").setAttribute("transform", `scale(${1 + .05 * arc(t)},${1 - .06 * arc(t)})`); });
    }
    prop.move({ y: view.top - 90 }, .5).then(() => prop.el.remove());
    Sound.play("gurgle");
    const ducks = [["duckA", 20, 22], ["duckB", -14, 26], ["duckC", 50, -56], ["duckD", -44, -58]], floods = $("obstacle").querySelectorAll(".flood");
    await animate(1.4, t => {                          // everything swirls down the drain
      const s = smooth(t);
      ducks.forEach(([name, dx, dy], i) => { const u = smooth(Math.max(0, Math.min(1, t * 1.5 - i * .12))); part$(name).setAttribute("transform", `translate(${dx * u},${dy * u - 50 * arc(u) * (i > 1)})`); part$(name).setAttribute("opacity", u > .92 ? 0 : 1); });
      floods[0].setAttribute("transform", `scale(${1 - s},1)`); floods[0].setAttribute("opacity", 1 - s);
      floods[1].setAttribute("transform", `translate(0,${-68 * s}) scale(1,${1 - s})`); floods[1].setAttribute("opacity", 1 - s * s);
      part$("kid").setAttribute("transform", `translate(${Math.sin(t * 80) * 2 * (1 - t)},0)`);
    });
    for (const f of floods) f.setAttribute("visibility", "hidden");
    part$("kid").removeAttribute("transform");
    await wait(.6);                                    // ...is that it?
    Sound.play("pop");
    showPart("lastduck");
    burst(OBSTACLE_X, -80, 9, [WATER, WHITE], { fast: 110, fall: 300, seconds: .7 });
    await animate(.7, t => posePart("lastduck", 14 * t, mix(-74, -145, t) - 70 * arc(t), 360 * t));
    Sound.play("quack");
    await wait(.35);
    await stepAside();
  },
});

const eggAt = (x, y) => `<g transform="translate(${x},${y})">${shape("M0,0 C-15,0 -17,-14 -13,-24 C-9,-35 9,-35 13,-24 C17,-14 15,0 0,0Z", WHITE)}${circle(-4, -20, 2.5, TAN, FLAT) + circle(5, -12, 2.5, TAN, FLAT) + circle(5, -25, 2, TAN, FLAT)}</g>`;
addScene("hen", {
  half: 52,
  art: () => `
    <g class="mama"><g class="sad">${chickenArt("worried")}</g><g class="glad" visibility="hidden">${chickenArt()}</g></g>
    <g class="nestspot"></g>
    <g class="egg">${eggAt(-30, 2)}</g>
    <g class="crack" visibility="hidden">${line("M-13,-20 l6,5 l5,-7 l6,7 l5,-6 l4,4", INK, 3)}</g>
    <g class="chick" visibility="hidden">${chickArt}</g>
    <g class="nestfront"></g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X - 28, y: -80, size: .72 }, .7, 30);
    Sound.play("cluck");
    /* the egg hops up, the nest slides under, and the egg settles in */
    animate(.55, t => part$("egg").setAttribute("transform", `translate(${2 * t},${-22 * smooth(t) - 46 * arc(t)})`));
    animate(.55, t => posePart("mama", 26 * smooth(t), 0));
    await prop.move({ y: -19 }, .4);
    Sound.play("thud");
    prop.el.remove();
    part$("nestspot").innerHTML = inked(`<g transform="translate(-28,-22) scale(.72)">${ellipse(0, -8, 46, 13, BROWN)}</g>`, 4);
    part$("nestfront").innerHTML = inked(`<g transform="translate(-28,-22) scale(.72)">${nestShape}</g>`, 4);
    await wait(.35);
    cheerUp();
    for (let i = 0; i < 2; i++) {                      // wiggle... crack!
      Sound.play("crunch");
      await animate(.4, t => part$("egg").setAttribute("transform", `translate(2,-22) rotate(${11 * Math.sin(t * Math.PI * 4)} -30 0)`));
      showPart("crack");
      posePart("crack", -28, -22);
      await wait(.15);
    }
    Sound.play("pop");
    burst(OBSTACLE_X - 28, -40, 9, [WHITE, CREAM], { fast: 90, fall: 260, seconds: .7, size: 5, paper: true });
    showPart("egg", false);
    showPart("crack", false);
    showPart("chick");
    Sound.play("peep");
    await animate(.6, t => posePart("chick", -28, -22 - 16 * Math.abs(Math.sin(t * Math.PI * 2)), 0, .7 + .3 * smooth(t)));
    Sound.play("cluck");
    /* they turn around and waddle home together */
    const far = view.right - OBSTACLE_X + 90, flip = (name, x, y, turn) => part$(name).setAttribute("transform", `translate(${x},${y}) rotate(${turn}) scale(-1,1)`);
    let peeped = 0;
    await animate(2.4, t => {
      const step = Math.sin(t * Math.PI * 9), run = t * t * (2 - t);
      flip("mama", mix(26, far, run), -5 * Math.abs(step) - 6 * Math.min(1, t * 4), 6 * step);
      flip("chick", mix(-28, far - 62, run), mix(-22, 2, Math.min(1, t * 5)) - 9 * Math.abs(Math.sin(t * Math.PI * 14)) - 20 * arc(Math.min(1, t * 5)), 9 * step);
      if (t > .3 + peeped * .25 && peeped < 2) { peeped++; Sound.play("peep"); }
      for (const name of ["nestspot", "nestfront"]) { part$(name).setAttribute("opacity", Math.max(0, 1 - t * 2)); }
    });
  },
});

addScene("sink", {
  half: 64,
  art: () => `<g class="kid">
    ${shape("M-14,-38 H14 L20,-2 H-20Z", WHITE)}${tube("M44,-84 V-116 Q44,-132 28,-132 Q14,-132 14,-120", STEELY, 9, 7)}${tube("M36,-96 H54", STEELY, 6, 6)}
    ${ellipse(0, -84, 64, 14, WHITE)}${ellipse(0, -83, 54, 10, WATER, 'stroke-width="3"')}
    <g class="raftspot"></g>
    <g class="bat" transform="translate(-16,-70)"><g class="wet"><g class="paddle">${batWings}${batBody(false)}</g></g><g class="dry" visibility="hidden"><g class="buzzwings">${batWings}</g>${batBody(true)}</g></g>
    <g class="pool">${shape("M-54,-80 Q-46,-88 -38,-80 Q-28,-72 -18,-80 Q-8,-88 2,-80 Q12,-72 22,-80 Q32,-88 42,-80 Q48,-75 54,-80 Q50,-70 0,-69 Q-50,-70 -54,-80Z", WATER, 'stroke-width="2.5"')}</g>
    ${shape("M-64,-84 Q-58,-70 0,-69 Q58,-70 64,-84 Q62,-36 0,-34 Q-62,-36 -64,-84Z", WHITE)}${line("M-46,-62 Q-42,-50 -28,-46", "#d9dfe0", 4)}
    <g class="sad">${bigTear(-22, -112, .1) + bigTear(24, -112, .6)}</g><g class="glad" visibility="hidden"></g>
  </g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X + 12, y: -150, size: .9 }, .7, 20);
    await animate(.35, t => { prop.y = mix(-150, -92, t * t); prop.el.setAttribute("transform", `translate(${prop.x},${prop.y}) scale(.9,${.9 - .7 * t})`); });      // lands flat
    prop.el.remove();
    Sound.play("splash");
    burst(OBSTACLE_X + 12, -88, 14, [WATER, WHITE], { fast: 80, fall: 320, seconds: .7 });
    part$("raftspot").innerHTML = inked(raftArt, 3);
    let raft = 14, bat = { x: -16, y: -70 }, aboard = false;
    const bob = t => 2.5 * Math.sin(t * Math.PI * 4);
    const draw = (t, turn = 0) => { posePart("raftspot", raft, -85 + bob(t), bob(t) * .8); posePart("bat", bat.x, bat.y + (aboard ? bob(t) : 0), turn); };
    await animate(.6, t => draw(t));
    Sound.play("boing");
    await animate(.6, t => { bat = { x: mix(-16, raft, smooth(t)), y: mix(-70, -92, smooth(t)) - 34 * arc(t) }; draw(t); });       // all aboard!
    aboard = true;
    showPart("wet", false);
    showPart("dry");
    part$("sad").setAttribute("visibility", "hidden");
    Sound.play("drip");
    burst(OBSTACLE_X + raft, -115, 16, [WATER, WHITE], { fast: 120, fall: 260, seconds: .8 });
    await animate(.7, t => { bat.x = raft + Math.sin(t * 70) * 5 * (1 - t); draw(t, 10 * Math.sin(t * 55) * (1 - t)); });          // shakes off the water
    Sound.play("whee");
    await animate(1.7, t => { raft = bat.x = mix(14, 26, smooth(Math.min(1, t * 1.6))) - 46 * smooth(Math.max(0, t * 1.6 - .6)); draw(t * 2, 5 * Math.sin(t * Math.PI * 4)); });      // sails across
    Sound.play("bop");
    const from = { ...bat };
    aboard = false;
    await animate(.5, t => { bat = { x: mix(from.x, -58, smooth(t)), y: mix(from.y, -88, smooth(t)) - 26 * arc(t) }; draw(t); });     // onto the edge. Safe!
    burst(OBSTACLE_X - 58, -140, 6, [CORAL, RED], { fast: 50, fall: -50, seconds: 1.1, size: 6, draw: heart });
    Sound.play("giggle");
    await animate(.7, t => { posePart("bat", -58, -88 - 8 * Math.abs(Math.sin(t * Math.PI * 2)), 9 * Math.sin(t * Math.PI * 4)); });
    await stepAside();
  },
});

/* ============================================================
   RESCUES: a friend is stuck! Keep these for the last part of a
   puzzle, so the friend is there to share the treat.
   ============================================================ */

/* balloon, from above the friend's head to the knot around the middle */
const BALLOONS = [[-46, -112, CORAL], [-17, -138, BUTTER], [17, -136, TEAL], [47, -110, BLUE]];
const HANG = -52;
addScene("balloons", {
  half: 52, friend: [0, HANG], tall: true,
  art: () => `<g class="bunch" transform="translate(0,${HANG})">${BALLOONS.map(([x, y, c], i) => `<g class="b${i}">${line(`M0,-36 Q${x * .9},-62 ${x},${y + 22}`, INK, 3)}${shape(`M${x - 5},${y + 26} L${x + 5},${y + 26} L${x},${y + 17}Z`, c, 'stroke-width="3"')}${ellipse(x, y, 17, 21, c)}${line(`M${x - 8},${y - 4} Q${x - 8},${y - 12} ${x - 2},${y - 14}`, WHITE, 3.5)}</g>`).join("")}</g>`,
  front: () => `<g class="knot" transform="translate(0,${HANG})">${line("M-31,-40 Q0,-26 31,-38 M-34,-26 Q0,-16 34,-30 M-30,-30 Q4,-44 31,-26", INK, 3)}${circle(0, -33, 4.5, INK, FLAT)}</g>`,
  async solve(prop) {
    friend.mood("happy");
    for (const i of [0, 3, 1, 2]) {                    // snip, snip, snip, snip, a little lower each time
      const [x, y] = BALLOONS[i], left = [0, 3, 1, 2].indexOf(i) + 1, from = friend.y, to = HANG * (1 - left / 4);
      const side = x < 0 ? -1 : 1;                     // cut up by the balloon, from the outside, well away from the friend
      await prop.move({ x: OBSTACLE_X + x + side * 24, y: from + y + 34, size: .55, turn: side * -90 }, .45);
      Sound.play("snip");
      const wide = prop.size;
      await animate(.16, t => { prop.size = wide * (1 - .2 * arc(t)); prop.draw(); });
      const balloon = part$("b" + i);
      animate(1.4, t => balloon.setAttribute("transform", `translate(${x * t + 12 * Math.sin(t * 9)},${-420 * t * t})`)).then(() => balloon.remove());
      Sound.play("bop");
      await bringFriend({ y: to }, .5, 7, 0, () => { for (const g of [part$("bunch"), front$("knot")]) g.setAttribute("transform", `translate(0,${friend.y})`); });
    }
    prop.vanish();
    Sound.play("boing");
    $("front").innerHTML = "";
    await friend.squish();
    await bringFriend({ x: OBSTACLE_X - 34 }, .35, 0, 18);
    await hooray();
  },
});

/* The sea spreads out toward us, all the way down the screen */
const seaShore = "C100,34 170,44 280,62 C420,84 600,96 1500,110 V2000 H-1500 V110 C-600,96 -420,84 -280,62 C-170,44 -100,34 -84,14Z";
addScene("ocean", {
  half: 78, friend: [0, 30],
  art: () => `<g class="sea">${ellipse(0, 26, 82, 40, WATER)}</g>`,
  front: () => `<g class="sea"><g class="ripple">${shape("M-84,14 Q-74,2 -62,10 Q-50,20 -38,10 Q-26,0 -14,10 Q-2,20 10,10 Q22,0 34,10 Q46,20 58,10 Q72,0 84,14 " + seaShore, WATER)}</g>${line("M-52,34 q8,-8 16,0 q8,8 16,0 M14,42 q8,-8 16,0 q8,8 16,0 M-18,56 q8,-8 16,0" + [[-150, 84], [120, 96], [-60, 112], [40, 140], [-130, 158], [150, 176], [-20, 196], [90, 226], [-120, 240], [0, 270]].map(([x, y]) => ` M${x},${y} q8,-8 16,0 q8,8 16,0`).join(""), WHITE, 3.5)}
    <g transform="translate(52,30) scale(.8)"><g class="hover">${shape("M-14,0 Q0,-13 15,0 Q0,13 -14,0Z M13,0 L25,-9 V9Z", CORAL, 'stroke-width="3"')}${circle(-6, -2, 2.4, INK, FLAT)}</g></g></g>`,
  async solve(prop) {
    await prop.move({ x: blob.x + 20, y: -128, size: .8, turn: -40 }, .5);
    Sound.play("whee");
    await prop.move({ x: OBSTACLE_X, y: -16, size: .8, turn: 360 }, .7, 90);
    prop.el.remove();
    Sound.play("splash");
    burst(OBSTACLE_X, 0, 14, [WATER, WHITE], { fast: 90, fall: 300, seconds: .7 });
    friend.mood("happy");
    /* the ring goes around the friend: half behind and half in front. Its cord goes behind everyone, to the side. */
    const behind = addEffect(""), around = addEffect("");
    $("friend").before(behind);
    const half = sweep => { const d = `M-41,0 A41,13 0 0 ${sweep} 41,0`; return tube(d, WHITE, 13, 7) + `<path d="${d}" fill="none" stroke="${RED}" stroke-width="13" stroke-dasharray="20 20" stroke-dashoffset="-10"/>`; };
    const drawRing = () => {
      const x = friend.x, y = friend.y + friend.waist, cord = `M${x - 40},${y} Q${(x + view.left) / 2},${y + 14} ${view.left - 20},-52`;
      behind.innerHTML = tube(cord, CREAM, 2.5, 3.5) + `<g transform="translate(${x},${y})">${half(1)}</g>`;
      around.innerHTML = `<g transform="translate(${x},${y}) rotate(${friend.tilt})">${half(0)}</g>`;
    };
    drawRing();
    await wait(.25);
    effort(blob);
    for (let i = 0; i < 3; i++) {                      // pull... pull... pull!
      Sound.play(i < 2 ? "drip" : "splash");
      animate(.5, t => { blob.y = -12 * arc(t); blob.draw(); });
      await bringFriend({ x: OBSTACLE_X - 16 * (i + 1), y: 30 - 6 * i }, .5, 6, 5, drawRing);
    }
    $("front").firstChild.setAttribute("visibility", "hidden");
    $("obstacle").append(...$("front").childNodes);    // out in front of the water now
    $("obstacle").lastChild.setAttribute("visibility", "visible");
    Sound.play("boing");
    await bringFriend({ x: OBSTACLE_X - 46, y: 0 }, .55, 0, 44, drawRing);
    animate(.5, t => { for (const part of [around, behind]) { part.setAttribute("transform", `translate(${-60 * t},${-260 * t * t})`); part.setAttribute("opacity", 1 - t); } }).then(() => { around.remove(); behind.remove(); });
    animate(1, t => { for (const sea of $("obstacle").querySelectorAll(".sea")) sea.setAttribute("transform", `translate(0,${900 * smooth(t)})`); }).then(() => { for (const sea of $("obstacle").querySelectorAll(".sea")) sea.remove(); });      // the tide goes out
    await shakeDry();
    await hooray();
  },
});

const beamShape = "M-26,-150 H26 L56,2 H-56Z";
addScene("ufo", {
  half: 60, friend: [0, -34], tall: true,
  art: () => `<g class="beam">${shape(beamShape, "#d8f0a8", 'fill-opacity=".75" stroke-width="2.5"')}<g class="rays">${[0, 1, 2, 3].map(i => `<g class="ray" style="animation-delay:-${i * .4}s">${line("M-46,-4 Q0,8 46,-4", WHITE, 5)}</g>`).join("")}</g></g>`,
  front: () => `<g class="ship" transform="translate(0,-160)">${saucerArt(smallAlien)}</g>`,
  async solve(prop) {
    await prop.move({ x: blob.x + 40, y: -118, size: .8, turn: -10 }, .6);
    for (let i = 0; i < 2; i++) {                      // click, click
      Sound.play("beep");
      await animate(.28, t => { prop.size = .8 - .1 * arc(t); prop.draw(); });
    }
    burst(prop.x + 8, prop.y - 46, 6, [CORAL, BUTTER], { fast: 60, fall: 0, seconds: .5, size: 4 });
    Sound.play("saucer");
    part$("beam").querySelector("path").setAttribute("fill", "#fbc9a0");
    part$("rays").classList.add("backward");           // now it goes down instead of up
    friend.mood("happy");
    await bringFriend({ y: 0 }, 1.5, 9);
    Sound.play("bop");
    await friend.squish();
    await animate(.35, t => part$("beam").setAttribute("opacity", 1 - t));
    prop.vanish();
    await bringFriend({ x: OBSTACLE_X - 34 }, .35, 0, 16);
    Sound.play("saucer");
    const ship = front$("ship");
    await animate(1, t => ship.setAttribute("transform", `translate(${14 * Math.sin(t * 14) * (1 - t) + 230 * t * t * t},${-160 - 300 * t * t * t}) rotate(${10 * Math.sin(t * 14)}) scale(${1 - .5 * t * t})`));
    $("front").innerHTML = "";
    await hooray();
  },
});
