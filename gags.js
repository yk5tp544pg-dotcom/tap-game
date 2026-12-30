/* ============================================================
   GAGS. Something silly for every object that isn't the right one.
   A pillow can snow, a sock can talk, and a carrot can blast off.

   Nothing here changes the puzzle. When a gag is over, whoever is playing
   is back where they stood, and the object is back in the tray.

   Each object has its own list. One is picked each time, together with
   the older ones: SILLY in game.js, and REACTIONS in reactions.js.
     name   any word, different for each
     after  "both" a laugh and a sound, just a "laugh",
            or "nothing", for a straight face
     play   what happens. "prop" is the object that was picked.

   To add one, copy a { ... } block and change it. Helpful things to use:
     prop.move({ x, y, size, turn }, seconds, how high it jumps)
     become(prop, art)   poof! Now it is something else
     made(art, x, y)     one more thing in the scene
     wear(art)           drawn on whoever is playing. 0,0 is the ground under them
     onHead()            how high the top of their head is
   To make gags more or less likely, change GAG_CHANCE.
   ============================================================ */

const GAG_CHANCE = 7;                                       // an object's older silly ending is about 2 to 5
const GAGS = {};

/* Five objects that are only ever here to be silly (each about 100 x 100, centered) */
Object.assign(ITEMS, {
  egg: shape("M0,-46 C26,-46 38,-8 36,12 C34,36 18,46 0,46 C-18,46 -34,36 -36,12 C-38,-8 -26,-46 0,-46Z", CREAM) + [[-13, -14, 5], [14, 4, 6], [-10, 22, 4.5]].map(([x, y, r]) => circle(x, y, r, TAN, FLAT)).join(""),
  shoe: shape("M-44,-22 Q-30,-12 -14,-26 L6,-28 Q14,-6 36,0 Q50,6 48,26 H-46Z", CORAL) + shape("M36,0 Q50,6 48,26 H26 Q24,8 36,0Z", CREAM) + line("M-4,-14 L10,-20 M4,-4 L18,-11 M14,4 L27,-3", WHITE, 5) + star(-24, 6, 11, BUTTER, 'stroke-width="3"') + box(-49, 22, 100, 14, WHITE, 7),
  cone: box(-43, 28, 86, 15, ORANGE, 6) + shape("M-9,-42 Q0,-50 9,-42 L30,30 H-30Z", ORANGE) + shape("M-15,-22 H15 L20,-6 H-20Z", WHITE, 'stroke-width="3"') + shape("M-25,10 H25 L28,22 H-28Z", WHITE, 'stroke-width="3"'),
  spoon: `<g transform="rotate(32)">${box(-5, -12, 10, 62, STEELY, 5)}${ellipse(0, -26, 18, 23, STEELY)}${ellipse(0, -25, 10, 14, "#dfe7ea", FLAT)}</g>`,
  rock: shape("M-44,20 Q-50,-6 -26,-26 Q-6,-44 20,-34 Q46,-22 46,10 Q46,34 22,34 H-26 Q-42,34 -44,20Z", "#a39d90") + shape("M-26,-26 Q-6,-44 20,-34 Q8,-22 -8,-20 Q-20,-18 -26,-26Z", "#c4beb1", FLAT) + line("M-22,4 l10,8 l-4,10 M22,-8 l-8,7", "#7a7568", 3.5),
});

{
/* ---------- Little helpers ---------- */

const bits = [];                                            // everything extra, so it can all be put away again
const draws = art => inked(art, 4);
const wear = (art, below = false) => {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g"), body = $("blob").firstChild;
  g.innerHTML = draws(art);
  if (below) body.prepend(g); else body.append(g);
  bits.push(g);
  return g;
};
const made = (art, x, y, size = .5, turn = 0) => {
  const it = newProp("duck", x, y, size);
  it.el.innerHTML = draws(art); it.turn = turn; it.draw();
  bits.push(it.el);
  return it;
};
const puff = (x, y, count = 10) => burst(x, y, count, [WHITE, CREAM], { fast: 90, fall: 0, seconds: .6, size: 8 });
const become = (prop, art, more = {}) => {
  Sound.play("pop"); puff(prop.x, prop.y);
  prop.el.innerHTML = draws(art); Object.assign(prop, { turn: 0 }, more); prop.draw();
};
const tallNow = () => Math.max(blob.height, 100 + blob.hatRoom), onHead = () => -tallNow() - 4;
/* A spot on their face: 0 is the chin, and 1 is the top of the head. The mouth is about .22, and the nose .38 */
const faceAt = up => blob.mouth - blob.height * SIZES[blob.who].head * up;
const beside = (more = {}) => ({ x: blob.x + 64, y: -28, size: .58, turn: 0, ...more });
const pose = (seconds, step) => animate(seconds, t => { step(t); blob.draw(); });
const googly = (x, y, r = 8, gap = 17) => [x, x + gap].map(at => circle(at, y, r, WHITE, 'stroke-width="3"') + circle(at - r * .3, y, r * .45, INK, FLAT)).join("");
const feet = `<g class="foot">${tube("M-12,0 V18 H-22", INK, 1, 6)}</g><g class="foot">${tube("M12,0 V18 H2", INK, 1, 6)}</g>`;
const stepFeet = (el, t, times) => el.querySelectorAll(".foot").forEach((foot, i) => foot.setAttribute("transform", `translate(0,${-9 * Math.max(0, Math.sin(t * Math.PI * 2 * times + i * Math.PI))}) rotate(${22 * Math.sin(t * Math.PI * 2 * times + i * Math.PI)})`));
/* Off it goes on its own two feet, right past everybody */
const scurry = async (prop, seconds = 1.5, way = -1, sound = "peep") => {
  const from = prop.x, to = way < 0 ? view.left - 70 : view.right + 70, y = prop.y, times = Math.round(seconds * 5);
  let said = 0;
  await animate(seconds, t => {
    prop.x = mix(from, to, t * t * .4 + t * .6); prop.y = y - 7 * Math.abs(Math.sin(t * Math.PI * times)); prop.turn = 7 * Math.sin(t * Math.PI * times); prop.draw(); stepFeet(prop.el, t, times / 2);
    if (t > said * .4 + .05) { said++; Sound.play(sound); }
  });
  prop.el.remove();
};
const withFeet = art => `<g transform="translate(0,34)">${feet}</g>${art}`;
const pics = name => ITEMS[name];
/* Looks at it, and then at you */
const lookAtYou = async (seconds = .7) => { blob.look(0); await wait(seconds); };
const littleDuck = `<g transform="scale(.62)">${pics("duck")}</g>`;

/* A gag always ends the way it started */
const add = (object, name, after, play) => (GAGS[object] ||= []).push({
  name: object + "-" + name, after,
  async play(prop) {
    const { x, y } = blob;
    blob.mood("still"); blob.look(1);
    await play(prop);
    for (const bit of bits.splice(0)) bit.remove();
    Object.assign(blob, { x, y, wide: 1, tall: 1, tilt: 0, flip: 0 });
    blob.draw();
  },
});

/* ---------- Things to wear ---------- */

/* Around and around and around... a mummy! */
add("tissue", "mummy", "laugh", async prop => {
  await prop.move({ x: blob.x + 56, y: -20, size: .55 }, .45, 30);
  const wraps = wear(""), tall = blob.height, half = (SIZES[blob.who].wide || 88) * .5, eyes = faceAt(SIZES[blob.who].wide ? .5 : .62), id = "wrap" + ++clipCount;
  /* All in white, with a gap to look out of. It shows from the feet up */
  const all = `M${-half},2 Q${-half - 3},${-tall * .42} ${-half * .86},${-tall * .58} Q${-half * .84},${-tall - 6} 0,${-tall - 6} Q${half * .84},${-tall - 6} ${half * .86},${-tall * .58} Q${half + 3},${-tall * .42} ${half},2 Q0,9 ${-half},2Z`, gap = `M${-half * .7},${eyes - 9} H${half * .7} V${eyes + 9} H${-half * .7}Z`;
  const lines = [...Array(9)].map((_, i) => { const y = -3 - i * tall / 8.5; return Math.abs(y - eyes) < 13 ? "" : line(`M${-half},${y + (i % 2 ? 5 : -6)} Q0,${y + (i % 2 ? 7 : 4)} ${half},${y + (i % 2 ? -6 : 5)}`, "#cbbf9f", 3); }).join("");
  wraps.innerHTML = `<clipPath id="${id}"><rect x="-90" y="20" width="180" height="0"/></clipPath><clipPath id="${id}b"><path clip-rule="evenodd" d="${all} ${gap}"/></clipPath><g clip-path="url(#${id})"><g clip-path="url(#${id}b)"><path d="${all}" fill="${WHITE}"/>${lines}</g><path d="${all} ${gap}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;
  const shown = wraps.querySelector("rect");
  Sound.play("sweep");
  await animate(1.5, t => {
    const a = t * Math.PI * 7, up = (tall + 32) * t; prop.x = blob.x + 58 * Math.cos(a); prop.y = -14 - t * tall; prop.turn = a * 40; prop.draw();
    shown.setAttribute("y", 20 - up); shown.setAttribute("height", up);
    blob.tilt = 4 * Math.sin(a); blob.draw();
  });
  blob.look(0); prop.move({ x: view.left - 60 }, .5);
  Sound.play("yawn");
  const x = blob.x;
  await pose(1.5, t => { blob.x = x + 7 * Math.sin(t * Math.PI * 4); blob.tilt = 9 * Math.sin(t * Math.PI * 4); });
  Sound.play("pop"); wraps.remove(); burst(blob.x, -50, 24, [WHITE, CREAM], { fast: 150, fall: 120, seconds: 1.2, paper: true, size: 7 });
  blob.x = x; blob.tilt = 0; blob.mood("giggle"); await blob.squish(.4);
});

/* Hello? Who turned out the lights? */
add("bucket", "hat", "both", async prop => {
  const cover = -tallNow() * .56;
  await prop.move({ x: blob.x, y: onHead() - 40, size: .9, turn: 180 }, .6, 40);
  Sound.play("whee"); await prop.move({ y: cover, size: SIZES[blob.who].wide ? 1.28 : 1.1 }, .28); Sound.play("clunk"); await blob.squish(.3);
  const x = blob.x, follow = () => { prop.x = blob.x; prop.turn = 180 + blob.tilt; prop.draw(); };
  await pose(1.5, t => { blob.x = x + 20 * Math.sin(t * Math.PI * 2); blob.tilt = 9 * Math.sin(t * Math.PI * 4); follow(); });       // bump... bump...
  Sound.play("clunk"); await pose(.35, t => { blob.tilt = 14 * Math.sin(t * Math.PI * 4) * (1 - t); follow(); });
  Sound.play("pop"); blob.face("friendly"); await prop.move({ x: x - 80, y: -300, turn: 540 }, .55, 30);
});

/* Every party needs a hat */
add("cone", "party", "both", async prop => {
  const hat = shape("M0,-46 L30,38 Q0,48 -30,38Z", GRAPE) + [[-4, -14, BUTTER], [9, 6, CORAL], [-13, 14, MINT], [4, 28, WHITE]].map(([x, y, c]) => circle(x, y, 5, c, FLAT)).join("") + circle(0, -48, 9, BUTTER);
  await prop.move({ x: blob.x, y: onHead() - 24, size: .66 }, .6, 50);
  become(prop, hat, { size: .62 }); await prop.move({ y: onHead() - 12 }, .2);
  Sound.play("toot"); blob.mood("happy"); burst(blob.x, onHead() - 20, 26, CONFETTI, { fast: 150, fall: 190, seconds: 1.5, paper: true });
  const top = prop.y; await pose(1.3, t => { blob.tilt = 10 * Math.sin(t * Math.PI * 4); blob.y = -9 * Math.abs(Math.sin(t * Math.PI * 4)); prop.x = blob.x + blob.tilt * 1.7; prop.y = top + blob.y; prop.turn = blob.tilt; prop.draw(); });
});
/* It was never a hat. HELLOOO! */
add("cone", "loud", "nothing", async prop => {
  await prop.move({ x: blob.x + 58, y: faceAt(.2), size: .6, turn: -90 }, .6, 40);
  blob.mood("happy");
  for (let i = 0; i < 3; i++) {
    Sound.play(["quack", "moo", "honk"][i]);
    const ring = made(`<path d="M0,-22 Q16,0 0,22" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`, prop.x + 30, prop.y, .6);
    ring.move({ x: prop.x + 105, size: 1.9 }, .5).then(() => ring.el.remove());
    await animate(.6, t => { prop.size = .6 + .12 * Math.sin(t * 40) * (1 - t); prop.draw(); });
  }
  await lookAtYou(.6);
});

/* It is stuck. Really stuck */
add("plunger", "stuck", "both", async prop => {
  await prop.move({ x: blob.x, y: onHead() - 60, size: .75, turn: -14 }, .6, 30); await prop.move({ y: onHead() - 24 }, .18);
  Sound.play("squelch"); await blob.squish(.3); blob.face("upR");
  const y = prop.y;
  for (let i = 1; i <= 3; i++) { Sound.play(i < 3 ? "creak" : "squelch"); await pose(.42, t => { const up = arc(t * (i < 3 ? 1 : .5)); blob.tall = 1 + .1 * i * up; blob.wide = 1 - .06 * i * up; prop.y = y - 10 * i * up; prop.draw(); }); }
  Sound.play("pop"); blob.mood("giggle"); prop.move({ y: -400, turn: 400 }, .6); await pose(.5, t => { const w = Math.cos(t * 18) * (1 - t); blob.tall = 1 + .3 * w; blob.wide = 1 - .18 * w; });
});

/* Honk. HONK. */
add("nose", "honk", "both", async prop => {
  const y = faceAt(.36);
  await prop.move({ x: blob.x + 4, y, size: .34 }, .6, 40); blob.look(0);
  for (let i = 1; i <= 3; i++) { Sound.play("honk"); await animate(.5, t => { prop.size = .34 + .12 * (i - 1 + smooth(Math.min(1, t * 2))) + .05 * Math.sin(t * 30) * (1 - t); prop.draw(); }); }
  await wait(.35); Sound.play("pop"); burst(prop.x, y, 16, [RED, CORAL], { fast: 150, seconds: .7 }); prop.el.remove(); blob.mood("giggle"); await blob.squish(.4);
});

/* A nest on your head means you live there now */
add("nest", "home", "laugh", async prop => {
  const chick = `${circle(0, 0, 15, BUTTER)}${shape("M-14,-1 L-25,4 L-13,8Z", ORANGE, 'stroke-width="3"')}${circle(-5, -4, 2.8, INK, FLAT)}`;
  await prop.move({ x: blob.x, y: onHead() - 8, size: .7 }, .6, 50); Sound.play("bop"); await blob.squish(.3); blob.face("upR");
  for (let i = 0; i < 3; i++) { const bird = made(chick, blob.x + [-20, 2, 22][i], onHead() - 6, .2); prop.el.before(bird.el); Sound.play("peep"); await bird.move({ y: onHead() - 28, size: .8 }, .25, 10); await wait(.12); }
  Sound.play("peep"); blob.look(0); await wait(.9);
});

/* Wearing one is easy. The hula is the hard part */
add("lifering", "hula", "laugh", async prop => {
  await prop.move({ x: blob.x, y: onHead(), size: .8 }, .6, 40); prop.el.remove();
  const ring = (y, x, front) => { const d = `M${x - 56},${y} A56,15 0 0 ${front ? 0 : 1} ${x + 56},${y}`; return tube(d, WHITE, 13, 7) + `<path d="${d}" fill="none" stroke="${RED}" stroke-width="13" stroke-dasharray="20 22"/>`; };
  const back = wear("", true), front = wear(""); blob.mood("happy"); Sound.play("funky");
  await pose(1.9, t => { const fall = Math.max(0, t - .75) * 4, y = mix(-34, -8, Math.min(1, fall)), x = 7 * Math.sin(t * 34) * (1 - Math.min(1, fall)); blob.tilt = -5 * Math.sin(t * 34) * (1 - Math.min(1, fall)); back.innerHTML = ring(y, x, false); front.innerHTML = ring(y, x, true); });
  Sound.play("thud"); await lookAtYou(.6);
});

/* All those little teeth were legs */
add("comb", "caterpillar", "nothing", async prop => {
  const bug = [26, 13, 0, -13].map((x, i) => tube(`M${x},8 V20`, INK, 1, 5) + circle(x, 0, 13, i % 2 ? CORAL : "#f2a08d")).join("") + circle(-30, -6, 17, CORAL) + tube("M-36,-22 L-42,-36 M-26,-22 L-22,-37", INK, 1, 4) + googly(-40, -9, 6, 13) + line("M-38,3 Q-32,8 -26,3", INK, 3);
  await prop.move(beside({ y: -16 }), .6, 40); await wait(.35);
  become(prop, bug, { size: .8 }); await wait(.4); Sound.play("squeak");
  const from = prop.x; await animate(2, t => { prop.x = mix(from, view.left - 60, t); prop.el.setAttribute("transform", `translate(${prop.x},-18) scale(${.8 * (1 - .2 * Math.abs(Math.sin(t * 22)))},${.8 * (1 + .3 * Math.abs(Math.sin(t * 22)))})`); if (t > .5) blob.look(-1); }); prop.el.remove();
  await lookAtYou(.6);
});

/* ---------- Things that turn out to be alive ---------- */

/* It has a lot to say, and none of it is about the puzzle */
add("sock", "puppet", "laugh", async prop => {
  const puppet = open => shape("M-10,52 V4 Q-14,-2 -16,-6 L20,-34 Q26,-20 24,52Z", TEAL) + box(-14, 42, 42, 14, CORAL, 5) + line("M-6,22 H22 M-6,32 H22", WHITE, 5) +
    shape("M24,-20 Q22,-52 -6,-50 Q-38,-48 -42,-26 L6,-14Z", TEAL) + `<g transform="rotate(${open ? -20 : 0} 6 -10)">${shape("M6,-14 L-38,-20 Q-38,-4 -14,2 Q2,4 14,-4Z", CORAL)}</g>` + googly(-20, -52, 9, 20) + tube("M12,-50 Q20,-64 28,-54 M18,-44 Q30,-54 34,-42", ORANGE, 2, 4);
  await prop.move(beside({ x: blob.x + 66, y: -36 }), .6, 40); become(prop, puppet(false), { size: .9 }); await wait(.4);
  const chat = async (seconds, sound) => { Sound.play(sound); let was = null; await animate(seconds, t => { const open = Math.sin(t * seconds * 28) > 0; if (open !== was) prop.el.innerHTML = draws(puppet(was = open)); prop.turn = 7 * Math.sin(t * 9); prop.draw(); }); prop.el.innerHTML = draws(puppet(false)); };
  await chat(.9, "phone"); blob.face("puzzled"); await wait(.35); await chat(1.1, "phone"); blob.mood("giggle"); await chat(.8, "giggle");
});

/* It was not just an egg */
add("egg", "hatch", "laugh", async prop => {
  await prop.move(beside({ x: blob.x + 68, size: .7 }), .6, 40); Sound.play("thud"); await wait(.25);
  for (let i = 0; i < 3; i++) { Sound.play("bite"); await animate(.28, t => { prop.turn = (10 + 5 * i) * Math.sin(t * Math.PI * 4); prop.draw(); }); await wait(.1); }
  for (const way of [-1, 1]) { const half = made(shape("M-30,0 L-18,-12 L-6,2 L8,-12 L20,2 L30,-8 Q28,34 0,34 Q-28,34 -30,0Z", CREAM), prop.x, -30, .6, way * 20); half.move({ x: prop.x + way * 46, y: -12, turn: way * 150 }, .5, 40); }
  become(prop, chickenArt(), { y: 0, size: .85 }); Sound.play("cluck"); await wait(.4);
  Sound.play("gallop"); blob.mood("happy"); const x = prop.x;
  await pose(2, t => { const b = t * Math.PI * 8; prop.x = x + 9 * Math.sin(b / 2); prop.y = -13 * Math.abs(Math.sin(b)); prop.turn = 15 * Math.sin(b / 2); prop.draw(); blob.tilt = 8 * Math.sin(b / 2); });
  blob.tilt = 0; Sound.play("cluck"); await scurry(prop, 1, -1, "cluck");
});

/* It had somewhere to be */
add("shoe", "run", "laugh", async prop => {
  await prop.move(beside({ y: -24 }), .6, 40); Sound.play("thud"); await wait(.4);
  become(prop, withFeet(pics("shoe") + googly(16, -30, 9, 20)), { y: -36, size: .62 }); await wait(.5);
  Sound.play("squeak"); await animate(.5, t => { stepFeet(prop.el, t, 3); prop.y = -36 - 5 * Math.abs(Math.sin(t * 18)); prop.draw(); });        // warming up
  await scurry(prop, 1.3, -1, "squeak"); blob.look(-1); await wait(.4); await lookAtYou(.5);
});
/* Tap tap tappity tap */
add("shoe", "tapdance", "both", async prop => {
  await prop.move(beside({ x: blob.x + 58, y: -22 }), .6, 40);
  const pal = made(pics("shoe"), prop.x, prop.y, .01); Sound.play("pop"); await pal.move({ x: prop.x + 56, size: .58 }, .3, 20);
  blob.mood("happy"); Sound.play("climb");
  await animate(2.1, t => { [prop, pal].forEach((s, i) => { const b = t * Math.PI * 10 + i * Math.PI / 2; s.y = -22 - 14 * Math.max(0, Math.sin(b)); s.turn = -22 * Math.max(0, Math.sin(b)); s.draw(); }); blob.tall = 1 - .04 * Math.abs(Math.sin(t * 31)); blob.draw(); });
  prop.vanish(); await pal.vanish();
});

/* Too cool to be a fish out of water */
add("fish", "cool", "nothing", async prop => {
  await prop.move(beside({ y: -18, turn: 0 }), .6, 40); Sound.play("squelch"); await wait(.4);
  const shades = made(shape("M-46,-10 H-6 Q-8,12 -22,11 Q-34,10 -36,-2 L-46,-4Z", INK) + line("M-30,-5 L-24,3", WHITE, 3), prop.x, view.top - 30, .62); Sound.play("twinkle");
  await shades.move({ y: prop.y }, .7); Sound.play("bop"); shades.el.remove(); prop.el.append(...shades.el.childNodes); await wait(.6);
  const from = prop.x; let flops = 0;
  await animate(1.7, t => { const h = t * 5; prop.x = mix(from, view.left - 60, t); prop.y = -18 - 34 * Math.abs(Math.sin(h * Math.PI)); prop.turn = 26 * Math.sin(h * Math.PI * 2); prop.draw(); if (h > flops) { flops++; Sound.play("squelch"); } if (t > .5) blob.look(-1); });
  prop.el.remove(); await lookAtYou(.6);
});

/* Nobody was supposed to see this */
add("teddy", "dance", "both", async prop => {
  await prop.move(beside({ x: blob.x + 66, y: -32, size: .68 }), .6, 40); Sound.play("thud"); await wait(.5);
  blob.look(-1); Sound.play("funky"); const x = prop.x;                               // only while nobody is looking
  const boogie = (seconds, beats) => animate(seconds, t => { const b = t * Math.PI * beats; prop.x = x + 9 * Math.sin(b); prop.y = -32 - 12 * Math.abs(Math.sin(b)); prop.turn = 17 * Math.sin(b); prop.draw(); });
  await boogie(1, 4); blob.look(1); Object.assign(prop, { x, y: -32, turn: 0 }); prop.draw(); await wait(.7);          // ...
  blob.look(-1); await boogie(.8, 4); blob.mood("happy"); await Promise.all([boogie(1, 4), pose(1, t => { blob.tilt = 11 * Math.sin(t * Math.PI * 4); })]);
});

/* Quack. Quack. Quack. Quack. Quack */
add("duck", "parade", "laugh", async prop => {
  await prop.move(beside({ y: -30, size: .7 }), .6, 40); Sound.play("toot"); await wait(.5);
  const line = [0, 1, 2, 3, 4].map(i => made(pics("duck"), view.right + 60 + i * 44, -15, .34)), from = prop.x, far = prop.x - view.left + 80;
  let q = 0;
  await animate(3, t => {
    prop.x = from - far * smooth(Math.max(0, t - .12) / .88); prop.y = -30 - 6 * Math.abs(Math.sin(t * 24)); prop.turn = 6 * Math.sin(t * 24); prop.draw();
    line.forEach((d, i) => { d.x = mix(view.right + 40 + i * 40, view.left - 230 + i * 40, t); d.y = -15 - 6 * Math.abs(Math.sin(t * 34 + i)); d.turn = 9 * Math.sin(t * 34 + i); d.draw(); });
    if (t > q * .18) { q++; Sound.play(q % 2 ? "quack" : "squeak"); } blob.look(t < .5 ? 1 : -1);
  });
  prop.el.remove();
});

/* Snip snap! It is a crab now */
add("scissors", "crab", "both", async prop => {
  await prop.move(beside({ y: -30, turn: 180 }), .6, 40); await wait(.25);
  become(prop, `<g transform="translate(0,16)">${[-1, 1].map(s => tube(`M${s * 20},6 L${s * 36},18 M${s * 14},10 L${s * 24},26`, RED, 3, 5)).join("")}${ellipse(0, 0, 32, 21, RED)}</g>` + googly(-14, -14, 9, 28) + `<g transform="translate(-44,-20) rotate(-20) scale(.5)">${pics("scissors")}</g><g transform="translate(44,-20) rotate(20) scale(.5)">${pics("scissors")}</g>`, { size: .8, y: -30 });
  await wait(.3); const x = prop.x;
  await animate(1.3, t => { prop.x = x + 14 * Math.sin(t * Math.PI * 4); prop.turn = 5 * Math.sin(t * 40); prop.draw(); }); for (let i = 0; i < 2; i++) { Sound.play("snip"); await animate(.2, t => { prop.size = .8 + .1 * arc(t); prop.draw(); }); }
  await scurry(prop, .9, -1, "snip");
});

/* It walks better than most of us */
add("ladder", "stilts", "nothing", async prop => {
  await prop.move(beside({ x: blob.x + 70, y: -44, size: .85 }), .6, 40); Sound.play("thud"); await wait(.4); blob.look(1);
  const from = prop.x; let n = 0;
  await animate(2.2, t => { const step = t * 7; prop.x = mix(from, view.left - 60, t); prop.turn = 15 * Math.sin(step * Math.PI); prop.y = -44 - 7 * Math.abs(Math.sin(step * Math.PI)); prop.draw(); if (step > n) { n++; Sound.play("plank"); } blob.look(t < .45 ? 1 : -1); });
  prop.el.remove(); await lookAtYou(.7);
});

/* It bites! Only pizza, though */
add("pizzabox", "chomp", "both", async prop => {
  const jaw = open => `<g transform="translate(0,${open ? -16 : 0}) rotate(${open ? -10 : 0})">${shape("M-46,-4 L-38,-34 H38 L46,-4Z", CREAM)}${[-34, -17, 0, 17, 34].map(x => shape(`M${x - 8},-4 L${x},8 L${x + 8},-4Z`, WHITE, 'stroke-width="3"')).join("")}${googly(-12, -36, 11, 24)}</g>` + shape("M-46,6 H46 L42,34 H-42Z", CREAM) + (open ? shape("M-12,2 Q0,-6 14,0 L2,20Z", RED, 'stroke-width="3"') : "");
  await prop.move(beside({ x: blob.x + 72, y: -26, size: .7 }), .6, 40); become(prop, jaw(false), { size: .8 }); await wait(.35);
  for (let i = 0; i < 4; i++) { prop.el.innerHTML = draws(jaw(true)); await prop.move({ y: -36 }, .13); prop.el.innerHTML = draws(jaw(false)); Sound.play("crunch"); await prop.move({ y: -26, x: prop.x - 4 }, .1); }
  await wait(.3); prop.el.innerHTML = draws(jaw(true)); Sound.play("burp"); burst(prop.x, -40, 7, [MINT, WHITE], { fast: 60, fall: -80, seconds: .9, size: 7 }); await wait(.7);
});

/* ---------- Things that turn into something else ---------- */

/* Three... two... carrot! */
add("carrot", "rocket", "laugh", async prop => {
  await prop.move(beside({ y: -46, turn: 180, size: .6 }), .6, 40);
  const flame = made(shape("M-9,0 Q-15,16 0,32 Q15,16 9,0Z", ORANGE) + shape("M-4,0 Q-7,10 0,18 Q7,10 4,0Z", BUTTER, FLAT), prop.x, -20, .01); prop.el.before(flame.el);
  become(prop, `<g transform="rotate(${180})">${pics("carrot")}</g>` + shape("M-16,14 L-34,34 L-10,28Z M16,14 L34,34 L10,28Z", TEAL) + circle(0, -2, 9, BLUE), { size: .7 });
  for (let i = 0; i < 3; i++) { Sound.play("beep"); await wait(.28); }
  Sound.play("launch"); const x = prop.x, y = prop.y; blob.face("upR"); burst(x, -8, 14, [WHITE, CREAM], { fast: 90, fall: -20, seconds: 1.1, size: 10 });
  await animate(1.3, t => { const up = t * t; prop.x = x + (t < .4 ? 3 * Math.sin(t * 90) : 30 * Math.sin((t - .4) * 9)); prop.y = y - 420 * up; prop.turn = t < .4 ? 0 : 16 * Math.sin((t - .4) * 12); prop.draw(); Object.assign(flame, { x: prop.x - prop.turn * .4, y: prop.y + 25, size: .7 + .25 * Math.sin(t * 80), turn: prop.turn }); flame.draw(); });
  prop.el.remove(); flame.el.remove(); await wait(.35);
  Sound.play("munch"); await lookAtYou(.5);                                        // was that... lunch?
});

/* La la LAAA! */
add("spoon", "sing", "laugh", async prop => {
  const mic = tube("M0,2 L6,46", INK, 6, 6) + circle(0, -14, 21, STEELY) + line("M-14,-22 L12,-28 M-19,-12 L18,-18 M-15,-1 L17,-7", INK, 2.5) + box(-13, 3, 26, 9, BUTTER, 4), y = faceAt(.2) + 20;
  await prop.move({ x: blob.x + 36, y, size: .6, turn: 0 }, .6, 40); become(prop, mic, { size: .7, turn: -24 });
  const light = made(shape("M-10,-300 H10 L70,0 H-70Z", BUTTER, FLAT + ' opacity=".45"'), blob.x, 0, 1); $("friend").before(light.el);
  Sound.play("smooth"); let face = "";
  await pose(2.5, t => { const next = Math.sin(t * 22) > -.2 ? "chewing" : "content"; if (next !== face) blob.face(face = next); blob.tilt = 9 * Math.sin(t * Math.PI * 4); blob.tall = 1 + .05 * Math.sin(t * 22); prop.turn = -24 + blob.tilt; prop.y = y - 3 * Math.abs(Math.sin(t * 22)); prop.draw(); });
  blob.tall = 1; blob.face("proud"); Sound.play("magic"); burst(blob.x, -tallNow(), 14, [BUTTER, CORAL, WHITE], { fast: 100, fall: 60, seconds: 1, size: 13, draw: (size, color) => star(0, 0, size, color) }); await wait(.6); light.el.remove();
});

/* Inside the rock was a rock */
add("rock", "inside", "nothing", async prop => {
  await prop.move(beside({ x: blob.x + 68, y: -30, size: .9 }), .6, 40); Sound.play("thud"); await wait(.35);
  for (const size of [.62, .4, .22]) {
    for (let i = 0; i < 2; i++) { Sound.play("bite"); await animate(.18, t => { prop.turn = 7 * Math.sin(t * Math.PI * 4); prop.draw(); }); }
    Sound.play("clunk"); burst(prop.x, prop.y, 10, ["#a39d90", "#c4beb1"], { fast: 130, fall: 340, seconds: .7, size: 6 }); Object.assign(prop, { size, y: -34 * size, turn: 0 }); prop.draw(); await wait(.45);
  }
  Sound.play("twinkle"); await turnToYou(blob, .5); await wait(1);
});
/* The world's calmest pet */
add("rock", "pet", "laugh", async prop => {
  await prop.move(beside({ x: blob.x + 68, y: -24, size: .72 }), .6, 40); Sound.play("thud"); await wait(.3);
  become(prop, withFeet(pics("rock") + googly(-22, -6, 10, 24) + line("M-18,12 Q-8,19 2,12", INK, 3.5)) + shape("M40,4 Q58,-16 52,-30 Q64,-14 50,14Z", "#a39d90"), { size: .68, y: -36 }); await wait(.4);
  Sound.play("woof"); blob.mood("happy"); const x = prop.x; await animate(1.4, t => { prop.x = x + 6 * Math.sin(t * 40); prop.y = -36 - 16 * Math.abs(Math.sin(t * Math.PI * 3)); prop.draw(); stepFeet(prop.el, t, 5); });
  await scurry(prop, 1.1, -1, "woof");
});

/* The biggest duck in the world, or is it? */
add("flashlight", "shadow", "laugh", async prop => {
  await prop.move({ x: blob.x + 46, y: -26, size: .55, turn: -28 }, .6, 40); Sound.play("tap");
  const light = made(shape("M0,0 L100,-150 L205,-70Z", BUTTER, FLAT + ' opacity=".35"') + circle(155, -112, 74, "#fff3c4", FLAT + ' opacity=".85"'), prop.x + 22, prop.y - 18, 1); prop.el.before(light.el);
  const shadow = `<g fill="#3b3a55"><path d="M-46,18 Q-44,-4 -14,0 Q14,4 28,-2 L56,-18 Q62,48 2,48 Q-46,48 -46,18Z"/><path d="M-40,-22 L-68,-12 L-40,-2Z"/><circle cx="-16" cy="-18" r="29"/></g>`, big = made(shadow, prop.x + 177, prop.y - 130, .2); await wait(.3);
  Sound.play("rumble"); await big.move({ size: 1.02 }, .9); await animate(.7, t => { big.turn = 6 * Math.sin(t * 14); big.draw(); });
  Sound.play("quack"); await wait(.35);
  const tiny = made(pics("duck"), prop.x + 24, -14, .01); await tiny.move({ size: .3 }, .2, 10); blob.look(1); Sound.play("squeak"); await wait(.8); Sound.play("tap"); light.el.remove(); big.el.remove();         // it was only this one
  blob.mood("giggle"); await tiny.move({ x: tiny.x + 6 }, .4, 10);
});

/* Rolls away a wheel, rolls back a donut */
add("wheel", "donut", "laugh", async prop => {
  await prop.move(beside({ y: -27, size: .6 }), .5, 30); const x = prop.x; Sound.play("sweep"); blob.look(-1); await prop.move({ x: view.left - 60, turn: -620 }, .7);
  prop.el.innerHTML = draws(circle(0, 0, 45, TAN) + shape("M-40,0 Q-44,-40 0,-41 Q44,-40 40,2 Q34,16 24,6 Q12,24 2,10 Q-14,26 -22,8 Q-36,16 -40,0Z", CORAL) + circle(0, -2, 14, CREAM) + [[-24, -14, 30], [-6, -30, -40], [16, -28, 60], [28, -10, 10]].map(([a, b, r]) => `<g transform="translate(${a},${b}) rotate(${r})">${line("M-4,0 H4", WHITE, 5)}</g>`).join(""));
  await wait(.3); Sound.play("sweep"); await prop.move({ x: x - 4, turn: 0 }, .7); blob.look(1); await wait(.35);
  blob.mood("eat"); Sound.play("munch"); await prop.move({ x: blob.x + 22, y: faceAt(.2), size: .3 }, .35); prop.el.remove(); blob.mood("chew"); burst(blob.x + 10, -30, 8, [TAN, CORAL], { fast: 70, seconds: .6, size: 3 }); voice(character, "eat", { extra: true }); await blob.squish(.8);
});

/* There was a cuckoo in there the whole time */
add("clock", "cuckoo", "laugh", async prop => {
  await prop.move(beside({ x: blob.x + 72, y: -34, size: .72 }), .6, 40); Sound.play("thud");
  await animate(.6, t => { prop.turn = 5 * Math.sin(t * 40); prop.draw(); });
  const spring = made("", prop.x, prop.y, 1), coil = far => { const n = 6, w = -far / n; return tube("M0,0 " + [...Array(n)].map((_, i) => `l${w / 2},${i % 2 ? 11 : -11} l${w / 2},${i % 2 ? -11 : 11}`).join(" "), STEELY, 2, 4) + `<g transform="translate(${-far},-2)">${circle(0, 0, 17, BLUE)}${shape("M-14,-4 L-30,2 L-14,8Z", ORANGE, 'stroke-width="3"')}${circle(-4, -4, 3, INK, FLAT)}${shape("M4,-11 L8,-22 L12,-9Z", BLUE, 'stroke-width="3"')}</g>`; };
  for (let i = 0; i < 3; i++) { Sound.play("pop"); Sound.play("peep"); await animate(.55, t => { spring.el.innerHTML = draws(coil(4 + 54 * Math.sin(Math.PI * Math.min(1, t * 1.15)))); blob.tilt = -8 * arc(t); blob.draw(); }); }
  spring.el.remove(); blob.tilt = 0; blob.draw();
});
/* Even clocks get tired */
add("clock", "nap", "nothing", async prop => {
  await prop.move(beside({ x: blob.x + 72, y: -26, size: .7 }), .6, 40); Sound.play("ring"); await animate(.7, t => { prop.turn = 14 * Math.sin(t * 60); prop.draw(); });
  prop.el.innerHTML = itemArt("clock") + draws(circle(0, 2, 26, WHITE, 'stroke-width="0"') + line("M-16,0 q6,6 12,0 M4,0 q6,6 12,0", INK, 4) + ellipse(0, 14, 4, 5, INK, FLAT)); Sound.play("snore");
  blob.look(1); await animate(1.5, t => { prop.turn = 16 * smooth(t); prop.el.setAttribute("transform", `translate(${prop.x},${prop.y}) rotate(${prop.turn}) scale(${.7 * (1 + .07 * Math.sin(t * 8))},${.7 * (1 - .07 * Math.sin(t * 8))})`); });
  blob.look(0); await wait(.5); blob.mood("sleepy"); Sound.play("yawn"); await blob.squish(1);                        // it is catching
});

/* A tiny door for a tiny duck */
add("key", "tinydoor", "nothing", async prop => {
  await prop.move(beside({ x: blob.x + 40, y: -40, size: .5 }), .6, 40); Sound.play("pop");
  const x = blob.x + 82, door = (open, face = "") => box(-24, -72, 48, 72, NAVY, 5) + face + `<g transform="translate(-24,0) scale(${open},1)">${box(0, -72, 48, 72, CORAL, 5)}${box(9, -62, 30, 22, "#f7a08c", 3, 'stroke-width="3"')}${circle(39, -32, 4, BUTTER, 'stroke-width="3"')}</g>`, it = made(door(1), x, 0, .01); await it.move({ size: 1 }, .3, 8); await wait(.2);
  await prop.move({ x: x + 14, y: -32, size: .28, turn: 35 }, .4); Sound.play("unlock"); await prop.move({ turn: 125 }, .25); prop.vanish(); await wait(.15);
  const inside = `<g transform="translate(-2,-22) scale(.4)">${pics("duck")}</g>`; Sound.play("creak"); await animate(.5, t => { it.el.innerHTML = draws(door(Math.max(.12, 1 - smooth(t)), inside)); });
  await wait(.5); Sound.play("quack"); await wait(.6); Sound.play("thud"); await animate(.15, t => { it.el.innerHTML = draws(door(mix(.12, 1, t), inside)); });       // do you mind?
  await wait(.3); await it.vanish(); await lookAtYou(.6);
});
/* Click, click, click... and GO! */
add("key", "windup", "both", async prop => {
  await prop.move({ x: blob.x - 46, y: -46, size: .75, turn: 0 }, .6, 60); $("blob").before(prop.el); blob.look(0);
  for (let i = 1; i <= 3; i++) { Sound.play("locked"); await pose(.32, t => { prop.turn = 180 * (i - 1 + smooth(t)); blob.wide = 1 - .05 * i * smooth(t); prop.draw(); }); }
  await wait(.3); const x = blob.x; Sound.play("rattle"); blob.mood("happy");
  await pose(1.8, t => { const fast = 1 - t * .6; blob.wide = 1; blob.x = x + 24 * Math.sin(t * 26) * easeOff(t); blob.y = -13 * Math.abs(Math.sin(t * 40)) * fast; blob.tilt = 11 * Math.sin(t * 40) * fast; Object.assign(prop, { x: blob.x - 46, y: -46 + blob.y, turn: prop.turn - 24 * fast }); prop.draw(); });
  Object.assign(blob, { x, y: 0, tilt: 0 }); Sound.play("pop"); prop.vanish(); await blob.squish(.4);
});

/* It always comes back */
add("banana", "boomerang", "both", async prop => {
  await prop.move(beside({ x: blob.x + 40, y: -60 }), .5, 30); Sound.play("whee"); const a = { x: prop.x, y: prop.y };
  await animate(1.5, t => { const w = t * Math.PI * 2; prop.x = a.x + (view.right - a.x - 30) * (1 - Math.cos(w)) / 2; prop.y = a.y - 55 * Math.sin(w); prop.turn = 1500 * t; prop.draw(); });
  blob.look(0); await prop.move({ x: blob.x + 10, y: onHead() + 4, turn: 1620 }, .14); Sound.play("boing"); blob.mood("silly"); prop.move({ x: view.left - 60, y: -200, turn: 2400 }, .5); await blob.squish(.6);
});

/* ---------- Things that do too much ---------- */

/* It only rains underneath */
add("umbrella", "rain", "nothing", async prop => {
  await prop.move({ x: blob.x + 20, y: onHead() - 26, size: 1, turn: 0 }, .6, 30); blob.face("friendly"); await wait(.5);
  Sound.play("splash"); Sound.play("drip"); blob.look(0); const y = onHead() - 20;
  for (let i = 0; i < 5; i++) { burst(blob.x + 16, y, 9, [WATER, BLUE], { fast: 34, fall: 520, seconds: .7, size: 4 }); if (i === 2) { Sound.play("drip"); blob.face("upR"); } await wait(.26); }
  blob.look(0); await wait(.4); Sound.play("pop"); await prop.move({ turn: 180, y: y - 30 }, .3);                      // and now it is inside out
  await wait(.4);
});

/* It has been saving this up */
add("flower", "squirt", "both", async prop => {
  await prop.move({ x: blob.x + 54, y: faceAt(.3), size: .62, turn: -12 }, .6, 40); blob.mood("sleepy"); await pose(.7, t => { blob.tilt = 8 * smooth(t); }); await wait(.2);     // mmm, lovely
  Sound.play("splash"); for (let i = 0; i < 3; i++) burst(prop.x - 14, prop.y - 8, 7, [WATER, WHITE], { fast: 80, fall: 200, seconds: .55, size: 5 });
  blob.look(0); blob.tilt = 0; const x = blob.x; await pose(.7, t => { blob.x = x + 5 * Math.sin(t * 70) * (1 - t); });
});
/* Ah... aah... */
add("flower", "sneeze", "both", async prop => {
  await prop.move({ x: blob.x + 54, y: faceAt(.3), size: .62, turn: -12 }, .6, 40); blob.face("content"); await wait(.3); blob.face("puzzled");
  for (let i = 1; i <= 2; i++) { await pose(.45, t => { blob.tilt = -7 * i * arc(t * .5) ; blob.tall = 1 + .06 * i * arc(t * .5); }); await wait(.12); }
  Sound.play("achoo"); await wait(.3); blob.mood("giggle"); prop.el.innerHTML = draws(tube("M0,4 V48", OLIVE, 5, 7) + circle(0, -14, 12, BUTTER)); burst(prop.x, prop.y, 18, [CORAL, "#f7a8a0"], { fast: 190, fall: 80, seconds: 1.4, size: 7 });
  await pose(.35, t => { blob.tilt = 18 * arc(t); blob.tall = 1 - .1 * arc(t); }); blob.look(1); await wait(.6);
});

/* The captain has arrived */
add("boat", "captain", "laugh", async prop => {
  await prop.move(beside({ x: view.left - 50, y: -30, size: .95 }), .7, 60); blob.look(-1);
  const sea = made("", 0, 0, 1), waves = t => `<path d="M${view.left - 20},4 ${Array.from({ length: 16 }, (_, i) => `Q${view.left + i * 30 + 8 - 30 * t},${-13 - 5 * Math.sin(t * 20 + i)} ${view.left + i * 30 + 25 - 30 * t},-3`).join(" ")} V900 H${view.left - 20}Z" fill="${WATER}" fill-opacity=".9" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  prop.el.innerHTML = itemArt("boat") + `<g transform="translate(-6,-10) scale(-.72,.72)">${itemArt("duck")}<g transform="translate(-15,-42)">${draws(box(-22, -2, 44, 9, NAVY, 3) + box(-16, -18, 32, 17, WHITE, 5))}</g></g>` + draws(BOAT_FRONT); Sound.play("splash");
  let tooted = false; const far = view.right - view.left + 110;
  await animate(2.9, t => { const up = easeOff(t); sea.el.innerHTML = waves(t * 3); sea.el.setAttribute("transform", `translate(0,${340 * (1 - up)})`); prop.x = view.left - 50 + far * t; prop.y = -34 + 7 * Math.sin(t * 22); prop.turn = 8 * Math.cos(t * 22); prop.draw(); blob.y = -9 * up + 4 * Math.sin(t * 20) * up; blob.tilt = 6 * Math.sin(t * 16) * up; blob.draw(); blob.look(prop.x > blob.x ? 1 : -1); if (t > .42 && !tooted) { tooted = true; Sound.play("quack"); Sound.play("toot"); } });
  prop.el.remove();
});

/* One... more... */
add("bone", "strong", "both", async prop => {
  await prop.move({ x: blob.x, y: -10, size: .95, turn: 25 }, .6, 40); Sound.play("clunk"); blob.look(0); await wait(.3);
  const top = onHead() - 14;
  for (const [far, seconds] of [[.3, .5], [.6, .6]]) { Sound.play("creak"); await pose(seconds, t => { const up = arc(t) * far; prop.y = mix(-10, top, up); prop.x = blob.x + 2 * Math.sin(t * 60); prop.draw(); blob.tall = 1 - .13 * arc(t); blob.wide = 1 + .1 * arc(t); }); }
  Sound.play("whee"); await pose(.5, t => { prop.y = mix(-10, top, smooth(t)); prop.x = blob.x; prop.draw(); blob.tall = 1 - .15 * arc(t); }); Sound.play("fanfare"); blob.face("proud");
  await pose(.9, t => { blob.tilt = 4 * Math.sin(t * 20); prop.x = blob.x + 7 * Math.sin(t * 20); prop.turn = 25 + blob.tilt; prop.draw(); }); blob.tilt = 0; Sound.play("thud"); await prop.move({ x: blob.x + 72, y: -14 }, .3); await blob.squish(.3);
});
/* It plays a tune, a bone does */
add("bone", "xylophone", "laugh", async prop => {
  await prop.move(beside({ x: blob.x + 62, y: -58, turn: 60, size: .6 }), .6, 30);
  const bars = [30, 26, 22, 18].map((h, i) => made(box(-7, -h, 14, h * 2, [RED, BUTTER, MINT, BLUE][i], 6), blob.x + 62 + i * 18, -24, .01)); Sound.play("pop"); await Promise.all(bars.map(b => b.move({ size: .95 }, .25)));
  blob.mood("happy"); for (const i of [0, 1, 2, 3, 2, 3, 3]) { await prop.move({ x: bars[i].x, y: -50, turn: 88 }, .11); Sound.play("sign" + (i + 1)); bars[i].size = 1.12; bars[i].draw(); await prop.move({ y: -74, turn: 55 }, .13); bars[i].size = .95; bars[i].draw(); blob.tilt = -blob.tilt || 5; blob.draw(); }
  await wait(.3);
});

/* Instead of music: bubbles */
add("trumpet", "bubbles", "laugh", async prop => {
  await prop.move({ x: blob.x + 60, y: faceAt(.18), size: .68, turn: 0 }, .6, 30); blob.mood("chew"); Sound.play("gurgle");
  const floats = []; for (let i = 0; i < 6; i++) { const b = made(`<circle r="22" fill="${[WHITE, MINT, BLUE][i % 3]}" fill-opacity=".6" stroke="${INK}" stroke-width="3"/>${line("M-12,-6 Q-10,-13 -3,-14", WHITE, 4)}`, prop.x + 32, prop.y, .1); floats.push(b); b.move({ x: prop.x + 50 + 22 * (i % 3), y: prop.y - 40 - 26 * i, size: .4 + .14 * (i % 3) }, 1.1); blob.squish(.2); await wait(.24); }
  await wait(.7); for (const b of floats) { Sound.play("pop"); burst(b.x, b.y, 4, [WHITE, MINT], { fast: 60, fall: 60, seconds: .4, size: 3 }); b.el.remove(); await wait(.07); }
});

/* Bzzzzt! So much energy! */
add("battery", "zoom", "both", async prop => {
  await prop.move(beside({ x: blob.x + 54 }), .5, 30); Sound.play("beep"); const x = blob.x, spark = () => burst(blob.x, -tallNow() * .6, 5, [BUTTER, WHITE], { fast: 170, fall: 0, seconds: .45, size: 14, draw: (size, color) => star(0, 0, size, color) }); spark();
  await pose(.5, t => { blob.x = x + 3 * Math.sin(t * 120); }); blob.mood("happy"); Sound.play("gallop"); let n = 0;
  await pose(1.7, t => { const out = easeOff(t); blob.x = x + 20 * Math.sin(t * 44) * out; blob.y = -20 * Math.abs(Math.sin(t * 60)) * out; blob.tilt = 14 * Math.sin(t * 44) * out; if (t > n * .3) { n++; spark(); Sound.play("bop"); } });
  Object.assign(blob, { x, y: 0, tilt: 0 }); blob.mood("sleepy"); Sound.play("saucer"); await pose(.6, t => { blob.tall = 1 - .18 * smooth(t); blob.wide = 1 + .1 * smooth(t); }); await wait(.35);       // all out
});

/* Up, up, and around */
add("broom", "ride", "both", async prop => {
  await prop.move({ x: blob.x + 6, y: -8, size: .95, turn: 66 }, .6, 40); blob.mood("happy"); Sound.play("whee"); const x = blob.x;
  await pose(2, t => { const w = t * Math.PI * 2; blob.x = x + (view.right - x) * .32 * (1 - Math.cos(w)); blob.y = -52 * easeOff(t) - 16 * Math.sin(w * 2) * easeOff(t); blob.tilt = -10 * Math.sin(w); Object.assign(prop, { x: blob.x + 6, y: blob.y - 6, turn: 66 + blob.tilt }); prop.draw(); });
  Sound.play("bop"); Object.assign(blob, { x, y: 0, tilt: 0 }); await blob.squish(.4);
});

/* When one pillow falls, they all fall */
add("pillow", "snow", "both", async prop => {
  await prop.move({ x: blob.x, y: onHead(), size: .7, turn: 8 }, .6, 40); Sound.play("bop"); await blob.squish(.25); blob.face("upR"); await wait(.45);
  const stack = [prop]; for (const [dx, turn, name] of [[8, -10, "pillow"], [-9, 12, "pillow"], [4, -4, "pillow"], [0, 0, "duck"]]) { const next = newProp(name, blob.x + dx, view.top - 40, name === "duck" ? .4 : .7); next.turn = turn; bits.push(next.el); await next.move({ y: onHead() - stack.length * 17 - (name === "duck" ? 6 : 0) }, .26); Sound.play(name === "duck" ? "squeak" : "bop"); stack.push(next); await blob.squish(.14); }
  blob.look(0); await wait(.6); blob.mood("giggle"); stack.forEach((p, i) => p.move({ x: blob.x + (i % 2 ? 90 : -95), y: 40, turn: 200 }, .5, 30 + i * 8)); await wait(.55);
});

/* Just a sip */
add("bottle", "slurp", "laugh", async prop => {
  await prop.move({ x: blob.x + 40, y: faceAt(.22) - 14, size: .62, turn: -128 }, .6, 30); blob.mood("chew"); Sound.play("slurp"); await wait(.45); Sound.play("slurp");
  await pose(1, t => { blob.wide = 1 + .28 * smooth(t); prop.y = faceAt(.22) - 14 - 5 * Math.abs(Math.sin(t * 14)); prop.draw(); }); prop.move({ x: blob.x + 90, y: -10, turn: 90 }, .4, 20); await wait(.4); blob.look(0); await wait(.4);
  Sound.play("burp"); burst(blob.x + 26, blob.mouth, 8, [WHITE, CREAM], { fast: 80, fall: -70, seconds: .9, size: 8 }); await pose(.5, t => { blob.wide = 1.28 - .28 * smooth(t); blob.y = -22 * arc(t); }); blob.y = 0; await blob.squish(.3);
});

/* Pffffffft! */
add("balloon", "zigzag", "both", async prop => {
  await prop.move(beside({ x: blob.x + 60, y: -80, size: .7 }), .5); Sound.play("creak"); await prop.move({ size: 1.15 }, .5); await wait(.2); Sound.play("whee"); const { x, y } = prop;
  await animate(1.7, t => { const w = t * Math.PI * 6; prop.x = x + 85 * Math.sin(w) * easeOff(t); prop.y = y - 45 * Math.sin(w * 1.4) - 20 * t; prop.turn = 90 * Math.cos(w); prop.size = mix(1.15, .22, t); prop.draw(); blob.look(prop.x > blob.x + 10 ? 1 : -1); });
  Sound.play("burp"); await prop.move({ x: blob.x, y: onHead() }, .35, 20); Sound.play("bop"); await blob.squish(.3);
});

/* Around the world, and home again */
add("rocket", "world", "laugh", async prop => {
  await prop.move(beside({ x: blob.x + 64, y: -40, size: .7 }), .5, 20); await wait(.2); Sound.play("launch"); blob.face("upR"); burst(prop.x, -8, 12, [WHITE, CREAM], { fast: 80, fall: -20, seconds: 1, size: 9 }); await prop.move({ y: view.top - 80 }, .6); await wait(.6);
  Object.assign(prop, { x: view.left - 50, y: -30, turn: 90, size: .5 }); prop.el.innerHTML += `<g transform="translate(-34,6) rotate(-90) scale(.7)">${itemArt("sock")}</g>`; Sound.play("whee"); blob.look(-1);                       // it picked up a souvenir
  await prop.move({ x: blob.x - 10, y: onHead() - 30 }, .6, 20); prop.turn = 0; Sound.play("thud"); await prop.move({ x: blob.x, y: onHead() - 26, turn: 0 }, .2); await blob.squish(.3); await lookAtYou(.7);
});

/* Whoops! */
add("soap", "bubble", "both", async prop => {
  await prop.move({ x: blob.x + 40, y: -10, size: .6 }, .6, 40); Sound.play("gurgle"); prop.vanish(); const r = tallNow() * .62, ball = wear(""), look = size => { ball.innerHTML = `<circle cy="${-tallNow() / 2}" r="${r * size}" fill="${MINT}" fill-opacity=".32" stroke="${INK}" stroke-width="3"/>` + line(`M${-r * .55 * size},${-tallNow() / 2 - r * .35 * size} q${r * .1},${-r * .25} ${r * .35},${-r * .32}`, WHITE, 6); };
  await animate(.5, t => look(smooth(t))); blob.mood("happy"); Sound.play("whee"); await pose(1.9, t => { blob.y = -48 * Math.sin(Math.PI * Math.min(1, t * .62)); blob.tilt = 10 * Math.sin(t * 9); look(1 + .03 * Math.sin(t * 24)); });
  Sound.play("pop"); ball.remove(); burst(blob.x, -80, 16, [WHITE, MINT], { fast: 140, fall: 60, seconds: .6, size: 4 }); const y = blob.y; await pose(.25, t => { blob.y = y * (1 - t * t); blob.tilt = 0; }); Sound.play("boing"); await blob.squish(.4);
});

/* Boing! Boing! */
add("bridge", "bouncy", "both", async prop => {
  await prop.move({ x: blob.x, y: 4, size: 1.2, turn: 0 }, .6, 40); $("blob").before(prop.el); Sound.play("creak"); blob.mood("happy");
  for (const high of [22, 44, 70]) { Sound.play("boing"); await pose(.4 + high / 230, t => { const up = arc(t); blob.y = -10 - high * up; blob.tall = .9 + .2 * up; blob.wide = 1.08 - .13 * up; if (high === 70) blob.flip = 360 * smooth(t); prop.size = 1.2; prop.el.setAttribute("transform", `translate(${prop.x},4) scale(1.2,${1.2 - .35 * Math.max(0, 1 - t * 5)})`); }); }
  blob.flip = 0; await blob.squish(.3);
});

/* Hop! Hop! Hop! */
add("rope", "skip", "both", async prop => {
  await prop.move({ x: blob.x, y: -120, size: .5 }, .5, 20); prop.el.remove(); const back = wear("", true), front = wear(""), w = 66; blob.mood("happy"); let n = 0;
  await pose(2.2, t => { const a = t * Math.PI * 8, up = Math.cos(a), h = -50 + 78 * -up - blob.y, d = `M${-w},${-46 - blob.y} Q0,${h * 1.55} ${w},${-46 - blob.y}`, art = draws(tube(d, TAN, 4, 5)), before = Math.sin(a) > 0; front.innerHTML = before ? art : ""; back.innerHTML = before ? "" : art; blob.y = -20 * Math.max(0, -up); if (t > n / 4) { n++; Sound.play("bop"); } });
});

/* It was full of socks */
add("chest", "socks", "laugh", async prop => {
  await prop.move(beside({ x: blob.x + 74, y: -34, size: .75 }), .6, 40); Sound.play("thud"); await animate(.6, t => { prop.turn = 5 * Math.sin(t * 40); prop.draw(); }); Sound.play("creak"); prop.el.innerHTML = draws(`<g transform="translate(0,34) scale(1.12)"><g transform="translate(-4,-16) rotate(-16)">${chestLid}</g>${chestBase}</g>`); await wait(.2);
  for (let i = 0; i < 9; i++) { const one = newProp("sock", prop.x, prop.y - 16, .2); bits.push(one.el); Sound.play(i % 3 ? "bop" : "pop"); one.move({ x: prop.x + [-120, 70, -60, 110, -90, 40, -30, 90, -8][i], y: 30, size: .42, turn: 300 * (i % 2 ? 1 : -1) }, .9, 130 + 12 * (i % 4)); await wait(.12); }
  blob.look(0); await wait(.7); const last = newProp("sock", prop.x, -150, .5); bits.push(last.el); await last.move({ x: blob.x, y: onHead() + 6, turn: 180 }, .4, 30); Sound.play("squelch"); await wait(.7);                     // one for you
});

/* Bigger! Smaller! */
add("remote", "sizes", "both", async prop => {
  await prop.move(beside({ x: blob.x + 72, size: .55 }), .6, 40); let now = 1;
  for (const next of [1.35, .5, 1.2, .35]) { Sound.play("beep"); await animate(.14, t => { prop.size = .55 - .06 * arc(t); prop.draw(); }); Sound.play(next > now ? "whee" : "saucer"); const was = now; await pose(.32, t => { blob.wide = blob.tall = mix(was, next, smooth(t)) + .06 * Math.sin(t * 20) * (1 - t); }); now = next; await wait(.18); }
  Sound.play("peep"); blob.look(0); await wait(.6); Sound.play("pop"); puff(blob.x, -40, 14); await pose(.2, t => { blob.wide = blob.tall = mix(.35, 1, t); }); await blob.squish(.4);
});

/* Look what it found */
add("digger", "found", "laugh", async prop => {
  await prop.move(beside({ x: blob.x + 86, y: -26, size: .7 }), .6, 30); Sound.play("rattle");
  for (let i = 0; i < 3; i++) { await prop.move({ turn: 12 }, .16); Sound.play("crunch"); burst(prop.x + 30, 2, 7, [BROWN, TAN], { fast: 90, fall: 340, seconds: .6, size: 5 }); await prop.move({ turn: -4 }, .16); }
  const find = made(pics("duck"), prop.x + 34, 6, .1); Sound.play("pop"); await find.move({ y: -54, size: .5 }, .35, 16); Sound.play("quack"); await wait(.3);
  await find.move({ x: prop.x - 6, y: -58 }, .3, 14); Sound.play("honk"); const x = prop.x; await animate(1.2, t => { prop.x = mix(x, view.right + 90, t * t); prop.y = -26 - 3 * Math.abs(Math.sin(t * 30)); prop.turn = -12 * arc(t); find.x = prop.x - 6; find.y = -58 - 3 * Math.abs(Math.sin(t * 30 + 1)); prop.draw(); find.draw(); });         // and now it can drive
  prop.el.remove();
});

/* Not that one. Put him back, please */
add("saucer", "oops", "laugh", async prop => {
  await prop.move({ x: blob.x, y: onHead() - 62, size: .9, turn: 0 }, .7, 20); Sound.play("saucer"); const beam = made(shape("M-20,0 L20,0 L52,140 H-52Z", BUTTER, FLAT + ' opacity=".5"'), blob.x, prop.y + 14, 1); $("blob").before(beam.el);
  await pose(1.2, t => { blob.y = -34 * smooth(t); blob.tilt = 9 * Math.sin(t * 12); beam.el.setAttribute("opacity", .7 + .3 * Math.sin(t * 40)); }); blob.look(0); await wait(.3); Sound.play("locked"); await wait(.35);
  beam.el.remove(); await pose(.22, t => { blob.y = -34 * (1 - t * t); blob.tilt = 0; }); Sound.play("boing"); await blob.squish(.35); Sound.play("whee"); await prop.move({ x: view.right + 80, y: -260, turn: 20 }, .6);
});

/* It would like to see you try */
add("candle", "again", "laugh", async prop => {
  await prop.move(beside({ x: blob.x + 62, y: -34, size: .7 }), .6, 30);
  prop.el.innerHTML = draws(ITEMS.candle.slice(ITEMS.candle.indexOf(line("M0,-20 V-8", INK, 4))));         // the flame is separate, so it can come and go
  const x = prop.x, flame = made(shape("M0,-24 C18,-6 15,10 0,12 C-15,10 -15,-6 0,-24Z", ORANGE) + shape("M0,-8 C7,0 6,8 0,9 C-6,8 -6,0 0,-8Z", BUTTER, FLAT), x, -57, .7);
  for (let i = 0; i < 3; i++) {
    blob.mood("chew"); await pose(.3, t => { blob.wide = 1 + .1 * smooth(t); }); Sound.play("sizzle"); await pose(.2, t => { blob.wide = 1.1 - .1 * t; blob.tilt = 8 * arc(t); }); flame.size = .01; flame.draw(); burst(x, -66, 5, [WHITE, CREAM], { fast: 25, fall: -90, seconds: .8, size: 6 });
    blob.face("proud"); await wait(.4); Sound.play(i < 2 ? "pop" : "launch"); await flame.move({ size: [.7, 1.1, 2.4][i], y: [-57, -62, -77][i] }, .18); blob.look(i < 2 ? 1 : 0); await wait(.25);
  }
  await wait(.4);
});

/* ---------- From the old mansion ---------- */

/* Boo. Well, almost */
add("portrait", "sneeze", "both", async prop => {
  await prop.move(beside({ x: blob.x + 74, y: -40, size: .8 }), .6, 40); await wait(.3); await animate(.7, t => { prop.turn = -14 * smooth(t); prop.draw(); });
  Sound.play("achoo"); puff(prop.x - 30, prop.y, 12); prop.turn = 12; prop.draw(); blob.look(0); const x = blob.x; await pose(.7, t => { blob.x = x + 5 * Math.sin(t * 70) * (1 - t); prop.turn = 12 * easeOff(t); prop.draw(); });
});
/* It can see the future, and the future is a duck */
add("crystalball", "duck", "laugh", async prop => {
  await prop.move(beside({ x: blob.x + 72, y: -40, size: .8 }), .6, 40); Sound.play("twinkle"); blob.mood("wow"); await animate(.9, t => { prop.turn = 8 * Math.sin(t * 18); prop.draw(); });
  prop.el.innerHTML = draws(ITEMS.crystalball + `<g transform="scale(.6)">${pics("duck")}</g>`); Sound.play("quack"); blob.look(0); await wait(.8); Sound.play("quack"); await blob.squish(.35);
});
/* These know the steps already */
add("dancingshoes", "tap", "both", async prop => {
  await prop.move(beside({ x: blob.x + 76, y: 0, size: .8 }), .6, 40); const x = prop.x; let step = 0;
  await animate(1.9, t => { prop.x = x + 22 * Math.sin(t * Math.PI * 4); prop.y = -16 * Math.abs(Math.sin(t * Math.PI * 8)); prop.turn = 14 * Math.sin(t * Math.PI * 8); prop.draw(); if (t > step / 8) { step++; Sound.play("clunk"); } });
  blob.look(0); await blob.squish(.3);
});
/* The wrong keys only want to be keys */
for (const key of ["starkey", "heartkey"]) add(key, "ticklish", "laugh", async prop => {
  await prop.move({ x: OBSTACLE_X - 34, y: -44, size: .55, turn: 90 }, .6, 30); Sound.play("locked"); await animate(.6, t => { prop.turn = 90 + 16 * Math.sin(t * 30); prop.draw(); });
  Sound.play("giggle"); await animate(.8, t => { prop.y = -44 - 12 * Math.abs(Math.sin(t * Math.PI * 4)); prop.turn = 90 + 360 * smooth(t); prop.draw(); }); blob.look(0); await wait(.3);
});
}
