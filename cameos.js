/* ============================================================
   CAMEOS. On the screen where you pick a character, everyone
   mostly stands still, and now and then one of them does
   something that is just like them. It is only ever one
   character at a time, or two who are in it together.

   They are made of the same moves as the rest of the game
   (acting.js), with the hands and flowers from skits.js.
   Each gets "me", like in acting.js, plus two more things here:
     me.tip(degrees)      tilts just the head
     me.show(front, back) draws something in front of them, and behind them
   To add one, write it here and put its name in CAMEOS.
   ============================================================ */

const CALM = { first: 1.8, least: 3.2, most: 6 };        // seconds of quiet: before the first one, and between them

/* Who does what. More than one? They take turns. */
const CAMEOS = {
  shaggy:     ["boogie", "excited"],
  chihuahua:  ["judging", "tailWag"],
  sunglasses: ["hairFlip", "sassyGlance"],
  mustache:   ["shimmy", "bigPose"],
  curly:      ["wave", "littleDance"],
  beard:      ["bow"],
  golfer:     ["fingerGuns", "shimmy"],
  wavy:       ["coolPose", "slowNod"],
  catglasses: ["myHeart", "hairToss", "tutTut"],
  specs:      ["fixSpecs"],
  jolly:      ["notImpressedByHim"],
  goatee:     ["chairWiggle", "shoulderBounce"],
  aussie:     ["duck", "lookAbout"],
};
/* For two. The two enemies catch each other looking, and the sweethearts blow a kiss. */
const CAMEOS_FOR_TWO = [["specs", "jolly", "caughtLooking"], ["specs", "jolly", "caughtLooking"], ["stubble", "redhead", "blowKiss"], ["redhead", "stubble", "blowKiss"]];

const mitt = (me, kind, x, y, turn = 0, size = 1) => hand(me.who, kind, x, y, turn, size);
const SMALL_HOP = 4;                                     // so nobody bumps their head on the top of the card

const CAMEO_MOVES = {
  /* ---------- borrowed from the rest of the game ---------- */
  boogie: MOVES.littleDance, judging: MOVES.judge, slowNod: SPECIALS.slowNodAndWink, lookAbout: MOVES.dartingEyes,
  async excited(me) { me.face("friendly"); await hops(me, 2, SMALL_HOP, .22); me.face("happy"); await hops(me, 3, SMALL_HOP * 1.6, .22); me.face("sneaky"); await me.hold(.5); },
  async littleDance(me) { me.face("happy"); await me.go(1.7, t => { me.a.tilt = 7 * wave(t, 2) * easeOff(t); me.a.x = 3 * wave(t, 2) * easeOff(t); me.a.tall = 1 - .05 * bumps(t, 8); }); },

  /* ---------- from the title song ---------- */
  async shimmy(me) { me.face("content"); await me.go(1.4, t => { me.a.x = 3 * wave(t, 4) * easeOff(t); me.a.tilt = 5 * wave(t, 2) * easeOff(t); }); me.face("smug"); await lean(me, -5, .25); await me.hold(.6); },
  async fingerGuns(me) {
    me.face("smug"); await me.hold(.2);
    await me.go(1.5, t => { const out = easeOff(t), kick = 10 * Math.max(0, wave(t, 2)) * out; me.a.tilt = -5 * out; if (t > .45 && !me.winked) { me.winked = true; me.face("wink"); } me.show(mitt(me, "point", 322, 380 - kick, -kick, 1.1 * out) + mitt(me, "point", 232, 404 - kick, -kick, 1.1 * out)); });
    me.show(""); me.face("smug"); await me.hold(.3);
  },
  async myHeart(me) {                                    // she has never been so insulted
    me.face("aghastR"); await me.hold(.3); me.face("whyMe");
    await me.go(2, t => { const on = easeOff(t); me.a.tilt = -7 * on; me.tip(-7 * on); me.show(mitt(me, "mitt", 196, 374, 30, 1.1 * on) + otherHand(me.who, "mitt", 186, 390, 40, 1.1 * on)); });
    me.show(""); me.face("eyebrow"); await me.hold(.7);
  },
  async tutTut(me) { me.face("aghastL"); await me.hold(.3); me.face("woe"); await me.go(1.5, t => me.tip(10 * wave(t, 3) * easeOff(t))); me.face("sideR"); await me.hold(.6); },
  async hairToss(me) { me.face("proud"); await me.go(.35, t => me.tip(9 * smooth(t))); await me.go(.3, t => me.tip(mix(9, -13, smooth(t)))); await me.hold(.5); await me.go(.4, t => me.tip(-13 * (1 - smooth(t)))); },
  /* The back of her hand sends it flying */
  async hairFlip(me) {
    me.face("content");
    await me.go(.45, t => { me.tip(8 * smooth(t)); me.show(mitt(me, "mitt", mix(350, 334, t), mix(400, 262, smooth(t)), -20, 1.1 * part01(t, 0, .4))); });
    me.face("smug");
    await me.go(.35, t => { me.tip(mix(8, -13, smooth(t))); me.show(mitt(me, "mitt", mix(334, 418, smooth(t)), mix(262, 236, smooth(t)), mix(-20, 50, t), 1.1)); });
    me.face("sideR");
    await me.go(.6, t => { me.tip(-13 * (1 - smooth(t))); me.show(mitt(me, "mitt", 418, mix(236, 330, t), 50, 1.1 * (1 - part01(t, .1, .7)))); });
    me.show(""); await me.hold(.4);
  },

  /* ---------- only here ---------- */
  async bigPose(me) { me.face("content"); await me.go(.3, t => { me.a.tall = 1 + .03 * smooth(t); me.a.tilt = -4 * smooth(t); }); me.face("eyebrow"); await me.hold(1.1); me.face("wink"); await me.hold(.35); me.face("smug"); await me.go(.3, t => { me.a.tall = 1.03 - .03 * smooth(t); me.a.tilt = -4 * (1 - smooth(t)); }); },
  async sassyGlance(me) { me.face("content"); await me.go(.3, t => me.tip(-6 * smooth(t))); me.face("sideL"); await me.hold(.9); me.face("eyebrow"); await me.go(.3, t => me.tip(mix(-6, 7, smooth(t)))); await me.hold(.7); await me.go(.3, t => me.tip(7 * (1 - smooth(t)))); },
  async wave(me) { me.face("friendly"); await me.go(1.8, t => { const up = easeOff(t); me.tip(5 * up); me.show(mitt(me, "mitt", 410, mix(400, 262, up), 24 * wave(t, 4) * up, 1.15 * up)); }); me.show(""); },
  async bow(me) {
    if (looks[me.who].glasses) return CAMEO_MOVES.fixSpecs(me);
    me.face("kind"); await me.hold(.25); me.face("content");
    await me.go(1.7, t => { const down = easeOff(t); me.a.tilt = 7 * down; me.tip(13 * down); me.a.tall = 1 - .06 * down; me.show(mitt(me, "mitt", 206, 384, 25, 1.05 * down)); });
    me.show(""); me.face("friendly"); await me.hold(.5);
  },
  async coolPose(me) { me.face("smug"); await me.go(1.6, t => { const on = easeOff(t); me.a.tilt = -8 * on; me.tip(5 * on); me.show(mitt(me, "point", 312, 384, 0, 1.1 * on)); }); me.show(""); me.face("friendly"); await nod(me, 1, .6); },
  async fixSpecs(me) {
    me.face("down"); const glasses = me.part("glasses");
    await me.go(1.2, t => { const up = easeOff(t), push = 9 * Math.max(0, wave(t, 2)) * up; me.tip(-3 * up); me.show(mitt(me, "mitt", 338, mix(350, 214, up) - push, -30, .95 * up)); glasses?.setAttribute("transform", `translate(0,${(-push).toFixed(1)})`); });
    glasses?.removeAttribute("transform"); me.show(""); me.face("eyebrow"); await me.hold(.6);
  },
  async notImpressedByHim(me) { me.face("downR"); await me.go(.3, t => me.tip(5 * smooth(t))); await me.hold(1); me.face("stare"); await me.hold(.5); me.face("content"); await me.go(.35, t => me.tip(mix(5, -7, smooth(t)))); await me.hold(.5); await me.go(.3, t => me.tip(-7 * (1 - smooth(t)))); },
  async chairWiggle(me) {                                // back and forth, and the wheel turns too
    me.face("smug"); const rim = me.part("front")?.querySelector(".rim");
    await me.go(1.6, t => { me.a.x = 3.5 * wave(t, 3) * easeOff(t); rim?.setAttribute("transform", `rotate(${(me.a.x * 9).toFixed(1)})`); });
    rim?.removeAttribute("transform"); me.face("friendly"); await me.hold(.4);
  },
  async shoulderBounce(me) { me.face("content"); await me.go(1.6, t => { me.a.tall = 1 - .045 * bumps(t, 5); me.tip(6 * wave(t, 2.5) * easeOff(t)); }); me.face("proud"); await me.hold(.4); },
  async duck(me) {                                       // down... is it safe?
    me.face("peekL"); await me.hold(.35); me.face("peekR"); await me.hold(.3);
    const from = 1, down = .72, sink = (a, b, s) => me.go(s, t => { me.a.tall = mix(a, b, smooth(t)); me.a.wide = 1 + (1 - me.a.tall) * .4; me.a.x = .6 * wave(t, 6); });
    await sink(from, down, .18); await me.hold(.6); me.face("peekL"); await sink(down, .86, .4); await me.hold(.45); me.face("kind"); await sink(.86, 1, .4);
  },
  async tailWag(me) { me.face("friendly"); await me.go(1.5, t => { const up = easeOff(t); me.a.tilt = 2.5 * wave(t, 6) * up; me.show("", move(pupTailArt, 318, mix(480, 418, up), 26 * wave(t, 6), up)); }); me.show(""); me.face("proud"); await me.hold(.4); },
};
/* Like the other dog's, her tail only shows when it has something to say */
const pupTailArt = solid("M-14,14 C-2,-14 14,-44 34,-74 C42,-88 60,-80 54,-64 C42,-32 24,2 12,22Z", PUP_FUR);

const CAMEO_DUETS = {
  /* Each one sneaks a look, and then... oh no. Look away! Look away! */
  async caughtLooking(grump, him) {
    grump.face("glareUp"); await grump.hold(.7);
    him.face("glareDown"); await him.go(.25, t => him.tip(5 * smooth(t))); await him.hold(.7);
    grump.face("eyebrow"); him.face("eyebrow"); await him.hold(.22);
    grump.face("away"); him.face("away");
    await Promise.all([grump.go(.16, t => grump.tip(9 * t)), him.go(.16, t => him.tip(mix(5, -9, t)))]);
    await grump.hold(1); grump.face("glareUp"); await grump.hold(.35); grump.face("away"); await grump.hold(.5);        // one more, just to be sure
    await Promise.all([grump.go(.3, t => grump.tip(9 * (1 - smooth(t)))), him.go(.3, t => him.tip(-9 * (1 - smooth(t))))]);
  },
  /* It floats off one card and lands on the other */
  async blowKiss(me, you) {
    const way = me.toOther, at = x => MIDDLE + way * x;
    atYou(me); await me.hold(.35); atYou(you); await you.hold(.45);
    me.face("kiss"); await me.go(.5, t => me.show(way > 0 ? mitt(me, "mitt", 282, mix(400, 268, smooth(t)), -20, part01(t, 0, .4)) : otherHand(me.who, "mitt", 282, mix(400, 268, smooth(t)), -20, part01(t, 0, .4))));
    me.face("friendly");
    await me.go(.7, t => me.show((way > 0 ? mitt(me, "mitt", 300, 280, 10, 1 - part01(t, .6, 1)) : otherHand(me.who, "mitt", 300, 280, 10, 1 - part01(t, .6, 1))) + move(heartArt, at(mix(70, 330, t)), 230 - 40 * arc(t), 0, .5 + .5 * part01(t, 0, .4))));
    me.show("");
    await you.go(.7, t => you.show(move(heartArt, at(mix(-330, -60, smooth(t))), 210 + 30 * smooth(t), 0, 1 - part01(t, .8, 1))));
    you.show(""); you.face("happy"); await Promise.all([hops(you, 2, SMALL_HOP, .22), me.hold(.5)]); await me.hold(.4);
  },
};

/* ---------- The cards ---------- */

let cards = {}, greeted = null;

/* A card can act, just like the characters in a puzzle */
const cardFor = (who, node) => ({
  who, node, x: 0, y: 0, wide: 1, tall: 1, tilt: 0, flip: 0,
  draw() { node.querySelector("svg > g")?.setAttribute("transform", `translate(${(MIDDLE + this.x / .205).toFixed(1)},${(GROUND + this.y / .205).toFixed(1)}) rotate(${this.tilt.toFixed(2)}) scale(${this.wide.toFixed(3)},${this.tall.toFixed(3)}) translate(${-MIDDLE},${-GROUND})`); },
  rest() {                                               // back to their everyday face
    node.querySelector("svg > g")?.removeAttribute("transform");
    node.querySelector(".layer-glasses")?.removeAttribute("transform");
    node.querySelector(".rim")?.removeAttribute("transform");
    node.querySelector(".layer-face").innerHTML = faceLayer(who, looks[who], greeted === who ? PERSONALITIES[who].rest.hello : "smirk");
  },
});

function cueCard(who, toOther = 1) {
  const card = cards[who], me = cue(card, { inScene: false, toOther }), art = card.node.querySelector("svg > g");
  art.insertAdjacentHTML("afterbegin", '<g class="held"></g>');
  art.insertAdjacentHTML("beforeend", '<g class="held"></g>');
  const back = art.firstElementChild, front = art.lastElementChild;
  me.undo.push(() => { back.remove(); front.remove(); });
  me.tip = degrees => tipHead(card.node, who, degrees);
  me.show = (inFront, behind = "") => { front.innerHTML = inFront; back.innerHTML = behind; };
  return me;
}

const CAMEO_DECK = [...Object.entries(CAMEOS), ...CAMEOS_FOR_TWO];

/* One little moment. The one who was picked is in the running too, but nobody interrupts a huff. */
async function cameo() {
  const [who, next, duet] = deal("cameo", CAMEO_DECK);
  const cast = duet ? [who, next] : [who];
  if (cast.some(name => cards[name].node.classList.contains("huff"))) return;
  if (!duet) {
    const me = cueCard(who);
    await CAMEO_MOVES[deal("cameo-" + who, next)](me);
  } else {
    const way = Math.sign(cards[next].node.offsetLeft - cards[who].node.offsetLeft) || 1;
    await CAMEO_DUETS[duet](cueCard(who, way), cueCard(next, -way));
  }
  for (const name of cast) stopActing(cards[name]);
}

/* Quiet, a cameo, quiet, a cameo... It stops by itself when the screen changes. */
function startCameos(wait = CALM.first) {
  stopIdling();
  const mine = run;
  idleTimer = setTimeout(async () => {
    if (mine !== run || $("pick").hidden) return;
    await cameo();
    if (mine === run) startCameos(mix(CALM.least, CALM.most, Math.random()));
  }, wait * 1000);
}
