/* ============================================================
   HELPERS. Twice in every level there is one more choice: a character who
   can be called over to help (LEVEL_PLAN in levels.js says where), and a few
   rescues have one too (TEAMWORK in teamwork.js). Some always help. Some
   usually do. Some make a big fuss, and then you just try again.

   Nobody can tell beforehand: it is decided when the choices appear, and
   nothing shows it. It stays that way until the puzzle is played again.

   The same few steps work for every obstacle:
     1. they come in from the right and stand past whatever is in the way
     2. if it goes well, they bring the right object, and then the obstacle
        clears just like it always does (SOLVE in game.js)
        if it doesn't, they do their own routine (FLOPS below) and leave.
        They never change the obstacle, so there is nothing to put back
   This file also decides where every choice goes in the tray.
   ============================================================ */

/* What each character does when they are called over, whatever is in the way.
     helps   how often it goes well, out of 100. This is the number to change
     acts    when it goes well: moves from acting.js and cameos.js, one after another
     brings  when it goes well: how the object turns up (see BRINGS)
     flop    when it doesn't: their routine in FLOPS
   Anything that is left out has something simple to do instead, so any number works for anyone. */
const HELPERS = {
  curly:      { helps: 100, acts: ["wave"],                brings: "twirl" },
  wavy:       { helps: 100, acts: ["coolPose"],            brings: "drop" },
  golfer:     { helps: 100, acts: ["fingerGuns"],          brings: "toss" },
  shaggy:     { helps: 100, acts: ["getReady"],            brings: "duckDown" },

  sunglasses: { helps: 80,  acts: ["hairFlip"],            brings: "pop",         flop: "stareItDown" },
  stubble:    { helps: 80,  acts: ["airGuitar"],           brings: "toss",        flop: "rockTooHard" },
  beard:      { helps: 80,  acts: ["think"],               brings: "idea",        flop: "whatWasIDoing" },
  mustache:   { helps: 80,  acts: ["bossNod"],             brings: "bigButton",   flop: "whyWontItWork" },
  chihuahua:  { helps: 80,  acts: ["judging"],             brings: "ohFine",      flop: "noThankYou" },

  jolly:      { helps: 20,  acts: ["knowingNod"],          brings: "knewItAllAlong", flop: "howAnnoying" },
  redhead:    { helps: 20,  acts: ["footTap", "joyBurst"], brings: "pop",         flop: "notThatOne" },
  aussie:     { helps: 20,  acts: ["dartingEyes"],         brings: "soBrave",     flop: "barkAndRun" },
  specs:      { helps: 20,  acts: ["fixSpecs"],            brings: "itWorks",     flop: "bigMachine" },

  goatee:     { helps: 0,   flop: "grandPlan" },
  catglasses: { helps: 0,   flop: "allTheDrama" },
};
/* Will it go well this time? */
const willHelp = who => Math.random() * 100 < HELPERS[who].helps;

/* ---------- Fair turns ----------
   Like dealing from a shuffled pack of cards: everything in the pack comes up before any of it comes up again.
   The packs are remembered on this device, so it stays fair even with only a puzzle or two a day. */

const PACKS_SAVE = "snack-blob-packs";
let packs = {};
try { const saved = JSON.parse(localStorage.getItem(PACKS_SAVE)); if (saved && typeof saved === "object") packs = saved; } catch (e) { /* nothing saved yet */ }

/* "full" is a whole pack. Only cards that pass "fits" can come up, and never the same one more than "most" times in a row. */
function dealFrom(name, full, { fits = () => true, most = 1 } = {}) {
  const pack = packs[name], left = Array.isArray(pack?.left) ? pack.left.filter(card => full.includes(card)) : [], last = Array.isArray(pack?.last) ? pack.last.slice(-most) : [];
  const tired = last.length === most && last.every(card => card === last[0]) ? last[0] : null;
  const ready = () => left.filter(card => fits(card) && card !== tired);
  if (!ready().length) left.push(...full);
  const card = pick(ready().length ? ready() : left.filter(fits));
  left.splice(left.indexOf(card), 1);
  packs[name] = { left, last: [...last, card].slice(-most) };
  savePacks();
  return card;
}
function savePacks() {
  try { localStorage.setItem(PACKS_SAVE, JSON.stringify(packs)); } catch (e) { /* private browsing */ }
}

/* ---------- The tray ---------- */

/* Everyone gets a turn, but never whoever is playing, never the friend who is stuck, and never the same one twice in a level */
function whoCanHelp(puzzle, stuck = null) {
  const called = packs.called && typeof packs.called === "object" ? packs.called : {};       // who was there in each puzzle last time
  const already = puzzlesIn(levelOf(puzzle)).filter(i => i !== puzzle).map(i => called[i]);
  const who = dealFrom("helper", Object.keys(HELPERS), { fits: name => name !== character && name !== stuck && !already.includes(name) });
  packs.called = { ...called, [puzzle]: who };
  savePacks();
  return who;
}

/* The right answer visits every spot equally often, and never the same one more than twice in a row. The rest are shuffled into the other spots.
   This happens once, when the choices appear. After that nothing moves until the puzzle is solved. */
function arrange(answer, others) {
  const size = others.length + 1, spots = [...Array(size).keys()];
  const spot = dealFrom("spot" + size, [...spots, ...spots], { most: 2 }), mixed = [];
  for (const other of others) mixed.splice(Math.floor(Math.random() * (mixed.length + 1)), 0, other);
  mixed.splice(spot, 0, answer);
  return mixed;
}

/* ---------- The helper ----------
   Moves in all the same ways as the blob, but comes in from the right, facing the obstacle */
const helper = Object.create(blob, { el: { value: "helper" }, who: { value: "curly", writable: true }, here: { value: false, writable: true }, turned: { value: false } });
const HELPER_X = 315;

/* Like cue() in acting.js, with a head to tip and things to hold, so the moves from the pick screen work here too */
function cueHelper(more) {
  const me = cue(helper, { toward: -1, toOther: -1, ...more }), art = $("helper").querySelector(".layer-body").parentNode;
  art.insertAdjacentHTML("afterbegin", '<g class="held"></g>');
  art.insertAdjacentHTML("beforeend", '<g class="held"></g>');
  const back = art.firstElementChild, front = art.lastElementChild;
  me.undo.push(() => { back.remove(); front.remove(); });
  me.tip = degrees => tipHead($("helper"), helper.who, degrees);
  me.show = (inFront, behind = "") => { front.innerHTML = inFront; back.innerHTML = behind; };
  return me;
}

async function helperActs(move, more) {
  const me = cueHelper(more), result = await move(me);
  if (me.scene.live) stopActing(helper);
  return result;
}

/* Someone was tapped. Here they come! */
async function callOver(level, button) {
  helper.who = level.helper;
  helper.start(view.right + 50);
  blob.mood("still");
  blob.face(blob.turned ? "sideL" : "sideR");
  Sound.play("boing");
  await helper.hopTo(HELPER_X);
  const { acts = ["nod"], brings = "pop", flop = "oops" } = HELPERS[helper.who];

  if (!level.goesWell) {
    await helperActs(FLOPS[flop], { answer: level.answer });
    await helperLeaves();
    return tryAgain(level, button);
  }
  for (const act of acts) await helperActs(CAMEO_MOVES[act] || RIGHT_MOVES[act] || MOVES[act]);
  const prop = await helperActs(BRINGS[brings], { answer: level.answer });
  helper.mood("happy");
  await wait(.35);
  if (friend.here) { helper.here = true; return solved(level, prop); }       // a rescue: everybody stays (teamwork.js)
  helperLeaves();                                          // off they go, while the object does its job
  return solved(level, prop);
}

async function helperLeaves() {
  if (helper.who === "aussie" && helper.x < view.right + 45) {       // that was quite enough bravery for one day
    const from = helper.x; helper.face("peekR"); Sound.play("whee");
    await animate(.6, t => { helper.x = mix(from, view.right + 70, t * t); helper.y = -8 * bumps(t, 5); helper.tilt = 10 * easeOff(t); helper.draw(); });
  }
  if (helper.x < view.right + 45) await helper.hopTo(view.right + 60);
  $("helper").innerHTML = "";
}

/* ---------- It goes well: how the object turns up ---------- */

const overhead = me => ({ x: me.a.x - 8, y: Math.max(view.top + 34, -me.a.height - Math.max(0, me.a.hatRoom + 100 - me.a.height) - 30) });
const tada = prop => { Sound.play("magic"); burst(prop.x, prop.y, 10, [BUTTER, WHITE, CORAL], { fast: 90, fall: 40, seconds: .8, size: 6, draw: (size, color) => star(0, 0, size, color) }); };
/* It stays when the move is over, so it can go and do its job */
const objectAt = (me, x, y, size = .01) => newProp(me.answer, x, y, size);

const BRINGS = {
  /* One twirl, and there it is */
  async twirl(me) {
    me.face("happy"); await spin(me); const { x, y } = overhead(me), prop = objectAt(me, x, y + 40);
    await prop.move({ y, size: .62 }, .35, 12); tada(prop); return prop;
  },
  /* First it is only an idea */
  async idea(me) {
    const { x, y } = overhead(me), at = { x: x - 52, y: Math.max(view.top + 30, y - 4) };
    const bubble = me.effect(`<g stroke="${INK}" stroke-width="3">${circle(at.x + 30, at.y + 34, 3.5, WHITE)}${circle(at.x + 22, at.y + 25, 5.5, WHITE)}${ellipse(at.x, at.y, 29, 25, WHITE)}</g>`), prop = objectAt(me, at.x, at.y);
    me.face("upL"); Sound.play("pop"); await prop.move({ size: .34 }, .3); await me.hold(.7);
    bubble.remove(); me.face("friendly"); await prop.move({ size: .62 }, .25); tada(prop); await nod(me, 1); return prop;
  },
  /* Thrown up from behind, spinning */
  async toss(me) {
    me.face("smug"); const { x, y } = overhead(me), prop = objectAt(me, x + 30, -20, .3);
    Sound.play("whee"); await prop.move({ x, y, size: .62, turn: 720 }, .7, 24); tada(prop); me.face("wink"); await me.hold(.4); return prop;
  },
  /* Out of the sky, without even looking up */
  async drop(me) {
    me.face("content"); const { x, y } = overhead(me), prop = objectAt(me, x, view.top - 50, .62);
    await prop.move({ y }, .55); Sound.play("bop"); await prop.move({ y }, .25, 12); tada(prop); me.face("smug"); await me.hold(.35); return prop;
  },
  /* It was behind them the whole time */
  async pop(me) {
    me.face("proud"); const { x, y } = overhead(me), prop = objectAt(me, x, -40, .2);
    Sound.play("pop"); await prop.move({ y, size: .62 }, .4, 16); tada(prop); await nod(me, 1); return prop;
  },
  /* Down low... and up! */
  async duckDown(me) {
    me.face("sneaky"); await me.go(.3, t => { me.a.tall = 1 - .24 * smooth(t); me.a.wide = 1 + .12 * smooth(t); }); await me.hold(.35);
    me.a.tall = me.a.wide = 1; me.face("happy"); const { x, y } = overhead(me), prop = objectAt(me, x, -30, .2);
    Sound.play("whee"); await Promise.all([hops(me, 1, 24, .45), prop.move({ y, size: .62, turn: 360 }, .45, 30)]); tada(prop); await hops(me, 2, 16, .24); return prop;
  },
  /* One press of the button, and it is delivered from above */
  async bigButton(me) {
    me.face("proud"); const at = { x: me.a.x - 40, y: -44 }, gadget = newProp(oddsAndEnds(me, "remote", "flashlight")[0], at.x, at.y, .01);
    me.undo.push(() => gadget.el.remove());
    Sound.play("pop"); await gadget.move({ size: .5, turn: -20 }, .3); await me.hold(.2);
    Sound.play("beep"); await me.go(.28, t => { gadget.x = at.x - 6 * arc(t); gadget.draw(); me.a.tilt = -4 * arc(t); });
    me.face("upL"); await me.hold(.35);
    const { x, y } = overhead(me), prop = objectAt(me, x - 20, view.top - 50, .62);
    Sound.play("saucer"); await me.go(.9, t => { prop.x = x - 20 * (1 - t) + 9 * Math.sin(t * 9) * (1 - t); prop.y = mix(view.top - 50, y, smooth(t)); prop.draw(); });
    tada(prop); gadget.vanish(); me.face("wink"); await nod(me, 1); return prop;                                     // of course it worked
  },
  /* If she must */
  async ohFine(me) {
    me.face("stareL"); await me.hold(.5); await MOVES.eyeRoll(me); me.face("sigh"); await me.go(.5, t => { me.a.tall = 1 - .08 * arc(t); });
    const { x, y } = overhead(me), prop = objectAt(me, me.a.x + 30, -14, .3);
    me.face("sideL"); Sound.play("bop"); await Promise.all([me.go(.35, t => { me.a.tilt = -14 * arc(t); }), prop.move({ x: me.a.x - 46, y: -24, size: .62, turn: -360 }, .35, 26)]);        // one small kick
    await prop.move({ x, y }, .35, 20); tada(prop); await MOVES.noseUp(me); return prop;
  },
  /* He would like it noted that he said so */
  async knewItAllAlong(me) {
    me.face("content"); const { x, y } = overhead(me), prop = objectAt(me, x + 6, -40, .2);
    Sound.play("pop"); await prop.move({ y, size: .62 }, .4, 16); tada(prop); me.face("wide"); await me.hold(.35);                     // wait, it worked?
    me.face("smug"); await RIGHT_MOVES.toldYou(me); return prop;
  },
  /* She did it! She can't believe it either */
  async soBrave(me) {
    me.face("peekL"); await me.go(.7, t => { me.a.x = me.home.x + 1.6 * wave(t, 9); me.a.tall = 1 - .1 * smooth(t); });
    me.a.tall = 1; me.face("stareL"); Sound.play("woof"); const { x, y } = overhead(me), prop = objectAt(me, me.a.x - 30, -16, .3);
    await Promise.all([me.go(.4, t => { me.a.x = me.home.x - 12 * arc(t); me.a.y = -12 * arc(t); }), prop.move({ x, y, size: .62, turn: 360 }, .4, 24)]); tada(prop);
    me.face("peekL"); await me.hold(.3); me.face("happy"); await sway(me, .7, 6, 9); return prop;
  },
  /* It has eleven moving parts, and every one of them was needed */
  async itWorks(me) {
    const x = me.a.x - 62, art = inkedMachine(oddsAndEnds(me, "umbrella", "trumpet", "clock", "broom")), machine = me.effect(""), place = (dx, dy, turn, size = 1) => machine.setAttribute("transform", `translate(${x + dx},${dy}) rotate(${turn}) scale(${size})`);
    me.face("down");
    for (let i = 1; i <= art.length; i++) { machine.innerHTML = art.slice(0, i).join(""); Sound.play(i % 2 ? "pop" : "unlock"); await me.go(.22, t => { place(0, 0, 4 * wave(t, 1), 1 + .08 * arc(t)); me.a.tilt = -5 * arc(t); }); }
    me.face("sideL"); Sound.play("beep"); await me.hold(.3); Sound.play("rattle"); await me.go(.8, t => place(2 * wave(t, 10), -3 * bumps(t, 7), 3 * wave(t, 7), 1 + .05 * bumps(t, 4)));
    const prop = objectAt(me, x, -90, .1); Sound.play("ring"); await prop.move({ x: overhead(me).x - 40, y: overhead(me).y, size: .62, turn: 360 }, .45, 20); tada(prop);
    me.face("happy"); await nudgeGlasses(me); await nod(me, 3, .7); return prop;
  },
};

/* ---------- It doesn't go so well ----------
   Always about what is in the way, never about the player. And nobody ever touches it. */

/* A few things to play with. Never the right answer, or it would look like the right answer doesn't work. */
const oddsAndEnds = (me, ...names) => names.filter(name => name !== me.answer);

const FLOPS = {
  /* This is the worst thing that has ever happened */
  async allTheDrama(me) {
    me.face("aghastL"); voice(me.who, "look", { like: "heck" }); await me.go(.35, t => { me.a.y = -10 * arc(t); me.a.x = me.home.x + 4 * smooth(t); }); await me.hold(.4);
    me.face("woe"); await me.go(1.1, t => me.tip(10 * wave(t, 2) * easeOff(t)));
    me.face("whyMe");
    const swoon = on => { me.a.tilt = 13 * on; me.a.tall = 1 - .13 * on; me.a.x = me.home.x - 14 * on; me.tip(9 * on); me.show(mitt(me, "mitt", mix(330, 296, on), mix(400, 168, on), -20, 1.15 * Math.min(1, on * 3))); };
    await me.go(.8, t => swoon(smooth(t))); me.face("woe"); await me.hold(.8);
    me.face("sideL"); await me.hold(.6); me.face("woe"); await me.hold(.6);      // ...is anyone watching?
    await me.go(.35, t => swoon(1 - smooth(t))); me.show("");
    await RIGHT_MOVES.takeABow(me);
  },

  /* What is this doing here? */
  async howAnnoying(me) {
    me.face("sideL"); await me.hold(.5); me.face("stareL"); await me.hold(.4); me.face("scoldL"); voice(me.who, "look", { like: "huh" });
    await me.go(1.3, t => { const tap = bumps(t, 6); me.a.tilt = -4 * easeOff(t) - 2 * tap; me.a.tall = 1 + .02 * tap; });
    await me.go(1.2, t => { const on = easeOff(t); me.a.tilt = -8 * on; me.show(otherHand(me.who, "point", 330, 350 + 12 * wave(t, 4) * on, -10 + 12 * wave(t, 4) * on, 1.1 * on)); }); me.show("");
    me.face("away"); Sound.play("thud");
    for (const side of [-1, 1]) burst(me.a.x + side * 30, -me.a.height + 14, 4, [WHITE, CREAM], { fast: 45, fall: -30, seconds: .7, size: 6 });
    await me.go(.4, t => { me.a.tilt = 9 * smooth(t); me.a.tall = 1 + .05 * arc(t); }); await me.hold(.8);
  },

  /* It has eleven moving parts. It needed none of them */
  async bigMachine(me) {
    await CAMEO_MOVES.fixSpecs(me);
    const x = me.a.x - 62, art = inkedMachine(oddsAndEnds(me, "umbrella", "trumpet", "clock", "broom"));
    const machine = me.effect(""), place = (dx, dy, turn, size = 1) => machine.setAttribute("transform", `translate(${x + dx},${dy}) rotate(${turn}) scale(${size})`);
    me.face("down");
    for (let i = 1; i <= art.length; i++) { machine.innerHTML = art.slice(0, i).join(""); Sound.play(i % 2 ? "pop" : "unlock"); await me.go(.24, t => { place(0, 0, 4 * wave(t, 1), 1 + .08 * arc(t)); me.a.tilt = -5 * arc(t); }); }
    me.face("proud"); await nod(me, 2); Sound.play("beep"); await me.hold(.4);
    Sound.play("rumble"); await me.go(1.1, t => { place(3 * wave(t, 14) * t, -4 * bumps(t, 9) * t, 7 * wave(t, 9) * t, 1 + .12 * t); if (t > .55) me.face("peekL"); });
    /* The wrong way! */
    Sound.play("pop"); Sound.play("whee"); voice(me.who, "oops", { like: "uhoh" });
    burst(x, -46, 16, [WHITE, CREAM, BUTTER], { fast: 130, fall: 0, seconds: .9, size: 9 });
    const away = view.right + 90 - me.home.x;
    await me.go(1, t => {
      me.a.x = me.home.x + away * t; me.a.y = -110 * Math.sin(t * Math.PI * .75); me.a.tilt = 380 * t;
      place(away * .9 * t, -130 * Math.sin(t * Math.PI * .7), 260 * t, 1.12 - .5 * t);
    });
    Object.assign(me.home, { x: view.right + 90, y: 0 });       // and that was the last we saw of him
  },

  /* Step one of forty-two */
  async grandPlan(me) {
    me.face("proud"); await nod(me, 2, .9); me.face("smug");
    const things = oddsAndEnds(me, "duck", "bucket", "sock", "wheel").filter(name => ITEMS[name]).slice(0, 3).map(name => newProp(name, me.a.x, -40, .01));
    me.undo.push(() => things.forEach(thing => thing.el.remove()));
    const top = () => -me.a.height - Math.max(0, me.a.hatRoom + 100 - me.a.height), draw = (thing, at) => { Object.assign(thing, at); thing.draw(); };
    Sound.play("whee");
    await me.go(1.9, t => {                                 // around and around
      me.a.tilt = 3 * wave(t, 3);
      things.forEach((thing, i) => { const a = (t * 2.5 + i / 3) * Math.PI * 2, on = Math.min(1, t * 6); draw(thing, { x: me.a.x + 40 * Math.sin(a) * on, y: -72 - 48 * Math.cos(a) * on, size: .36 * on, turn: 360 * t }); });
    });
    for (const [i, thing] of things.entries()) { Sound.play("bop"); await thing.move({ x: me.a.x, y: top() - 9 - i * 19, turn: 0, size: .28 }, .24, 10); }      // everything exactly where he wants it
    me.face("proud"); await me.hold(.35);
    await me.go(1.1, t => { me.a.tilt = 5 * wave(t, 2) * t; things.forEach((thing, i) => draw(thing, { x: me.a.x + (i + 1) * 8 * wave(t, 2) * t, turn: 12 * wave(t, 2) * t })); if (t > .5) me.face("upR"); });
    me.a.tilt = 0;
    await Promise.all(things.map((thing, i) => thing.move({ x: me.a.x + [-52, 24, -26][i], y: -16, turn: [-200, 260, -340][i] }, .5 + i * .1, 14).then(() => Sound.play("thud"))));
    voice(me.who, "look", { like: "huh" }); me.face("stare"); await me.hold(.7); me.face("sideL"); await me.hold(.5);
    things.forEach(thing => thing.vanish()); me.face("proud"); await nod(me, 1, .6);                // that was the plan all along
  },

  /* She has very high standards */
  async notThatOne(me) {
    me.face("eyebrow"); await me.go(.9, t => { const tap = bumps(t, 4); me.a.tilt = 2.6 * tap; me.a.tall = 1 + .02 * tap; });
    const things = oddsAndEnds(me, "trumpet", "sock", "duck", "wheel").slice(0, 3);
    for (const [i, name] of things.entries()) {
      const thing = newProp(name, me.a.x + 6, -40, .01);
      me.undo.push(() => thing.el.remove());
      Sound.play("pop"); await thing.move({ x: me.a.x - 46, y: -66, size: .5, turn: -10 }, .28, 14);
      me.face(["stareL", "eyebrow", "scoldL"][i]); await me.hold([.55, .4, .3][i]);
      if (i === 1) voice(me.who, "look", { like: "huh" });
      shakeHead(me, 1); await me.hold(.36);                     // no.
      Sound.play("whee"); thing.move({ x: view.right + 60, y: -90, turn: 420 }, .55, 60).then(() => thing.el.remove());     // over the shoulder
      me.face("sideL"); await me.hold(.25);
    }
    me.face("sigh"); await me.go(.7, t => { me.a.tall = 1 - .08 * smooth(t); me.a.wide = 1 + .05 * smooth(t); });
    me.face("away"); Sound.play("locked"); await me.go(.4, t => { me.a.tilt = 9 * smooth(t); me.a.tall = 1 + .05 * smooth(t); }); await me.hold(.7);
  },

  /* She was very brave for almost a second */
  async barkAndRun(me) {
    me.face("peekL"); await me.hold(.45); me.face("wide"); await me.go(.3, t => { me.a.y = -13 * arc(t); });
    for (let i = 0; i < 2; i++) { Sound.play("woof"); me.face(i ? "peekL" : "aghastL"); await me.go(.5, t => { me.a.x = me.home.x - 9 * bumps(t, 2); me.a.y = -7 * bumps(t, 2); me.a.tilt = -7 * bumps(t, 2); }); }
    voice(me.who, "oops", { like: "uhoh" }); await me.go(.6, t => { me.a.x = me.home.x + 1.8 * wave(t, 12); me.a.tall = 1 - .14 * smooth(t); });      // it did not go away
    me.a.tall = 1; me.face("peekR"); Sound.play("whee");
    burst(me.a.x - 20, -8, 8, [WHITE, CREAM], { fast: 60, fall: -10, seconds: .7, size: 7 });
    const away = view.right + 70 - me.home.x;
    await me.go(.7, t => { me.a.x = me.home.x + away * t * t; me.a.y = -8 * bumps(t, 5); me.a.tilt = 10 * easeOff(t); });
    Object.assign(me.home, { x: view.right + 70, y: 0 });
  },

  /* She was not consulted about this */
  async noThankYou(me) {
    me.face("stareL"); await me.hold(.8); me.face("scoldL"); await me.go(.5, t => { me.a.tilt = -5 * smooth(t); }); await me.hold(1.1);
    me.face("stare"); await me.go(.35, t => { me.a.tilt = -5 * (1 - smooth(t)); }); await me.hold(.6); me.face("sideL"); await me.hold(.5);
    me.face("away"); Sound.play("locked"); await me.go(.4, t => { me.a.tilt = 11 * smooth(t); me.a.tall = 1 + .06 * smooth(t); }); await me.hold(1);
  },

  /* It always works at home */
  async whyWontItWork(me) {
    me.face("proud"); const at = { x: me.a.x - 40, y: -44 }, gadget = newProp(oddsAndEnds(me, "remote", "flashlight")[0], at.x, at.y, .01);
    me.undo.push(() => gadget.el.remove());
    Sound.play("pop"); await gadget.move({ size: .5, turn: -20 }, .3);
    const press = async hard => { Sound.play(hard ? "locked" : "tap"); await me.go(.28, t => { gadget.x = at.x - (hard ? 9 : 5) * arc(t); gadget.draw(); me.a.tilt = -(hard ? 7 : 4) * arc(t); }); };
    await press(); me.face("sideL"); await me.hold(.6);
    me.face("down"); await press(); await press(); me.face("stareL"); await me.hold(.5);
    me.face("puzzled"); Sound.play("squeak"); await me.go(.7, t => { gadget.turn = -20 + 26 * wave(t, 4); gadget.y = at.y - 8 * bumps(t, 4); gadget.draw(); });      // maybe if he shakes it
    me.face("scoldL"); voice(me.who, "effort"); await press(true); await press(true); await press(true); await me.hold(.3);
    me.face("whyMe"); gadget.move({ x: view.right + 60, y: -60, turn: 500 }, .6, 70); await me.hold(.9);
    me.face("sigh"); await me.go(.8, t => { me.a.tall = 1 - .08 * smooth(t); me.a.wide = 1 + .05 * smooth(t); });
  },

  /* It will move. It is only a matter of time */
  async stareItDown(me) {
    me.face("eyebrow"); await me.hold(.4); me.face("stareL"); await me.go(.5, t => { me.a.tilt = -5 * smooth(t); }); await me.hold(1.1);
    const watch = newProp("clock", me.a.x - 44, -me.a.height + 6, .01); me.undo.push(() => watch.el.remove()); Sound.play("pop"); await watch.move({ size: .32 }, .25);
    for (let i = 0; i < 3; i++) { Sound.play("locked"); await me.go(.3, t => { watch.turn = 14 * wave(t, 1); watch.draw(); }); }
    me.face("glareDown"); await me.go(.9, t => { me.a.tilt = -5 - 6 * smooth(t); me.a.x = me.home.x - 10 * smooth(t); }); await me.hold(.6);                        // a little closer
    watch.vanish(); me.face("stare"); await me.go(.4, t => { me.a.tilt = -11 * (1 - smooth(t)); me.a.x = me.home.x - 10 * (1 - smooth(t)); }); await me.hold(.7);
    voice(me.who, "look", { like: "huh" }); await MOVES.eyeRoll(me); await MOVES.shrug(me);
  },

  /* What puzzle? This is a concert! */
  async rockTooHard(me) {
    me.face("friendly"); await nod(me, 2); const [name] = oddsAndEnds(me, "broom", "trumpet"), guitar = newProp(name, me.a.x - 8, -30, .01); me.undo.push(() => guitar.el.remove());
    Sound.play("pop"); await guitar.move({ size: .7, turn: -58 }, .25); me.face("content"); Sound.play("funky"); musicNotes(me);
    const strum = (seconds, times, wild) => me.go(seconds, t => { me.a.tilt = -8 + wild * wave(t, times); me.a.y = -wild * bumps(t, times); Object.assign(guitar, { x: me.a.x - 8, y: -30 + me.a.y, turn: -58 + 2 * wild * wave(t, times * 2) }); guitar.draw(); });
    await strum(1.2, 3, 6); me.face("happy"); musicNotes(me); await strum(1.2, 5, 14);
    Sound.play("whee"); guitar.move({ x: view.right + 60, y: -170, turn: 700 }, .6, 40); me.a.tilt = me.a.y = 0; await spin(me);                                 // and the crowd goes wild
    me.face("friendly"); await RIGHT_MOVES.takeABow(me); me.face("sideL"); await me.hold(.5); voice(me.who, "oops", { like: "uhoh" }); me.face("puzzled"); await me.hold(.6); await MOVES.goofyGrin(me);       // oh, right. The puzzle
  },

  /* He had it a moment ago */
  async whatWasIDoing(me) {
    const { x, y } = overhead(me), at = { x: x - 44, y: Math.max(view.top + 30, y - 4) }, cloud = me.effect(`<g stroke="${INK}" stroke-width="3">${circle(at.x + 30, at.y + 34, 3.5, WHITE)}${circle(at.x + 22, at.y + 25, 5.5, WHITE)}${ellipse(at.x, at.y, 29, 25, WHITE)}</g>`);
    me.face("thinking"); Sound.play("pop"); await lean(me, -8, .4);
    for (const name of oddsAndEnds(me, "sock", "duck", "trumpet", "banana").slice(0, 3)) {
      const idea = newProp(name, at.x, at.y, .01); me.undo.push(() => idea.el.remove()); Sound.play("bop"); await idea.move({ size: .34 }, .22); me.face("upL"); await me.hold(.45); me.face("puzzled"); await shakeHead(me, 1); idea.vanish(); await me.hold(.15);
    }
    me.face("wide"); Sound.play("twinkle"); await me.go(.4, t => { me.a.tall = 1 + .06 * arc(t); me.a.tilt = -8 * (1 - t); }); await me.hold(.5);                 // aha!
    Sound.play("pop"); cloud.remove(); me.face("stare"); await me.hold(.8); voice(me.who, "look", { like: "huh" }); me.face("puzzled"); await lean(me, 9); await me.hold(.5); me.face("content"); await nod(me, 1);
  },

  /* For anyone who doesn't have a routine of their own */
  async oops(me) { me.face("sideL"); await me.hold(.5); await MOVES.think(me); voice(me.who, "oops", { like: "uhoh" }); await MOVES.shrug(me); },
};

/* The machine, one piece at a time, sitting on 0,0 */
function inkedMachine(extras) {
  const [up, side, high] = extras, at = (art, x, y, size, turn = 0) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${size})">${art}</g>`;
  const crate = `<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round">${box(-26, -34, 52, 34, TEAL, 6)}${circle(-12, -17, 6, RED)}${circle(9, -17, 9, CREAM)}${line("M9,-17 L14,-22", INK, 3)}</g>`;
  return [crate, at(gearArt, -14, -46, .32), at(itemArt(side), 30, -44, .4, 14), at(gearArt, 12, -54, .22, 20), at(itemArt(up), -4, -78, .46, -8), at(itemArt(high), 18, -100, .26, 12)];
}
