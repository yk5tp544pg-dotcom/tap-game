/* ============================================================
   THE GAME. Decides what happens and when: tapping, rolling,
   checking the answer, and moving between screens.
   ============================================================ */

const $ = id => document.getElementById(id);
const pick = list => list[Math.floor(Math.random() * list.length)];

/* ---------- Stop iPhone zooming, scrolling, and pop-up menus ---------- */

["gesturestart", "gesturechange", "touchmove", "dblclick", "contextmenu"].forEach(
  name => document.addEventListener(name, e => e.preventDefault(), { passive: false }));

/* A forgiving tap: counts when the finger lifts, even if it slid a little.
   (Little fingers rarely tap perfectly still.) */
let lastTouch = -1000;
function onTap(button, action) {
  button.addEventListener("pointerup", () => { lastTouch = performance.now(); action(); });
  button.addEventListener("click", () => { if (performance.now() - lastTouch > 700) action(); });  // keyboards, VoiceOver
}

/* ---------- Remember the chosen character on this device ---------- */

const SAVE_NAME = "snack-blob-character";
let character = "shaggy";
try {
  const saved = localStorage.getItem(SAVE_NAME);
  if (Object.hasOwn(CHARACTERS, saved)) character = saved;
} catch (e) { /* nothing saved yet */ }

function saveCharacter() {
  try { localStorage.setItem(SAVE_NAME, character); } catch (e) { /* private browsing */ }
}

/* ---------- Screens ---------- */

function show(screen) {
  run++;                                   // cancels anything still moving
  clearTimeout(timer);                     // and any dress-up face
  for (const id of ["start", "pick", "dress", "game"]) $(id).hidden = id !== screen;
}

$("play").innerHTML = SYMBOLS.play;
$("startBlob").innerHTML = characterPicture(character);
onTap($("play"), async () => {
  openPicker();
  await Sound.unlock();
  Sound.play("magic");
});

/* ---------- Pick your character ---------- */

/* Load the pictures up front so no card is ever blank */
const loaded = Object.keys(CHARACTERS).filter(name => !canDressUp(name)).map(name => CHARACTERS[name]).map(c => { const i = new Image(); i.src = c.file; i.decode().catch(() => {}); return i; });

$("go").innerHTML = $("wear").innerHTML = SYMBOLS.play;
$("back").innerHTML = SYMBOLS.back;

function openPicker() {
  show("pick");
  $("options").innerHTML = "";
  for (const name in CHARACTERS) {
    const b = addButton($("options"), name, characterPicture(name), () => {
      character = name;
      saveCharacter();
      Sound.play("boing");
      markPicked();
    });
  }
  markPicked();
}

/* The chosen one gets a bright card and dances */
function markPicked() {
  for (const b of $("options").children) b.classList.toggle("on", b.dataset.name === character);
}

function addButton(parent, name, art, action) {
  const b = document.createElement("button");
  b.setAttribute("aria-label", name);
  b.dataset.name = name;
  b.innerHTML = art;
  onTap(b, action);
  parent.append(b);
  return b;
}

/* Get dressed first, then play. */
onTap($("go"), () => { Sound.play("tap"); if (canDressUp(character)) openDressUp(); else playLevel(levelNumber); });
onTap($("wear"), () => { Sound.play("tap"); playLevel(levelNumber); });
onTap($("back"), () => { Sound.play("tap"); openPicker(); });
onTap($("doll"), doTrick);
const changeLook = () => { Sound.play("tap"); if (canDressUp(character)) openDressUp(); else openPicker(); };

/* ---------- Animation helpers ---------- */

/* "run" goes up whenever we leave a level. Old animations notice and stop. */
let run = 0;

function animate(seconds, draw) {
  const mine = run, begin = performance.now();
  return new Promise(done => {
    (function frame() {
      if (mine !== run) return;
      const t = Math.min(1, (performance.now() - begin) / (seconds * 1000));
      draw(t);
      if (t < 1) requestAnimationFrame(frame); else done();
    })();
  });
}
const wait = seconds => animate(seconds, () => {});
const smooth = t => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;
const arc = t => 4 * t * (1 - t);            // 0, up to 1, back to 0

/* Where things stand. The ground is at height 0, and up is negative. */
const OBSTACLE_X = 192, SNACK_X = 322;
let view = { left: 0, right: 360, top: -200 };

/* Fit the scene to any phone, upright or sideways */
function fitScene() {
  if ($("game").hidden) return;
  const w = $("game").clientWidth, h = $("game").clientHeight, room = h - $("tray").offsetHeight;
  const scale = Math.min(w / 360, room / 250);
  const spare = room / scale - 250;
  view = { left: 180 - w / scale / 2, right: 180 + w / scale / 2, top: -178 - spare * .6 };
  $("scene").setAttribute("viewBox", `${view.left} ${view.top} ${w / scale} ${h / scale}`);
}
addEventListener("resize", fitScene);

/* ---------- The blob in the scene ----------
   The picture never changes. All the feeling comes from moving the
   whole image: these numbers slide, tilt, flip, and squish it. */

const MOOD_FACES = { happy: "happy", worried: "smirk", wow: "surprised", silly: "happy", giggle: "happy", sleepy: "sleepy", eat: "surprised", chew: "chewing" };

const blob = {
  x: 0, y: 0, wide: 1, tall: 1, tilt: 0, flip: 0,
  start() {
    Object.assign(this, { x: view.left - 60, y: 0, wide: 1, tall: 1, tilt: 0, flip: 0 });
    $("blob").innerHTML = `<g>${characterArt(character)}</g>`;
    this.draw();
  },
  draw() {
    $("blob").firstChild.setAttribute("transform", `translate(${this.x},${this.y}) rotate(${this.tilt}) rotate(${this.flip} 0 ${-TALL / 2}) scale(${this.wide},${this.tall})`);
  },
  /* Each mood is a little looping movement in style.css */
  mood(name) {
    $("blob").querySelector(".act").setAttribute("class", "act " + name);
    this.face(MOOD_FACES[name]);
  },
  /* The layered blob also changes his face. The pictures can't, so they skip this. */
  face(name) { if (canDressUp(character)) $("blob").querySelector(".layer-face").innerHTML = faceLayer(character, looks[character], name); },
  /* Extra room above his head, so things land on top of a hat */
  get hatRoom() { return canDressUp(character) ? CHARACTER_LAYERS[character].hatRoom(looks[character]) : 0; },

  /* Bounces along, wobbling side to side. A "big" hop is one leap. */
  async hopTo(x, big = false) {
    const from = this.x, distance = Math.abs(x - from), hops = big ? 1 : Math.max(1, Math.round(distance / 42));
    let landed = 0;
    await animate(big ? .8 : hops * .27, t => {
      const h = t * hops, up = Math.sin(h % 1 * Math.PI), side = Math.floor(h) % 2 ? 1 : -1;
      this.x = mix(from, x, t);
      this.y = -(big ? 85 : 17) * up;
      this.tilt = (big ? 14 * Math.sin(t * Math.PI * 2) : 9 * up * side) * (t < 1);
      this.wide = 1.1 - .16 * up; this.tall = .9 + .18 * up;      // squash on landing, stretch in the air
      if (h >= landed + 1) { landed++; Sound.play("bop"); }
      this.draw();
    });
    Object.assign(this, { x, y: 0, tilt: 0 });
    await this.squish();
  },
  squish(seconds = .3) {
    return animate(seconds, t => {
      const s = Math.sin(t * Math.PI * 3) * (1 - t) * .22;
      this.wide = 1 + s; this.tall = 1 - s;
      this.draw();
    });
  },
};

/* ---------- Things that fly around ---------- */

function addEffect(art) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.innerHTML = art;
  $("effects").append(g);
  return g;
}

/* An object that has been picked: it can move, turn, and grow */
function makeProp(name, button) {
  const r = button.getBoundingClientRect(), scale = (view.right - view.left) / $("game").clientWidth;
  const prop = {
    x: view.left + (r.left + r.width / 2) * scale, y: view.top + (r.top + r.height / 2) * scale,
    size: r.width * scale / 112, turn: 0, el: addEffect(itemArt(name)),
    draw() { this.el.setAttribute("transform", `translate(${this.x},${this.y}) rotate(${this.turn}) scale(${this.size})`); },
    move(to, seconds = .5, jump = 0) {
      const from = { x: this.x, y: this.y, size: this.size, turn: this.turn };
      return animate(seconds, t => {
        for (const k in to) this[k] = mix(from[k], to[k], smooth(t));
        this.y = mix(from.y, to.y ?? from.y, smooth(t)) - jump * arc(t);
        this.draw();
      });
    },
    async vanish() { await this.move({ size: .01 }, .25); this.el.remove(); },
  };
  prop.draw();
  return prop;
}

/* Droplets, feathers, steam, and confetti */
function burst(x, y, count, colors, { fast = 120, fall = 300, seconds = 1, size = 5, paper = false } = {}) {
  const g = addEffect(""), bits = [];
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, s = fast * (.4 + Math.random() * .8);
    bits.push({ vx: Math.cos(a) * s, vy: Math.sin(a) * s - fast * .5, r: Math.random() * 720 });
    g.setAttribute("stroke", INK); g.setAttribute("stroke-width", 2);
    g.innerHTML += paper ? box(-size, -size / 2, size * 2, size, pick(colors), 1) : circle(0, 0, size * (.6 + Math.random() * .7), pick(colors));
  }
  return animate(seconds, t => {
    const s = t * seconds;
    bits.forEach((b, i) => g.children[i].setAttribute("transform", `translate(${x + b.vx * s},${y + b.vy * s + fall * s * s / 2}) rotate(${b.r * t})`));
    g.setAttribute("opacity", Math.min(1, 3 - 3 * t));
  }).then(() => g.remove());
}
const CONFETTI = [RED, BUTTER, TEAL, ORANGE, BLUE, OLIVE];

/* ---------- RIGHT answers: how each obstacle clears ---------- */

const part$ = name => $("obstacle").querySelector("." + name);

const SOLVE = {
  async campfire(prop) {
    await prop.move({ x: OBSTACLE_X - 34, y: -135, size: .8 }, .6);
    await prop.move({ turn: 115 }, .35);
    Sound.play("splash");
    burst(OBSTACLE_X, -115, 22, [TEAL, WHITE], { fast: 45, fall: 420, seconds: .8 });
    await wait(.35);
    Sound.play("sizzle");
    burst(OBSTACLE_X, -40, 14, [WHITE, CREAM], { fast: 45, fall: -120, seconds: 1.3, size: 11 });
    await animate(.6, t => part$("flames").setAttribute("transform", `scale(${1 - t})`));
    prop.vanish();
  },

  async gap(prop) {
    await prop.move({ x: OBSTACLE_X, y: -100, size: 1.25 }, .6);
    await prop.move({ y: -9 }, .25);
    $("obstacle").append(prop.el);          // the bridge stays, behind the blob
    Sound.play("thud");
    burst(OBSTACLE_X, 0, 12, [TAN, CREAM], { fast: 80, fall: 100, seconds: .6 });
    await wait(.3);
  },

  async gate(prop) {
    await prop.move({ x: OBSTACLE_X - 6, y: -48, size: .55, turn: 35 }, .7, 40);
    Sound.play("unlock");
    await prop.move({ turn: 125 }, .3);
    prop.vanish();
    animate(.4, t => part$("lock").setAttribute("transform", `translate(0,${t * 40}) scale(${1 - t})`));
    await wait(.25);
    Sound.play("creak");
    await animate(.6, t => {
      part$("doorL").setAttribute("transform", `scale(${1 - .85 * smooth(t)},1)`);
      part$("doorR").setAttribute("transform", `scale(${1 - .85 * smooth(t)},1)`);
    });
  },

  async cave(prop) {
    await prop.move({ x: OBSTACLE_X - 96, y: -98, size: .75, turn: 35 }, .7);
    Sound.play("tap");
    const beam = addEffect(shape(`M${OBSTACLE_X - 62},-98 L${OBSTACLE_X + 60},-70 V-2 H${OBSTACLE_X - 60}Z`, CREAM));
    await animate(.3, t => beam.setAttribute("opacity", t * .7));
    Sound.play("magic");
    await animate(.7, t => { part$("dark").setAttribute("opacity", 1 - t); beam.setAttribute("opacity", .7 - .7 * t); });
    beam.remove();
    prop.vanish();
  },

  async bear(prop) {
    await prop.move({ x: OBSTACLE_X - 40, y: -120, size: .8 }, .6);
    Sound.play("ring");
    const x = prop.x;
    await animate(1, t => { prop.x = x + Math.sin(t * 70) * 4; prop.turn = Math.sin(t * 55) * 14; prop.draw(); });
    prop.vanish();
    part$("asleep").setAttribute("visibility", "hidden");
    part$("awake").setAttribute("visibility", "visible");
    Sound.play("hello");
    /* sits up, waves, and scoots back off the path */
    await animate(.5, t => part$("awake").setAttribute("transform", `scale(${1 + .12 * Math.sin(t * 9) * (1 - t)},${mix(.5, 1, smooth(t))})`));
    await wait(.4);
    await animate(.6, t => part$("awake").setAttribute("transform", `translate(0,${-16 * smooth(t) - 14 * arc(t)}) scale(${1 - .14 * smooth(t)})`));
  },

  async snowman(prop) {
    await prop.move({ x: OBSTACLE_X - 74, y: -150, size: 1 }, .7);
    Sound.play("magic");
    animate(2, t => { prop.turn = 14 * Math.sin(t * 12); prop.size = 1 + .1 * Math.sin(t * 20); prop.draw(); });
    await wait(.4);
    Sound.play("drip");
    burst(OBSTACLE_X, -50, 14, [WHITE, TEAL], { fast: 40, fall: 260, seconds: 1.2, size: 4 });
    await animate(1.5, t => {                          // sinks into a puddle, and the hat floats on top
      const s = smooth(t);
      part$("snow").setAttribute("transform", `scale(${1 + .25 * s},${1 - s})`);
      part$("hat").setAttribute("transform", `translate(0,${98 * s}) rotate(${10 * Math.sin(t * 9) * (1 - t)} 0 -110)`);
      part$("puddle").setAttribute("transform", `scale(${s})`);
    });
    prop.vanish();
  },

  async rain(prop) {
    const above = () => ({ x: blob.x + 42, y: -98 - blob.hatRoom + blob.y });
    await prop.move({ ...above(), size: 1.2, turn: 6 }, .6, 30);
    Sound.play("pop");
    await wait(.3);
    blob.mood("happy");
    Sound.play("drip");
    let walking = true;                                // the umbrella follows along overhead
    animate(4, () => { if (walking) { Object.assign(prop, above()); prop.draw(); } });
    await blob.hopTo(SNACK_X - 56);
    walking = false;
    prop.move({ y: view.top - 80, turn: 30 }, .8).then(() => prop.el.remove());
    Sound.play("magic");
    await animate(.9, t => {
      part$("storm").setAttribute("transform", `translate(0,${-40 * smooth(t)})`);
      part$("storm").setAttribute("opacity", 1 - t);
      part$("rainbow").setAttribute("opacity", t);
    });
  },

  async dog(prop) {
    Sound.play("woof");
    await prop.move({ x: OBSTACLE_X - 15, y: -67, size: .62, turn: 385 }, .8, 80);
    prop.el.remove();
    part$("hungry").setAttribute("visibility", "hidden");
    part$("fed").setAttribute("visibility", "visible");
    part$("tail").classList.add("wag");
    Sound.play("munch");
    await animate(.7, t => part$("pup").setAttribute("transform", `translate(0,${-22 * Math.abs(Math.sin(t * Math.PI * 2))})`));
    Sound.play("woof");
    /* scoots back off the path to enjoy it */
    await animate(.6, t => part$("pup").setAttribute("transform", `translate(0,${-16 * smooth(t) - 14 * arc(t)}) scale(${1 - .16 * smooth(t)})`));
  },

  async river(prop) {
    const left = OBSTACLE_X - 30, right = OBSTACLE_X + 28;
    await prop.move({ x: left, y: -90, size: .85 }, .6);
    await prop.move({ y: -14 }, .3);
    Sound.play("splash");
    burst(left, 0, 14, [TEAL, WHITE], { fast: 70, fall: 300, seconds: .7 });
    await wait(.3);
    $("obstacle").append(prop.el);                     // the blob stands in front of the sail
    const front = addEffect(inked(`<g transform="scale(.85)">${BOAT_FRONT}</g>`, 4.5));
    const float = () => { front.setAttribute("transform", `translate(${prop.x},${prop.y}) rotate(${prop.turn})`); prop.draw(); };
    float();
    await blob.hopTo(left, true);
    Sound.play("whee");
    await animate(1.5, t => {                          // all aboard
      prop.x = blob.x = mix(left, right, smooth(t));
      prop.turn = blob.tilt = Math.sin(t * Math.PI * 4) * 6;
      float(); blob.draw();
    });
    blob.tilt = 0;
    const landing = blob.hopTo(SNACK_X - 56, true);
    front.remove();
    await landing;
  },

  async wall(prop) {
    await prop.move({ x: OBSTACLE_X - 62, y: -110, size: .85, turn: 0 }, .6);
    await prop.move({ y: -36, turn: 14 }, .3);
    Sound.play("thud");
    $("obstacle").append(prop.el);                     // the ladder stays, behind the blob
    await wait(.3);
    const foot = OBSTACLE_X - 74, top = OBSTACLE_X - 22;
    await blob.hopTo(foot);
    for (let step = 0; step < 4; step++) {             // up, up, up, up
      Sound.play("bop");
      await animate(.3, t => { const s = (step + smooth(t)) / 4; blob.x = mix(foot, top, s); blob.y = -68 * s; blob.tilt = (step % 2 ? 7 : -7) * arc(t); blob.draw(); });
    }
    await wait(.2);
    Sound.play("whee");
    await animate(.8, t => { blob.x = mix(top, SNACK_X - 56, t); blob.y = -68 * (1 - t * t) - 20 * arc(t); blob.tilt = 12 * Math.sin(t * Math.PI * 2); blob.draw(); });
    Object.assign(blob, { y: 0, tilt: 0 });
    Sound.play("boing");
    await blob.squish(.4);
  },

  /* Used for emoji obstacles, or any obstacle without its own ending */
  async other(prop) {
    await prop.move({ x: OBSTACLE_X, y: -60, size: .9 }, .6, 40);
    Sound.play("magic");
    burst(OBSTACLE_X, -55, 24, [WHITE, BUTTER], { fast: 130, fall: 0, seconds: .8 });
    prop.vanish();
    await animate(.6, t => $("obstacle").firstChild.setAttribute("transform", `translate(${OBSTACLE_X},0) scale(${1 - smooth(t)})`));
  },
};

/* ---------- WRONG answers: something silly for each object ---------- */

const SILLY = {
  async sock(prop) {                                  // lands on his head
    await prop.move({ x: blob.x, y: -104 - blob.hatRoom, size: .7, turn: 360 }, .7, 70);
    Sound.play("boing");
    blob.mood("silly");
    await blob.squish(.5);
    await wait(.7);
    await prop.move({ x: view.left - 60, y: -150, turn: 0 }, .5);
  },
  async banana(prop) {                                // whoops, slippery
    await prop.move({ x: blob.x, y: -8, size: .6 }, .6, 60);
    Sound.play("whee");
    blob.mood("wow");
    await animate(1, t => { blob.y = -70 * arc(t); blob.flip = 720 * smooth(t); prop.turn = 500 * t; prop.y = -8 - 30 * arc(t); prop.x += 1; prop.draw(); blob.draw(); });
    blob.flip = 0;
    Sound.play("boing");
    blob.mood("silly");
    await blob.squish(.6);
  },
  async duck(prop) {                                  // bounces along, quacking
    await prop.move({ x: OBSTACLE_X, y: -110, size: .8 }, .5, 40);
    for (const dx of [-55, -100]) {
      Sound.play("quack");
      await prop.move({ x: OBSTACLE_X + dx, y: -100 }, .4, 40);
    }
    blob.mood("giggle");
    Sound.play("quack");
    await prop.move({ x: view.left - 60 }, .7, 50);
  },
  async trumpet(prop) {                               // TOOT! blows him up round
    await prop.move({ x: blob.x + 72, y: -98, size: .75 }, .6);
    Sound.play("toot");
    blob.mood("wow");
    burst(blob.x + 110, -100, 7, CONFETTI, { fast: 90, fall: -30, seconds: .9 });
    await animate(.8, t => { blob.wide = blob.tall = 1 + .4 * arc(t) + .04 * Math.sin(t * 60) * (1 - t); prop.turn = Math.sin(t * 40) * 6; prop.draw(); blob.draw(); });
    blob.wide = blob.tall = 1;
    blob.draw();
  },
  async balloon(prop) {                               // lifts him up, then pop
    await prop.move({ x: blob.x, y: -128 - blob.hatRoom, size: .8 }, .6);
    Sound.play("whee");
    blob.mood("wow");
    await animate(1.1, t => { blob.y = -55 * smooth(t); blob.tilt = Math.sin(t * 9) * 8; prop.y = -128 - blob.hatRoom + blob.y; prop.draw(); blob.draw(); });
    Sound.play("pop");
    burst(prop.x, prop.y, 12, [CORAL, RED], { fast: 130, seconds: .6 });
    prop.el.remove();
    await animate(.3, t => { blob.y = -55 * (1 - t * t); blob.tilt *= .8; blob.draw(); });
    blob.tilt = 0;
    Sound.play("boing");
    await blob.squish(.5);
  },
  async pillow(prop) {                                // feathers everywhere, sleepy blob
    await prop.move({ x: blob.x, y: -108 - blob.hatRoom, size: .8, turn: 180 }, .6, 50);
    Sound.play("pop");
    burst(blob.x, -108, 26, [WHITE, BLUE], { fast: 110, fall: 40, seconds: 1.8, size: 6 });
    prop.el.remove();
    blob.mood("sleepy");
    Sound.play("yawn");
    await blob.squish(1.1);
  },
  async bucket(prop) {                                // splash! wet blob
    await prop.move({ x: blob.x - 14, y: -140 - blob.hatRoom, size: .75 }, .6);
    await prop.move({ turn: 115 }, .3);
    Sound.play("splash");
    burst(blob.x, -110, 26, [TEAL, WHITE], { fast: 60, fall: 400, seconds: .8 });
    blob.mood("wow");
    const x = blob.x;
    await animate(.9, t => { blob.x = x + Math.sin(t * 70) * 5 * (1 - t); blob.draw(); });
    blob.x = x;
  },
  async umbrella(prop) {                              // floats him up and gently down
    await prop.move({ x: blob.x + 42, y: -98 - blob.hatRoom, size: 1.1 }, .6);
    Sound.play("whee");
    blob.mood("wow");
    const y = prop.y;
    await animate(1.6, t => { blob.y = -52 * Math.sin(t * Math.PI); blob.tilt = Math.sin(t * 10) * 8 * (1 - t); prop.y = y + blob.y; prop.turn = blob.tilt; prop.draw(); blob.draw(); });
    Object.assign(blob, { y: 0, tilt: 0 });
    Sound.play("boing");
    await blob.squish(.5);
  },
  async boat(prop) {                                  // a very silly hat
    await SILLY.sock(prop);
  },
  async other(prop) {                                 // tickle tickle
    await prop.move({ x: blob.x + 52, y: -42, size: .6 }, .6, 40);
    blob.mood("giggle");
    Sound.play("giggle");
    const x = prop.x;
    await animate(.9, t => { prop.x = x + Math.sin(t * 40) * 10; prop.turn = Math.sin(t * 30) * 25; blob.tilt = Math.sin(t * 28) * 7; prop.draw(); blob.draw(); });
    blob.tilt = 0;
    blob.draw();
  },
};

/* ---------- Playing a level ---------- */

let levelNumber = 0, misses = 0, busy = true;

async function playLevel(number) {
  levelNumber = number;
  misses = 0;
  busy = true;
  const level = LEVELS[number];
  setScene(level.place);
  $("obstacle").innerHTML = `<g transform="translate(${OBSTACLE_X},0)">${obstacleInfo(level.obstacle).art()}</g>`;
  $("snack").innerHTML = `<g transform="translate(${SNACK_X},0)">${snackArt(level.snack)}</g>`;

  blob.start();
  await blob.hopTo(OBSTACLE_X - obstacleInfo(level.obstacle).half - 50);
  blob.mood("worried");
  blob.face("surprised");
  Sound.play("uhoh");
  await wait(.5);
  blob.face("smirk");

  const names = [level.answer, ...level.wrong];
  for (let i = names.length - 1; i > 0; i--) {        // shuffle
    const j = Math.floor(Math.random() * (i + 1));
    [names[i], names[j]] = [names[j], names[i]];
  }
  for (const name of names) {
    const b = addButton($("tray"), name, itemPicture(name), () => choose(level, name, b));
  }
  busy = false;
}

/* Clear everything and paint a fresh background */
function setScene(place) {
  show("game");
  $("tray").innerHTML = $("after").innerHTML = "";
  for (const id of ["obstacle", "snack", "effects"]) $(id).innerHTML = "";
  $("background").innerHTML = backgroundArt(place);
  $("home").innerHTML = characterPicture(character);
  fitScene();
}

async function choose(level, name, button) {
  if (busy) return;                                   // one thing at a time
  busy = true;
  Sound.play("tap");
  button.classList.add("used");
  const prop = makeProp(name, button);

  if (name === level.answer) {
    $("tray").innerHTML = "";
    blob.mood("wow");
    await (SOLVE[level.obstacle] || SOLVE.other)(prop);
    await celebrate(level);
    return;
  }

  /* Wrong: be silly, then put the object back and try again */
  await (SILLY[name] || SILLY.other)(prop);
  blob.mood("giggle");
  Sound.play("giggle");
  if (prop.el.isConnected) prop.vanish();
  await wait(.6);
  blob.mood("worried");
  button.classList.remove("used");
  misses++;
  if (misses >= 2) for (const b of $("tray").children) b.classList.toggle("hint", b.dataset.name === level.answer);
  busy = false;
}

/* Roll through, eat the snack, and dance */
async function celebrate(level) {
  blob.mood("happy");
  await wait(.2);
  if (level.obstacle === "campfire") await blob.hopTo(OBSTACLE_X + 74, true);   // hops over the logs
  await blob.hopTo(SNACK_X - 56);
  blob.mood("eat");
  const snack = $("snack").firstChild;
  await animate(.35, t => snack.setAttribute("transform", `translate(${mix(SNACK_X, blob.x, smooth(t))},${-8 - 30 * arc(t)}) scale(${1 - .75 * t})`));
  $("snack").innerHTML = "";
  blob.mood("chew");
  Sound.play("munch");
  burst(blob.x, -20, 8, [TAN, CREAM], { fast: 60, seconds: .6, size: 3 });
  await blob.squish(.75);

  blob.mood("giggle");
  Sound.play("dance");
  burst(blob.x, -120, 40, CONFETTI, { fast: 170, fall: 190, seconds: 2.6, paper: true });
  await dance(2.7);
  blob.mood("happy");

  const last = levelNumber + 1 >= LEVELS.length;
  const b = addButton($("after"), "Next", SYMBOLS.next, () => { Sound.play("tap"); last ? party() : playLevel(levelNumber + 1); });
  b.className = "round go";
}

/* Hop, sway, and squish to the beat, then one big flip */
async function dance(seconds) {
  const x = blob.x, beats = Math.round(seconds / .34);
  await animate(seconds, t => {
    const b = t * beats, up = Math.abs(Math.sin(b * Math.PI)), end = Math.max(0, (b - beats + 2) / 2);   // end: the last two beats
    blob.y = end ? -80 * arc(end) : -24 * up;
    blob.flip = 360 * smooth(end);
    blob.wide = end ? 1 : 1.14 - .22 * up; blob.tall = end ? 1 : .86 + .24 * up;
    blob.tilt = end ? 0 : Math.sin(b * Math.PI) * 14;
    blob.x = x + (end ? 0 : Math.sin(b * Math.PI / 2) * 12);
    blob.draw();
  });
  Object.assign(blob, { x, y: 0, wide: 1, tall: 1, tilt: 0, flip: 0 });
  await blob.squish();
}

/* The ending: every snack, lots of confetti, then play again or pick a character */
async function party() {
  setScene("meadow");
  levelNumber = 0;
  const shown = LEVELS.slice(-5);
  $("snack").innerHTML = shown.map((level, i) => {
    const a = Math.PI * (shown.length < 2 ? .5 : 1 - i / (shown.length - 1));
    return `<g transform="translate(${180 + Math.cos(a) * 135},${-14 - Math.sin(a) * 125}) scale(.85)">${snackArt(level.snack)}</g>`;
  }).join("");
  blob.start();
  await blob.hopTo(180);

  let b = addButton($("after"), "Play again", SYMBOLS.again, () => { Sound.play("tap"); playLevel(0); });
  b.className = "round go";
  b = addButton($("after"), "Pick a character", characterPicture(character), changeLook);
  b.className = "round who";

  blob.mood("giggle");
  for (let i = 0; i < 4; i++) {
    if (i % 2 === 0) Sound.play("dance");
    burst(pick([90, 180, 270]), -130, 40, CONFETTI, { fast: 180, fall: 170, seconds: 2.6, paper: true });
    await dance(2.72);
  }
  blob.mood("happy");
}

onTap($("home"), changeLook);

/* ---------- Lets the game open without internet after the first visit ---------- */

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
