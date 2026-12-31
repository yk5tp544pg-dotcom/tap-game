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
  button.addEventListener("pointerup", e => { lastTouch = e.timeStamp; action(); });
  button.addEventListener("click", e => { if (e.timeStamp - lastTouch > 700) action(); });  // keyboards, VoiceOver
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
  stopIdling();                            // acting.js
  run++;                                   // cancels anything still moving
  clearTimeout(timer);                     // and any dress-up face
  if (screen !== "start") endShow();       // and the theme song (title.js)
  for (const id of ["start", "pick", "dress", "levels", "puzzles", "game"]) $(id).hidden = id !== screen;
  if (screen !== "game") { dressedFor = null; endRound(); Sound.background({}); }    // back in their own clothes, and as noisy as they like (voices.js)
}

/* ---------- Pick your character ---------- */

/* Load the pictures up front so no card is ever blank */
const loaded = Object.keys(CHARACTERS).filter(name => !canDressUp(name)).map(name => CHARACTERS[name]).map(c => { const i = new Image(); i.src = c.file; i.decode().catch(() => {}); return i; });

$("go").innerHTML = $("wear").innerHTML = SYMBOLS.play;
$("back").innerHTML = $("levelsBack").innerHTML = $("puzzlesBack").innerHTML = SYMBOLS.back;
$("map").innerHTML = SYMBOLS.map;

function openPicker() {
  show("pick");
  $("options").innerHTML = groupedCast(() => "");
  cards = {};
  greeted = null;
  for (const name of PICK_ORDER) {
    const b = addButton($("options").querySelector("." + (CHARACTERS[name].extra || (CHARACTERS[name].star ? "stars" : "second"))), name, `<span class="actor">${characterPicture(name)}</span><span class="frame"></span>`, () => {
      character = name;
      saveCharacter();
      Sound.play("boing");
      sayAnything(name, .15);
      markPicked();
      const before = cards[greeted];
      greeted = name;
      startCameos(rivalOf(name));                          // hush, everyone: someone was picked (cameos.js)
      before?.rest();
      cards[name].rest();
    });
    cards[name] = cardFor(name, b);
  }
  markPicked();
  startCameos();
}

/* The chosen one gets a bright card. If that one has a rival, the rival turns away in a huff (cameos.js). */
function markPicked() {
  for (const b of $("options").querySelectorAll("button")) {
    b.classList.toggle("on", b.dataset.name === character);
  }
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
onTap($("go"), () => { Sound.play("tap"); if (canDressUp(character)) openDressUp(); else openLevels(); });
onTap($("wear"), () => { Sound.play("tap"); openLevels(); });
onTap($("back"), () => { Sound.play("tap"); openPicker(); });
onTap($("doll"), doTrick);
const changeLook = () => { Sound.play("tap"); if (canDressUp(character)) openDressUp(); else openPicker(); };
let justWon = false;                                       // a new outfit is on show: tapping whoever is playing stays quiet
const sayAndChange = () => { if (!justWon) sayAnything(character, .1); changeLook(); };      // for buttons with the character on them

onTap($("levelsBack"), changeLook);
onTap($("puzzlesBack"), () => { Sound.play("tap"); openLevels(); });
onTap($("map"), () => { Sound.play("tap"); openPuzzles(levelOf(levelNumber)); });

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
  const w = $("game").clientWidth, h = $("game").clientHeight, sideways = w > h;
  /* The choices sit below the scene, or to the right of it when sideways */
  const across = sideways ? w - $("tray").offsetWidth : w, room = sideways ? h : h - $("tray").offsetHeight;
  const scale = Math.min(across / (THEMES[levelOf(levelNumber)].wide || 360), room / 250);
  const spare = room / scale - 250;
  const left = 180 - across / scale / 2;
  view = { left, right: left + w / scale, top: (sideways ? -212 : -178) - spare * .6 };
  $("scene").setAttribute("viewBox", `${view.left} ${view.top} ${w / scale} ${h / scale}`);
}
addEventListener("resize", fitScene);

/* ---------- The blob in the scene ----------
   The picture never changes. All the feeling comes from moving the
   whole image: these numbers slide, tilt, flip, and squish it. */

const MOOD_FACES = { happy: "happy", worried: "smirk", wow: "friendly", silly: "happy", giggle: "happy", sleepy: "sleepy", eat: "happy", chew: "chewing", still: "stare" };

const blob = {
  el: "blob", get who() { return character; },
  x: 0, y: 0, wide: 1, tall: 1, tilt: 0, flip: 0,
  floor: 0, size: 1,                                    // how high up they are standing, and how big they are. Only the ranch changes these (ranchplay.js)
  start(x = view.left - 60, y = 0) {
    Object.assign(this, { x, y, wide: 1, tall: 1, tilt: 0, flip: 0, floor: 0, size: 1 });
    $(this.el).innerHTML = `<g>${this.turned ? `<g class="turned" transform="scale(-1,1)">${characterArt(this.who)}</g>` : characterArt(this.who)}</g>`;      // the chair faces forward
    this.draw();
  },
  draw() {
    $(this.el).firstChild.setAttribute("transform", `translate(${this.x},${this.y + this.floor}) rotate(${this.tilt}) rotate(${this.flip} 0 ${-this.height / 2}) scale(${this.wide * this.size},${this.tall * this.size})`);
    if (this.rolls) $(this.el).querySelector(".rim").setAttribute("transform", `rotate(${this.x * (this.turned ? -3.4 : 3.4)})`);      // his wheels turn as he goes
  },
  get rolls() { return CHARACTER_LAYERS[this.who].rolls; },
  get turned() { return this.rolls; },                  // he is drawn facing left, so he is turned around to go right
  /* Each mood is a little looping movement in style.css */
  mood(name) {
    $(this.el).querySelector(".act").setAttribute("class", "act " + name);
    this.face(MOOD_FACES[name]);
  },
  /* The layered blob also changes his face. The pictures can't, so they skip this. */
  face(name) { if (canDressUp(this.who)) $(this.el).querySelector(".layer-face").innerHTML = faceLayer(this.who, lookNow(this.who), name); },
  /* A straight face, looking left (-1), right (1), or at the player (0) */
  look(way) { this.face(["stareL", "stare", "stareR"][(this.turned ? -way : way) + 1]); },
  /* Stuck, and looking back at whoever is coming to help */
  pleading() { this.face(this.turned ? "peekR" : "peekL"); },
  /* Extra room above his head, so things land on top of a hat */
  get hatRoom() { return canDressUp(this.who) ? CHARACTER_LAYERS[this.who].hatRoom(lookNow(this.who)) + this.height - 100 : 0; },
  /* How tall this one is, and where the waist and mouth are, so ropes and food go in the right place */
  get height() { return (SIZES[this.who]?.tall ?? TALL) * this.size; },
  get waist() { return -this.height * (1 - (SIZES[this.who]?.head ?? .55)) * .72; },
  get mouth() { return this.floor - 2 - this.height * (1 - (SIZES[this.who]?.head ?? .55)); },

  /* Bounces along. Everyone has their own way of getting around ("walk" in personality.js). A "big" hop is one leap. */
  async hopTo(x, big = false) {
    const { walk } = PERSONALITIES[this.who], pace = big ? t => t : PACES[walk.pace], finish = big ? null : FINISHES[walk.finish];
    const from = this.x, distance = Math.abs(x - from), hops = big ? 1 : Math.max(1, Math.round(distance / walk.stride));
    const heights = [...Array(hops + 1)].map(() => 1 + (walk.wild || 0) * (Math.random() - .5) * 1.4);
    let landed = 0;
    const rolling = this.rolls && !big;               // a wheelchair rolls along with just a little bump
    await animate(big ? .8 : hops * walk.beat, t => {
      const far = pace(t), h = far * hops, up = Math.sin(h % 1 * Math.PI), side = Math.floor(h) % 2 ? 1 : -1;
      this.x = mix(from, x, far);
      this.y = -(big ? 85 : rolling ? 4 : walk.up * heights[Math.floor(h)]) * up;
      this.tilt = (big ? 14 * Math.sin(t * Math.PI * 2) : (rolling ? 2 : walk.lean) * up * side) * (t < 1);
      this.wide = 1.1 - .16 * up; this.tall = .9 + .18 * up;      // squash on landing, stretch in the air
      if (rolling) this.wide = this.tall = 1;
      if (h >= landed + 1) { landed++; Sound.play($("game").hidden ? "bop" : PLACES[placeNow]?.step || "bop"); }      // footsteps echo in a temple
      this.draw();
    });
    Object.assign(this, { x, y: 0, tilt: 0 });
    await this.squish();
    if (finish) await animate(.35, t => { finish(this, t); this.draw(); });
    Object.assign(this, { tilt: 0, wide: 1, tall: 1 });
  },
  squish(seconds = .3) {
    return animate(seconds, t => {
      const s = Math.sin(t * Math.PI * 3) * (1 - t) * .22;
      this.wide = 1 + s; this.tall = 1 - s;
      this.draw();
    });
  },
};

/* The friend who needs rescuing moves in all the same ways */
const friend = Object.create(blob, { el: { value: "friend" }, who: { value: "shaggy", writable: true }, here: { value: false, writable: true } });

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
  return newProp(name, view.left + (r.left + r.width / 2) * scale, view.top + (r.top + r.height / 2) * scale, r.width * scale / 112);
}
function newProp(name, x, y, size) {
  const prop = {
    x, y, size, turn: 0, el: addEffect(itemArt(name)),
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
function burst(x, y, count, colors, { fast = 120, fall = 300, seconds = 1, size = 5, paper = false, draw = null } = {}) {
  const g = addEffect(""), bits = [];
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, s = fast * (.4 + Math.random() * .8);
    bits.push({ vx: Math.cos(a) * s, vy: Math.sin(a) * s - fast * .5, r: Math.random() * 720 });
    g.setAttribute("stroke", INK); g.setAttribute("stroke-width", 2);
    g.innerHTML += draw ? draw(size * (.6 + Math.random() * .7), pick(colors)) : paper ? box(-size, -size / 2, size * 2, size, pick(colors), 1) : circle(0, 0, size * (.6 + Math.random() * .7), pick(colors));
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
const front$ = name => $("front").querySelector("." + name);

/* Someone in the way feels better, then hops back off the path */
function cheerUp() {
  part$("sad").setAttribute("visibility", "hidden");
  part$("glad").setAttribute("visibility", "visible");
}
async function stepAside() {
  await animate(.6, t => part$("kid").setAttribute("transform", `translate(0,${-16 * smooth(t) - 26 * arc(t)}) scale(${1 - .16 * smooth(t)})`));
}

/* A wheelchair can't climb a ladder, so the ladder lies down and makes a ramp */
async function rollOver(prop) {
  const foot = OBSTACLE_X - 138, top = OBSTACLE_X - 22, slope = -38;
  await prop.move({ x: OBSTACLE_X - 80, y: -110, size: 1.2, turn: 0 }, .6);
  blob.hopTo(foot);
  await prop.move({ x: OBSTACLE_X - 90, y: -34, turn: 90 + slope }, .5);
  Sound.play("thud");
  $("obstacle").append(prop.el);
  await animate(.3, t => prop.el.setAttribute("transform", `translate(${OBSTACLE_X - 90},-34) rotate(${90 + slope}) scale(${mix(1.2, .36, smooth(t))},1.2)`));      // tips over flat
  await wait(.2);
  Sound.play("whee");
  await animate(1.1, t => {
    const s = t * t, x = mix(foot, top, s), up = Math.min(1, Math.max(0, (x - foot - 5) / 87));
    Object.assign(blob, { x, y: -68 * up, tilt: slope * Math.min(1, up * 5) * (1 - smooth(Math.max(0, (s - .75) / .25))) });
    blob.draw();
  });
  await animate(.8, t => { blob.x = mix(top, SNACK_X - 56, t); blob.y = -68 * (1 - t * t) - 24 * arc(t); blob.tilt = 14 * arc(t); blob.draw(); });
  Object.assign(blob, { y: 0, tilt: 0 });
  Sound.play("boing");
  await blob.squish(.4);
}

/* The friend comes out in front of whatever was covering them */
function stepOut() { $("obstacle").append(...$("front").childNodes); }

/* Everyone else who is here: the friend, and somebody who helped to save them (teamwork.js) */
const pals = () => [...[friend, helper].filter(pal => pal.here), ...crew];

/* Saved! They jump for joy together */
async function hooray() {
  const all = [blob, ...pals()];
  for (const who of all) who.mood("giggle");
  Sound.play("magic");
  burst((blob.x + friend.x) / 2, -90, 14, [CORAL, RED, "#f7a8a0"], { fast: 90, fall: -40, seconds: 1.3, size: 7, draw: heart });
  await animate(1, t => { for (const who of all) { who.y = -26 * Math.abs(Math.sin(t * Math.PI * 3)); who.tilt = 0; who.draw(); } });
  for (const who of all) who.y = 0;
}

const SOLVE = {
  async campfire(prop) {
    await prop.move({ x: OBSTACLE_X - 34, y: -135, size: .8 }, .6);
    await prop.move({ turn: 115 }, .35);
    Sound.play("splash");
    burst(OBSTACLE_X, -115, 22, [WATER, WHITE], { fast: 45, fall: 420, seconds: .8 });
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
    burst(left, 0, 14, [WATER, WHITE], { fast: 70, fall: 300, seconds: .7 });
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
    if (blob.rolls) return rollOver(prop);
    await prop.move({ x: OBSTACLE_X - 62, y: -110, size: .85, turn: 0 }, .6);
    await prop.move({ y: -36, turn: 14 }, .3);
    Sound.play("thud");
    $("obstacle").append(prop.el);                     // the ladder stays, behind the blob
    await wait(.3);
    const foot = OBSTACLE_X - 74, top = OBSTACLE_X - 22;
    await blob.hopTo(foot);
    effort(blob);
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

  async baby(prop) {
    await prop.move({ x: OBSTACLE_X - 34, y: -68, size: .62, turn: 95 }, .7, 30);
    cheerUp();
    Sound.play("munch");
    await animate(1, t => { prop.turn = 95 + 8 * Math.sin(t * 25); prop.draw(); });
    prop.vanish();
    Sound.play("giggle");
    await stepAside();
  },

  async bee(prop) {
    await prop.move({ x: OBSTACLE_X, y: -120, size: .9 }, .6, 20);
    animate(.4, t => part$("flyer").setAttribute("transform", `translate(0,${-60 * smooth(t)})`));
    await prop.move({ y: -42 }, .35);
    Sound.play("thud");
    $("obstacle").append(prop.el);                     // the flower stays, behind the blob
    cheerUp();
    Sound.play("buzz");
    await animate(1.3, t => {                          // loops around, then sits on the flower
      const a = t * Math.PI * 2, r = 34 * Math.sin(t * Math.PI);
      part$("flyer").setAttribute("transform", `translate(${r * Math.sin(a) + 6 * t},${-60 - r * (1 - Math.cos(a)) * .4}) scale(${1 - .3 * t})`);
    });
  },

  async leaves(prop) {
    await prop.move({ x: OBSTACLE_X - 46, y: -46, size: .95 }, .6, 40);
    Sound.play("sweep");
    for (let i = 0; i < 3; i++) {
      burst(OBSTACLE_X - 20 + i * 24, -40, 10, [ORANGE, RED, BUTTER, OLIVE], { fast: 130, fall: 120, seconds: 1.1, size: 7, paper: true });
      const from = 1 - i / 3;
      await animate(.4, t => {
        prop.x = OBSTACLE_X - 46 + 92 * arc(t); prop.turn = -20 + 40 * Math.sin(t * Math.PI); prop.draw();
        part$("pile").setAttribute("transform", `scale(${from - t / 3})`);
      });
    }
    prop.vanish();
  },

  async pig(prop) {
    await prop.move({ x: OBSTACLE_X - 40, y: -74, size: .55 }, .6, 30);
    Sound.play("splash");
    burst(OBSTACLE_X, -60, 26, [WHITE, TEAL, CREAM], { fast: 55, fall: -50, seconds: 1.7, size: 8 });
    await animate(1.3, t => {
      prop.x = OBSTACLE_X - 40 + 75 * Math.abs(Math.sin(t * Math.PI * 2)); prop.y = -74 + 40 * t; prop.turn = 20 * Math.sin(t * 30); prop.draw();
      part$("mud").setAttribute("opacity", 1 - t);
    });
    prop.vanish();
    cheerUp();
    Sound.play("magic");
    await stepAside();
  },

  async rock(prop) {
    await prop.move({ x: OBSTACLE_X - 96, y: -36, size: .9 }, .7, 60);
    Sound.play("rumble");
    effort(blob);
    await animate(.9, t => {                           // push... push...
      prop.x = OBSTACLE_X - 96 + 14 * smooth(t); prop.y = -36 - Math.abs(Math.sin(t * 40)) * 2; prop.draw();
      part$("boulder").setAttribute("transform", `translate(${8 * smooth(t) + Math.sin(t * 60)},0) rotate(${4 * t} 40 0)`);
    });
    const start = prop.x, away = view.right + 90;
    Sound.play("whee");
    await animate(1.2, t => {                          // and it rolls away, hopping over the snack
      const go = (away - OBSTACLE_X) * t * t;
      part$("boulder").setAttribute("transform", `translate(${8 + go},${-95 * arc(Math.min(1, t * 1.05))}) rotate(${4 + 500 * t * t} 0 -50)`);
      prop.x = start + 20 * Math.min(1, t * 3); prop.draw();
    });
    Sound.play("thud");
    await prop.move({ y: view.top - 90 }, .5);
    prop.el.remove();
  },

  async robot(prop) {
    await prop.move({ x: OBSTACLE_X, y: -36, size: .42, turn: 360 }, .8, 60);
    Sound.play("unlock");
    prop.vanish();
    await wait(.4);
    cheerUp();
    Sound.play("beep");
    burst(OBSTACLE_X, -95, 14, [BUTTER, WHITE], { fast: 110, fall: 0, seconds: .7 });
    await animate(1.1, t => part$("kid").setAttribute("transform", `translate(0,${-14 * Math.abs(Math.sin(t * Math.PI * 4))}) rotate(${10 * Math.sin(t * Math.PI * 4) * (1 - t)})`));
    await stepAside();
  },

  async vines(prop) {
    for (const [i, name] of ["v1", "v2", "v3"].entries()) {
      await prop.move({ x: OBSTACLE_X - 42 + i * 36, y: -34, size: .8, turn: 70 }, i ? .25 : .6);
      Sound.play("snip");
      burst(prop.x + 10, -40, 7, [MINT, OLIVE], { fast: 90, seconds: .7, size: 6, paper: true });
      const width = prop.size;
      await animate(.16, t => { prop.size = width * (1 - .15 * arc(t)); prop.draw(); });
      animate(.5, t => { part$(name).setAttribute("transform", `translate(${20 * t},0) rotate(${70 * t * t}) scale(${1 - t})`); });
    }
    await wait(.4);
    prop.vanish();
  },

  async car(prop) {
    await prop.move({ x: OBSTACLE_X - 40, y: -20, size: .34, turn: 720 }, .9, 90);
    prop.el.remove();
    part$("fixed").setAttribute("visibility", "visible");
    Sound.play("unlock");
    await animate(.35, t => part$("auto").setAttribute("transform", `translate(0,${-12 * arc(t)}) rotate(${-9 * (1 - t)} 38 -14)`));
    await wait(.2);
    Sound.play("honk");
    await wait(.45);
    $("obstacle").querySelectorAll(".tire").forEach(w => w.classList.add("spin"));
    Sound.play("rumble");
    await animate(1.1, t => part$("auto").setAttribute("transform", `translate(${(view.right + 90 - OBSTACLE_X) * t * t},${-Math.abs(Math.sin(t * 30)) * 2})`));
  },

  async elephant(prop) {
    await prop.move({ x: OBSTACLE_X - 70, y: -28, size: .6 }, .7, 40);
    Sound.play("achoo");
    await animate(.5, t => part$("kid").setAttribute("transform", `rotate(${7 * arc(t)})`));
    burst(OBSTACLE_X - 74, -30, 12, [WHITE, CREAM], { fast: 90, fall: 60, seconds: .8, size: 6, paper: true });
    Sound.play("toot");
    prop.vanish();
    cheerUp();
    await wait(.5);
    await stepAside();
  },

  async mountain(prop) {
    const start = blob.x, end = SNACK_X - 56, seat = 22;
    await prop.move({ x: start, y: -24, size: .95, turn: 90 }, .7, 40);
    $("obstacle").append(prop.el);                     // the blob rides on top of it
    Sound.play("bop");
    await animate(.4, t => { blob.y = -(24 + seat) * smooth(t) - 26 * arc(t); blob.draw(); });
    Sound.play("launch");
    blob.mood("happy");
    let puffed = 0;
    await animate(1.7, t => {                          // up and over!
      const s = smooth(t), up = Math.sin(s * Math.PI);
      prop.x = blob.x = mix(start, end, s);
      prop.y = -24 - 82 * up; blob.y = prop.y - seat;
      prop.turn = 90 - 24 * Math.cos(s * Math.PI) * Math.sin(t * Math.PI); blob.tilt = prop.turn - 90;
      prop.draw(); blob.draw();
      if (t * 9 > puffed) { puffed++; burst(prop.x - 50, prop.y, 3, [WHITE, ORANGE, BUTTER], { fast: 30, fall: 20, seconds: .6, size: 6 }); }
    });
    blob.tilt = 0;
    prop.move({ x: view.right + 90, y: -150, turn: 60 }, .7).then(() => prop.el.remove());
    Sound.play("boing");
    await animate(.25, t => { blob.y = -46 * (1 - t * t); blob.draw(); });
    await blob.squish(.4);
  },

  async monkey(prop) {
    await prop.move({ x: OBSTACLE_X - 30, y: -52, size: .6, turn: 360 }, .8, 60);
    cheerUp();
    Sound.play("munch");
    await animate(.9, t => { prop.size = .6 * (1 - .45 * t); prop.turn = 14 * Math.sin(t * 25); prop.draw(); });
    prop.vanish();
    Sound.play("giggle");
    await stepAside();
  },

  async bunny(prop) {
    await prop.move({ x: OBSTACLE_X - 34, y: -40, size: .6, turn: -20 }, .7, 40);
    cheerUp();
    for (let i = 0; i < 3; i++) {                      // nibble, nibble, nibble
      Sound.play("munch");
      const size = prop.size;
      await animate(.32, t => { prop.size = size * (1 - .25 * t); prop.y = -40 + 3 * Math.sin(t * 25); prop.draw(); });
    }
    prop.vanish();
    Sound.play("boing");
    await stepAside();
  },

  async mamaduck(prop) {                               // the little one swims home to its mama
    await prop.move({ x: OBSTACLE_X - 62, y: -20, size: .5, turn: 0 }, .8, 50);
    Sound.play("quack");
    cheerUp();
    burst(OBSTACLE_X - 30, -80, 8, [CORAL, RED], { fast: 60, fall: -40, seconds: 1.1, size: 6, draw: heart });
    await animate(.9, t => { prop.y = -20 - 12 * Math.abs(Math.sin(t * Math.PI * 3)); prop.draw(); });
    Sound.play("quack");
    animate(.6, t => { prop.y = -20 - 16 * smooth(t); prop.size = .5 - .07 * t; prop.draw(); });
    await stepAside();
    $("obstacle").append(prop.el);                     // both stay behind the blob
  },

  async lion(prop) {
    await prop.move({ x: OBSTACLE_X - 22, y: -14, size: .95, turn: 0 }, .7, 40);
    $("obstacle").prepend(prop.el);
    Sound.play("pop");
    cheerUp();
    await animate(.9, t => part$("kid").setAttribute("transform", `translate(0,${-14 * arc(t)}) scale(${1 + .06 * smooth(t)},${1 - .16 * smooth(t)})`));
    Sound.play("yawn");
    await animate(.6, t => {
      part$("kid").setAttribute("transform", `translate(0,${-16 * smooth(t)}) scale(1.06,.84)`);
      prop.y = -14 - 16 * smooth(t); prop.draw();
    });
  },

  async penguin(prop) {
    await prop.move({ x: OBSTACLE_X, y: -14, size: .6, turn: 360 }, .8, 60);
    Sound.play("pop");
    prop.vanish();
    cheerUp();
    part$("kid").classList.remove("shiver");
    burst(OBSTACLE_X, -10, 10, [TEAL, CORAL, WHITE], { fast: 80, fall: 60, seconds: .7 });
    await animate(1, t => part$("kid").setAttribute("transform", `rotate(${12 * Math.sin(t * Math.PI * 4) * (1 - t)})`));
    await stepAside();
  },

  /* ---------- Rescues ---------- */

  async tree(prop) {
    await prop.move({ x: OBSTACLE_X - 36, y: -110, size: .9 }, .6);
    await prop.move({ y: -40, turn: 12 }, .3);
    Sound.play("thud");
    $("obstacle").append(prop.el);
    stepOut();
    friend.mood("happy");
    await wait(.4);
    for (let step = 0; step < 4; step++) {             // down, down, down, down
      Sound.play("bop");
      await animate(.32, t => { const s = (step + smooth(t)) / 4; friend.x = OBSTACLE_X - 44 * s; friend.y = -74 * (1 - s); friend.tilt = (step % 2 ? 7 : -7) * arc(t); friend.draw(); });
    }
    await hooray();
  },

  async mud(prop, colors = ["#7a4a2a", "#a87a50"]) {
    /* The rope comes down from the sky and splits in two behind the friend, like a swing, and the loop goes around their middle */
    const drawRope = (up = 0) => {
      const x = friend.x, y = friend.y + friend.waist - up, twists = 'stroke-dasharray="2 9"';
      const down = `M${x - 35},${y - 3} L${x},${y - 118} V${y - 900} M${x},${y - 118} L${x + 35},${y - 3}`, loop = `M${x - 35},${y - 3} Q${x},${y + 13} ${x + 35},${y - 3}`;
      behind.innerHTML = tube(down, TAN, 4, 5) + pen(down, BROWN, 4, twists) + tube(`M${x - 35},${y - 3} Q${x},${y - 14} ${x + 35},${y - 3}`, TAN, 4, 5) + dot(x, y - 118, 6, TAN, 3);
      around.innerHTML = up ? "" : `<g transform="rotate(${friend.tilt} ${x} ${friend.y})">${tube(loop, TAN, 4, 5)}${pen(loop, BROWN, 4, twists)}</g>`;
    };
    await prop.move({ x: OBSTACLE_X - 70, y: -130, size: .8, turn: 180 }, .5, 30);
    await prop.move({ x: OBSTACLE_X, y: -560, turn: 540 }, .5);                       // up, up, and away
    prop.el.remove();
    const behind = addEffect(""), around = addEffect("");
    $("friend").before(behind);
    await animate(.45, t => drawRope(420 * (1 - smooth(t)) + .01));                   // and down comes the loop
    drawRope();
    Sound.play("pop");
    effort(blob);
    for (let i = 0; i < 3; i++) {                      // heave... ho!
      Sound.play("creak");
      await animate(.5, t => { blob.y = -16 * arc(t); friend.y = 26 - i * 6 - 6 * smooth(t) - 5 * arc(t); friend.tilt = Math.sin(t * 30) * 4 * (1 - t); blob.draw(); friend.draw(); drawRope(); });
    }
    blob.y = 0;
    blob.draw();
    Sound.play("pop");
    burst(OBSTACLE_X, 0, 16, colors, { fast: 110, fall: 320, seconds: .8 });
    friend.mood("wow");
    $("front").innerHTML = "";                         // out in front of the mud now
    await animate(1.1, t => {                          // up out of the mud, over, and down
      friend.x = mix(OBSTACLE_X, OBSTACLE_X - 34, smooth(t)); friend.y = 8 * (1 - t) - 80 * arc(t); friend.tilt = 9 * Math.sin(t * Math.PI * 2); friend.draw(); drawRope();
      part$("pool").setAttribute("transform", `scale(${1 - smooth(t)})`);
    });
    animate(.4, t => drawRope(500 * t + .01)).then(() => { behind.remove(); around.remove(); });      // the rope goes home
    Object.assign(friend, { y: 0, tilt: 0 });
    Sound.play("boing");
    await friend.squish();
    await hooray();
  },

  async ice(prop) {
    await prop.move({ x: OBSTACLE_X, y: -172, size: 1 }, .7);
    Sound.play("magic");
    animate(2.1, t => { prop.turn = 14 * Math.sin(t * 12); prop.size = 1 + .1 * Math.sin(t * 20); prop.draw(); });
    await wait(.4);
    Sound.play("drip");
    burst(OBSTACLE_X, -70, 14, [WHITE, TEAL], { fast: 60, fall: 260, seconds: 1.3, size: 4 });
    await animate(1.5, t => {
      front$("block").setAttribute("transform", `scale(${1 + .1 * t},${1 - smooth(t)})`);
      part$("puddle").setAttribute("transform", `scale(${smooth(t)})`);
      friend.y = -6 * (1 - t); friend.draw();
    });
    prop.vanish();
    $("front").innerHTML = "";
    await animate(.5, t => { friend.tilt = 12 * Math.sin(t * 40) * (1 - t); friend.draw(); });      // shakes off the drips
    await hooray();
  },

  async cage(prop) {
    await prop.move({ x: OBSTACLE_X + 32, y: -26, size: .45, turn: 35 }, .7, 40);
    Sound.play("unlock");
    await prop.move({ turn: 125 }, .3);
    prop.vanish();
    animate(.4, t => front$("lock").setAttribute("transform", `translate(0,${t * 40}) scale(${1 - t})`));
    await wait(.3);
    Sound.play("creak");
    await animate(.6, t => { front$("bars").setAttribute("transform", `translate(0,${-119 * (1 - .06) * smooth(t)}) scale(1,${1 - .94 * smooth(t)})`); });
    stepOut();
    friend.mood("happy");
    friend.y = 0;
    await friend.hopTo(OBSTACLE_X - 40, true);
    await hooray();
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
    burst(blob.x, -110, 26, [WATER, WHITE], { fast: 60, fall: 400, seconds: .8 });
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
  async soap(prop) {                                  // bubble bath
    await prop.move({ x: blob.x, y: -112 - blob.hatRoom, size: .7 }, .6, 40);
    Sound.play("drip");
    blob.mood("giggle");
    burst(blob.x, -60, 30, [WHITE, CREAM, MINT], { fast: 60, fall: -70, seconds: 1.6, size: 9 });
    await animate(1.1, t => { prop.turn = 25 * Math.sin(t * 25); prop.draw(); });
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

let levelNumber = 0, partNow = "", misses = 0, busy = true;

const playLevel = number => { levelNumber = number; startRound(); return playPart(0); };        // voices.js

/* Every level's first puzzle has one part. Longer ones have signs pointing on to the treat. */
async function playPart(number) {
  misses = 0;
  busy = true;
  const parts = partsOf(LEVELS[levelNumber]), level = { ...parts[number], chest: parts[0].chest, more: number + 1 < parts.length ? number + 1 : 0 };
  const info = obstacleInfo(level.obstacle, level.place);
  const theme = dressedFor = THEMES[levelOf(levelNumber)], round = puzzlesIn(levelOf(levelNumber)).indexOf(levelNumber), rounds = theme.puzzles.length;
  level.door = theme.doors && round + 1 < rounds ? levelNumber + 1 : 0;      // which puzzle is behind the door (pirateplay.js)
  level.treat = !level.door || theme.treats;          // with "treats", there is something to eat in every round, and the door opens after it
  /* Somebody to call over (helpers.js). When a friend is stuck, only in the rescues in teamwork.js */
  expectVoices(parts.length - number + (level.treat ? 1 : 0));      // voices.js
  const stuck = info.friend ? friendFor(levelNumber) : null;
  level.helper = (stuck ? TEAMWORK[level.obstacle] : level.canCall) ? whoCanHelp(levelNumber, stuck) : null;
  level.goesWell = level.helper && willHelp(level.helper);
  const others = level.helper ? [...level.wrong, level.helper] : level.wrong;
  setScene(level.place, others.length + 1);
  partNow = level.obstacle;
  $("obstacle").innerHTML = `<g transform="translate(${OBSTACLE_X},0)">${info.art()}</g>`;
  $("front").innerHTML = `<g transform="translate(${OBSTACLE_X},0)">${info.front()}</g>`;
  $("snack").innerHTML = !level.treat ? "" : `<g transform="translate(${SNACK_X},0)">${level.more ? signArt(level.snack) : level.chest ? closedChest() : snackArt(level.snack)}</g>`;
  if (theme.doors && !theme.treats && !level.door) $("snack").setAttribute("visibility", "hidden");      // it turns up at the very end
  const steps = theme.doors ? [rounds, round] : [parts.length, number], treat = theme.doors ? LEVELS[puzzlesIn(levelOf(levelNumber))[rounds - 1]].snack : level.snack;
  if (theme.treats) $("steps").innerHTML = theme.puzzles.map((puzzle, i) => `<b class="${i < round ? "done" : i === round ? "now" : ""}">${picture(snackArt(puzzle.snack), "-38 -73 76 76")}</b>`).join("");      // every treat in the level: the ones so far, this one, and the ones to come
  else if (steps[0] > 1) $("steps").innerHTML = [...Array(steps[0])].map((_, i) => `<i class="${i < steps[1] ? "done" : i === steps[1] ? "now" : ""}"></i>`).join("") + picture(snackArt(treat), "-38 -73 76 76");
  if (info.friend) {
    friend.who = stuck;
    friend.here = friend.stuck = true;
    friend.start(OBSTACLE_X + info.friend[0], info.friend[1]);
    friend.mood("worried");
    friend.pleading();
  }

  gatherCrew(level);                                  // ranchplay.js
  blob.start();
  comeThrough();                                      // out of the dark, if they came in by a door
  await blob.hopTo(OBSTACLE_X - info.half - (blob.rolls ? 57 : 50));          // the wheelchair needs a little more room
  await OBSTACLES[level.obstacle]?.arrive?.();
  const said = voice(character, "puzzle");        // "what the heck?" (voices.js)
  if (info.friend && !said) voice(friend.who, "help", { delay: .4 });     // "over here!"
  await Promise.all([wait(said?.seconds || 0), perform(blob, wonder, { said: said?.word })]);      // what's this? (acting.js)

  /* They stay where they are until the puzzle is solved */
  for (const name of arrange(level.answer, others)) {
    const b = addButton($("tray"), name, name === level.helper ? homePicture(name) : itemPicture(name), () => choose(level, name, b));
  }
  busy = false;
  startIdling();                                      // acting.js
}

/* Every few seconds, something far away: a bird, a drip, the wind. Only in places with "air" (theme.js) */
let placeNow = "", airTimer = 0;
function listenFar() {
  clearTimeout(airTimer);
  airTimer = setTimeout(() => {
    const { air } = PLACES[placeNow] || {};
    if ($("game").hidden) return;
    if (air && !document.hidden && !PLACE_SOUNDS[placeNow]?.hear) Sound.play(air);
    listenFar();
  }, 2500 + Math.random() * 4500);
}

/* Clear everything and paint a fresh background */
function setScene(place, choices = 3) {
  justWon = false;
  crew.length = 0;
  show("game");
  $("tray").innerHTML = $("after").innerHTML = $("steps").innerHTML = "";
  $("tray").classList.toggle("four", choices === 4);
  friend.here = helper.here = false;
  for (const id of ["obstacle", "snack", "friend", "front", "helper", "effects", "crew0", "crew1", "crew2"]) { $(id).innerHTML = ""; if (id.startsWith("crew")) for (const what of ["opacity", "transform"]) $(id).removeAttribute(what); }
  restack();                                          // ranchplay.js
  $("background").innerHTML = backgroundArt(place);
  $("background").removeAttribute("transform");
  $("obstacle").removeAttribute("transform");
  for (const id of ["blob", "snack"]) for (const what of ["opacity", "visibility", "transform"]) $(id).removeAttribute(what);
  placeNow = place;
  Sound.background(musicFor(THEMES[levelOf(levelNumber)].music, place));      // music.js
  listenFar();
  $("home").innerHTML = homePicture(character);
  fitScene();
}

async function choose(level, name, button) {
  if (busy) return;                                   // one thing at a time
  busy = true;
  stopIdling();
  Sound.play("tap");
  button.classList.add("used");
  if (name === level.helper) return callOver(level, button);         // helpers.js
  const prop = makeProp(name, button);
  if (name === level.answer) return solved(level, prop);

  /* Wrong: be silly, then put the object back and try again */
  const reaction = pickReaction(name);                // reactions.js
  await reaction.play(prop);
  if (reaction.after !== "nothing") blob.mood("giggle");
  if (reaction.after === "both") { const said = voice(character, "oops"); if (said) { blob.face(WORD_FACES[said.word].face); await wait(said.seconds * .7); } }
  if (prop.el.isConnected) prop.vanish();
  crewLaughs();
  return tryAgain(level, button);
}

/* The right object, picked by the player or brought by a helper */
async function solved(level, prop) {
  $("tray").innerHTML = "";
  if (!level.more) markSolved(levelNumber);
  blob.mood("wow");
  await (helper.here && TEAMWORK[level.obstacle] || SOLVE[level.obstacle] || SOLVE.other)(prop);
  friend.stuck = false;
  blob.mood("happy");
  await wait(.2);
  if (!level.treat) sayHooray();                        // that was the whole round. The other rounds end with a dance
  await celebrateRight();
  if (level.obstacle === "campfire") await blob.hopTo(OBSTACLE_X + 74, true);   // hops over the logs
  if (!level.treat) return throughDoor(level.door);     // straight on to the next round (pirateplay.js)
  if (!level.more) return celebrate(level);
  if (ENDINGS[level.place]?.leave) await ENDINGS[level.place].leave();      // over the drawbridge (kingdomplay.js)
  else await blob.hopTo(view.right + 60);             // follow the sign to the next part
  return playPart(level.more);
}

/* That didn't work, and it doesn't matter. Everything is back where it was. */
async function tryAgain(level, button) {
  await wait(.6);
  button.classList.remove("used");
  misses++;
  if (misses >= 2) for (const b of $("tray").children) b.classList.toggle("hint", b.dataset.name === level.answer);
  busy = false;
  startIdling();
}

/* Roll through, eat the snack, and dance (treats.js) */
async function celebrate(level) {
  if (crew.length) crewComes();
  else pals().reverse().forEach((pal, i) => { pal.mood("happy"); pal.hopTo(SNACK_X - 150 - 92 * i); });          // everyone comes too
  await blob.hopTo(SNACK_X - (level.chest ? 74 : 56));
  if (level.chest) await openChest(level.snack);          // temple.js
  await eatTreat(level.snack);
  if (friend.here || crew.length) await shareTreat(level.snack);
  if (ENDINGS[level.place]?.treat) await ENDINGS[level.place].treat();
  sayHooray();
  await dance();
  blob.mood("happy");

  /* All the stars? Time for the present. Otherwise, on to the next puzzle in this level. */
  const here = levelOf(levelNumber), next = levelNumber + 1;
  const b = addButton($("after"), "Next", SYMBOLS.next, () => {
    Sound.play("tap");
    if (presentReady(here)) party(here);
    else if (level.door) { $("after").innerHTML = ""; stopIdling(); throughDoor(level.door); }      // the door opens now
    else if (next < LEVELS.length && levelOf(next) === here) playLevel(next);
    else openPuzzles(here);
  });
  b.className = "round go";
  startIdling();
}

/* The end of a level: every treat, a present to open, and new clothes to wear */
async function party(level) {
  dressedFor = null;                                  // in their own clothes, until the present is open
  levelNumber = puzzlesIn(level)[0];
  setScene(THEMES[level].party || "meadow");
  $("home").innerHTML = homePicture(character);
  const shown = puzzlesIn(level).map(i => LEVELS[i]);
  $("snack").innerHTML = shown.map((puzzle, i) => {
    const a = Math.PI * (shown.length < 2 ? .5 : 1 - i / (shown.length - 1));
    return `<g transform="translate(${180 + Math.cos(a) * 135},${-14 - Math.sin(a) * 125}) scale(.85)">${snackArt(puzzle.snack)}</g>`;
  }).join("");
  blob.start();
  await blob.hopTo(180);
  if (!nextPrize(level)) {                                 // everything has been won already
    winPrize(level);
    await dance();
    return afterParty();
  }
  const b = addButton($("after"), "Open the present", itemPicture(presentFor(level)), () => openPresent(level, b));
  b.className = "present";
  await dance();
}

async function openPresent(level, button) {
  if (button.classList.contains("used")) return;      // only once
  button.classList.add("used");
  Sound.background({});                               // the music has done its job
  run++;                                              // stop the dance
  Object.assign(blob, { x: 180, y: 0, wide: 1, tall: 1, tilt: 0, flip: 0 });
  blob.draw();
  $("effects").innerHTML = "";
  const { who, outfit } = winPrize(level);
  justWon = true;
  const box = presentFor(level), prop = makeProp(box, button);
  $("after").innerHTML = "";
  blob.mood("wow");
  Sound.play("whee");
  await prop.move({ x: 180, y: -62, size: 1.25, turn: 0 }, .7, 40);
  for (let i = 0; i < 3; i++) {
    Sound.play("bop");
    await animate(.28, t => { prop.turn = Math.sin(t * Math.PI * 2) * (8 + i * 5); prop.size = 1.25 + i * .12 + .12 * t; prop.draw(); });
  }
  prop.el.remove();
  Sound.play("pop");
  Sound.play("magic");
  if (box === "treasure") openBigChest(180, -62);     // temple.js
  burst(180, -70, 50, CONFETTI, { fast: 230, fall: 170, seconds: 2.4, paper: true });
  Object.assign(looks[who], wholeLook(outfit, who));  // put it on
  saveLook(who);
  if (who === character) {
    $("blob").innerHTML = `<g>${characterArt(who)}</g>`;
    $("home").innerHTML = homePicture(who);
  } else {                                            // a friend's outfit: the friend comes to show it
    blob.x = 125;
    addEffect(`<g transform="translate(238,0)">${characterArt(who)}</g>`);
  }
  if (THEMES[level].crew) blob.x = 133;               // there are three more on their way (ranchplay.js)
  blob.draw();
  crewDressesUp(level);
  await blob.squish(.5);
  if (crew.length) await wait(1.1);
  await dance(2.4);
  afterParty();
}

function afterParty() {
  blob.mood("happy");
  let b = addButton($("after"), "Levels", SYMBOLS.next, () => { Sound.play("tap"); openLevels(); });
  b.className = "round go";
  b = addButton($("after"), "Dress up", homePicture(character), sayAndChange);
  b.className = "round who";
  startIdling();
}

onTap($("home"), sayAndChange);

/* Tap anyone in the puzzle to hear them, even a friend who is stuck */
onTap($("blob"), () => { if (!justWon) sayAnything(character); });
for (const id of ["friend", "obstacle", "front"]) onTap($(id), () => { if (friend.here) sayAnything(friend.who); });
for (const i of [0, 1, 2]) onTap($("crew" + i), () => { if (crew[i] && !justWon) sayAnything(crew[i].who); });
onTap($("helper"), () => { if (helper.here) sayAnything(helper.who); });

/* ---------- Lets the game open without internet after the first visit ---------- */

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
