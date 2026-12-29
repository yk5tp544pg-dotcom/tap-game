/* ============================================================
   TEAMWORK. In a few of the rescues, somebody else
   can be called over too, as one more choice. If it goes well (helpers.js),
   they do part of the work, and then all three celebrate and share the treat.

   TEAMWORK says which rescues those are, and what the helper does there.
   A rescue that isn't in this list is just for two.
     "prop" is the object that the helper brought.
   To take one away, delete its block. The rescue still works without it.
   ============================================================ */

/* Where the helper waits, next to the friend */
const TEAM_X = 262;

const helperMoves = (seconds, step) => animate(seconds, t => { step(t); helper.draw(); });
/* Both hands up in the air, or down again. "up" goes from 0 to 1 */
function handsUp(actor, up) {
  let g = $(actor.el).querySelector(".lifting");
  if (!g) { g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "lifting"); $(actor.el).querySelector(".act > g").append(g); }
  const y = mix(390, 150, up);
  g.innerHTML = up > .02 ? hand(actor.who, "mitt", 372, y, 14, 1.25) + otherHand(actor.who, "mitt", 372, y, 14, 1.25) : "";
}

const TEAMWORK = {
  /* Stomp, stomp, STOMP! Every jump pops the friend up a little higher */
  async mud(prop) {
    const splat = high => { Sound.play("squelch"); burst(helper.x - 24, 0, 8 + high / 4, ["#7a4a2a", "#a87a50"], { fast: 60 + high, fall: 320, seconds: .7, size: 5 }); };
    const stomp = (high, seconds) => helperMoves(seconds, t => { const up = arc(t); helper.y = -high * up; helper.wide = 1.12 - .2 * up; helper.tall = .88 + .22 * up; });
    const jumping = async () => {
      await Promise.all([helper.hopTo(286), wait(1.45)]);                                      // until the rope is on
      helper.mood("happy");
      for (const high of [22, 34, 52]) { await stomp(high, .5); splat(high); }
      Object.assign(helper, { y: 0, wide: 1, tall: 1 }); await helper.squish(.4); helper.mood("giggle"); await helper.hopTo(TEAM_X + 10);
    };
    await Promise.all([SOLVE.mud(prop), jumping()]);
  },

  /* The helper works the key, and then everybody lifts */
  async cage(prop) {
    const lock = OBSTACLE_X + 32, side = OBSTACLE_X + 112;
    prop.move({ x: side - 30, y: -58, size: .5, turn: 0 }, .6, 40);
    await helper.hopTo(side);
    helper.face("sideL");
    await Promise.all([prop.move({ x: lock, y: -26, size: .45, turn: 35 }, .4, 10), helperMoves(.4, t => { helper.tilt = -9 * smooth(t); })]);
    Sound.play("unlock");
    await Promise.all([prop.move({ turn: 125 }, .3), helperMoves(.3, t => { helper.tilt = -9 + 9 * smooth(t); })]);
    prop.vanish();
    await animate(.4, t => front$("lock").setAttribute("transform", `translate(0,${t * 40}) scale(${1 - t})`));
    const home = blob.x; await Promise.all([blob.hopTo(OBSTACLE_X - 106), wait(.2)]);
    /* A little... a little more... and UP! */
    const bars = up => front$("bars").setAttribute("transform", `translate(0,${-119 * (1 - .06) * up}) scale(1,${1 - .94 * up})`), team = [blob, helper];
    let was = 0;
    for (const [to, seconds] of [[.16, .5], [.32, .5], [1, .55]]) {
      Sound.play(to < 1 ? "creak" : "whee");
      for (const who of team) who.face(to < 1 ? "sleepy" : "happy");
      await animate(seconds, t => {
        const up = to < 1 ? mix(was, to, arc(t * .62)) : mix(was, 1, smooth(t)); bars(up);
        for (const who of team) { who.tall = 1 + (to < 1 ? .05 * Math.sin(t * 40) * arc(t) : .14 * arc(t)); handsUp(who, .6 + .4 * up); who.draw(); }
      });
      was = to < 1 ? mix(was, to, arc(.62)) : 1;
    }
    bars(1); Sound.play("clunk"); stepOut();
    friend.mood("happy"); friend.y = 0;
    animate(.3, t => { for (const who of team) { handsUp(who, 1 - smooth(t)); who.tall = 1; who.draw(); } });
    blob.hopTo(home);
    await friend.hopTo(OBSTACLE_X - 30, true);
    await helper.hopTo(TEAM_X);
    await hooray();
  },

  /* First a snack for the couch, and then somebody has to jump on it */
  async couch(prop) {
    const push = s => { for (const it of [part$("back"), front$("couch")]) it.setAttribute("transform", `scale(${1 + s},${1 - s})`); }, arm = { x: OBSTACLE_X + 66, y: -60 };
    front$("wish").setAttribute("visibility", "hidden");
    await prop.move({ x: OBSTACLE_X - 8, y: -78, size: .7 }, .6, 40);
    await prop.move({ y: -22, size: .12 }, .3); prop.el.remove(); Sound.play("munch");
    await animate(.8, t => push(.06 * Math.sin(t * Math.PI * 6)));
    helper.face("sneaky"); Sound.play("whee"); const from = helper.x;
    await helperMoves(.55, t => { helper.x = mix(from, arm.x, smooth(t)); helper.y = mix(0, arm.y, smooth(t)) - 46 * arc(t); });
    for (const [i, high] of [30, 42, 58].entries()) {                                          // boing, boing, BOING
      Sound.play("boing"); helper.mood("happy");
      await animate(.5, t => {
        const up = arc(t), s = .16 * Math.sin(t * Math.PI * 3) * (1 - t); push(s);
        helper.y = arm.y * (1 - s) - high * up; helper.tall = .9 + .18 * up; helper.wide = 1.1 - .16 * up; helper.draw();
        friend.y = -16 - (8 + 5 * i) * up; friend.draw();
      });
    }
    front$("hungry").setAttribute("visibility", "hidden"); front$("full").setAttribute("visibility", "visible");
    Sound.play("burp"); burst(OBSTACLE_X, -50, 12, [SLIME, CHALK], { fast: 100, fall: -50, seconds: 1, size: 8 });
    stepOut(); friend.mood("happy");
    animate(.6, t => { const s = .16 * Math.sin(t * Math.PI * 3) * (1 - t); for (const name of ["back", "couch"]) part$(name).setAttribute("transform", `scale(${1 + s},${1 - s})`); });
    const off = helperMoves(.8, t => { helper.x = mix(arm.x, 300, smooth(t)); helper.y = mix(arm.y, 0, smooth(t)) - 50 * arc(t); helper.tilt = -8 * arc(t); }).then(() => { Object.assign(helper, { y: 0, tilt: 0, wide: 1, tall: 1 }); return helper.squish(); });
    await bringFriend({ x: OBSTACLE_X - 40, y: 0 }, .8, 16, 110);
    Sound.play("boing");
    await Promise.all([friend.squish(), off]);
    await helper.hopTo(TEAM_X);
    await hooray();
  },

  /* Somebody has to stand underneath, and it is the helper */
  async vine(prop) {
    const up = friend.y, full = Math.max(helper.height, 100 + helper.hatRoom), low = -(up + 4) / full;
    prop.move({ x: OBSTACLE_X - 36, y: -110, size: .9 }, .6).then(() => prop.move({ y: -40, turn: 12 }, .3)).then(() => { Sound.play("thud"); $("obstacle").append(prop.el); });
    await Promise.all([wait(1), helper.hopTo(OBSTACLE_X + 74)]);
    helper.face("upL"); await wait(.2);
    const from = helper.x;
    await helperMoves(.45, t => { helper.x = mix(from, OBSTACLE_X, smooth(t)); helper.tall = mix(1, low, smooth(Math.min(1, t * 1.6))); helper.wide = 1 + .12 * smooth(t); });       // ducks down, and under
    friend.mood("happy");
    const lift = y => { friend.y = y; friend.draw(); helper.tall = -(y + 4) / full; helper.wide = 1 + .12 * Math.max(0, (1 - helper.tall) / (1 - low)); helper.draw(); };
    for (const more of [5, 9]) { Sound.play("creak"); await animate(.45, t => lift(up - more * arc(t))); }                                    // heave... ho...
    Sound.play("pop"); front$("loop").remove();
    animate(.8, t => part$("vine").setAttribute("transform", `translate(0,${-420 * t * t}) rotate(${5 * Math.sin(t * 9)})`));
    await animate(.9, t => { friend.tilt = 9 * Math.sin(t * 22) * (1 - t * .5); helper.tilt = -4 * Math.sin(t * 22); lift(up - 7 * smooth(Math.min(1, t * 3))); });                  // whoa... whoa... got it!
    helper.tilt = 0; const high = friend.y;
    for (let step = 0; step < 4; step++) {               // down, down, down, down
      Sound.play("bop");
      if (step === 1) helperMoves(.5, t => { helper.tall = mix(low, 1, smooth(t)) + .12 * arc(t); helper.wide = 1; helper.x = mix(OBSTACLE_X, TEAM_X + 8, smooth(t)); });
      await animate(.32, t => { const s = (step + smooth(t)) / 4; friend.x = OBSTACLE_X - 50 * s; friend.y = high * (1 - s); friend.tilt = (step % 2 ? 7 : -7) * arc(t); friend.draw(); });
    }
    await hooray();
  },
};
