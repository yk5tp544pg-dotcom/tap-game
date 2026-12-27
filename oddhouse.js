/* ============================================================
   THE STRANGE HOUSE. Everything drawn for the level with stripes,
   slime, and crooked doors: five things in the way and one rescue.
   They work just like the ones in scenes.js, where addScene is explained.
   The two crooked rooms themselves are in theme.js: oddroom and oddhall.
   ============================================================ */

const ODDINK = "#3d3647", CHALK = "#f3ecdf", SLIME = "#a8cb5e", GRAPE = "#8b73ad", BONE = "#fbf5e6";

/* Eyes that look at something: x, y, size, and which way the dots go */
const oddEyes = (x, y, apart, r, dx = 0, dy = 0) => [-1, 1].map(s => circle(x + s * apart, y, r, WHITE, 'stroke-width="3"') + circle(x + s * apart + dx, y + dy, r * .45, INK, FLAT)).join("");

/* ---------- A giant bare foot. Its toes are cold. ---------- */

const HUGE_FOOT = "M-20,-96 V-66 C-22,-50 -44,-46 -58,-32 C-68,-18 -64,-2 -48,-2 H28 C46,-2 50,-20 44,-38 C40,-50 40,-66 40,-96Z";
addScene("foot", {
  half: 80, tall: true,
  art: () => `<g class="kid">
    ${[...Array(60)].map((_, i) => box(-24 + 3 * Math.sin(i * 1.3), -112 - i * 24, 68, 25, i % 2 ? CHALK : ODDINK, 3)).join("")}
    <g class="bare">${shape(HUGE_FOOT, SLIME)}${line("M22,-80 q6,3 4,9 M30,-68 q6,3 4,9 M12,-70 q6,3 4,9", INK, 2.5)}
      ${[[2, -10, 8], [-11, -11, 9.5], [-26, -12, 11], [-42, -13, 12.5]].map(([x, y, r]) => `<g class="toe">${circle(x, y, r, SLIME)}${ellipse(x - 2, y - r * .35, r * .5, r * .36, CHALK, 'stroke-width="2"')}</g>`).join("")}
      <g class="toe">${circle(-61, -17, 17, SLIME)}${ellipse(-65, -23, 8.5, 6, CHALK, 'stroke-width="2.5"')}</g></g>
    <g class="sad">${line("M-62,-54 q7,-6 0,-12 q-7,-6 0,-12 M-46,-64 q7,-6 0,-12 q-7,-6 0,-12 M58,-40 q7,-6 0,-12 q-7,-6 0,-12 M74,-28 q7,-6 0,-12 q-7,-6 0,-12", BLUE, 5)}</g>
    <g class="cozy" visibility="hidden">${shape("M-24,-98 V-66 C-26,-54 -50,-48 -66,-36 C-84,-22 -80,0 -56,0 H30 C50,0 54,-20 48,-38 C44,-50 44,-66 44,-98Z", TEAL)}${shape("M-66,-36 C-84,-22 -80,0 -56,0 H-42 C-36,-18 -44,-34 -54,-42Z", CORAL)}${shape("M50,-32 C52,-12 46,0 30,0 H20 C20,-18 32,-30 50,-32Z", CORAL)}${line("M-22,-74 H42 M-24,-60 H40", CHALK, 5)}${box(-30, -108, 80, 20, CORAL, 7)}</g>
    <g class="hem">${shape("M-28,-104 L-30,-124 H50 L48,-104 L39,-112 L29,-103 L19,-112 L9,-103 L-1,-112 L-11,-103 L-20,-112Z", ODDINK)}</g>
  </g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X - 30, y: -40, size: 1.25, turn: 10 }, .7, 50);
    prop.el.remove();
    for (const name of ["bare", "sad"]) showPart(name, false);
    showPart("cozy");
    Sound.play("boing");
    burst(OBSTACLE_X - 10, -60, 12, [CORAL, RED, PINK], { fast: 90, fall: -40, seconds: 1.1, size: 7, draw: heart });
    await animate(.4, t => posePart("kid", 0, 0, 0, 1 + .07 * arc(t)));
    let taps = 0;
    await animate(1.5, t => {                                             // so cozy that it taps along
      const up = Math.abs(Math.sin(t * Math.PI * 4));
      if (t * 4 >= taps + 1) { taps++; Sound.play("thud"); }
      posePart("kid", 0, -20 * up, 5 * up);
    });
    Sound.play("whee");
    await animate(.9, t => posePart("kid", 0, 10 * arc(Math.min(1, t * 4)) - 900 * t * t * t));                 // and back up it goes
  },
});

/* ---------- A crooked door with a face. The lock is its mouth. ---------- */

const doorEyes = happy => happy ? line("M-24,-88 Q-15,-99 -6,-89 M8,-91 Q17,-101 26,-92", INK, 4.5)
  : oddEyes(0, -90, 16, 11, -4, 3) + shape("M-30,-96 Q-16,-106 -3,-92 L-4,-104 L-26,-110Z M3,-93 Q16,-107 31,-97 L28,-111 L5,-105Z", GRAPE, 'stroke-width="3"');
addScene("door", {
  half: 58, tall: true,
  art: () => `
    ${shape("M-60,2 L-46,-140 Q-10,-166 50,-150 L62,2Z", ODDINK)}${[[-55, -20], [-52, -50], [-49, -80], [-46, -110]].map(([x, y]) => shape(`M${x - 3},${y} L${x + 13},${y - 5} L${x + 14.5},${y - 20} L${x - 1},${y - 15}Z`, CHALK, FLAT)).join("")}${[[45, -18], [43, -48], [40, -78], [37, -108]].map(([x, y]) => shape(`M${x},${y - 5} L${x + 15},${y} L${x + 13},${y - 15} L${x - 1},${y - 20}Z`, CHALK, FLAT)).join("")}${shape("M-28,-137 L-26,-150 L-10,-154 L-11,-141Z M4,-142 L4,-156 L20,-156 L20,-141Z", CHALK, FLAT)}
    ${shape("M-42,0 L-33,-124 Q-4,-146 36,-133 L45,0Z", "#d9ec9a")}${shape("M-22,0 L-14,-92 Q2,-104 18,-95 L26,0Z", "#eef6c4", FLAT)}
    <g class="leaf">${shape("M-42,0 L-33,-124 Q-4,-146 36,-133 L45,0Z", GRAPE)}${shape("M-28,-10 L-25,-36 L-12,-34 L-13,-10Z M31,-10 L28,-36 L16,-34 L17,-10Z", "#7a639c", 'stroke-width="3"')}
      <g class="sad">${doorEyes(false)}</g><g class="glad" visibility="hidden">${doorEyes(true)}</g>
      ${shape("M-7,-78 Q2,-86 11,-78 Q16,-68 2,-67 Q-12,-68 -7,-78Z", "#7a639c", 'stroke-width="3"')}
      ${shape("M-20,-60 Q2,-66 24,-60 Q26,-38 2,-37 Q-22,-38 -20,-60Z", ORANGE)}${circle(2, -52, 5, INK, FLAT)}${shape("M-1,-51 L-3,-41 H7 L5,-51Z", INK, FLAT)}</g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X - 14, y: -60, size: .5, turn: 35 }, .7, 40);
    Sound.play("unlock");
    await prop.move({ turn: 125 }, .3);
    prop.vanish();
    cheerUp();                                                            // that was delicious
    Sound.play("lick");
    await animate(.7, t => part$("leaf").setAttribute("transform", `translate(${3 * Math.sin(t * 40) * (1 - t)},0)`));
    Sound.play("creak");
    burst(OBSTACLE_X, -70, 14, [SLIME, CHALK], { fast: 80, fall: -30, seconds: 1.2, size: 6 });
    await animate(.7, t => part$("leaf").setAttribute("transform", `translate(-42,0) scale(${1 - .84 * smooth(t)},1) translate(42,0)`));
  },
});

/* ---------- A snapping plant that is much too thirsty to snap ---------- */

const plantLeaf = (x, y, turn, s = 1) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${s})">${shape("M0,0 C-16,-10 -18,-30 0,-44 C18,-30 16,-10 0,0Z", OLIVE)}${line("M0,-4 V-32", INK, 2.5)}</g>`;
const plantTeeth = (y, up) => [-24, -12, 0, 12, 24].map(x => shape(`M${x - 6},${y + Math.abs(x) * (up ? -.18 : .14)} h12 l-6,${up ? -10 : 10}Z`, WHITE, 'stroke-width="2.5"')).join("");
addScene("plant", {
  half: 52, tall: true,
  art: () => `<g class="kid">
    <g class="glad" visibility="hidden">${tube("M0,-40 C-6,-60 6,-74 0,-92", OLIVE, 10, 7)}${plantLeaf(-4, -48, -58)}${plantLeaf(4, -48, 58)}
      <g class="head">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => ellipse(0, -36, 14, 19, a % 90 ? BUTTER : CORAL, `transform="translate(0,-112) rotate(${a})"`)).join("")}${circle(0, -112, 35, GRAPE)}${shape("M-29,-112 Q0,-102 29,-112 Q24,-84 0,-84 Q-24,-84 -29,-112Z", ODDINK)}${plantTeeth(-107, false)}${shape("M-12,-90 Q0,-98 12,-90 Q0,-82 -12,-90Z", CORAL, FLAT)}${line("M-20,-122 Q-13,-131 -6,-122 M6,-122 Q13,-131 20,-122", INK, 4)}</g></g>
    ${shape("M-34,-42 H34 L25,0 H-25Z", CHALK)}${shape("M-24,-42 H-11 L-9,0 H-19Z M3,-42 H16 L12,0 H1Z", ODDINK, FLAT)}${shape("M-34,-42 H34 L25,0 H-25Z", "none")}${box(-40, -52, 80, 14, ODDINK, 5)}
    <g class="sad">${plantLeaf(-26, -48, -140, .8)}${plantLeaf(28, -48, 138, .8)}${tube("M10,-50 C12,-96 34,-122 40,-100 C42,-88 34,-82 26,-80", OLIVE, 9, 7)}
      <g transform="translate(-6,-72) rotate(-10)">${shape("M-14,10 Q-22,46 -8,48 Q6,48 4,10Z", CORAL)}${line("M-6,18 V36", INK, 2.5)}${shape("M-40,4 C-42,-34 36,-38 38,2 Q0,14 -40,4Z", GRAPE)}${[[-16, -18, 4.5], [8, -21, 5.5], [25, -11, 4]].map(([x, y, r]) => circle(x, y, r, "#b6a2d2", FLAT)).join("")}${shape("M-40,4 Q0,14 38,2 Q34,14 0,18 Q-34,16 -40,4Z", "#7a639c")}${line("M-30,-8 q7,7 14,1 M-4,-8 q7,7 14,1", INK, 4)}</g></g>
  </g>
  <g transform="translate(-4,6)">${thought(shape("M0,-13 Q12,3 0,11 Q-12,3 0,-13Z", WATER, 'stroke-width="2.5"'))}</g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X - 40, y: -140, size: .8 }, .6);
    await prop.move({ turn: 115 }, .35);
    Sound.play("splash");
    burst(OBSTACLE_X, -118, 22, [WATER, WHITE], { fast: 45, fall: 420, seconds: .8 });
    await wait(.35);
    prop.vanish();
    Sound.play("slurp");
    await animate(.6, t => posePart("kid", 2.5 * Math.sin(t * 50), 0));
    for (const sad of $("obstacle").querySelectorAll(".sad")) sad.setAttribute("visibility", "hidden");
    cheerUp();
    Sound.play("magic");
    burst(OBSTACLE_X, -110, 14, [CORAL, BUTTER, GRAPE], { fast: 110, fall: 60, seconds: 1.1 });
    await animate(.6, t => posePart("kid", 0, 0, 0, 1 + .25 * Math.sin(t * Math.PI * 3) * (1 - t)));
    for (const side of [-1, 1]) { Sound.play("pop"); await animate(.35, t => posePart("kid", 0, 0, side * 9 * arc(t), 1)); }      // snap, snap!
    await stepAside();
  },
});

/* ---------- A skeleton who has lost an arm ---------- */

const armBone = (x, y, turn, s = 1) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${s})">${shape("M-4,4 C-14,-2 -8,-12 0,-7 C8,-12 14,-2 4,4 V28 C14,34 8,44 0,39 C-8,44 -14,34 -4,28Z", BONE, 'stroke-width="3"')}</g>`;
addScene("skeleton", {
  half: 46, tall: true,
  art: () => `<g class="kid">
    ${armBone(-11, -34, 6, .72)}${armBone(11, -34, -6, .72)}${ellipse(-15, -3, 11, 5.5, BONE)}${ellipse(15, -3, 11, 5.5, BONE)}
    ${tube("M0,-74 V-36", BONE, 5, 6)}${[[-66, 19], [-56, 17], [-46, 13]].map(([y, w]) => tube(`M${-w},${y + 3} Q0,${y - 5} ${w},${y + 3}`, BONE, 5, 5)).join("")}${shape("M-15,-37 Q0,-30 15,-37 Q14,-26 0,-26 Q-14,-26 -15,-37Z", BONE)}
    <g class="left">${armBone(-22, -66, 28, .85)}</g>
    <g class="sad"><path d="M25,-66 Q44,-60 40,-32" fill="none" stroke="${ODDINK}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/></g>
    <g class="arm" visibility="hidden">${armBone(24, -66, -140, .95)}</g>
    <g class="skull">${shape("M-30,-104 C-32,-138 32,-138 30,-104 C30,-92 22,-90 18,-86 V-78 Q0,-70 -18,-78 V-86 C-22,-90 -30,-92 -30,-104Z", BONE)}${shape("M-3,-96 L0,-102 L3,-96Z", INK, FLAT)}
      ${shape("M-22,-124 L-15,-158 L20,-152 L22,-124Z", ODDINK)}${shape("M-20,-134 L-18.5,-142 L21,-139 L21.5,-131Z", SLIME, FLAT)}${shape("M-36,-120 Q0,-134 36,-119 Q34,-112 0,-122 Q-32,-112 -36,-120Z", ODDINK)}
      <g class="sad">${ellipse(-12, -105, 7.5, 9, INK, FLAT)}${ellipse(12, -105, 7.5, 9, INK, FLAT)}${circle(-9, -108, 2.4, WHITE, FLAT)}${circle(15, -108, 2.4, WHITE, FLAT)}${line("M-9,-82 Q0,-89 9,-82", INK, 3)}</g>
      <g class="glad" visibility="hidden">${line("M-19,-103 Q-12,-113 -5,-103 M5,-103 Q12,-113 19,-103", INK, 4.5)}${shape("M-14,-90 Q0,-86 14,-90 Q12,-77 0,-77 Q-12,-77 -14,-90Z", INK, FLAT)}${line("M-5,-87 V-80 M5,-87 V-80", BONE, 2)}</g></g>
  </g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X + 36, y: -82, size: .55, turn: -25 }, .7, 50);
    prop.el.remove();
    for (const sad of $("obstacle").querySelectorAll(".sad")) sad.setAttribute("visibility", "hidden");
    showPart("glad");
    showPart("arm");
    Sound.play("pop");
    burst(OBSTACLE_X + 30, -76, 10, [WHITE, BUTTER], { fast: 90, fall: 40, seconds: .7 });
    await animate(.7, t => part$("arm").setAttribute("transform", `rotate(${22 * Math.sin(t * Math.PI * 5)} 24 -66)`));                // hello, arm!
    let taps = 0;
    await animate(1.7, t => {                                             // a rattling good dance
      if (t * 6 >= taps + 1) { taps++; Sound.play("tap"); }
      posePart("kid", 12 * Math.sin(t * Math.PI * 4), -14 * Math.abs(Math.sin(t * Math.PI * 6)), 8 * Math.sin(t * Math.PI * 4));
      part$("skull").setAttribute("transform", `translate(0,${-16 * arc(t)}) rotate(${360 * smooth(Math.min(1, t * 1.3))} 0 -108)`);
      part$("arm").setAttribute("transform", `rotate(${26 * Math.sin(t * Math.PI * 8)} 24 -66)`);
    });
    posePart("kid");
    await stepAside();
  },
});

/* ---------- A rude old television ---------- */

const tvSpiral = (() => { let d = "M0,-66"; for (let a = 0; a < 15; a += .4) d += ` L${(a * 2.6 * Math.cos(a)).toFixed(1)},${(-66 + a * 2 * Math.sin(a)).toFixed(1)}`; return d; })();
addScene("tv", {
  half: 58, tall: true,
  art: () => `<g class="kid">
    ${tube("M-30,-22 L-38,-2 M30,-22 L38,-2", BROWN, 6, 6)}${tube("M-4,-112 L-26,-146 M6,-112 L30,-140", STEELY, 3, 5)}${circle(-27, -148, 5.5, SLIME)}${circle(31, -142, 5.5, SLIME)}
    ${shape("M-58,-104 Q0,-120 56,-108 Q62,-64 56,-22 Q0,-12 -56,-20 Q-62,-62 -58,-104Z", GRAPE)}${shape("M-46,-98 Q-4,-108 32,-100 Q38,-64 32,-32 Q-4,-24 -44,-30 Q-52,-64 -46,-98Z", ODDINK)}
    ${circle(45, -88, 6, BUTTER, 'stroke-width="3"')}${circle(45, -70, 6, CORAL, 'stroke-width="3"')}${line("M41,-50 H49 M41,-42 H49 M41,-34 H49", INK, 3)}
    <g transform="translate(-8,0)"><g class="sad">${shape("M-30,-92 Q0,-100 32,-93 Q36,-64 32,-37 Q0,-30 -30,-35 Q-36,-64 -30,-92Z", SLIME, 'stroke-width="3"')}${line(tvSpiral, "#8fb548", 4)}
        ${oddEyes(0, -76, 12, 9, 0, 0)}${line("M-24,-90 L-6,-86 M24,-90 L6,-86", INK, 3.5)}${shape("M-18,-60 Q0,-54 18,-60 Q14,-48 0,-48 Q-14,-48 -18,-60Z", INK, FLAT)}<g class="tongue">${shape("M-8,-54 Q-10,-32 0,-31 Q10,-32 8,-54Z", CORAL, 'stroke-width="3"')}${line("M0,-50 V-40", INK, 2)}</g></g>
      <g class="glad" visibility="hidden">${shape("M-30,-92 Q0,-100 32,-93 Q36,-64 32,-37 Q0,-30 -30,-35 Q-36,-64 -30,-92Z", "#bfe0e6", 'stroke-width="3"')}${[[22, RED], [17, BUTTER], [12, TEAL]].map(([r, c]) => `<path d="M${-r},-44 A${r},${r} 0 0 1 ${r},-44" fill="none" stroke="${c}" stroke-width="5"/>`).join("")}${circle(20, -82, 7, BUTTER, 'stroke-width="2.5"')}${ellipse(-20, -43, 9, 5, WHITE, FLAT)}${ellipse(20, -43, 9, 5, WHITE, FLAT)}</g></g>
    ${line("M-38,-86 Q-36,-92 -28,-94", WHITE, 4)}
  </g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X - 78, y: -112, size: .7, turn: 50 }, .6, 30);
    for (let i = 0; i < 2; i++) { Sound.play("beep"); await prop.move({ y: -106 }, .12); await prop.move({ y: -112 }, .16); }
    Sound.play("saucer");
    await animate(.6, t => { showPart("sad", Math.floor(t * 10) % 2 === 0); showPart("glad", Math.floor(t * 10) % 2 === 1); posePart("kid", 3 * Math.sin(t * 60), 0); });       // flick, flick
    cheerUp();
    Sound.play("twinkle");
    burst(OBSTACLE_X, -80, 16, CONFETTI, { fast: 120, fall: 80, seconds: 1, paper: true });
    prop.vanish();
    await animate(.7, t => posePart("kid", 0, -14 * Math.abs(Math.sin(t * Math.PI * 2)), 6 * Math.sin(t * Math.PI * 4)));
    await waddleOff("kid", 1.5);                                          // off to find somebody to watch it
  },
});

/* ---------- RESCUE: the couch is so hungry that it started on a friend ---------- */

const couchEye = (x, happy) => circle(x, -46, 20, GRAPE) + (happy ? line(`M${x - 10},-44 Q${x},-57 ${x + 10},-44`, INK, 4.5) : circle(x, -46, 13, WHITE, 'stroke-width="3"') + circle(x + (x < 0 ? 4 : -4), -50, 6, INK, FLAT));
addScene("couch", {
  half: 88, tall: true, friend: [0, -16],
  art: () => `<g class="back">${shape("M-70,-10 V-88 Q-70,-112 -44,-108 Q-22,-122 0,-110 Q22,-122 44,-108 Q70,-112 70,-88 V-10Z", CHALK)}${[-56, -28, 0, 28, 56].map(x => shape(`M${x - 7},-10 V${x % 56 ? -110 : -104} H${x + 7} V-10Z`, ODDINK, FLAT)).join("")}${shape("M-70,-10 V-88 Q-70,-112 -44,-108 Q-22,-122 0,-110 Q22,-122 44,-108 Q70,-112 70,-88 V-10Z", "none")}${ellipse(0, -30, 60, 16, INK)}${ellipse(0, -24, 44, 9, CORAL, FLAT)}</g>`,
  front: () => `<g class="couch">
    ${tube("M-66,-6 V2 M66,-6 V2", BROWN, 9, 6)}
    <g class="lip">${[-45, -27, -9, 9, 27, 45].map(x => shape(`M${x - 9},-26 Q${x - 6},-44 ${x},-45 Q${x + 6},-44 ${x + 9},-26Z`, WHITE, 'stroke-width="3"')).join("")}${shape("M-62,-32 Q0,-16 62,-32 V-6 Q0,2 -62,-6Z", GRAPE)}${line("M-40,-17 Q0,-8 40,-17", "#7a639c", 4)}</g>
    ${shape("M-86,-46 V-8 Q-86,-2 -80,-2 H-56 Q-50,-2 -50,-8 V-46Z", CHALK)}${shape("M-80,-40 h7 v38 h-7Z M-64,-40 h7 v38 h-7Z", ODDINK, FLAT)}${shape("M86,-46 V-8 Q86,-2 80,-2 H56 Q50,-2 50,-8 V-46Z", CHALK)}${shape("M80,-40 h-7 v38 h7Z M64,-40 h-7 v38 h7Z", ODDINK, FLAT)}
    <g class="hungry">${couchEye(-68, false)}${couchEye(68, false)}</g><g class="full" visibility="hidden">${couchEye(-68, true)}${couchEye(68, true)}</g></g>
    <g class="wish">${circle(66, -88, 3.5, WHITE, 'stroke-width="2.5"')}${circle(72, -99, 5.5, WHITE, 'stroke-width="2.5"')}${ellipse(82, -128, 28, 22, WHITE)}<g transform="translate(82,-128)">${shape("M-15,-10 Q0,-17 15,-10 L0,15Z", BUTTER, 'stroke-width="2.5"')}${line("M-15,-10 Q0,-17 15,-10", BROWN, 5)}${circle(-4, -5, 3, RED, FLAT)}${circle(5, -5, 3, RED, FLAT)}${circle(0, 4, 2.6, RED, FLAT)}</g></g>`,
  async solve(prop) {
    const couch = (x, y, wide = 1, tall = 1) => { for (const it of [part$("back"), front$("couch")]) it.setAttribute("transform", `translate(${x},${y}) scale(${wide},${tall})`); };
    front$("wish").setAttribute("visibility", "hidden");
    await prop.move({ x: OBSTACLE_X - 8, y: -78, size: .7 }, .6, 40);
    await prop.move({ y: -22, size: .12 }, .3);
    prop.el.remove();
    Sound.play("munch");
    await animate(1, t => { const s = .06 * Math.sin(t * Math.PI * 6); couch(0, 0, 1 + s, 1 - s); });
    front$("hungry").setAttribute("visibility", "hidden");
    front$("full").setAttribute("visibility", "visible");
    Sound.play("rumble");
    await animate(.8, t => { couch(3 * Math.sin(t * 60) * t, 0, 1 + .08 * t, 1 + .06 * t); friend.y = -16 + 3 * Math.sin(t * 40) * t; friend.draw(); });       // something is coming...
    Sound.play("burp");
    burst(OBSTACLE_X, -50, 12, [SLIME, CHALK], { fast: 100, fall: -50, seconds: 1, size: 8 });
    stepOut();
    friend.mood("happy");
    animate(.6, t => { const s = .16 * Math.sin(t * Math.PI * 3) * (1 - t); for (const name of ["back", "couch"]) part$(name).setAttribute("transform", `scale(${1 + s},${1 - s})`); });
    await bringFriend({ x: OBSTACLE_X - 40, y: 0 }, .8, 16, 110);
    Sound.play("boing");
    await friend.squish();
    await hooray();
  },
});
