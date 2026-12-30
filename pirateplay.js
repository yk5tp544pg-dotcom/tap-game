/* ============================================================
   PLAYING IN THE PIRATE LEVEL. What is in the way in each round, the
   lantern, sponge, and chicken feed, how each round is solved, and the
   doors from one round to the next. The backgrounds are in harbor.js.

   It works just like scenes.js: "half" is how much room it needs on
   each side, "friend" is where a stuck friend sits, "art" is behind
   the friend and "front" is in front, and "solve" plays the ending.

   Every round but the last ends at a door. "doors: true" in levels.js
   turns that on, and throughDoor() below is how it goes.
   ============================================================ */

{                                         // everything in here is only for this file
const H = HARBOR, BONE = "#F3E8CC", thin = 'stroke-width="2.5"';
const at = (x, y, size, art, turn = 0) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${size})">${art}</g>`;
const all$ = name => [...$("obstacle").querySelectorAll("." + name)];
const place = (el, x, y, turn = 0, size = 1) => el.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${turn.toFixed(1)}) scale(${size})`);
const coinBits = (x, y, count = 18) => burst(x, y, count, [H.gold, H.glow], { fast: 170, fall: 260, seconds: 1.5, size: 8, draw: (size, color) => `<g>${circle(0, 0, size, color) + circle(0, 0, size * .55, "none", thin)}</g>` });
const drops = (x, y, count, colors = ["#CFE8DC", H.foam, WHITE]) => burst(x, y, count, colors, { fast: 130, fall: 260, seconds: .9, size: 5 });

/* ---------- New objects to choose from ---------- */
Object.assign(ITEMS, {
  lantern: `<circle r="50" cy="4" fill="${H.glow}" opacity=".4"/>` + tube("M-17,-28 Q-17,-52 0,-52 Q17,-52 17,-28", "#8A5F2C", 5, 6) + shape("M-26,-20 L-14,-34 H14 L26,-20Z", H.gold) + box(-22, -20, 44, 50, "#FFF0B8", 6) + shape("M0,-10 C13,4 13,22 0,24 C-13,22 -13,4 0,-10Z", ORANGE) + shape("M0,5 C6,12 6,21 0,22 C-6,21 -6,12 0,5Z", "#FFE27A", FLAT) + box(-28, 29, 56, 13, H.gold, 5) + line("M-22,-18 V28 M22,-18 V28", INK, 5),
  sponge: shape("M-46,-14 Q-48,-28 -34,-29 L34,-31 Q48,-30 47,-16 L46,18 Q46,31 33,31 L-34,32 Q-47,31 -46,18Z", "#F7CF52") + shape("M-46,10 Q0,2 46,10 L46,18 Q46,31 33,31 L-34,32 Q-47,31 -46,18Z", "#5BA88F") + [[-28, -14, 6], [-6, -20, 4], [12, -10, 7], [32, -18, 4], [-14, -4, 3.5]].map(([x, y, r]) => circle(x, y, r, "#D9A52E", FLAT)).join("") + [[-34, -40, 9], [-16, -47, 6], [24, -42, 11], [42, -34, 6]].map(([x, y, r]) => circle(x, y, r, "#E8F6F6", thin) + line(`M${x - r * .4},${y - r * .1} q0,${-r * .4} ${r * .4},${-r * .4}`, WHITE, 2)).join(""),
  feed: shape("M-34,-22 C-46,6 -44,36 -34,42 Q0,50 34,42 C44,36 46,6 34,-22Z", "#D8B27A") + shape("M-34,-22 Q-40,-36 -30,-40 L-14,-34 L0,-42 L14,-34 L30,-40 Q40,-36 34,-22 Q0,-12 -34,-22Z", "#F6CF52") + [[-20, -30], [-6, -27], [8, -31], [22, -28]].map(([x, y]) => ellipse(x, y, 5, 3.4, "#E0912E", thin)).join("") + line("M-34,-20 Q0,-9 34,-20", H.red, 6) +
    `<g transform="translate(0,16)">${ellipse(0, 3, 20, 16, WHITE)}${circle(13, -10, 10, WHITE)}${shape("M6,-19 q2,-9 7,-5 q5,-6 8,1 q5,1 1,7Z", RED, thin)}${shape("M22,-11 L33,-7 L22,-4Z", ORANGE, thin)}${circle(15, -11, 2.4, INK, FLAT)}${shape("M-19,2 Q-30,-6 -26,-14 Q-14,-12 -10,-4Z", WHITE, thin)}${line("M-8,4 q8,8 15,0", INK, 3)}</g>`,
});

/* ---------- The crew: everybody here is friendly ---------- */
/* A round little pirate, standing on 0,0. Not one of the main characters */
const EYES = `${circle(-11, -58, 9, WHITE, thin) + circle(11, -58, 9, WHITE, thin) + circle(-9, -57, 4, INK, FLAT) + circle(13, -57, 4, INK, FLAT)}`;
const mate = (skin, shirt, { hat = "cloth", hatColor = H.red, beard = "", smile = "M-10,-39 Q0,-29 11,-40" } = {}) => ellipse(-15, -2, 11, 6, H.cream) + ellipse(15, -2, 11, 6, H.cream) + shape("M-30,-4 C-40,-26 -24,-44 0,-44 C24,-44 40,-26 30,-4Z", shirt) + line("M-33,-20 Q0,-11 33,-20", H.dark, 7) + box(-7, -22, 14, 12, H.gold, 2, thin) +
  shape("M-29,-46 C-31,-78 -18,-90 0,-90 C18,-90 31,-78 29,-46 C27,-30 -27,-30 -29,-46Z", skin) + (beard ? shape("M-29,-50 C-34,-26 -14,-12 0,-12 C14,-12 34,-26 29,-50 Q14,-44 0,-46 Q-14,-44 -29,-50Z", beard) : "") + EYES + ellipse(1, -49, 6, 5, deeper(skin, .12), thin) + shape(smile + " Q0,-37 -10,-39Z", WHITE, thin) +
  `<g class="hat">${hat === "cloth" ? shape("M-31,-68 C-31,-100 31,-100 31,-68 Q0,-80 -31,-68Z", hatColor) + shape("M29,-74 L47,-84 L43,-71 L49,-59 L30,-66Z", hatColor) : shape("M-48,-70 C-44,-84 -28,-88 -24,-102 Q0,-118 24,-102 C28,-88 44,-84 48,-70 Q0,-92 -48,-70Z", hatColor) + line("M-42,-74 Q0,-93 42,-74", H.gold, 5)}</g>`;

/* A very friendly skeleton, sitting down */
const skull = hat => `<g class="skull">${shape("M-24,-14 C-30,-42 -16,-54 0,-54 C16,-54 30,-42 24,-14 L15,-9 V2 H-15 V-9Z", BONE) + ellipse(-10, -26, 7.5, 9, INK, FLAT) + ellipse(10, -26, 7.5, 9, INK, FLAT) + circle(-8, -28, 2.6, WHITE, FLAT) + circle(12, -28, 2.6, WHITE, FLAT) + shape("M0,-17 l-4,6 h8Z", INK, FLAT) + line("M-10,-5 Q0,2 10,-5 M-4,-4 V1 M4,-4 V1", INK, 2.6)}${hat}</g>`;
const bonesBody = pants => line("M0,-46 V-12", INK, 12) + line("M0,-46 V-12", BONE, 6) + [-40, -31, -22].map((y, i) => line(`M${-17 + i * 3},${y} Q0,${y + 7} ${17 - i * 3},${y}`, INK, 10) + line(`M${-17 + i * 3},${y} Q0,${y + 7} ${17 - i * 3},${y}`, BONE, 5)).join("") + shape("M-18,-14 H18 L32,0 H12 L0,-6 L-12,0 H-32Z", pants) + ellipse(-31, -1, 9, 6, BONE, thin) + ellipse(31, -1, 9, 6, BONE, thin);
const bones = (x, size, hat, pants) => `<g transform="translate(${x},-8) scale(${size})"><g class="bonesy">${bonesBody(pants)}<g transform="translate(0,-46)">${skull(hat)}</g></g></g>`;
const boneScarf = shape("M-27,-34 C-25,-62 25,-62 27,-34 Q0,-44 -27,-34Z", H.red) + shape("M25,-38 L43,-46 L39,-35 L44,-24 L26,-31Z", H.red);
const boneHat = shape("M-42,-36 C-38,-48 -24,-52 -20,-66 Q0,-80 20,-66 C24,-52 38,-48 42,-36 Q0,-56 -42,-36Z", H.navy) + line("M-36,-40 Q0,-57 36,-40", H.gold, 5);

/* ============================================================
   ROUND 1: the cave is much too dark
   ============================================================ */
const NIGHT = "#0C1A22", hoard = shape("M-34,0 C-30,-20 -14,-24 0,-22 C16,-26 32,-16 36,0Z", H.gold) + [[-16, -8], [2, -14], [18, -7]].map(([x, y]) => ellipse(x, y, 8, 5, H.glow, thin)).join("");
const eyesAt = (x, y) => `<g>${circle(x - 9, y, 6, H.cream, FLAT) + circle(x + 9, y, 6, H.cream, FLAT) + circle(x - 11, y, 2.6, INK, FLAT) + circle(x + 7, y, 2.6, INK, FLAT)}</g>`;
addScene("darkcave", {
  half: 58, tall: true,
  art: () => bones(-24, 1, boneScarf, "#5F7F8C") + bones(52, 1, boneHat, "#A6533F") + at(14, 4, .8, hoard) +
    `<g class="dark">${[-74, -62, -50].map((x, i) => shape(`M${x},-2000 Q${x + 16 - i * 4},-60 ${x - 6},2000 H1800 V-2000Z`, NIGHT, `${FLAT} opacity="${[.4, .55, .86][i]}"`)).join("")}<g class="peek">${eyesAt(-24, -82) + eyesAt(52, -82)}</g></g>`,
  async solve(prop) {
    const x = OBSTACLE_X + 14, y = Math.max(view.top + 66, -172);
    await prop.move({ x, y, size: .82, turn: 0 }, .8, 20);
    Sound.play("magic");
    const glow = document.createElementNS("http://www.w3.org/2000/svg", "g");
    glow.innerHTML = circle(x, y, 210, H.glow, `${FLAT} opacity=".12"`) + circle(x, y, 110, H.glow, `${FLAT} opacity=".16"`);
    $("obstacle").append(glow, prop.el);               // the lantern stays where it is
    const dark = part$("dark");
    await animate(1.1, t => { dark.setAttribute("opacity", 1 - smooth(t)); glow.setAttribute("opacity", smooth(t)); });
    dark.remove();
    await wait(.35);
    /* Somebody can see! Off go their heads, around they go, and down they come */
    Sound.play("rattle");
    const heads = all$("skull"), both = all$("bonesy");
    await animate(.6, t => both.forEach((b, i) => place(b, 2.4 * Math.sin(t * 50 + i), 0, 3 * Math.sin(t * 34 + i * 2))));
    Sound.play("whee");
    await animate(1, t => heads.forEach((h, i) => place(h, 76 * (i ? -1 : 1) * smooth(t), -(i ? 74 : 44) * arc(t), 360 * smooth(t) * (i ? -1 : 1))));
    Sound.play("clunk");
    await animate(1.1, t => both.forEach((b, i) => place(b, 0, -9 * Math.abs(Math.sin(t * Math.PI * 4)), 9 * Math.sin(t * Math.PI * 4) * (i ? -1 : 1) * (t < 1))));      // wrong heads. Who cares? Dance!
  },
});

/* ============================================================
   ROUND 2: the other ship is just too far to hop
   ============================================================ */
const post = x => box(x - 5, -34, 10, 34, H.wood, 3) + circle(x, -36, 8, H.gold);
const flyingFish = shape("M22,0 L42,-14 L38,2 L42,16Z", "#D98A4E") + shape("M-34,2 C-22,-20 12,-20 26,0 C12,20 -22,20 -34,2Z", "#E9B04E") + circle(-18, -3, 4, INK, FLAT) + line("M-28,7 q6,4 10,0", INK, 2.6);
addScene("shipgap", {
  half: 58,
  art: () => post(-58) + post(58) + `<g class="fishy"><g class="bobber">${at(0, 66, .9, flyingFish, 16)}${line("M-34,80 q8,-8 17,0 t17,0 t17,0 t17,0", H.foam, 4)}</g></g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X, y: -96, size: 1.2, turn: 24 }, .6);
    await prop.move({ y: -3, size: 1.24 }, .25);
    Sound.play("clunk");
    $("obstacle").append(prop.el);                     // the plank stays, behind the player
    await animate(.7, t => prop.el.setAttribute("transform", `translate(${OBSTACLE_X},${-3 + 4 * Math.sin(t * 28) * (1 - t)}) scale(1.24,${mix(1.24, .8, t)}) rotate(24)`));
    /* Both ships cheer. All they ever had in those cannons was confetti */
    for (const [x, y, way] of [[118, -86, 1], [216, -92, -1]]) {
      Sound.play("softboom");
      burst(x, y, 7, ["#E6ECE8", "#D8E0DC"], { fast: 60, fall: -20, seconds: 1, size: 9 });
      burst(x + 14 * way, y - 8, 22, CONFETTI, { fast: 150, fall: 130, seconds: 1.7, size: 5, paper: true });
      await wait(.35);
    }
    Sound.play("splash");
    drops(OBSTACLE_X - 34, 40, 10);
    part$("fishy").remove();
    const fish = addEffect(at(0, 0, 1, flyingFish));
    await animate(1.1, t => place(fish, OBSTACLE_X + mix(34, -34, t), 44 - 170 * arc(t), mix(64, -64, t)));
    fish.remove();
    Sound.play("splash");
    drops(OBSTACLE_X - 34, 44, 12);
    await wait(.3);
  },
});

/* ============================================================
   ROUND 3: the muddiest pigs in town
   ============================================================ */
const PIG = "#EFA79C", MUD = "#6B4B33";
const piglet = (x, y, size, way = 1) => `<g class="piggy" transform="translate(${x},${y}) scale(${size})"><g class="shaker"><g transform="scale(${way},1)">
  ${line("M34,-34 q12,-2 9,-11 q-7,-4 -7,4 q2,9 13,5", INK, 8) + line("M34,-34 q12,-2 9,-11 q-7,-4 -7,4 q2,9 13,5", PIG, 3.5)}${[-20, -6, 14, 26].map(a => box(a - 6, -14, 12, 15, deeper(PIG, .1), 4)).join("")}${ellipse(6, -34, 36, 27, PIG)}
  ${shape("M-34,-66 L-42,-84 L-22,-76Z M-4,-72 L6,-87 L10,-66Z", PIG)}${ellipse(-15, -50, 25, 23, PIG)}${ellipse(-24, -44, 13, 9.5, "#F9C8BE")}${ellipse(-28, -44, 2.6, 4, INK, FLAT) + ellipse(-20, -44, 2.6, 4, INK, FLAT)}${circle(-26, -59, 3.6, INK, FLAT) + circle(-6, -58, 3.6, INK, FLAT)}${line("M-24,-32 Q-15,-26 -7,-33", INK, 3)}
  <g class="mud">${shape("M-4,-60 C12,-66 42,-56 43,-32 C44,-22 36,-26 34,-16 C31,-6 25,-14 20,-18 C14,-6 6,-14 4,-22 C-6,-20 -2,-34 4,-40 C-6,-46 -12,-54 -4,-60Z", MUD, thin) + shape("M-40,-60 C-38,-74 -16,-78 -8,-70 C-6,-62 -14,-64 -16,-58 C-20,-50 -24,-64 -30,-58 C-34,-50 -41,-52 -40,-60Z", MUD, thin) + shape("M-26,-15 h12 v14 h-12Z M20,-15 h12 v14 h-12Z", MUD, thin) + circle(-34, -34, 5, MUD, thin)}</g></g></g></g>`;
const rail = (x, w) => box(x, -42, w, 9, H.plank, 3) + box(x, -22, w, 9, H.plank, 3) + rows(Math.floor(w / 42) + 1, 42, a => box(a - 5, -54, 10, 54, H.wood, 3), x + 4);
addScene("muddypigs", {
  half: 68,
  art: () => at(0, -12, 1, rail(-72, 134)) + `<g class="puddle">${shape("M-82,6 C-88,-10 -40,-14 0,-11 C44,-15 88,-8 80,7 C70,20 -70,22 -82,6Z", MUD)}${line("M-52,4 h20 M10,8 h26", paler(MUD, .2), 4)}</g>` + piglet(46, -6, .8, -1) + piglet(4, -8, .72) + piglet(-30, 4, 1.08),
  async solve(prop) {
    const pigs = all$("piggy"), order = [2, 1, 0], spots = [[-30, -40], [4, -34], [46, -34]];
    for (let i = 0; i < 3; i++) {
      const [x, y] = spots[i], mud = pigs[order[i]].querySelector(".mud");
      await prop.move({ x: OBSTACLE_X + x, y, size: .56, turn: 0 }, i ? .3 : .6, 30);
      Sound.play("squeak");
      const suds = burst(OBSTACLE_X + x, y - 8, 10, ["#E8F6F6", WHITE], { fast: 60, fall: -50, seconds: .9, size: 8 });
      await animate(.62, t => {
        prop.el.setAttribute("transform", `translate(${OBSTACLE_X + x + 20 * Math.sin(t * Math.PI * 6)},${y + 9 * Math.sin(t * Math.PI * 3)}) rotate(${14 * Math.sin(t * Math.PI * 6)}) scale(.56)`);
        mud.setAttribute("opacity", 1 - t);
      });
      mud.remove();
      if (i === 2) await suds;
    }
    prop.vanish();
    /* All clean! And now for everybody standing nearby... */
    Sound.play("sweep");
    drops(OBSTACLE_X - 40, -44, 14); drops(OBSTACLE_X + 40, -40, 12);
    const shakers = all$("shaker");
    await animate(1, t => {
      shakers.forEach((s, i) => s.setAttribute("transform", `rotate(${11 * Math.sin(t * 58 + i) * arc(t)}) scale(${1 + .1 * Math.sin(t * 58 + i) * arc(t)},1)`));
      blob.tilt = -7 * arc(t); blob.draw();
    });
    blob.mood("giggle"); Sound.play("giggle");
    const puddle = part$("puddle");
    await animate(.7, t => {                            // and out of the way they trot
      puddle.setAttribute("transform", `scale(${1 - .3 * smooth(t)},${1 - smooth(t)})`);
      pigs.forEach((p, i) => { const [x, y, s] = [[46, -6, .8], [4, -8, .72], [-30, 4, 1.08]][i]; p.setAttribute("transform", `translate(${x},${mix(y, -5, smooth(t)) - 10 * Math.abs(Math.sin(t * Math.PI * 2 + i))}) scale(${mix(s, s * .84, smooth(t))})`); });
    });
  },
});

/* ============================================================
   ROUND 4: going, going... gone! So are the chickens
   ============================================================ */
const chick = color => `${line("M-5,-8 V0 M6,-8 V0", ORANGE, 4)}<g class="flap">${shape("M-26,-24 Q-38,-34 -32,-46 Q-20,-44 -14,-32Z", color)}${ellipse(0, -22, 24, 18, color)}${circle(16, -42, 13, color)}${shape("M8,-53 q1,-10 7,-6 q5,-7 9,1 q6,1 2,8Z", RED, thin)}${shape("M28,-44 L41,-39 L28,-35Z", ORANGE, thin)}${ellipse(27, -31, 3.6, 6, RED, thin)}${circle(19, -44, 3, INK, FLAT)}${shape("M-14,-24 Q-2,-14 9,-26 Q6,-8 -6,-9 Q-15,-12 -14,-24Z", deeper(color, .14), thin)}</g>`;
const HENS = [[-44, 4, 1, WHITE, 1], [-6, 12, .92, "#D9A06A", -1], [26, 2, .8, "#F0D9A6", 1]];
const COOP_X = 62, coopBack = shape("M-34,0 V-54 L0,-76 L34,-54 V0Z", "#4B3728"), coopFront = shape("M-42,-50 L0,-80 L42,-50 L36,-42 L0,-67 L-36,-42Z", H.red) + [-28, -9, 9, 28].map(x => box(x - 3.5, -32, 7, 32, H.plank, 2)).join("") + box(-36, -34, 72, 8, H.plank, 3) + box(-36, -7, 72, 8, H.plank, 3);
const coins = n => rows(n, 13, (x, i) => circle(x, (i % 2) * -9 + 3, 8, H.gold, thin), -6.5 * (n - 1));
const shout = (x, y, inside, k) => `<g transform="translate(${x},${y})"><g class="bidding" style="animation-delay:${-k * 1.5}s">${shape("M-34,-20 Q-34,-28 -24,-28 H24 Q34,-28 34,-20 V8 Q34,16 24,16 H4 L-6,29 L-9,16 H-24 Q-34,16 -34,8Z", WHITE)}${at(0, -5, .95, inside)}</g></g>`;
const mallet = `<g class="mallet">${line("M0,0 L0,-30", INK, 11) + line("M0,0 L0,-30", H.plank, 5) + box(-17, -42, 34, 17, H.wood, 4) + circle(0, 0, 8, "#B79AC4")}</g>`;
addScene("chickenrun", {
  half: 62, tall: true,
  art: () => `<g transform="translate(-32,-52) scale(.98)"><g class="caller">${mate("#B79AC4", H.navy, { hat: "big", hatColor: "#3A2F36", beard: "#7A4A32", smile: "M-12,-36 Q0,-22 13,-37" })}</g></g>` +
    `<g transform="translate(14,-54)">${mallet}</g>` + `<g class="bids">${shout(34, -146, coins(1), 0) + shout(34, -146, coins(2), 1) + shout(34, -146, coins(4), 2)}</g>` +
    `<g transform="translate(${COOP_X},0) scale(.9)">${coopBack}</g><g class="flock">${HENS.map(([x, y, s, color, way], i) => `<g class="henny" transform="translate(${x},${y}) scale(${s})"><g class="hopper" style="animation-delay:-${i * .23}s"><g class="facing" transform="scale(${way},1)">${chick(color)}</g></g></g>`).join("")}</g><g transform="translate(${COOP_X},0) scale(.9)">${coopFront}</g>`,
  async solve(prop) {
    const hens = all$("henny"), facing = all$("facing"), caller = part$("caller"), gavel = part$("mallet"), hat = caller.querySelector(".hat");
    part$("bids").remove();
    /* Dinner is served, right by the coop */
    await prop.move({ x: OBSTACLE_X + COOP_X + 14, y: -112, size: .72 }, .6, 20);
    await prop.move({ turn: -118 }, .3);
    const seeds = i => burst(OBSTACLE_X + COOP_X - 16, -84, 9, ["#F6CF52", "#E0912E"], { fast: 34, fall: 330, seconds: .65, size: 4 });
    for (let i = 0; i < 3; i++) { Sound.play("crunch"); seeds(i); await wait(.2); }
    facing.forEach(f => f.setAttribute("transform", "scale(1,1)"));
    Sound.play("cluck");
    /* Two of them march right in. The last one is in much too much of a hurry */
    const run = (i, to, high, seconds, steps, size) => { const [x, y, s] = HENS[i]; return animate(seconds, t => hens[i].setAttribute("transform", `translate(${mix(x, to[0], smooth(t))},${mix(y, to[1], smooth(t)) - high * arc(t) - 13 * Math.abs(Math.sin(t * Math.PI * steps))}) rotate(${10 * Math.sin(t * Math.PI * steps * 2)}) scale(${mix(s, size, t)})`)); };
    seeds(3);
    await run(2, [COOP_X + 11, -3], 0, .6, 3, .62);
    Sound.play("cluck");
    await run(1, [COOP_X - 13, -3], 0, .75, 4, .62);
    Sound.play("whee");
    prop.vanish();
    await run(0, [COOP_X - 2, -62], 70, 1.1, 5, .78);
    Sound.play("boing");
    burst(OBSTACLE_X + COOP_X, -84, 9, [WHITE, H.cream], { fast: 90, fall: 60, seconds: 1.1, size: 7, draw: (size, color) => ellipse(0, 0, size * 1.6, size * .7, color) });
    await wait(.25);
    /* SOLD! */
    for (let i = 0; i < 3; i++) {
      await animate(.2, t => gavel.setAttribute("transform", `rotate(${62 * arc(t * .5)})`));
      Sound.play("clunk");
      gavel.setAttribute("transform", "");
    }
    Sound.play("fanfare");
    coinBits(OBSTACLE_X - 30, -120, 26);
    await animate(1.5, t => {                           // there goes the hat
      hat.setAttribute("transform", `translate(0,${-66 * arc(t)}) rotate(${720 * smooth(t)} 0 -86)`);
      caller.setAttribute("transform", `translate(0,${-12 * Math.abs(Math.sin(t * Math.PI * 4))}) rotate(${13 * Math.sin(t * Math.PI * 4) * (t < 1)})`);
    });
  },
});

/* ============================================================
   ROUND 5: a dog who will not be talked into anything
   ============================================================ */
const CELL = [26, 164], CELL_TOP = -152, GATE = [54, 126];
const bar = (x, from = CELL_TOP + 6, to = -4) => tube(`M${x},${from} V${to}`, "#8E9693", 4.5, 5);
const keyRing = `<circle r="11" fill="none" stroke="${INK}" stroke-width="9"/><circle r="11" fill="none" stroke="${H.gold}" stroke-width="4.5"/>` + [22, -18].map(a => `<g transform="rotate(${a}) translate(0,11)">${line("M0,0 V24 M0,24 H8 M0,16 H7", INK, 9) + line("M0,0 V24 M0,24 H8 M0,16 H7", H.gold, 4.5)}</g>`).join("");
/* What the prisoners have tried so far: a boot on a stick */
const oldBoot = `<g class="swaying">${line("M0,0 V22", INK, 4)}${shape("M-9,20 H9 V40 L22,46 Q24,56 14,56 H-9Z", "#7A5A44")}</g>`;
addScene("jaildog", {
  half: 62, friend: [90, -2], tall: true,
  art: () => box(CELL[0], CELL_TOP, CELL[1] - CELL[0], -CELL_TOP, "#2A3338", 0, FLAT) + wash(`M${CELL[0]},-20 H${CELL[1]} V0 H${CELL[0]}Z`, "#4A4F4C") + box(CELL[0], -56, CELL[1] - CELL[0], 10, H.wood, 0) + `<clipPath id="cellview"><path d="M${CELL[0]},${CELL_TOP} H${CELL[1]} V0 H${CELL[0]}Z"/></clipPath><g class="mates" clip-path="url(#cellview)"><g transform="translate(51,-56) scale(.7)"><g class="jolly1">${mate("#8FB08A", "#C9B891", { hatColor: H.red })}</g></g><g transform="translate(136,-56) scale(.7)"><g class="jolly2">${mate("#D9A06A", "#5F7F8C", { hatColor: H.navy, beard: "#D8CDB8" })}</g></g></g>` +
    `<g class="pole">${line("M36,-92 L4,-166", INK, 8) + line("M36,-92 L4,-166", H.plank, 4)}<g transform="translate(4,-166) scale(.86)">${oldBoot}</g></g>` +
    `<g class="dogplace" transform="translate(-20,4)">${OBSTACLES.dog.art().replaceAll(RED, H.red)}<g class="stubborn">${shape("M-33,-97 V-104 H-17 V-97Z M-7,-97 V-104 H9 V-97Z", TAN, FLAT)}${line("M-32,-97 H-18 M-6,-97 H8", INK, 3.4)}</g><g class="keys" transform="translate(-16,-54)">${keyRing}</g></g>`,
  /* the middle of the door is a window, so there is no mistaking who is in there */
  front: () => [34, 156].map(x => bar(x)).join("") + `<g class="gate">${[GATE[0] + 4, GATE[1] - 4].map(x => bar(x)).join("")}${[74, 90, 106].map(x => bar(x, CELL_TOP + 6, -132) + bar(x, -28)).join("")}${box(GATE[0], -128, GATE[1] - GATE[0], 9, "#7B8481", 2)}${box(GATE[0], -34, GATE[1] - GATE[0], 9, "#7B8481", 2)}<g class="lock">${box(GATE[1] - 20, -66, 26, 34, H.gold, 5)}${circle(GATE[1] - 7, -52, 5, INK, FLAT)}${line(`M${GATE[1] - 7},-50 V-42`, INK, 4)}</g></g>` + box(CELL[0] - 8, CELL_TOP - 14, CELL[1] - CELL[0] + 16, 20, "#96938A", 4) + box(CELL[0] - 8, -7, CELL[1] - CELL[0] + 16, 10, "#96938A", 3),
  async solve(prop) {
    const dog = part$("dogplace"), pup = part$("pup"), keys = part$("keys");
    await prop.move({ x: OBSTACLE_X - 58, y: -78, size: .62, turn: 20 }, .7, 60);
    part$("stubborn").remove();                        // wait. Is that...?
    Sound.play("woof");
    part$("tail").classList.add("wag");
    await animate(.6, t => dog.setAttribute("transform", `translate(-18,${4 - 16 * Math.abs(Math.sin(t * Math.PI * 2))}) rotate(${-5 * arc(t)})`));
    /* Down go the keys */
    const ring = addEffect(at(0, 0, 1, keyRing)), from = [OBSTACLE_X - 34, -50], floor = [OBSTACLE_X + 8, -30], lock = [OBSTACLE_X + GATE[1] - 7, -52];
    keys.remove();
    prop.move({ x: OBSTACLE_X - 34, y: -64, turn: 0 }, .3).then(() => { prop.el.remove(); part$("hungry").setAttribute("visibility", "hidden"); part$("fed").setAttribute("visibility", "visible"); Sound.play("munch"); });
    await animate(.45, t => place(ring, mix(from[0], floor[0], t), mix(from[1], floor[1], t * t) - 26 * arc(t), 200 * t));
    Sound.play("jingle");
    await wait(.25);
    animate(.6, t => dog.setAttribute("transform", `translate(${mix(-18, -26, smooth(t))},${mix(4, -13, smooth(t)) - 12 * arc(t)}) scale(${1 - .16 * smooth(t)})`));
    await animate(.6, t => place(ring, mix(floor[0], lock[0], smooth(t)), mix(floor[1], lock[1], smooth(t)) - 54 * arc(t), 200 - 200 * t));
    Sound.play("unlock");
    await animate(.35, t => place(ring, ...lock, 90 * smooth(t)));
    ring.remove();
    await wait(.15);
    Sound.play("creak");
    await animate(.8, t => { const s = smooth(t); front$("gate").setAttribute("transform", `translate(${GATE[0] * .86 * s},0) scale(${1 - .86 * s},1)`); });
    friend.mood("happy");
    stepOut();
    part$("pole").remove();
    friend.y = 0;
    const cheer = (seconds) => animate(seconds, t => ["jolly1", "jolly2"].forEach((name, i) => part$(name).setAttribute("transform", `translate(0,${-12 * Math.abs(Math.sin(t * Math.PI * seconds * 2 + i))}) rotate(${7 * Math.sin(t * Math.PI * seconds * 2 + i) * (t < 1)})`)));
    cheer(3);
    await friend.hopTo(OBSTACLE_X + 12, true);
    await hooray();
    /* The captain's own treasure was in there with them */
    const chest = $("snack");
    chest.removeAttribute("visibility");
    Sound.play("whee");
    await animate(.6, t => chest.setAttribute("transform", `translate(0,${-300 * (1 - t * t)})`));
    chest.removeAttribute("transform");
    Sound.play("thud");
    burst(SNACK_X, 0, 10, [H.sand, H.cream], { fast: 90, fall: 60, seconds: .7, size: 6 });
    await wait(.25);
  },
});

/* ============================================================
   THROUGH THE DOOR. It opens, they walk in, it gets dark, and the next round begins
   ============================================================ */
/* Everything is dark but a circle, "r" wide */
const iris = (x, y) => { const g = addEffect(""); return { set(r) { g.innerHTML = `<path fill-rule="evenodd" fill="#0C1A26" d="M-4000,-4000 H4000 V4000 H-4000Z M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0Z"/>`; }, done() { g.remove(); } }; };
const DOOR_X = 316, FAR = 700;
let arriving = false;

/* The parts of going through a door. A place whose way out is a ride puts them together its own way (DEPARTURES in bayplay.js) */
const leaving = {
  async openDoor(seconds, sound) {
    const door = $("background").querySelector(".exit"), way = door.dataset.way, leaves = [...door.querySelectorAll(".leaf")];
    Sound.play(sound || (way === "lift" ? "stone" : "creak"));
    await animate(seconds || (way === "lift" ? 1.2 : .8), t => {
      const s = smooth(t);
      for (const leaf of leaves) leaf.setAttribute("transform", way === "lift" ? `translate(${1.4 * Math.sin(t * 60) * (1 - t)},${-112 * s})` : `translate(${34 * leaf.dataset.side * s},0) scale(${1 - .92 * s},1)`);
    });
    Sound.play("sparkle");
  },
  /* Smaller and smaller, all the way inside. "floor" is how high the doorstep is */
  goInside: (floor = 0, less = .5) => animate(1.1, t => {
    const s = smooth(t);
    blob.y = floor - 9 * s - 6 * Math.abs(Math.sin(t * Math.PI * 3)) * (blob.rolls ? 0 : 1);
    blob.wide = blob.tall = 1 - less * s;
    blob.draw();
    $("blob").setAttribute("opacity", Math.min(1, (1 - t) * 4));
  }),
  async darken(x, y) { const dark = iris(x, y); await animate(.6, t => dark.set(FAR * (1 - smooth(t)))); },
  async lighten(x, y) { const dark = iris(x, y); dark.set(0); await animate(.6, t => dark.set(FAR * smooth(t))); dark.done(); },
};
globalThis.DEPARTURES = {};
globalThis.openWay = leaving.openDoor;      // for a place where solving the puzzle opens the door (mansionplay.js)

globalThis.throughDoor = async next => {
  let to = [DOOR_X, -46];
  if (DEPARTURES[placeNow]) to = await DEPARTURES[placeNow](leaving);
  else {
    await leaving.openDoor();
    await blob.hopTo(DOOR_X);
    await leaving.goInside();
  }
  await leaving.darken(...to);
  arriving = true;
  return playLevel(next);
};
/* The dark opens up again, around whoever is coming in */
globalThis.comeThrough = () => {
  if (!arriving) return;
  arriving = false;
  leaving.lighten(40, -46);
};
}
