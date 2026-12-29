/* ============================================================
   WRONG-ANSWER REACTIONS that can happen with more than one object.
   The ones that belong to a single object are in gags.js (the sock talks),
   and in SILLY, in game.js (the sock lands on a head). One is picked each
   time, and never the same one twice in a row. Nothing is ever lost.

   Everyone also has some of their own (WRONG_MOVES in acting.js), and
   personality.js says how much each character likes each one.

   To add your own, copy one and change it:
     name    any word
     chance  how likely it is. An object's own silly ending is 3.
     fits    when it makes sense: object = what was picked,
             together = a friend is there too
     play    what happens. "prop" is the object that was picked.
     after   "both" a laugh and a sound, just a "laugh",
             or "nothing", for a straight face
   ============================================================ */

const OWN_CHANCE = 3;

/* Slowly turn to look straight at the player */
async function turnToYou(who, seconds) {
  let turned = false;
  await animate(seconds, t => {
    who.wide = 1 - .24 * arc(t);
    if (t >= .5 && !turned) { turned = true; who.face("stare"); }
    who.draw();
  });
  who.wide = 1;
  who.draw();
}

const REACTIONS = [
  {
    name: "phone", chance: 5, after: "laugh",
    fits: ({ object }) => object === "banana",
    async play(prop) {
      const ear = { x: blob.x + 40, y: -47 };
      Sound.play("ring");
      await prop.move({ ...ear, size: .56, turn: -128 }, .7, 40);
      const chat = (seconds, face) => { if (face === "listen") blob.look(1); else blob.face(face); return animate(seconds, t => { prop.x = ear.x + Math.sin(t * 24); prop.y = ear.y - 3 * Math.abs(Math.sin(t * 9)); blob.tilt = 4 * Math.sin(t * 7); prop.draw(); blob.draw(); }); };
      blob.mood("still");
      Sound.play("phone");
      await chat(.8, "listen");                          // listening...
      voice(character, "oops", { like: "huh" });
      await chat(.9, "chewing");                         // ...talking...
      Sound.play("phone");
      await chat(.8, "listen");
      voice(character, "oops", { like: "heck" });
      await chat(.9, "puzzled");                       // ...what the heck?!
      blob.tilt = 0;
      blob.draw();
    },
  },
  {
    name: "really", chance: 1.5, after: "nothing",
    fits: () => true,
    async play(prop) {
      await prop.move({ x: blob.x + 62, y: -26, size: .55, turn: 0 }, .6, 40);
      Sound.play("thud");
      blob.mood("still");
      blob.look(1);                                      // looks at it...
      await wait(.55);
      await turnToYou(blob, .8);                         // ...then at you
      await wait(.45);
      await Promise.all([wait(Math.max(1.1, voice(character, "oops", { like: "huh" })?.seconds || 0)), animate(.5, t => { blob.wide = blob.tall = 1 + .08 * smooth(t); blob.draw(); })]);
      blob.wide = blob.tall = 1;
      blob.draw();
      blob.face("friendly");                             // just kidding
      await wait(.6);
    },
  },
  {
    name: "judging", chance: 3.5, after: "nothing",
    fits: ({ together }) => together,
    async play(prop) {
      await prop.move({ x: blob.x + 56, y: -26, size: .5, turn: 0 }, .6, 40);
      Sound.play("thud");
      blob.mood("still");
      friend.mood("still");
      blob.look(1);                                      // they look at each other...
      friend.look(-1);
      await wait(.9);
      voice(friend.who, "oops", { like: "huh" });
      await wait(.5);
      await Promise.all([turnToYou(blob, .7), turnToYou(friend, .7)]);      // ...and then at you
      await wait(1);
      friend.mood("worried");
      friend.pleading();
    },
  },
  {
    name: "chicken", chance: 1.2, after: "nothing",
    fits: () => true,
    async play(prop) {                                   // nobody ever talks about this
      await prop.move({ x: blob.x + 58, y: -40, size: .7, turn: 0 }, .6, 40);
      await wait(.25);
      Sound.play("pop");
      burst(prop.x, -40, 12, [WHITE, CREAM], { fast: 90, fall: 0, seconds: .6, size: 9 });
      prop.el.innerHTML = inked(chickenArt(), 3.5);
      Object.assign(prop, { y: 0, size: .85 });
      prop.draw();
      await wait(.4);
      Sound.play("cluck");
      await animate(.5, t => { prop.turn = -9 * arc(t); prop.draw(); });
      const from = prop.x, to = view.left - 60;
      let clucked = false;
      await animate(2, t => {
        prop.x = mix(from, to, t); prop.y = 6 - 5 * Math.abs(Math.sin(t * Math.PI * 8)); prop.turn = 6 * Math.sin(t * Math.PI * 8);
        if (t > .45 && !clucked) { clucked = true; Sound.play("cluck"); }
        prop.draw();
      });
      prop.el.remove();
      await wait(.3);
    },
  },
];

const lastReactions = [];

/* Pick one that fits, but not either of the last two. An object's own silly endings are always in the mix. */
function pickReaction(object) {
  const { wrong } = PERSONALITIES[character], own = object === "boat" ? "sock" : SILLY[object] ? object : "other";       // the boat lands on a head, like the sock
  const fitting = [{ name: own, chance: wrong.silly ?? OWN_CHANCE, after: "both", play: SILLY[own] },
    ...(GAGS[object] || []).map(gag => ({ ...gag, chance: GAG_CHANCE })),
    ...REACTIONS.filter(r => r.fits({ object, together: friend.here })).map(r => ({ ...r, chance: wrong[r.name] ?? r.chance * .5 }))].filter(r => r.chance > 0);
  const fresh = fitting.filter(r => !lastReactions.includes(r.name));
  let spin = Math.random() * fresh.reduce((sum, r) => sum + r.chance, 0);
  const picked = fresh.find(r => (spin -= r.chance) < 0) || fresh[0];
  lastReactions.push(picked.name);
  if (lastReactions.length > 2) lastReactions.shift();
  return picked;
}
