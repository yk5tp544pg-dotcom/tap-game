/* ============================================================
   ACTING. The moves every character can do, and the part that
   decides who does what, and when. Who likes which move is in
   personality.js.

   A move is a function that gets "me":
     me.a                 the actor: x, y, tilt, wide, tall (y goes up when it is negative)
     me.go(seconds, fn)   runs fn over and over while t goes from 0 to 1
     me.hold(seconds)     waits
     me.face(name)        any face from blob.js or stares.js
     me.big               how big this character's movements are, around 1
     me.home              where they were standing
     me.prop              the object that was picked, after a wrong answer
     me.toOther           1 if their friend is to the right, -1 if to the left
   Everything goes back to normal by itself when a move ends or is interrupted.
   ============================================================ */

const wave = (t, times) => Math.sin(t * Math.PI * 2 * times);           // back and forth, that many times
const bumps = (t, times) => Math.abs(Math.sin(t * Math.PI * times));    // up and down, that many times
const easeOff = t => Math.min(1, t * 6, (1 - t) * 6);                    // starts and ends gently

/* ---------- Building blocks ---------- */

const nod = (me, times = 2, seconds = times * .36, deep = 1) => me.go(seconds, t => { const b = bumps(t, times) * deep * me.big; me.a.tall = 1 - .075 * b; me.a.wide = 1 + .035 * b; me.a.tilt = 3.5 * b * me.toward; });
const shakeHead = (me, times = 2) => me.go(times * .34, t => { me.a.x = me.home.x + 4 * me.big * wave(t, times); me.a.wide = 1 - .06 * Math.abs(wave(t, times)); });
const sway = (me, seconds, times, degrees) => me.go(seconds, t => { me.a.tilt = degrees * me.big * wave(t, times) * easeOff(t); });
const lean = (me, degrees, seconds = .3) => { const from = me.a.tilt; return me.go(seconds, t => { me.a.tilt = mix(from, degrees * me.big, smooth(t)); }); };
const hops = (me, times, high, each = .27) => me.go(times * each, t => { const up = bumps(t, times); me.a.y = me.home.y - high * me.big * up; me.a.wide = 1.07 - .11 * up; me.a.tall = .93 + .13 * up; });
const stepTo = (me, by, seconds = .4, high = 8) => { const from = me.a.x; return me.go(seconds, t => { me.a.x = mix(from, me.home.x + by, smooth(t)); me.a.y = me.home.y - high * bumps(t, 2); }); };
const standTall = (me, amount = .07, seconds = .3) => me.go(seconds, t => { me.a.tall = 1 + amount * me.big * smooth(t); me.a.wide = 1 + amount * .6 * me.big * smooth(t); });
const spin = (me, seconds = .55) => me.go(seconds, t => { const turn = Math.cos(smooth(t) * Math.PI * 2); me.a.wide = Math.abs(turn) < .15 ? .15 : turn; me.a.y = me.home.y - 14 * arc(t); });
const note = (size, color) => `<g transform="scale(${size / 7})">${tube("M4,0 V-20 L14,-16", color, 3, 3)}${ellipse(0, 1, 6, 4.5, color)}</g>`;
const musicNotes = me => { if (me.inScene) burst(me.a.x + 10, -me.a.height - 4, 5, [CORAL, TEAL, BUTTER], { fast: 45, fall: -30, seconds: 1.3, size: 7, draw: note }); };
/* Something they are only imagining, in a thought bubble */
function imagine(me, art) {
  const x = me.a.x + 34, y = -me.a.height - 22;
  me.effect(`<g stroke="${INK}" stroke-width="3">${circle(x - 24, y + 24, 3.5, WHITE)}${circle(x - 16, y + 16, 5.5, WHITE)}${ellipse(x + 4, y - 4, 25, 21, WHITE)}</g><g transform="translate(${x + 4},${y - 4}) scale(.3)">${art}</g>`);
}
const gearArt = `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round">${[0, 45, 90, 135].map(a => `<rect x="-9" y="-46" width="18" height="92" rx="4" fill="${BUTTER}" transform="rotate(${a})"/>`).join("")}${circle(0, 0, 31, BUTTER)}${circle(0, 0, 11, WHITE)}</g>`;
/* The glasses slide up and back into place */
const nudgeGlasses = me => { const part = me.part("glasses"); return me.go(.7, t => part?.setAttribute("transform", `translate(0,${(-16 * arc(Math.min(1, t * 1.6)) + 9 * (1 - smooth(Math.min(1, t * 3)))).toFixed(1)})`)); };
/* Puts the picked object down next to them, to look at */
const setDown = async (me, x = 60) => { await me.prop.move({ x: me.a.x + x, y: -26, size: .55, turn: 0 }, .5, 34); Sound.play("thud"); };

/* ============================================================
   MOVES FOR ANY TIME
   ============================================================ */

const MOVES = {
  /* ---------- just looks: these work even for a friend who is stuck ---------- */
  smile:       async me => { me.face("friendly"); await me.hold(1.3); },
  content:     async me => { me.face("content"); await me.hold(1.2); },
  smirk:       async me => { me.face("smug"); await me.hold(1.1); },
  sneakyGrin:  async me => { me.face("sideL"); await me.hold(.35); me.face("sneaky"); await me.hold(1.1); },
  eyebrow:     async me => { me.face("stare"); await me.hold(.5); me.face("eyebrow"); await me.hold(1.1); },
  sideEye:     async me => { me.face("stare"); await me.hold(.3); me.face(pick(["sideL", "sideR"])); await me.hold(1); },
  eyeRoll:     async me => { for (const look of ["upL", "upR", "sideR"]) { me.face(look); await me.hold(.24); } me.face("smug"); await me.hold(.6); },
  slowBlink:   async me => { me.face("proud"); await me.hold(.35); me.face("content"); await me.hold(.6); me.face("smug"); await me.hold(.5); },
  dartingEyes: async me => { for (const look of ["peekL", "peekR", "peekL", "peekR"]) { me.face(look); await me.hold(.16 + Math.random() * .4); } },
  wink:        async me => { me.face("smug"); await me.hold(.3); me.face("wink"); await me.hold(.55); me.face("friendly"); await me.hold(.4); },
  raiseBrows:  async me => { for (let i = 0; i < 2; i++) { me.face("wide"); await me.hold(.17); me.face("friendly"); await me.hold(.24); } await me.hold(.4); },
  glanceAtChoices: async me => { me.face("down"); await me.hold(.8); me.face("eyebrow"); await me.hold(.5); },

  /* ---------- small movements ---------- */
  nod:         async me => { me.face("friendly"); await nod(me); },
  proud:       async me => { me.face("proud"); await standTall(me, .05); await me.hold(.9); },
  pose:        async me => { me.face("proud"); await Promise.all([standTall(me, .08), lean(me, -7)]); await me.hold(.9); },
  sigh:        async me => { me.face("sigh"); await standTall(me, .05, .4); await me.go(.8, t => { me.a.tall = 1.05 - .15 * arc(t * .5) - .05 * t; me.a.wide = 1 + .07 * smooth(t); }); await me.hold(.2); },
  shrug:       async me => { me.face("puzzled"); await me.go(.7, t => { const up = easeOff(t); me.a.tall = 1 + .09 * up * me.big; me.a.wide = 1 - .04 * up; me.a.tilt = 7 * up * me.big; }); me.face("kind"); await me.hold(.5); },
  headBob:     async me => { me.face("content"); await me.go(2, t => { const b = bumps(t, 5); me.a.tall = 1 - .05 * b * me.big; me.a.tilt = 4 * me.big * wave(t, 1.25) * easeOff(t); }); },
  swayAlong:   async me => { me.face("content"); await sway(me, 2, 2, 7); },
  lookAround:  async me => { me.face("sideL"); await lean(me, -5); await me.hold(.35); me.face("sideR"); await lean(me, 6); await me.hold(.45); },
  think:       async me => { me.face("thinking"); await lean(me, -8, .45); await me.hold(1.2); },
  study:       async me => { me.face("sideR"); await me.go(.5, t => { me.a.x = me.home.x + 8 * smooth(t); me.a.tilt = 9 * smooth(t); }); me.face("puzzled"); await me.hold(.9); me.face("thinking"); await lean(me, 0, .4); await me.hold(.3); },
  goofyGrin:   async me => { me.face("friendly"); await sway(me, 1, 3, 8); },
  footTap:     async me => { me.face("eyebrow"); await me.go(1.4, t => { const tap = bumps(t, 6); me.a.tilt = 2.6 * tap * me.big; me.a.tall = 1 + .02 * tap; }); me.face("sideR"); await me.hold(.4); },
  impatientHops: async me => { me.face("wide"); await hops(me, 2, 9, .2); me.face("sideR"); await hops(me, 3, 13, .2); },
  littleDance: async me => { me.face("friendly"); await me.go(1.3, t => { me.a.tilt = 11 * me.big * wave(t, 2); me.a.y = me.home.y - 9 * bumps(t, 4); }); },
  shoulderWiggle: async me => { me.face("friendly"); await me.go(1, t => { me.a.x = me.home.x + 3 * wave(t, 4); me.a.wide = 1 + .06 * me.big * wave(t, 4); me.a.tilt = 5 * me.big * wave(t, 2) * easeOff(t); }); me.face("content"); await me.hold(.4); },
  airGuitar:   async me => { me.face("content"); musicNotes(me); await lean(me, -12, .2); await me.go(1.3, t => { me.a.tilt = -12 * me.big + 6 * wave(t, 6); me.a.tall = 1 - .05 * bumps(t, 6); }); me.face("friendly"); await me.hold(.3); },
  getReady:    async me => { me.face("sneaky"); await me.go(1, t => { me.a.x = me.home.x + 2 * wave(t, 8); me.a.tall = 1 - .08 * easeOff(t) * me.big; me.a.wide = 1 + .05 * easeOff(t); }); me.face("friendly"); await hops(me, 1, 7); },
  fixGlasses:  async me => { me.face("down"); await nudgeGlasses(me); me.face("eyebrow"); await me.hold(.6); },
  bigIdea:     async me => { me.face("thinking"); await lean(me, -6); imagine(me, gearArt); await me.hold(1.3); me.face("friendly"); await me.hold(.5); },
  checkTheTime: async me => { me.face("down"); imagine(me, itemArt("clock")); await me.go(1.2, t => { me.a.tilt = 2.5 * bumps(t, 5); }); me.face("eyebrow"); await me.hold(.6); },
  bossNod:     async me => { me.face("proud"); await nod(me, 3, 1.4); await me.hold(.3); },
  knowingNod:  async me => { me.face("content"); await nod(me, 2, .9); me.face("smug"); await me.hold(.6); },
  doubleTake:  async me => { me.face("peekR"); await me.hold(.35); me.face("peekL"); await me.hold(.4); me.face("wide"); await me.go(.45, t => { me.a.wide = 1 - .3 * arc(t); me.a.y = me.home.y - 9 * arc(t); }); me.face("peekR"); await me.hold(.5); },
  startle:     async me => { me.face("wide"); Sound.play($("tray").firstChild && me.inScene ? "woof" : "bop"); await me.go(.5, t => { me.a.y = me.home.y - 18 * arc(t); me.a.x = me.home.x - 8 * smooth(t); }); me.face("peekR"); await me.hold(.5); await stepTo(me, 0); },
  earTwitch:   async me => { me.face(pick(["sideL", "sideR"])); const ears = me.part("ears"); await me.go(.8, t => { if (ears) ears.setAttribute("transform", `translate(0,${(-26 * bumps(t, 4)).toFixed(1)}) skewX(${(3 * wave(t, 3)).toFixed(1)})`); else me.a.tilt = 3 * wave(t, 4); }); await me.hold(.4); },
  judge:       async me => { me.face("stare"); await me.go(.6, t => { me.a.wide = 1 - .24 * arc(t); }); await me.hold(.9); },
  noseUp:      async me => { me.face("content"); await me.go(.4, t => { me.a.tilt = -11 * smooth(t); me.a.tall = 1 + .06 * smooth(t); }); await me.hold(.8); me.face("sideR"); await me.hold(.4); },
};
/* These don't move the body at all */
const JUST_LOOKS = new Set(["smile", "content", "smirk", "sneakyGrin", "eyebrow", "sideEye", "eyeRoll", "slowBlink", "dartingEyes", "wink", "raiseBrows", "glanceAtChoices"]);
/* Which moves a trait makes more likely */
const TRAIT_MOVES = {
  confidence:  ["pose", "proud", "bossNod", "knowingNod", "smirk", "noseUp"],
  curiosity:   ["study", "lookAround", "think", "bigIdea"],
  silliness:   ["goofyGrin", "littleDance", "airGuitar", "sneakyGrin", "silly", "chicken", "phone", "balanceIt", "playIt", "crackUp"],
  impatience:  ["footTap", "impatientHops", "checkTheTime", "sigh", "eyeRoll"],
};

/* ============================================================
   WHAT'S THIS? The first look at something in the way: stop, look,
   tilt the head, blink, and glance at you. They keep their own face,
   with just a hint of what they think of it ("wonder" in personality.js).
   When they say something about it, their face goes with the word (voicelist.js).
   ============================================================ */
async function wonder(me) {
  const { tilt } = PERSONALITIES[me.who].wonder, face = WORD_FACES[me.said]?.face || PERSONALITIES[me.who].wonder.face, dog = !SIZES[me.who].wide, way = me.a.rolls ? -1 : 1;
  const tip = (from, to, seconds) => me.go(seconds, t => { const now = mix(from, to, smooth(t)); if (dog) me.a.tilt = now; else tipHead(elementOf(me.a), me.who, now * way); });
  if (WORD_FACES[me.said]?.startle) { me.face(face); await me.go(.4, t => { me.a.y = -11 * arc(t); me.a.tall = 1 + .1 * arc(t); }); }       // whoa!
  me.face(dog || me.a.rolls ? "sideR" : "smirk");       // over there. (Most of them look that way already)
  await me.hold(.2);
  await tip(0, tilt, .3);
  await me.hold(.1);
  const lids = me.part("face").querySelector(".blink");
  if (lids) { lids.style.animation = "none"; lids.style.opacity = 1; await me.hold(.13); lids.style.opacity = 0; await me.hold(.12); }
  me.face(face);
  await me.hold(.45);
  me.face("stare");                                      // any ideas?
  await tip(tilt, 0, .3);
}

/* ============================================================
   WRONG ANSWERS. Always about the object, never about the player,
   and always friendly by the end.
   ============================================================ */

const WRONG_MOVES = {
  async kindSmile(me) { await setDown(me); me.face("sideR"); await me.hold(.5); me.face("kind"); await lean(me, -5); await me.hold(.6); me.face("friendly"); await nod(me, 1); },
  /* Like a very complicated question */
  async carefulStudy(me) {
    await setDown(me); me.face("puzzled");
    await lean(me, 11, .5); await me.hold(.5); me.face("thinking"); await lean(me, -8, .5); await me.hold(.6);
    me.face("puzzled"); await lean(me, 9, .4); await MOVES.shrug(me);
  },
  async lookItOver(me) { await setDown(me); me.face("puzzled"); await me.hold(.5); me.face("sideR"); await Promise.all([lean(me, 10), me.prop.move({ y: -44, turn: 180 }, .5)]); await me.prop.move({ y: -26, turn: 360 }, .4); await MOVES.wink(me); },
  async bigDrama(me) {
    await setDown(me); me.face("wide"); Sound.play("boing");
    await me.go(.5, t => { me.a.tilt = -17 * smooth(t); me.a.tall = 1 + .1 * smooth(t); }); await me.hold(.6);
    me.face("stare"); await me.hold(.5); await lean(me, 0, .4); me.face("friendly"); await me.hold(.7);
  },
  async everyAngle(me) { await setDown(me, 56); me.face("down"); for (let i = 1; i <= 4; i++) { me.face(i % 2 ? "sideR" : "puzzled"); await Promise.all([lean(me, i % 2 ? 9 : -4, .3), me.prop.move({ turn: i * 90, y: i % 2 ? -46 : -30 }, .3)]); await me.hold(.18); } await nudgeGlasses(me); me.face("friendly"); await me.hold(.5); },
  async noBigDeal(me) { await setDown(me); me.face("sideR"); await me.hold(.4); await MOVES.shrug(me); me.face("smug"); await nod(me, 1, .7); },
  async playIt(me) {                                    // anything can be a guitar
    await me.prop.move({ x: me.a.x + 12, y: -26, size: .62, turn: -50 }, .5, 30);
    me.face("content"); Sound.play("funky"); musicNotes(me);
    await me.go(1.6, t => { me.a.tilt = -10 + 7 * wave(t, 6); me.a.y = me.home.y - 7 * bumps(t, 6); me.prop.turn = -50 + 12 * wave(t, 12); me.prop.y = -26 + me.a.y; me.prop.draw(); });
    me.face("friendly"); await me.hold(.4);
  },
  async sendItBack(me) { await setDown(me); me.face("down"); await me.hold(.5); me.face("eyebrow"); await me.hold(.6); await shakeHead(me, 2); Sound.play("sweep"); me.prop.move({ x: view.left - 70, turn: -300 }, .7, 60); await me.hold(.5); me.face("friendly"); await me.hold(.6); },
  async qualifications(me) { await setDown(me); me.face("sideR"); await me.hold(.4); me.face("stare"); await me.go(.6, t => { me.a.wide = 1 - .22 * arc(t); }); me.face("eyebrow"); await me.hold(.9); me.face("friendly"); await nod(me, 2, .8); },
  async knewIt(me) { await setDown(me); me.face("content"); await nod(me, 3, 1.1); me.face("smug"); await MOVES.pose(me); },
  async disbelief(me) { await setDown(me); me.face("sideR"); await me.hold(.5); me.face("stare"); await me.hold(1); me.face("eyebrow"); await me.hold(.9); me.face("friendly"); await me.hold(.6); },
  async excuseMe(me) { await setDown(me); me.face("wide"); await me.go(.35, t => { me.a.tilt = -11 * smooth(t); me.a.x = me.home.x - 6 * smooth(t); }); await me.hold(.45); me.face("sideR"); await me.hold(.35); await stepTo(me, 0, .3, 4); await MOVES.pose(me); },
  async crackUp(me) { await setDown(me); me.face("sneaky"); await me.hold(.5); me.face("happy"); Sound.play("giggle"); await me.go(1.2, t => { me.a.tilt = 10 * wave(t, 2); me.a.y = me.home.y - 7 * bumps(t, 8); }); },
  async balanceIt(me) {                                 // it goes on his head, of course
    const top = () => -me.a.height - 22 - Math.max(0, me.a.hatRoom + 100 - me.a.height) + me.a.y;
    me.face("sneaky"); await me.prop.move({ x: me.a.x, y: top(), size: .6 }, .6, 30); Sound.play("bop"); me.face("upR");
    await me.go(1.4, t => { me.a.tilt = 9 * wave(t, 2.5); me.prop.x = me.a.x + me.a.tilt * 2; me.prop.turn = -me.a.tilt * 2; me.prop.draw(); });
    me.face("wide"); await me.prop.move({ x: me.a.x + 70, y: -8, turn: 260 }, .45, 20); Sound.play("thud"); me.face("happy"); await me.hold(.6);
  },
  async jumpBack(me) {
    const at = me.a.x; await setDown(me); me.face("wide"); voice(me.who, "oops", { like: "huh" });
    await me.go(.35, t => { me.a.x = at - 34 * smooth(t); me.a.y = me.home.y - 20 * arc(t); }); me.face("peekR");
    await me.go(.7, t => { me.a.x = at - 34 + 1.6 * wave(t, 12); }); await stepTo(me, -16, .5, 4); await me.hold(.3); await stepTo(me, 0, .5, 4); me.face("puzzled"); await lean(me, 9); me.face("kind"); await me.hold(.5);
  },
  async unimpressed(me) { await setDown(me, 54); me.face("down"); await me.hold(.6); me.face("stare"); await me.hold(.7); me.face("content"); await me.go(.4, t => { me.a.wide = 1 - 2 * smooth(t) || .1; me.a.tilt = 8 * smooth(t); }); await me.hold(.9); await me.go(.3, t => { me.a.wide = -1 + 2 * smooth(t) || .1; me.a.tilt = 8 * (1 - t); }); me.face("smug"); await me.hold(.3); },
};

/* ============================================================
   RIGHT ANSWERS. Short: the treat is waiting.
   ============================================================ */

const RIGHT_MOVES = {
  shoulderWiggle: MOVES.shoulderWiggle, wink: MOVES.wink, nod: MOVES.nod, content: MOVES.content, pose: MOVES.pose, airGuitar: MOVES.airGuitar, fixGlasses: MOVES.fixGlasses,
  async twirl(me) { me.face("happy"); await spin(me); await me.hold(.25); },
  async deepNod(me) { me.face("content"); await nod(me, 1, 1, 2); me.face("friendly"); await me.hold(.4); },
  async proudNod(me) { me.face("friendly"); await standTall(me); await nod(me, 2); },
  async takeABow(me) { me.face("content"); await me.go(.9, t => { me.a.tilt = 24 * arc(t); me.a.tall = 1 - .08 * arc(t); }); me.face("proud"); await lean(me, -9, .25); await me.hold(.5); },
  async excitedNod(me) { me.face("happy"); await nod(me, 5, 1); },
  async coolNod(me) { me.face("smug"); await lean(me, -8, .4); await nod(me, 1, .7); },
  async danceBreak(me) { me.face("happy"); musicNotes(me); await me.go(1.2, t => { me.a.tilt = 17 * wave(t, 2); me.a.y = me.home.y - 13 * bumps(t, 4); me.a.wide = 1 + .08 * wave(t, 4); }); },
  async joyBurst(me) { me.face("eyebrow"); await me.hold(.35); me.face("happy"); await hops(me, 3, 17, .24); },
  async myIdea(me) { me.face("proud"); await nod(me, 2, .9); me.face("friendly"); await me.hold(.4); },
  async toldYou(me) { me.face("smug"); await me.hold(.3); await standTall(me, .1); me.face("friendly"); await me.hold(.5); },
  async satisfied(me) { me.face("eyebrow"); await me.hold(.4); me.face("smug"); await nod(me, 1, .6); },
  async ofCourse(me) { me.face("proud"); await lean(me, -8); await nod(me, 2, .8); },
  async bigJumps(me) { me.face("happy"); await hops(me, 3, 27, .3); },
  async phew(me) { me.face("sigh"); await me.go(.5, t => { me.a.tall = 1 - .1 * smooth(t); me.a.wide = 1 + .06 * smooth(t); }); me.face("happy"); await sway(me, .8, 6, 7); },
  async quickWag(me) { me.face("happy"); await sway(me, .7, 6, 9); me.face("proud"); await me.hold(.5); },
};

/* ============================================================
   SPECIAL ROUTINES. One each, and rare, so it is a nice surprise.
   ============================================================ */

/* Not everything in the way is something to touch or hide behind */
const FIXABLE = ["gate", "rock", "robot", "car", "wall", "cave", "sink", "toilet", "cage"];
const obstacleNow = () => $("obstacle").firstChild && !$("game").hidden ? partNow : "";

const SPECIALS = {
  shoulderWiggle: MOVES.shoulderWiggle,
  async howDoesThisWork(me) {                          // confident... and then no idea at all
    me.face("proud"); await stepTo(me, 14); me.face("sideR"); Sound.play("beep"); await nod(me, 2); await me.hold(.5);
    me.face("puzzled"); await lean(me, 11); await me.hold(.6); me.face("stare"); await lean(me, 0); await me.hold(.6); me.face("puzzled"); await MOVES.shrug(me); await stepTo(me, 0);
  },
  async fixIt(me) {                                    // nobody asked, but there you go
    await MOVES.getReady(me); await stepTo(me, 16); me.face("sideR"); Sound.play("creak"); await me.go(.9, t => { me.a.tilt = 7 + 5 * wave(t, 4); }); Sound.play("unlock"); me.face("proud"); await lean(me, -6); await stepTo(me, 0); await MOVES.wink(me);
  },
  async innocent(me) { me.face("friendly"); await me.go(1.2, t => { me.a.tilt = 7 * wave(t, 1) * easeOff(t); }); await me.hold(.5); me.face("sideL"); await me.hold(.7); me.face("sneaky"); await me.hold(1); me.face("friendly"); await me.hold(.6); },
  async prototype(me) { me.face("sideR"); await lean(me, 9); await nudgeGlasses(me); imagine(me, gearArt); me.face("thinking"); await me.hold(1.1); me.face("wide"); await me.hold(.35); me.face("friendly"); await nod(me, 4, .9); },
  async slowNodAndWink(me) { me.face("content"); await nod(me, 2, 2); me.face("wink"); await me.hold(.7); me.face("smug"); await me.hold(.5); },
  async carriedAway(me) {                              // his own dancing distracts him
    await MOVES.airGuitar(me); me.face("friendly"); await me.go(.9, t => { me.a.tilt = 15 * wave(t, 2); me.a.y = me.home.y - 12 * bumps(t, 4); }); await spin(me); me.face("happy"); await sway(me, .7, 3, 12); me.face("stare"); await me.hold(.7); me.face("friendly"); await me.hold(.5);
  },
  async notGoodEnough(me) { me.face("sideR"); await me.hold(.4); me.face("eyebrow"); await shakeHead(me, 3); await MOVES.sigh(me); await me.hold(.2); me.a.tall = me.a.wide = 1; me.face("happy"); await hops(me, 2, 14, .24); },
  async presentation(me) {                             // a very important chart
    const x = me.a.x - 66, bars = [14, 24, 36], chart = grow => `<g transform="translate(${x},0)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round">${line("M-20,-26 L-26,0 M20,-26 L26,0", INK, 5)}${box(-28, -84, 56, 58, WHITE, 5)}${bars.map((h, i) => box(-20 + i * 14, -33 - h * grow, 11, h * grow + .1, [CORAL, BUTTER, TEAL][i], 1)).join("")}</g>`;
    const board = me.effect(chart(0)); Sound.play("pop"); me.face("proud"); await me.hold(.5);
    me.face("sideL"); await me.go(1, t => { board.innerHTML = chart(smooth(t)); me.a.tilt = -5 * smooth(t); }); Sound.play("magic"); me.face("proud"); await nod(me, 3, 1.3); await me.hold(.4); me.face("friendly"); await me.hold(.6); board.remove();
  },
  async nobodySawThat(me) {                            // it did not work. Did anyone see?
    me.face("proud"); await stepTo(me, 16); me.face("content"); await nod(me, 2); Sound.play("pop"); if (me.inScene) burst(me.a.x + 32, -40, 9, [WHITE, CREAM], { fast: 70, fall: 0, seconds: .6, size: 8 });
    me.face("wide"); await me.go(.3, t => { me.a.x = me.home.x + 16 - 16 * smooth(t); me.a.y = me.home.y - 9 * arc(t); }); await me.hold(.35); me.face("sideL"); await me.hold(.55); me.face("sideR"); await me.hold(.55); me.face("friendly"); await standTall(me); await me.hold(.6);
  },
  async longStare(me) { me.face("stare"); await me.go(.6, t => { me.a.wide = 1 - .2 * arc(t); }); await me.hold(2.2); me.face("eyebrow"); await me.hold(1); me.face("smug"); await me.hold(.6); },
  async champion(me) {                                 // very serious about a very small thing
    me.face("stare"); await standTall(me, .12, .6); if (me.inScene) burst(me.a.x, -me.a.height, 14, [BUTTER, ORANGE], { fast: 70, fall: 60, seconds: 1.4, size: 6, draw: (size, color) => star(0, 0, size, color) }); Sound.play("twinkle"); me.face("proud"); await me.hold(1.2); await nod(me, 1, .8);
  },
  async upToSomething(me) { me.face("sideL"); await me.hold(.4); me.face("sideR"); await me.hold(.4); me.face("sneaky"); await me.go(.8, t => { me.a.tall = 1 - .15 * smooth(t); me.a.wide = 1 + .08 * smooth(t); }); await me.hold(.4); me.face("happy"); Sound.play("whee"); await me.go(.9, t => { me.a.y = me.home.y - 46 * arc(t); me.a.flip = 360 * smooth(t); me.a.wide = me.a.tall = 1; }); me.a.flip = 0; Sound.play("boing"); await sway(me, .6, 3, 10); },
  /* Behind whatever is there, or down low if there is nothing */
  async hide(me) {
    const cover = me.inScene && FIXABLE.includes(obstacleNow()) && !$("after").firstChild, spot = OBSTACLE_X - me.home.x, edge = spot - obstacleInfo(obstacleNow() || "rock").half - 8;
    me.face("wide"); Sound.play("bop"); await hops(me, 1, 12);
    if (cover) { $("obstacle").before($("blob")); me.undo.push(() => $("effects").before($("blob"))); me.face("peekR"); await stepTo(me, spot, .5); await me.hold(.9); me.face("peekL"); await stepTo(me, edge, .5, 3); await me.hold(.8); me.face("puzzled"); await stepTo(me, 0, .4); }
    else { me.face("peekL"); await me.go(1.4, t => { me.a.tall = 1 - .3 * easeOff(t); me.a.wide = 1 + .12 * easeOff(t); me.a.x = me.home.x + 1.4 * wave(t, 16); }); me.face("peekR"); await me.hold(.5); }
    me.face("kind"); await me.hold(.4);
  },
  async veryBusy(me) { me.face("content"); await MOVES.noseUp(me); me.face("stare"); await me.go(.4, t => { me.a.tilt = -11 * (1 - t); me.a.wide = 1 - .3 * arc(t); }); await me.hold(.9); await MOVES.sigh(me); await MOVES.noseUp(me); },
};

/* ============================================================
   TWO TOGETHER. "me" does it, and "you" is the friend.
   ============================================================ */

const atYou = (me, kind = "side") => me.face(kind + (me.toOther > 0 ? "R" : "L"));
const DUETS = {
  async lookAtEachOther(me, you) { atYou(me, "peek"); atYou(you, "peek"); await me.hold(1); me.face("wide"); you.face("wide"); await me.hold(.5); me.face("friendly"); you.face("friendly"); await me.hold(.7); },
  async browAtFriend(me, you) { atYou(me); await me.hold(.6); me.face("eyebrow"); await me.hold(.8); atYou(you, "peek"); await me.hold(.6); me.face("friendly"); await me.hold(.5); },
  async awkwardSilence(me, you) { me.face("stare"); you.face("stare"); await me.hold(1.3); atYou(me); await me.hold(.5); me.face("stare"); atYou(you); await me.hold(.5); you.face("stare"); await me.hold(.9); me.face("friendly"); you.face("friendly"); await me.hold(.6); },
  async sayHello(me, you) { atYou(me); await nod(me, 1); me.face("friendly"); atYou(you); await you.hold(.3); if (!you.stuck) await nod(you, 1); you.face("friendly"); await me.hold(.8); },
  async silentlyJudging(me, you) { me.face("happy"); await Promise.all([me.go(1.8, t => { me.a.tilt = 14 * wave(t, 3); me.a.y = me.home.y - 9 * bumps(t, 6); }), you.hold(.5).then(() => atYou(you))]); you.face("eyebrow"); me.face("stare"); await me.hold(.9); me.face("friendly"); you.face("friendly"); await me.hold(.6); },
  async copycats(me, you) { for (const look of ["sideL", "sideR", "wide", "friendly"]) { me.face(look); you.face(look); await me.hold(.5); } if (!you.stuck) { me.face("happy"); you.face("happy"); await Promise.all([hops(me, 2, 13), hops(you, 2, 13)]); } },
  async whatWasThat(me, you) { atYou(you, "peek"); await me.hold(.3); await MOVES.doubleTake(me); you.face("friendly"); me.face("friendly"); await me.hold(.5); },

  /* ---------- for special pairs ---------- */
  async hideBehind(me, you) {                          // under the wheels is the safest place there is
    me.face("wide"); await hops(me, 1, 10);
    if (you.stuck || me.stuck) { atYou(me, "peek"); await me.hold(.9); me.face("kind"); you.face("friendly"); return me.hold(.7); }
    if (me.a === blob) { $("friend").before($("blob")); me.undo.push(() => $("effects").before($("blob"))); }
    const spot = you.a.x - me.home.x, side = -Math.sign(spot) || 1, low = (seconds, from, to) => me.go(seconds, t => { me.a.tall = mix(from, to, smooth(t)); });
    atYou(me, "peek"); await stepTo(me, spot, .6); await low(.2, 1, .72); atYou(you, "side"); await me.hold(.8);
    me.face(side > 0 ? "peekR" : "peekL"); await stepTo(me, spot + side * 40, .5, 0); await me.hold(.8); you.face("friendly"); me.face("kind"); await low(.3, .72, 1); await me.hold(.4); await stepTo(me, 0, .5);
  },
  async adore(me, you) { atYou(me); await me.hold(.3); me.face("happy"); await Promise.all([hops(me, 4, 12, .22), you.hold(.4).then(() => you.face("friendly"))]); await sway(me, .9, 7, 9); await me.hold(.3); },
  async happyToSee(me, you) { atYou(me); await me.hold(.4); me.face("happy"); you.face("friendly"); await sway(me, 1.1, 6, 7); me.face("content"); await me.hold(.5); },
  async mildInterest(me, you) { atYou(me); await me.hold(.9); me.face("content"); await me.hold(.6); you.face("eyebrow"); me.face("sideL"); await me.hold(.6); you.face("friendly"); await me.hold(.4); },
  async oneMoreMinute(me, you) { you.face("happy"); if (!you.stuck) hops(you, 4, 14, .22); atYou(me); await me.hold(.9); me.face("stare"); await me.hold(.7); await MOVES.eyeRoll(me); me.face("friendly"); await me.hold(.5); },
  async notImpressed(me, you) { you.face("friendly"); atYou(me); await me.hold(.8); me.face("stare"); await me.hold(.6); await MOVES.noseUp(me); },
  async cheerOn(me, you) { atYou(me); me.face("friendly"); await nod(me, 3, 1); you.face("happy"); await Promise.all([hops(me, 2, 12), you.stuck ? you.hold(.5) : hops(you, 3, 16, .2)]); await me.hold(.3); },
};

/* ============================================================
   WHO DOES WHAT, AND WHEN
   ============================================================ */

/* Someone different from the last two times. Nothing repeats right away. */
const lately = {};
function chooseMove(deck, weights, who = character) {
  const p = PERSONALITIES[who], seen = lately[deck] ||= [], names = Object.keys(weights);
  const fresh = names.filter(name => !seen.slice(-Math.min(2, names.length - 1)).includes(name) || names.length === 1);
  const chance = name => {
    let c = weights[name];
    for (const trait in TRAIT_MOVES) if (TRAIT_MOVES[trait].includes(name)) c *= trait === "impatience" ? .5 + (1 - p.patience) * Math.min(2, (performance.now() - waitingSince) / 20000) : .6 + .8 * p[trait];
    return Math.max(.01, c);
  };
  let spin = Math.random() * fresh.reduce((sum, name) => sum + chance(name), 0);
  const picked = fresh.find(name => (spin -= chance(name)) < 0) || fresh[0];
  seen.push(picked);
  return picked;
}

/* The big one on the dress-up screen can act too */
const doll = {
  get who() { return character; }, x: 0, y: 0, wide: 1, tall: 1, tilt: 0, flip: 0, get height() { return SIZES[character].tall; },
  draw() { $("doll").querySelector("svg > g")?.setAttribute("transform", `translate(${MIDDLE + this.x / .205},${GROUND + this.y / .41}) rotate(${this.tilt}) rotate(${this.flip} 0 ${-this.height / .41}) scale(${this.wide},${this.tall}) translate(${-MIDDLE},${-GROUND})`); },
};
const elementOf = actor => actor.node || $(actor === doll ? "doll" : actor.el);
const playing = new Map();                               // who is in the middle of a move

/* Everything goes back the way it was */
function stopActing(actor) {
  const scene = playing.get(actor);
  if (!scene) return;
  playing.delete(actor);
  scene.live = false;
  for (const undo of scene.undo) undo();
  if (!elementOf(actor).querySelector(".layer-face")) return;       // already gone
  Object.assign(actor, scene.home, { wide: 1, tall: 1, flip: 0 });
  actor.draw();
  tipHead(elementOf(actor), actor.who, 0);
  relax(actor);
}

/* Standing around: their own face, and their own little loop */
function relax(actor) {
  if (actor.rest) return actor.rest();                   // a card on the pick screen (cameos.js)
  const p = PERSONALITIES[actor.who], el = elementOf(actor);
  if (actor === friend && friend.stuck) { friend.mood("worried"); friend.pleading(); return; }
  const face = el.querySelector(".layer-face");
  if (face) face.innerHTML = faceLayer(actor.who, lookNow(actor.who), p.rest.face);
  el.querySelector(".layer-glasses")?.removeAttribute("transform");
  const act = el.querySelector(".act");
  if (act) { act.setAttribute("class", "act rest-" + p.rest.loop); act.style.setProperty("--rest", mix(2.6, 1.1, p.energy).toFixed(2) + "s"); }
}

const FLIPPED = { L: "R", R: "L" };
function cue(actor, more = {}) {
  stopActing(actor);
  const who = actor.who, p = PERSONALITIES[who], mine = run, speed = mix(1.12, .88, p.energy);
  const scene = { live: true, undo: [], home: { x: actor.x, y: actor.y, tilt: actor.tilt } }, el = elementOf(actor);
  playing.set(actor, scene);
  if (actor !== doll && !more.stuck) el.querySelector(".act")?.setAttribute("class", "act still");
  return {
    a: actor, who, big: mix(.75, 1.25, p.expressiveness), home: scene.home, undo: scene.undo, toward: 1, toOther: 1, inScene: actor !== doll, ...more, scene,
    part: name => el.querySelector(name === "ears" ? ".ears" : ".layer-" + name),
    /* Like animate() in game.js, but it also stops when this move is interrupted */
    go(seconds, draw) {
      const begin = performance.now();
      return new Promise(done => {
        (function frame() {
          if (!scene.live || mine !== run) return;
          const t = Math.min(1, (performance.now() - begin) / (seconds * speed * 1000));
          draw(t);
          actor.draw();
          if (t < 1) requestAnimationFrame(frame); else done();
        })();
      });
    },
    hold(seconds) { return this.go(seconds, () => {}); },
    face(name) {
      if (!scene.live || mine !== run) return;
      if (actor.turned) name = name.replace(/[LR]$/, side => FLIPPED[side]);          // he is drawn facing the other way
      const face = el.querySelector(".layer-face");
      if (face) face.innerHTML = faceLayer(who, lookNow(who), name);
      if (name in EXPRESSIONS && hidesEyes(who, lookNow(who))) el.querySelector(".layer-glasses").setAttribute("transform", "translate(0,34)");       // a look over the top of the glasses
      else el.querySelector(".layer-glasses")?.removeAttribute("transform");
    },
    effect(art) { if (actor === doll) return document.createElementNS("http://www.w3.org/2000/svg", "g"); const g = addEffect(art); scene.undo.push(() => g.remove()); return g; },
  };
}

/* One move from start to finish */
async function perform(actor, move, more) {
  const me = cue(actor, more);
  await move(me);
  if (me.scene.live) stopActing(actor);
}

async function performTogether(first, second, move, stuck) {
  const toRight = Math.sign(second.x - first.x) || 1;
  const me = cue(first, { toOther: toRight, stuck: stuck && first === friend }), you = cue(second, { toOther: -toRight, stuck: stuck && second === friend });
  await move(me, you);
  if (me.scene.live) stopActing(first);
  if (you.scene.live) stopActing(second);
}

/* ---------- While waiting ---------- */

let idleTimer = 0, waitingSince = 0, lastSpecial = -1e6;

function stopIdling() {
  clearTimeout(idleTimer);
  for (const actor of [...playing.keys()]) stopActing(actor);
}

function startIdling(actor = blob) {
  stopIdling();
  waitingSince = performance.now();
  relax(actor);
  const mine = run, next = () => {
    const [calm, lively] = PACING.gap;
    idleTimer = setTimeout(async () => {
      if (mine !== run) return;
      await idleTurn(actor);
      if (mine === run) next();
    }, mix(calm, lively, PERSONALITIES[actor.who].energy) * (650 + Math.random() * 700));
  };
  next();
}

function idleTurn(actor) {
  const now = performance.now(), withFriend = actor === blob && friend.here;
  if (actor === blob && crew.length && Math.random() < .55) return crewTurn();         // ranchplay.js
  if (withFriend && Math.random() < PACING.together) return togetherTurn();
  if (withFriend && Math.random() < .3) {                // the friend has a turn
    const p = PERSONALITIES[friend.who], some = Object.fromEntries(Object.entries(p.idle).filter(([name]) => !friend.stuck || JUST_LOOKS.has(name)));
    if (Object.keys(some).length) return perform(friend, MOVES[chooseMove("friend", some, friend.who)], { stuck: friend.stuck });
  }
  const p = PERSONALITIES[actor.who];
  if (actor.floor < 0) return perform(actor, MOVES[chooseMove("sitting", Object.fromEntries(Object.entries(p.idle).filter(([name]) => JUST_LOOKS.has(name))), actor.who) || "smile"]);      // sitting down (ranchplay.js)
  if (now - lastSpecial > PACING.specialRest * 1000 && Math.random() < PACING.special) {
    lastSpecial = now;
    return perform(actor, SPECIALS[p.special]);
  }
  return perform(actor, MOVES[chooseMove("idle-" + actor.who, p.idle, actor.who)]);
}

/* Something the two of them do. Special pairs have their own. */
function togetherTurn() {
  const deck = { ...TOGETHER }, starts = {};
  for (const { who, near, play, chance } of PAIRS) for (const [me, you] of [[blob, friend], [friend, blob]]) if (me.who === who && near.includes(you.who)) { deck[play] = chance; starts[play] = me; }
  const play = chooseMove("together", deck), first = starts[play] || (friend.stuck ? blob : pick([blob, friend]));
  return performTogether(first, first === blob ? friend : blob, DUETS[play], friend.stuck);
}

/* ---------- After an answer ---------- */

/* Every wrong-answer move joins the list in reactions.js. How likely each one is comes from the personality. */
for (const [name, move] of Object.entries(WRONG_MOVES)) REACTIONS.push({ name, chance: 0, after: "nothing", fits: () => true, play: prop => perform(blob, move, { prop }) });

const celebrateRight = () => perform(blob, RIGHT_MOVES[chooseMove("right-" + character, PERSONALITIES[character].right)]);

/* ---------- Getting around ---------- */

/* How far along they are at each moment of the walk */
const PACES = {
  even:  t => t,
  pause: t => t < .45 ? t / .45 * .5 : t < .6 ? .5 : .5 + (t - .6) / .4 * .5,       // forgets where he was going for a second
  burst: t => t < .55 ? .3 * t / .55 : .3 + .7 * (t - .55) / .45,                    // careful little hops, and then a dash
  stops: t => { const s = t * 2, n = Math.min(1, Math.floor(s)); return (n + smooth(s - n)) / 2; },
};
/* What they do as they arrive */
const FINISHES = {
  still: null,
  lean: (a, t) => { a.tilt = -10 * arc(t); },
  pose: (a, t) => { a.tall = 1 + .08 * arc(t); a.wide = 1 + .05 * arc(t); },
  look: (a, t) => { a.tilt = 7 * arc(t); },
};
