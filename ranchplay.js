/* ============================================================
   PLAYING AT THE RANCH. A level for just four of the characters, and all four
   are in every round: whoever is playing, and the other three (the crew).

   The first part is the crew: where they stand, what they do while they wait,
   and how they come along. Any theme in levels.js with a "crew" gets one.
   The second part is the six rounds. It works just like bayplay.js, with a few extras:
     stand   where whoever is playing waits
     crew    where the other three go: { name: [x, floor, size] }. "floor" is how high up
             they stand (up is negative), so the ones in back are higher and smaller
     arrive  anything that has to happen before the choices appear
   The small one is always the one in the hammock, on the trampoline, and on the swing,
   even when somebody else is playing. Nobody is ever there twice.
   The backgrounds are in ranch.js.
   ============================================================ */

/* ============================================================
   THE CREW
   ============================================================ */
const crew = [];                                         // whoever is here besides the player
const SMALL_ONE = "shaggy", PUSHER = "golfer";
const whoIs = name => name === character ? blob : crew.find(one => one.who === name);

/* Who is in front of whom. Somebody sitting on something (floor below 0) is behind whatever is in "front": the hammock, the net, the table.
   Everybody else is standing on the ground in front of it, and the nearest ones are drawn last */
function restack() {
  const all = [...crew, blob].sort((a, b) => a.floor - b.floor), up = all.filter(one => one.floor < 0), down = all.filter(one => one.floor >= 0);
  const beside = down.filter(one => one !== blob && one.x > OBSTACLE_X && one.floor < 12);      // next to the treat, and a little behind it
  const back = crew.length ? [$("friend"), $("front"), $("helper"), ...beside.map(one => $(one.el)), $("snack")] : [$("snack"), $("friend"), $("front"), $("helper")];
  $("effects").before(...up.map(one => $(one.el)), ...back, ...down.filter(one => !beside.includes(one)).map(one => $(one.el)));
}

/* They move in all the same ways as the blob, only smaller and farther back */
function addCrew(who, [x, floor = 0, size = 1]) {
  const one = Object.create(blob, { el: { value: "crew" + crew.length }, who: { value: who } });
  one.start(x);
  Object.assign(one, { floor, size });
  one.draw();
  crew.push(one);
  return one;
}
function gatherCrew(level) {
  const theme = THEMES[levelOf(levelNumber)];
  if (!theme.crew) return;
  const spots = OBSTACLES[level.obstacle].crew();
  for (const who of theme.crew) if (who !== character) { const one = addCrew(who, spots[who]); one.looksOnly = spots[who][3]; relax(one); }
  restack();
}
/* A turn for one of them, while the player is thinking. The ones who are sitting down only look around */
function crewTurn() {
  const one = pick(crew), p = PERSONALITIES[one.who], some = Object.fromEntries(Object.entries(p.idle).filter(([name]) => !one.looksOnly || JUST_LOOKS.has(name)));
  return perform(one, MOVES[Object.keys(some).length ? chooseMove("crew-" + one.who, some, one.who) : "smile"]);
}
const crewMood = (name, but) => crew.forEach(one => { if (one !== but) one.mood(name); });
/* Somebody thought that was very funny */
function crewLaughs() {
  if (!crew.length) return;
  const one = pick(crew);
  one.mood("giggle");
  setTimeout(() => { if (crew.includes(one)) relax(one); }, 1300);
}
/* From one spot to another in one hop, getting bigger or smaller on the way */
function hopInto(one, { x = one.x, floor = 0, size = 1 }, seconds = .6, jump = 34) {
  const from = { x: one.x, floor: one.floor, size: one.size };
  Sound.play("boing");
  let turned = false;
  return animate(seconds, t => { const s = smooth(t); if (t >= .5 && !turned) { turned = true; one.floor = floor; restack(); } one.x = mix(from.x, x, s); one.floor = mix(from.floor, floor, s); one.size = mix(from.size, size, s); one.y = -jump * arc(t); one.draw(); }).then(() => { one.y = 0; one.draw(); });
}
/* Everybody comes over for a bite, side by side */
function crewComes() {
  stepOut();                                             // whatever was in front of them is behind them now
  const from = { floor: blob.floor, size: blob.size };   // and whoever is playing is back on the ground, at the usual size
  animate(.3, t => { blob.floor = mix(from.floor, 0, t); blob.size = mix(from.size, 1, t); }).then(restack);
  const line = [...crew].sort((a, b) => a.x - b.x);
  line.forEach((one, i) => { one.mood("happy"); one.looksOnly = false; hopInto(one, { x: SNACK_X - 322 + 84 * i, floor: 0, size: .88 }, .7); });
  restack();
}
/* Through the door, one after another */
const CREW_EXITS = ["ranchoaks", "ranchfield", "ranchswings", "ranchlounge", "ranchkitchen"];
for (const place of CREW_EXITS) DEPARTURES[place] = async ({ openDoor, goInside }) => {
  await openDoor();
  await blob.hopTo(316);
  const following = [...crew].sort((a, b) => b.x - a.x).map(async (one, i) => {
    await wait(.25 + i * .3);
    const from = { x: one.x, size: one.size }, el = $(one.el);
    await animate(1.1, t => { const s = smooth(t); one.x = mix(from.x, 316, s); one.y = -9 * Math.abs(Math.sin(t * Math.PI * 4)); one.size = from.size * (1 - .4 * Math.max(0, s * 2 - 1)); one.draw(); el.setAttribute("opacity", Math.min(1, (1 - t) * 6)); });
  });
  await Promise.all([goInside(), ...following]);
  return [316, -46];
};

/* This level is for four of them. If somebody else is playing, choose who goes */
function chooseTraveler(level) {
  show("puzzles");
  levelShown = level;
  const grid = $("puzzlegrid");
  grid.innerHTML = "";
  fitCards(grid, THEMES[level].crew.length);
  for (const who of THEMES[level].crew) addButton(grid, who, characterPicture(who), () => { character = who; saveCharacter(); Sound.play("boing"); sayAnything(who, .15); openPuzzles(level); }).classList.add("traveler");
}

/* The present is open: here come the other three, in theirs */
function crewDressesUp(level) {
  const theme = THEMES[level];
  if (!theme.crew) return;
  dressedFor = { everyone: true, outfits: theme.outfits };
  const spots = [[42, 0, .96], [224, 0, .96], [314, 0, .96]];
  theme.crew.filter(who => who !== character).forEach((who, i) => { const one = addCrew(who, spots[i]), side = one.x < 180 ? view.left - 60 : view.right + 60, x = one.x; one.x = side; one.draw(); one.mood("happy"); wait(.2 + .25 * i).then(() => hopInto(one, { x, size: .96 }, .8, 60)); });
}

{                                         // everything from here on is only for the six rounds
const R = RANCHLAND, thin = 'stroke-width="2.5"', X = OBSTACLE_X;
const at = (x, y, size, art, turn = 0) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${size})">${art}</g>`;
const place = (el, x, y, turn = 0, size = 1, tall = size) => el.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${turn.toFixed(1)}) scale(${size.toFixed(3)},${tall.toFixed(3)})`);
const smallIsPlaying = () => character === SMALL_ONE;
/* Hanging from something: they turn around the point it hangs from */
const hang = (one, turn, y) => $(one.el).setAttribute("transform", `rotate(${turn} ${X} ${y})`);
const letGo = one => $(one.el).removeAttribute("transform");
/* The ones who are only watching. They stand on the ground, so their floor is never below 0 */
const watching = (order, spots) => Object.fromEntries(order.filter(who => who !== character).slice(0, spots.length).map((who, i) => [who, spots[i]]));
const chair = x => line(`M${x - 22},-34 L${x - 25},-2 M${x + 22},-34 L${x + 25},-2`, INK, 9) + line(`M${x - 22},-34 L${x - 25},-2 M${x + 22},-34 L${x + 25},-2`, R.wood, 4.5) + box(x - 30, -38, 60, 9, "#8E5F3C", 3) + box(x - 28, -96, 56, 40, "#8E5F3C", 8);
const thinking = (inside, x = 0, y = 0) => at(x, y, 1, thought(inside));
const hideThought = () => $("obstacle").querySelectorAll(".sad").forEach(el => el.setAttribute("visibility", "hidden"));
function addRound(name, { stand, crew: spots, arrive, ...rest }) {
  addScene(name, { front: () => "", half: 60, tall: true, ...rest });
  Object.defineProperty(OBSTACLES[name], "half", { get: () => X - 50 - stand() });
  Object.assign(OBSTACLES[name], { crew: spots, arrive });
}

/* ---------- New objects to choose from ---------- */
const littleSteps = shape("M-46,42 V12 H-16 V-10 H14 V-32 H46 V42Z", R.wood) + line("M-16,14 V40 M14,-8 V40", deeper(R.wood, .24), 4) + box(-50, 6, 38, 10, "#D9A66E", 3) + box(-20, -16, 38, 10, "#D9A66E", 3) + box(10, -38, 40, 10, "#D9A66E", 3);
/* A big wooden button with a happy face, for scratching things off */
const token = r => circle(0, 0, r, "#D9A05E") + circle(0, 0, r * .78, "#EFC98C", thin) + circle(-r * .28, -r * .16, r * .09, INK, FLAT) + circle(r * .28, -r * .16, r * .09, INK, FLAT) + line(`M${-r * .32},${r * .14} Q0,${r * .5} ${r * .32},${r * .14}`, INK, r * .1);
Object.assign(ITEMS, { littlesteps: littleSteps, token: token(42) });
/* This one is a person! It is drawn fresh each time, so he has on whatever he is wearing */
Object.defineProperty(ITEMS, "biggentlepush", { enumerable: true, configurable: true, get: () => `<g stroke="none" transform="translate(0,56) scale(1.12)">${characterArt(PUSHER)}</g>` });

/* ---------- New treats ---------- */
SNACKS.smore = at(0, -3, 1, box(-27, -13, 54, 13, "#D99B4E", 3) + shape("M-29,-16 H29 L26,-9 Q20,-9 18,-3 Q14,-9 8,-9 H-10 Q-13,-1 -18,-9 H-26Z", "#6B4029", thin) + shape("M-26,-34 Q0,-40 26,-34 Q34,-26 27,-16 Q14,-12 8,-16 Q0,-10 -8,-16 Q-22,-11 -28,-17 Q-33,-26 -26,-34Z", WHITE) + box(-27, -48, 54, 14, "#E0A65A", 3) + [-15, 0, 15].map(x => circle(x, -41, 1.8, "#A8692F", FLAT)).join(""));
SNACKS.peachyogurt = shape("M-26,-40 H26 L20,-2 H-20Z", WHITE) + shape("M-24.4,-30 H24.4 L22,-13 H-22Z", "#F6A66B", FLAT) + circle(-6, -21, 7, "#F28C4C", thin) + shape("M-5,-28 q6,-7 11,-3 q-4,6 -11,3Z", "#7C9A52", thin) + shape("M-29,-40 C-28,-54 -14,-52 -10,-58 C-4,-66 10,-62 12,-55 C24,-54 29,-48 29,-40Z", "#FBD9B4") + shape("M2,-61 C6,-72 20,-70 21,-60 C18,-55 8,-54 2,-61Z", "#F6A34E", thin) + line("M-14,-50 L-26,-72", INK, 9) + line("M-14,-50 L-26,-72", "#C9D3D8", 4.5);
SNACKS.banana = at(2, -30, .82, ITEMS.banana);
SNACKS.marshmallow = shape("M-24,-40 C-26,-52 26,-52 24,-40 V-9 C26,3 -26,3 -24,-9Z", WHITE) + `<ellipse cx="0" cy="-41" rx="22" ry="7" fill="#FFFDF6" ${thin}/>` + circle(-8, -24, 2.6, INK, FLAT) + circle(8, -24, 2.6, INK, FLAT) + line("M-4,-18 Q0,-14 4,-18", INK, 2.6) + circle(-13, -19, 3, "#F7B9A8", FLAT) + circle(13, -19, 3, "#F7B9A8", FLAT);
const noodle = (x, y, turn) => at(x, y, 1, line("M-8,3 Q0,-8 8,3", deeper("#F5B83C", .4), 10) + line("M-8,3 Q0,-8 8,3", "#F8C64E", 6), turn);
SNACKS.maccheese = shape("M-34,-30 Q0,-54 34,-30Z", "#F3AE35") + [[-20, -36, -20], [-4, -45, 10], [13, -41, 30], [23, -33, -10], [-11, -34, 40], [5, -33, -30]].map(n => noodle(...n)).join("") + shape("M-39,-31 H39 C38,-10 24,-1 12,-1 H-12 C-24,-1 -38,-10 -39,-31Z", R.teal) + line("M-30,-20 Q0,-10 30,-20", R.cream, 4);
BITES.crunch.push("smore"); BITES.lick.push("peachyogurt");

/* ---------- Somebody who lives here ----------
   An armadillo, walking to the right. 0,0 is on the ground under the middle */
const dillo = (look = "") => `${shape("M-26,-8 Q-46,-8 -54,2 Q-40,-2 -26,-1Z", "#B79A86", thin)}<g class="feet">${[-15, -5, 12, 20].map(x => box(x - 4, -7, 8, 8, "#A5836F", 3, thin)).join("")}</g>${shape("M22,-20 C32,-32 44,-26 52,-14 Q56,-7 48,-6 H24Z", "#D8B8A2", thin) + shape("M24,-22 L25,-37 Q35,-34 33,-22Z", "#C59C86", thin) + circle(52, -11, 2.6, INK, FLAT)}${look || circle(39, -19, 2.6, INK, FLAT)}${shape("M-31,-4 C-34,-40 30,-42 29,-4Z", "#C7A890")}${line("M-17,-28 Q-21,-16 -19,-6 M-6,-32 Q-9,-18 -8,-6 M6,-32 Q6,-18 5,-6 M17,-27 Q19,-16 17,-6", "#8F6F5E", 3)}`;
const dilloBall = `${circle(0, -17, 17, "#C7A890")}${line("M-13,-25 Q0,-15 13,-26 M-16,-16 Q0,-6 16,-16 M-12,-7 Q0,1 12,-7", "#8F6F5E", 3)}`;

/* ============================================================
   ROUND 1: a hammock is no good without a pillow
   ============================================================ */
const HAMMOCK = { y: -34, pivot: -96 };
const sling = color => shape("M-74,-76 Q-2,-52 70,-76 C44,-30 24,-22 -2,-22 C-28,-22 -48,-30 -74,-76Z", color);
addRound("hammock", {
  stand: () => 66,
  crew: () => ({ shaggy: [X, HAMMOCK.y, .96, true], ...watching(["golfer", "stubble", "sunglasses"], smallIsPlaying() ? [[276, 2, .78], [-12, 0, .86], [66, 6, .9]] : [[276, 2, .78], [-16, 0, .84]]) }),
  art: () => `<g class="hammock">${line("M-74,-76 L-92,-98 M70,-76 L76,-100", INK, 6) + line("M-74,-76 L-92,-98 M70,-76 L76,-100", R.cream, 3) + sling("#8F3E33") + `<g class="cushion"></g>`}</g>${thinking(at(0, 0, .3, inked(ITEMS.pillow, 9)), 4, -16)}`,
  front: () => `<g class="hammockfront"><clipPath id="slingclip"><path d="M-74,-76 Q-2,-14 70,-76 C44,-14 24,-4 -2,-4 C-28,-4 -48,-14 -74,-76Z"/></clipPath>${shape("M-74,-76 Q-2,-14 70,-76 C44,-14 24,-4 -2,-4 C-28,-4 -48,-14 -74,-76Z", R.red)}<g clip-path="url(#slingclip)">${line(rows(9, 18, x => `M${x},-80 V20 `, -74), R.cream, 5)}</g>${shape("M-74,-76 Q-2,-14 70,-76 C44,-14 24,-4 -2,-4 C-28,-4 -48,-14 -74,-76Z", "none")}</g>`,
  async arrive() { if (smallIsPlaying()) await hopInto(blob, { x: X, floor: HAMMOCK.y, size: .96 }, .7, 70); },
  async solve(prop) {
    const napper = whoIs(SMALL_ONE), back = part$("hammock"), front = front$("hammockfront");
    const sway = turn => { back.setAttribute("transform", `rotate(${turn} 0 ${HAMMOCK.pivot})`); front.setAttribute("transform", `rotate(${turn} 0 ${HAMMOCK.pivot})`); hang(napper, turn, HAMMOCK.pivot); };
    napper.x = X; napper.draw();
    hideThought();
    await prop.move({ x: X - 30, y: -172, size: .8, turn: 0 }, .6, 30);
    $("obstacle").append(prop.el);                       // down behind the head, not in front of it
    await prop.move({ y: -92, size: .8, turn: -20 }, .3);
    Sound.play("bop");
    part$("cushion").innerHTML = at(-30, -92, .8, inked(ITEMS.pillow, 4.5), -20);
    prop.el.remove();
    hideThought();
    /* One wiggle to the left, one to the right... */
    napper.mood("happy");
    await animate(.9, t => { napper.tilt = 9 * Math.sin(t * Math.PI * 4) * (1 - t) - 13 * smooth(t); napper.draw(); sway(4 * Math.sin(t * Math.PI * 4)); });
    Sound.play("yawn");
    napper.mood("sleepy");
    crewMood("happy", napper);
    const zzz = i => wait(.7 * i).then(async () => { const z = addEffect(""); await animate(1.5, t => { z.innerHTML = `<g opacity="${arc(t)}">${line("M0,0 H12 L0,14 H12", INK, 7) + line("M0,0 H12 L0,14 H12", WHITE, 3)}</g>`; place(z, X + 28 + 26 * t, -118 - 44 * t, 10 * Math.sin(t * 8), .7 + .6 * t); }); z.remove(); });
    [0, 1, 2].forEach(zzz);
    setTimeout(() => napper.here !== null && Sound.play("snore"), 700);
    await animate(3.2, t => sway(8 * Math.sin(t * Math.PI * 4) * Math.min(1, t * 5)));
    /* A leaf comes down, very slowly, and lands on a nose */
    const leaf = addEffect(inked(shape("M0,-11 C10,-9 12,4 0,12 C-12,4 -10,-9 0,-11Z", R.leaf) + line("M0,-6 V9", deeper(R.oak, .2), 2.5), 3));
    await animate(1.2, t => { place(leaf, X + 34 * Math.sin(t * 7) * (1 - t) - 4, mix(-210, -82, t), 60 * Math.sin(t * 7)); sway(4 * Math.sin(t * Math.PI * 2)); });
    napper.mood("wow");
    await wait(.35);
    Sound.play("achoo");
    animate(.6, t => place(leaf, X - 4 + 90 * t, -82 - 120 * t, 500 * t)).then(() => leaf.remove());
    burst(X, -84, 6, [WHITE], { fast: 60, fall: 60, seconds: .5, size: 3 });
    crewMood("giggle", napper);
    if (napper !== blob) blob.mood("giggle");
    napper.mood("giggle");
    Sound.play("giggle");
    await animate(.9, t => sway(15 * Math.sin(t * Math.PI * 4) * (1 - t)));
    sway(0);
    napper.tilt = 0;
    letGo(napper);
    stepOut();
    await hopInto(napper, { x: X - 6, floor: 6, size: 1 }, .55, 40);
  },
});

/* ============================================================
   ROUND 2: it is a very big trampoline, and somebody is not very tall
   ============================================================ */
const MAT = -46, T0 = -70, T1 = 74;
const net = (y0, y1) => line(rows(12, 12, a => `M${T0 + a},${y0} V${y1} `, 6) + rows(6, 17, y => `M${T0},${y0 + y} H${T1} `, 6), "#FFFFFF", 1.6).replace("/>", ' opacity=".55"/>');
const pole = x => line(`M${x},${MAT + 4} V-168`, INK, 9) + line(`M${x},${MAT + 4} V-168`, R.teal, 4.5) + circle(x, -170, 5, "#E2A93F", thin);
const bigTrampoline = `${[-58, -20, 24, 62].map(x => line(`M${x},${MAT + 6} V-1 H${x + (x < 0 ? -9 : 9)}`, INK, 9) + line(`M${x},${MAT + 6} V-1 H${x + (x < 0 ? -9 : 9)}`, "#8D9A98", 4.5)).join("")}${pole(T0)}${pole(T1)}${line(`M${T0},-164 H${T1}`, INK, 5)}${net(-164, MAT)}<ellipse cx="2" cy="${MAT}" rx="82" ry="15" fill="#4E86A0"/><g class="mat"><ellipse cx="2" cy="${MAT}" rx="68" ry="9.5" fill="#3B3F4A" ${thin}/></g>`;
addRound("trampoline", {
  stand: () => smallIsPlaying() ? 78 : 26,
  crew: () => ({ shaggy: [88, 10, .92], ...watching(["golfer", "stubble", "sunglasses"], smallIsPlaying() ? [[284, 8, .74], [-22, 0, .84], [28, 4, .84]] : [[284, 8, .74], [-26, 0, .8]]) }),
  front: () => `<g class="net">${net(-160, MAT + 4)}</g>`,
  art: () => bigTrampoline + thinking(at(0, 0, .3, inked(littleSteps, 8)), -146, 8),
  async solve(prop) {
    const jumper = whoIs(SMALL_ONE), mat = part$("mat"), others = [blob, ...crew].filter(one => one !== jumper);
    await prop.move({ x: X - 84, y: -90, size: .72, turn: 0 }, .7, 40);
    await prop.move({ y: -30 }, .22);
    Sound.play("thud");
    burst(X - 84, 0, 8, [R.straw, R.cream], { fast: 60, fall: 60, seconds: .5, size: 5 });
    $("obstacle").append(prop.el);
    hideThought();
    /* One step, two steps... */
    jumper.mood("happy");
    await hopInto(jumper, { x: X - 104, floor: -24, size: .92 }, .38, 16);
    await hopInto(jumper, { x: X - 78, floor: -44, size: .92 }, .38, 16);
    await hopInto(jumper, { x: X + 2, floor: MAT + 4, size: .92 }, .5, 34);
    const sink = by => mat.setAttribute("transform", `translate(0,${by})`);
    const bounce = async (height, seconds, trick) => {
      Sound.play("boing");
      await animate(.16, t => { sink(11 * arc(t)); jumper.y = 9 * arc(t); jumper.tall = 1 - .22 * arc(t); jumper.wide = 1 + .16 * arc(t); jumper.draw(); });
      Sound.play(trick ? "whee" : "bop");
      await animate(seconds, t => { sink(0); jumper.y = -height * arc(t); trick?.(t); jumper.draw(); others.forEach((one, i) => { one.y = -Math.min(16, height * .14) * arc(Math.min(1, Math.max(0, t * 1.2 - i * .06))); one.draw(); }); });
      jumper.flip = 0; jumper.tilt = 0;
    };
    crewMood("happy", jumper);
    if (jumper !== blob) blob.mood("happy");
    await bounce(24, .42);
    await bounce(44, .55, t => { jumper.tilt = 14 * Math.sin(t * Math.PI * 2); });
    jumper.mood("giggle");
    await bounce(66, .7, t => { jumper.wide = Math.cos(t * Math.PI * 4) || .1; });
    jumper.wide = 1;
    crewMood("wow", jumper);
    if (jumper !== blob) blob.mood("wow");
    await bounce(104, 1, t => { jumper.flip = 360 * smooth(t); });
    /* ...and that landing was so big that everybody on the ground goes up too */
    Sound.play("softboom");
    crewMood("giggle"); blob.mood("giggle");
    animate(.3, t => sink(13 * arc(t)));
    await animate(.75, t => { jumper.y = -20 * arc(t); jumper.draw(); others.forEach((one, i) => { one.y = -(34 + 7 * i) * arc(t); one.tilt = (i % 2 ? 9 : -9) * Math.sin(t * Math.PI * 2); one.draw(); }); });
    for (const one of [jumper, ...others]) { one.y = one.tilt = 0; one.draw(); }
    Sound.play("giggle");
    await wait(.5);
    await hopInto(jumper, { x: X + 6, floor: 10, size: 1 }, .6, 44);
  },
});

/* ============================================================
   ROUND 3: one good gentle push
   ============================================================ */
const BAR = -172, SEAT = -30;
const woodBar = (d, width) => line(d, INK, width + 6) + line(d, R.wood, width);
addRound("swingset", {
  stand: () => smallIsPlaying() ? 60 : 40,
  crew: () => ({ shaggy: [X, SEAT, .92, true], ...watching(["golfer", "stubble", "sunglasses"], smallIsPlaying() ? [[284, 6, .8], [-20, 0, .84], [48, 6, .9]] : character === PUSHER ? [[284, 6, .76], [-22, 0, .84]] : [[284, 6, .8], [-24, 0, .82]]) }),
  art: () => `${woodBar(`M-74,0 L-52,${BAR} L-34,-4 M80,0 L58,${BAR} L40,-4`, 9)}${woodBar(`M-66,${BAR} H72`, 11)}${woodBar("M-66,-60 H-42 M48,-60 H72", 6)}<g class="swing">${line(`M-24,${BAR + 4} V${SEAT} M24,${BAR + 4} V${SEAT}`, INK, 6) + line(`M-24,${BAR + 4} V${SEAT} M24,${BAR + 4} V${SEAT}`, "#C9D3D8", 2.6).replace("/>", ' stroke-dasharray="5 4"/>')}${box(-32, SEAT - 3, 64, 10, R.red, 4)}</g>${thinking(`<g transform="translate(-2,0)">${line("M-15,2 H11 M2,-8 L13,2 L2,12", INK, 9) + line("M-15,2 H11 M2,-8 L13,2 L2,12", "#F0A050", 4.5)}</g>`, 0, 2)}`,
  async arrive() { if (smallIsPlaying()) await hopInto(blob, { x: X, floor: SEAT, size: .92 }, .7, 60); },
  async solve(prop) {
    const rider = whoIs(SMALL_ONE), pusher = whoIs(PUSHER), swing = part$("swing"), others = [blob, ...crew].filter(one => one !== rider && one !== pusher);
    const go = turn => { swing.setAttribute("transform", `rotate(${turn} 0 ${BAR})`); hang(rider, turn, BAR); };
    rider.x = X; rider.draw();
    Sound.play("pop");
    prop.vanish();
    hideThought();
    pusher.mood("happy");
    /* Around to the other side, and ready */
    if (blob !== rider && blob !== pusher) blob.hopTo(26);
    const near = X - 76, far = X - 92, left = crew.find(one => one !== rider && one !== pusher && one.x > 0 && one.x < X);
    if (left) hopInto(left, { x: 30, floor: 0, size: .88 }, .5, 24);      // room for a push
    await hopInto(pusher, { x: far, floor: 4, size: .96 }, .8, 46);
    rider.mood("happy");
    let swung = 0;                                       // how far back it still is
    for (const [i, size] of [14, 23, 32].entries()) {
      /* the push */
      Sound.play(i === 2 ? "whee" : "bop");
      if (i === 1) rider.mood("giggle");
      const from = swung;
      await animate(.42, t => { go(mix(from, 0, t * t)); pusher.x = mix(far, near, smooth(t)); pusher.tilt = 10 * smooth(t); pusher.draw(); });
      /* up, and all the way back */
      await animate(1.15 + i * .15, t => {
        const s = Math.sin(t * Math.PI * 1.5); go(-size * s * (s < 0 ? .6 : 1));
        pusher.x = mix(near, far - (i === 2 ? 14 : 0), smooth(Math.min(1, t * 2))); pusher.tilt = 10 * (1 - smooth(Math.min(1, t * 2))); pusher.draw();
        others.forEach((one, k) => { one.tilt = 5 * Math.sin(t * Math.PI * 1.5 + k); one.draw(); });
      });
      swung = size * .6;
    }
    /* That was a very big one. It nearly blows him over */
    pusher.mood("wow");
    crewMood("giggle", pusher);
    if (blob !== pusher) blob.mood("giggle");
    Sound.play("wind");
    await animate(2.4, t => {
      const s = Math.cos(t * Math.PI * 4); go(32 * s * (s > 0 ? .6 : 1) * (1 - t) ** 1.3);
      pusher.tilt = -16 * Math.sin(Math.min(1, t * 2.4) * Math.PI * 3) * (1 - Math.min(1, t * 2.4)); pusher.draw();
    });
    go(0);
    pusher.mood("giggle");
    for (const one of others) { one.tilt = 0; one.draw(); }
    pusher.tilt = 0; pusher.draw();
    Sound.play("giggle");
    letGo(rider);
    await hopInto(rider, { x: X + 4, floor: 6, size: 1 }, .6, 46);
  },
});

/* ============================================================
   ROUND 4: everybody is ready for the movie. The television is not
   ============================================================ */
const COUCH = [36, -4, "#5F8593"], CUSHION = -40, TV = { x: 46, y: -122, w: 88, h: 60 };
const seat = i => [[-14, CUSHION, .74, true], [36, CUSHION, .74, true], [86, CUSHION, .74, true]][i];
/* Whoever isn't playing sits in this order. Somebody small always gets the rug */
const seated = order => { const here = order.filter(who => who !== character); return Object.fromEntries(here.map((who, i) => [who, seat(i)])); };
const television = `${box(TV.x - 40, -48, TV.w + 6, 44, R.wood, 4) + box(TV.x - 34, -40, 38, 28, "#B9845A", 2, thin) + box(TV.x + 10, -40, 38, 28, "#B9845A", 2, thin) + circle(TV.x - 1, -26, 2.6, "#E2A93F", FLAT) + circle(TV.x + 15, -26, 2.6, "#E2A93F", FLAT)}${line(`M${TV.x - 6},-126 L${TV.x - 26},-152 M${TV.x + 14},-126 L${TV.x + 30},-150`, INK, 5) + circle(TV.x - 26, -153, 4, "#E2A93F", thin) + circle(TV.x + 30, -151, 4, "#E2A93F", thin)}${box(TV.x - 48, TV.y - 6, TV.w + 14, TV.h + 14, "#7A5840", 10)}${box(TV.x - 41, TV.y, TV.w, TV.h, "#2F3A40", 8)}`;
addRound("dullmovie", {
  stand: () => 142,
  crew: () => ({ ...seated(["stubble", "golfer", "sunglasses"]), shaggy: [36, 22, .82, true] }),
  art: () => at(-X, 0, 1, SCENERY.ranchcouch(...COUCH)) + `<clipPath id="ranchtv"><rect x="${TV.x - 41}" y="${TV.y}" width="${TV.w}" height="${TV.h}" rx="8"/></clipPath>${television}<g clip-path="url(#ranchtv)"><g class="show" transform="translate(${TV.x + 3},${TV.y + TV.h - 12})">${at(0, -20, 1, `<g class="glimmer">${line("M-14,-10 L14,14 M14,-10 L-14,14", "#6D7C82", 6)}</g>`)}</g></g>` + thinking(at(0, 0, .28, inked(ITEMS.remote, 9)), 14, -20),
  async solve(prop) {
    const show = part$("show"), low = -1, small = whoIs(SMALL_ONE);
    await prop.move({ x: blob.x + 36, y: -66, size: .6, turn: 20 }, .6, 40);
    for (let i = 0; i < 2; i++) { Sound.play("tap"); await animate(.22, t => { prop.x = blob.x + 36 + 9 * arc(t); prop.draw(); }); }
    prop.vanish();
    hideThought();
    /* Fuzz, and then... */
    Sound.play("sizzle");
    await animate(.6, () => { show.innerHTML = rows(26, 1, () => box(-46 + Math.random() * 88, -48 + Math.random() * 58, 13, 4, pick(["#E8E4D8", "#8D9A98", "#4A5860"]), 0, FLAT)); });
    Sound.play("magic");
    const land = box(-50, -52, 100, 70, "#F5C98A", 0, FLAT) + circle(26, -34, 8, "#FFF0C0", FLAT) + shape("M-50,-12 Q-20,-24 10,-13 T50,-16 V20 H-50Z", "#C98F58", FLAT) + box(-50, -2, 100, 20, "#E2B777", 0, FLAT);
    show.innerHTML = land + `<g class="weed"></g><g class="hero"></g>`;
    const weed = part$("weed"), hero = part$("hero"), tumble = circle(0, -9, 9.5, "#A9824A", thin) + line("M-7,-12 q7,7 13,-2 M-6,-5 q8,-9 12,3 M0,-17 q-6,8 1,15", "#6E5230", 2.2);
    hero.innerHTML = dillo(); weed.innerHTML = tumble;
    place(hero, -90, low, 0, .5); place(weed, 90, low);
    /* Everybody gets comfortable */
    const home = { x: blob.x };
    const spot = blob === small ? { x: 36, floor: 22, size: .82 } : { x: seat(2)[0], floor: CUSHION, size: .74 };
    await hopInto(blob, spot, .7, 50);
    const all = [blob, ...crew];
    for (const one of all) { one.mood("happy"); one.face("friendly"); }
    const dim = addEffect(`<path fill-rule="evenodd" d="M-1500,-2000 H1900 V2000 H-1500Z M${X + TV.x - 48},${TV.y - 6} v${TV.h + 14} h${TV.w + 14} v${-TV.h - 14}Z" fill="#2B2230"/>`);
    animate(.5, t => dim.setAttribute("opacity", .18 * t));
    /* "The Armadillo and the Tumbleweed" */
    const walk = (x, way = 1) => hero.setAttribute("transform", `translate(${x},${low - 3 * Math.abs(Math.sin(x * .5))}) scale(${.5 * way},.5)`);
    Sound.play("gallop");
    await animate(1.5, t => { walk(mix(-80, -14, t)); place(weed, mix(80, 26, t), low - 8 * Math.abs(Math.sin(t * 9)), -260 * t); });
    Sound.play("bop");
    await animate(.7, t => { walk(-14); place(weed, 26 - 6 * arc(t), low); });         // hello, you
    Sound.play("pop");
    hero.innerHTML = dilloBall;
    await animate(.5, t => place(hero, -14, low - 16 * arc(t), 0, .58));                 // now they match!
    Sound.play("whee");
    for (const one of all) one.mood("giggle");
    await animate(2, t => { const x = 20 * Math.cos(t * Math.PI * 4), y = -14 * Math.abs(Math.sin(t * Math.PI * 6)); place(hero, -x, low + y, 540 * t, .58); place(weed, x + 2, low - 14 * Math.abs(Math.cos(t * Math.PI * 6)), -540 * t); });
    Sound.play("giggle");
    await animate(1.1, t => { place(hero, mix(-20, 74, t * t), low - 10 * Math.abs(Math.sin(t * 9)), 700 * t, .58); place(weed, mix(22, 96, t * t), low - 10 * Math.abs(Math.cos(t * 9)), 700 * t); });
    show.innerHTML = box(-50, -52, 100, 70, "#8A3F3A", 0, FLAT) + at(0, -10, 1, heart(13, "#F2B08A"));
    Sound.play("fanfare");
    await wait(.7);
    await animate(.4, t => dim.setAttribute("opacity", .18 * (1 - t)));
    dim.remove();
    await hopInto(blob, { x: home.x }, .6, 40);
  },
});

/* ============================================================
   ROUND 5: three hidden pictures. They all match, every time, so there is nothing to win and nothing to lose
   ============================================================ */
const TABLE = -44, CARD = { y: -158, w: 156, h: 78 }, PANEL = 42, panelX = i => (i - 1) * 48;
const tinyCard = (x, color, turn) => at(x, TABLE - 3, 1, shape("M-13,3 L-9,-7 H13 L10,3Z", color, thin) + line("M-5,-2 H7", WHITE, 3), turn);
addRound("scratchcard", {
  stand: () => 46,
  crew: () => { const [a, b, side] = ["stubble", "golfer", "sunglasses", "shaggy"].filter(who => who !== character); return { [a]: [140, -34, .8, true], [b]: [250, -34, .8, true], [side]: [-22, 0, .88] }; },
  art: () => chair(140 - X) + chair(250 - X),
  front: () => `${box(-78, TABLE, 11, 44, "#8E5F3C", 2) + box(74, TABLE, 11, 44, "#8E5F3C", 2)}${box(-92, TABLE - 5, 190, 13, R.wood, 5)}${tinyCard(-52, R.red, -4) + tinyCard(58, R.teal, 5) + tinyCard(4, "#E2A93F", 0)}<g class="bigcard">${shape(`M-12,${CARD.y + 34} L4,${TABLE - 14} L20,${CARD.y + 34}Z`, WHITE)}${box(-CARD.w / 2, CARD.y - CARD.h / 2, CARD.w, CARD.h, WHITE, 14)}${box(-CARD.w / 2 + 6, CARD.y - CARD.h / 2 + 6, CARD.w - 12, CARD.h - 12, "#F0A050", 9, thin)}${[0, 1, 2].map(i => `<clipPath id="panel${i}"><rect x="${panelX(i) - PANEL / 2}" y="${CARD.y - 25}" width="${PANEL}" height="50" rx="7"/></clipPath><g clip-path="url(#panel${i})">${box(panelX(i) - PANEL / 2, CARD.y - 25, PANEL, 50, "#CFE6DA", 0, FLAT)}<g class="hidden${i}" transform="translate(${panelX(i) - 3},${CARD.y + 15}) scale(.42)">${dillo()}</g><g class="silver${i}">${rows(4, 13, y => box(panelX(i) - PANEL / 2 - 2, y, PANEL + 4, 14, "#B7C0C2", 0, FLAT), CARD.y - 26)}</g>${at(panelX(i), CARD.y, 1, `<g class="shine${i} glimmer">${star(0, 0, 11, "#E4EAEB", FLAT)}</g>`)}</g>${box(panelX(i) - PANEL / 2, CARD.y - 25, PANEL, 50, "none", 7, thin)}`).join("")}</g>`,
  async solve(prop) {
    const all = [blob, ...crew];
    for (const [i, one] of [0, 1, 2].entries()) {
      const x = X + panelX(i), strips = [...front$("silver" + i).children];
      await prop.move({ x: x - 16, y: CARD.y - 20, size: .32, turn: 0 }, i ? .3 : .7, 14);
      Sound.play("shake");
      front$("shine" + i).remove();
      let gone = 0;
      await animate(.85, t => {
        const row = Math.min(3, Math.floor(t * 4)), across = t * 4 - row;
        prop.x = x + (row % 2 ? -1 : 1) * mix(-16, 16, across); prop.y = CARD.y - 20 + 13.5 * row; prop.turn = 200 * t; prop.draw();
        strips.forEach((strip, k) => { if (k < row) { strip.setAttribute("opacity", 0); if (k >= gone) { gone = k + 1; burst(x, CARD.y - 14 + k * 13, 4, ["#B7C0C2", "#D8DEDF"], { fast: 40, fall: 240, seconds: .5, size: 3 }); } } else if (k === row) strip.setAttribute("transform", `translate(${(row % 2 ? -1 : 1) * PANEL * across},0)`); });
      });
      strips.forEach(strip => strip.setAttribute("opacity", 0));
      Sound.play(["pop", "pop", "sparkle"][i]);
      const face = front$("hidden" + i);
      animate(.4, t => face.setAttribute("transform", `translate(${panelX(i) - 3},${CARD.y + 15 - 9 * arc(t)}) scale(.42)`));
      all[i].mood("happy");
    }
    prop.vanish();
    /* All three the same! And they have been waiting a long time to come out */
    for (const one of all) one.mood("giggle");
    Sound.play("magic");
    burst(X, CARD.y, 20, CONFETTI, { fast: 140, fall: 120, seconds: 1.4, size: 5, paper: true });
    await animate(.9, t => [0, 1, 2].forEach(i => front$("hidden" + i).setAttribute("transform", `translate(${panelX(i) - 3},${CARD.y + 15 - 7 * Math.abs(Math.sin(t * Math.PI * 3 + i))}) scale(.42) rotate(${9 * Math.sin(t * Math.PI * 6 + i)})`)));
    const out = [0, 1, 2].map(async i => {
      await wait(.28 * i);
      const face = front$("hidden" + i);
      face.setAttribute("visibility", "hidden");
      const runner = addEffect(inked(dillo(), 3)), x = X + panelX(i) - 3;
      Sound.play("boing");
      await animate(.6, t => place(runner, mix(x, x - 14, t), mix(CARD.y + 15, TABLE - 5, t * t) - 26 * arc(t), 360 * t, .46));
      runner.innerHTML = inked(dilloBall, 3);
      await animate(1.3, t => { const s = t * t, a = mix(x - 14, view.left - 60, s); place(runner, a, a > X - 92 ? TABLE - 5 : Math.min(8, TABLE - 5 + (X - 92 - a) * 1.5) - 9 * Math.abs(Math.sin(t * 14)), -900 * s, .52); });
      runner.remove();
    });
    wait(1.1).then(() => Sound.play("giggle"));
    await Promise.all([...out, wait(.8).then(() => animate(1.1, t => { all.forEach((one, i) => { one.y = -10 * Math.abs(Math.sin(t * Math.PI * 2 + i)); one.draw(); }); }))]);
    for (const one of all) { one.y = 0; one.draw(); }
  },
});

/* ============================================================
   ROUND 6: one piece to go
   ============================================================ */
/* A calf with little horns, from the front. 0,0 is between the eyes */
const calf = `${shape("M-20,-14 C-34,-14 -44,-22 -46,-34 C-36,-28 -26,-28 -14,-26Z M20,-14 C34,-14 44,-22 46,-34 C36,-28 26,-28 14,-26Z", "#F3E3C0", thin)}${shape("M-20,-10 C-36,-14 -42,-6 -40,2 C-32,4 -24,2 -18,-2Z M20,-10 C36,-14 42,-6 40,2 C32,4 24,2 18,-2Z", "#9A6138", thin)}${shape("M-21,-20 Q0,-32 21,-20 C24,0 17,16 15,26 Q0,34 -15,26 C-17,16 -24,0 -21,-20Z", "#B0703F")}${shape("M-6,-26 Q0,-29 6,-26 L9,14 H-9Z", R.cream, FLAT)}${ellipse(0, 22, 17, 11, "#F2C2A4", thin)}${circle(-6, 21, 2.2, "#7A4A3A", FLAT) + circle(6, 21, 2.2, "#7A4A3A", FLAT)}${circle(-12, -3, 6, WHITE, thin) + circle(12, -3, 6, WHITE, thin)}<g class="calfeyes">${circle(-12, -2, 3, INK, FLAT) + circle(12, -2, 3, INK, FLAT)}</g><path class="calfsmile" d="M-5,27 Q0,30 5,27" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
const BOARD = { y: -104, w: 128, h: 88 }, HOLE = [32, -124];
const PIECE = "M-16,-16 H-5 C-8,-25 8,-25 5,-16 H16 V-5 C25,-8 25,8 16,5 V16 H-16Z";
addRound("almostdone", {
  stand: () => 88,
  crew: () => ({ stubble: [-24, CUSHION - 8, .72, true], golfer: [character === "stubble" ? -12 : 26, CUSHION - 8, .72, true], sunglasses: [character === SMALL_ONE ? 212 : 246, 22, .8], shaggy: [character === "sunglasses" ? 212 : 172, 28, .88] }),
  art: () => at(-X, 0, 1, SCENERY.ranchcouch(4, -12, "#A85F4C")) + at(92, 0, .84, television + `<g class="glimmer">${box(TV.x - 41, TV.y, TV.w, TV.h, "#F5C98A", 8, FLAT)}</g>` + at(TV.x - 6, TV.y + 50, .6, dillo())) + `${box(-74, -44, 9, 44, "#8E5F3C", 2) + box(65, -44, 9, 44, "#8E5F3C", 2)}${box(-86, -52, 172, 12, R.wood, 5)}<g class="board">${box(-BOARD.w / 2 - 6, BOARD.y - BOARD.h / 2 - 6, BOARD.w + 12, BOARD.h + 12, R.wood, 6)}<clipPath id="jigsaw"><rect x="${-BOARD.w / 2}" y="${BOARD.y - BOARD.h / 2}" width="${BOARD.w}" height="${BOARD.h}" rx="3"/></clipPath><g clip-path="url(#jigsaw)">${box(-64, BOARD.y - 44, 128, 60, "#8CC5CE", 0, FLAT) + circle(-42, BOARD.y - 26, 10, "#FFE9A0", FLAT) + shape(`M-64,${BOARD.y + 6} Q-20,${BOARD.y - 12} 20,${BOARD.y + 2} T64,${BOARD.y - 4} V${BOARD.y + 50} H-64Z`, R.oak, FLAT) + box(-64, BOARD.y + 18, 128, 30, R.grass, 0, FLAT)}<g class="calf" transform="translate(0,${BOARD.y + 6})">${calf}</g></g><g class="seams">${line(`M-22,${BOARD.y - 44} v10 q-9,-2 -9,5 q0,7 9,5 v68 M22,${BOARD.y - 44} v36 q9,-2 9,5 q0,7 -9,5 v42 M-64,${BOARD.y - 14} h18 q-2,-9 5,-9 q7,0 5,9 h100 M-64,${BOARD.y + 16} h52 q-2,9 5,9 q7,0 5,-9 h66`, "#4A3428", 1.8).replace("/>", ' opacity=".5"/>')}</g><g class="hole" transform="translate(${HOLE})">${shape(PIECE, "#5B4030")}<path d="${PIECE}" fill="none" stroke="${R.cream}" stroke-width="2.4" stroke-dasharray="5 5" class="glimmer"/></g><g class="fixed"></g></g>`,
  async solve(prop) {
    const all = [blob, ...crew], board = part$("board"), theCalf = part$("calf");
    await prop.move({ x: X + HOLE[0], y: HOLE[1] - 40, size: .55, turn: 0 }, .7, 40);
    Sound.play("whee");
    await animate(.5, t => { prop.turn = 360 * smooth(t); prop.draw(); });
    prop.turn = 0;
    await prop.move({ y: HOLE[1], size: .36 }, .22);
    Sound.play("clunk");
    prop.el.remove();
    part$("hole").remove();
    await animate(.25, t => board.setAttribute("transform", `translate(0,${-6 * arc(t)})`));
    /* Finished! The seams glow, and then somebody in the picture blinks */
    Sound.play("sparkle");
    animate(.6, t => part$("seams").setAttribute("opacity", 1 - t));
    burst(X, BOARD.y, 14, [BUTTER, WHITE, R.amber], { fast: 110, fall: 20, seconds: 1, size: 6, draw: (size, color) => star(0, 0, size, color, thin) });
    await wait(.5);
    const eyes = part$("calfeyes");
    for (let i = 0; i < 2; i++) await animate(.24, t => eyes.setAttribute("transform", `translate(0,${-2 * arc(t)}) scale(1,${1 - .9 * arc(t)})`));
    for (const one of all) one.mood("wow");
    Sound.play("moo");
    /* She leans right out of the picture */
    const out = addEffect(""), y0 = BOARD.y + 6;
    out.innerHTML = inked(`<g class="lick"></g>${calf}`, 3);
    theCalf.setAttribute("visibility", "hidden");
    await animate(.6, t => place(out, X, y0 - 5 * smooth(t), 0, 1 + .36 * smooth(t)));
    await wait(.35);
    const cheek = blob.x + 34, face = -46;
    await animate(.5, t => { const s = smooth(t); place(out, mix(X, cheek + 34, s), mix(y0 - 5, face - 22, s), -14 * s, 1.36); });
    Sound.play("slurp");
    out.querySelector(".lick").innerHTML = shape("M-4,28 C-8,44 -30,46 -32,34 C-24,36 -14,30 -10,22Z", "#EE8E8E", thin);
    await animate(.8, t => { place(out, cheek + 34, face - 22 - 13 * Math.sin(t * Math.PI * 2), -14, 1.36); blob.tilt = -11 * arc(t); blob.wide = 1 - .07 * arc(t); blob.draw(); });
    blob.tilt = 0; blob.wide = 1; blob.draw();
    out.querySelector(".lick").innerHTML = "";
    for (const one of all) one.mood("giggle");
    Sound.play("giggle");
    await animate(.6, t => { const s = smooth(t); place(out, mix(cheek + 34, X, s), mix(face - 22, y0, s), -14 * (1 - s), mix(1.36, 1, s)); });
    out.remove();
    theCalf.removeAttribute("visibility");
    /* And now, everybody at once */
    Sound.play("fanfare");
    burst(X, -170, 40, CONFETTI, { fast: 190, fall: 170, seconds: 2.4, paper: true });
    const calm = 7;
    await animate(2.2, t => {
      const fade = Math.min(1, (1 - t) * 6);
      all.forEach((one, i) => { const beat3 = t * Math.PI * 6 + i * .8; one.y = -(18 + 6 * (i % 2)) * Math.abs(Math.sin(beat3)) * fade; one.tilt = (one.who === PUSHER ? 16 : 8) * Math.sin(beat3 * (i % 2 ? 1 : -1)) * fade; if (one.who === "stubble") one.wide = Math.cos(t * Math.PI * 6) || .1; one.draw(); });
      theCalf.setAttribute("transform", `translate(0,${y0 - calm * Math.abs(Math.sin(t * Math.PI * 6))}) rotate(${8 * Math.sin(t * Math.PI * 6)})`);
    });
    for (const one of all) { Object.assign(one, { y: 0, tilt: 0, wide: 1 }); one.draw(); }
  },
});
}
