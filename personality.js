/* ============================================================
   PERSONALITIES. What makes each character feel like someone.
   This file is only settings. The moves themselves are in acting.js.
   Nothing here changes a puzzle: it is all for show.

   The six traits go from 0 (hardly any) to 1 (loads):
     energy          how often they do something, and how quickly
     confidence      more proud poses and knowing nods
     curiosity       more looking around and studying things
     patience        a low number means foot-tapping when a puzzle takes a while
     expressiveness  how big every movement is
     silliness       more goofy moves

   rest   the face and the little loop while waiting (the loops are in style.css), and "hello", the face when they are picked
   wonder  the first look at something in the way: their face, and how far the head tilts (below 0 is back)
   walk   how they get around:
            stride  how far each hop goes        up     how high
            lean    how much they rock           beat   seconds for each hop
            wild    how uneven the hops are      pace   "even", "pause", "burst", or "stops"
            finish  "still", "lean", "pose", or "look"
   idle   things to do while waiting. A bigger number happens more often
   wrong  what they do after a wrong answer, mixed in with the silly endings in game.js and reactions.js
   right  what they do after a right answer
   special  their own little routine. It is rare on purpose
   dances   the songs they like best (treats.js)

   To add a character: copy a block, change the name, and pick moves from the lists in acting.js.
   ============================================================ */

const PERSONALITIES = {
  /* The delightful one: warm, cheerful, easily amused */
  curly: {
    energy: .65, confidence: .6, curiosity: .5, patience: .9, expressiveness: .6, silliness: .4,
    rest: { face: "friendly", loop: "sway", hello: "friendly" },
    wonder: { face: "kind", tilt: 7 },
    walk: { stride: 40, up: 20, lean: 6, beat: .27, pace: "even", finish: "still" },
    idle: { swayAlong: 4, smile: 4, raiseBrows: 3, content: 2, lookAround: 1 },
    wrong: { kindSmile: 6, silly: 2, chicken: 1 },
    right: { shoulderWiggle: 3, twirl: 3, nod: 1 },
    special: "shoulderWiggle", dances: ["waltz", "smooth"],
  },
  /* The absent-minded thinker: always working something out */
  beard: {
    energy: .3, confidence: .5, curiosity: 1, patience: .8, expressiveness: .4, silliness: .3,
    rest: { face: "smirk", loop: "steady", hello: "thinking" },
    wonder: { face: "thinking", tilt: -10 },
    walk: { stride: 40, up: 11, lean: 6, beat: .31, pace: "pause", finish: "look" },
    idle: { think: 5, study: 3, lookAround: 3, slowBlink: 1, smirk: 1 },
    wrong: { carefulStudy: 6, silly: 2, phone: 2 },
    right: { deepNod: 5, content: 1 },
    special: "howDoesThisWork", dances: ["smooth", "waltz"],
  },
  /* The charming handyman: one look and he is ready to fix it */
  golfer: {
    energy: .8, confidence: .9, curiosity: .7, patience: .7, expressiveness: .7, silliness: .4,
    rest: { face: "smirk", loop: "bob", hello: "wink" },
    wonder: { face: "eyebrow", tilt: 7 },
    walk: { stride: 46, up: 18, lean: 8, beat: .27, pace: "even", finish: "pose" },
    idle: { wink: 4, smirk: 3, getReady: 4, study: 2, nod: 1 },
    wrong: { lookItOver: 6, silly: 2 },
    right: { proudNod: 5, wink: 2 },
    special: "fixIt", dances: ["gallop", "funky"],
  },
  /* The sweet-faced schemer: everything is a performance */
  catglasses: {
    energy: .65, confidence: .9, curiosity: .4, patience: .5, expressiveness: 1, silliness: .5,
    rest: { face: "smirk", loop: "sway", hello: "sideR" },
    wonder: { face: "sideR", tilt: -9 },
    walk: { stride: 52, up: 23, lean: 13, beat: .36, pace: "stops", finish: "pose" },
    idle: { smile: 3, sideEye: 4, smirk: 3, pose: 2, raiseBrows: 1 },
    wrong: { bigDrama: 6, silly: 2 },
    right: { takeABow: 5, pose: 2 },
    special: "innocent", dances: ["waltz", "climb"],
  },
  /* The tinkerer: every object is a fascinating machine */
  specs: {
    energy: .5, confidence: .5, curiosity: 1, patience: .9, expressiveness: .5, silliness: .3,
    rest: { face: "smirk", loop: "steady", hello: "wide" },
    wonder: { face: "down", tilt: 10 },
    walk: { stride: 42, up: 13, lean: 5, beat: .28, pace: "pause", finish: "look" },
    idle: { fixGlasses: 5, study: 4, bigIdea: 3, think: 2 },
    wrong: { everyAngle: 7, silly: 2 },
    right: { excitedNod: 5, fixGlasses: 1 },
    special: "prototype", dances: ["climb", "smooth"],
  },
  /* Effortlessly cool: nothing is a big deal */
  wavy: {
    energy: .3, confidence: .9, curiosity: .4, patience: 1, expressiveness: .4, silliness: .4,
    rest: { face: "smug", loop: "swagger", hello: "wink" },
    wonder: { face: "smug", tilt: 6 },
    walk: { stride: 48, up: 9, lean: 14, beat: .34, pace: "even", finish: "lean" },
    idle: { headBob: 5, slowBlink: 4, smirk: 3, nod: 1 },
    wrong: { noBigDeal: 7, silly: 2 },
    right: { coolNod: 5, wink: 1 },
    special: "slowNodAndWink", dances: ["smooth", "funky"],
  },
  /* The lovable goofball: there is always music playing in his head */
  stubble: {
    energy: .95, confidence: .6, curiosity: .5, patience: .4, expressiveness: 1, silliness: 1,
    rest: { face: "smirk", loop: "bob", hello: "happy" },
    wonder: { face: "puzzled", tilt: 12 },
    walk: { stride: 34, up: 25, lean: 16, beat: .235, wild: .3, pace: "even", finish: "still" },
    idle: { airGuitar: 5, headBob: 4, goofyGrin: 4, littleDance: 2 },
    wrong: { playIt: 6, silly: 4, chicken: 2 },
    right: { danceBreak: 6, airGuitar: 2 },
    special: "carriedAway", dances: ["funky", "gallop"],
  },
  /* The fiery perfectionist: high standards, big smile */
  redhead: {
    energy: .9, confidence: .7, curiosity: .7, patience: .1, expressiveness: 1, silliness: .3,
    rest: { face: "smirk", loop: "fidget", hello: "friendly" },
    wonder: { face: "eyebrow", tilt: -7 },
    walk: { stride: 30, up: 15, lean: 6, beat: .185, pace: "even", finish: "still" },
    idle: { footTap: 5, lookAround: 3, eyebrow: 3, raiseBrows: 2, sigh: 1 },
    wrong: { sendItBack: 7, silly: 2 },
    right: { joyBurst: 5, twirl: 2 },
    special: "notGoodEnough", dances: ["gallop", "climb"],
  },
  /* The self-appointed boss: everything is going according to his plan */
  goatee: {
    energy: .7, confidence: 1, curiosity: .3, patience: .3, expressiveness: .7, silliness: .5,
    rest: { face: "smirk", loop: "steady", hello: "proud" },
    wonder: { face: "proud", tilt: -6 },
    walk: { stride: 50, up: 4, lean: 3, beat: .29, pace: "stops", finish: "pose" },
    idle: { bossNod: 5, smirk: 3, checkTheTime: 4, proud: 2 },
    wrong: { qualifications: 6, silly: 2, phone: 3 },
    right: { myIdea: 6 },
    special: "presentation", dances: ["smooth", "waltz"],
  },
  /* The know-it-all: he knew that. He knew that too */
  jolly: {
    energy: .65, confidence: 1, curiosity: .5, patience: .4, expressiveness: .9, silliness: .7,
    rest: { face: "smirk", loop: "bob", hello: "content" },
    wonder: { face: "smug", tilt: -7 },
    walk: { stride: 46, up: 20, lean: 9, beat: .29, pace: "stops", finish: "lean" },
    idle: { knowingNod: 5, raiseBrows: 4, proud: 3, goofyGrin: 2 },
    wrong: { knewIt: 7, silly: 2 },
    right: { toldYou: 6, proudNod: 1 },
    special: "nobodySawThat", dances: ["gallop", "climb"],
  },
  /* The skeptic: one eyebrow says it all */
  sunglasses: {
    energy: .5, confidence: .8, curiosity: .5, patience: .6, expressiveness: .5, silliness: .3,
    rest: { face: "smug", loop: "steady", hello: "eyebrow" },
    wonder: { face: "eyebrow", tilt: 6 },
    walk: { stride: 42, up: 13, lean: 4, beat: .27, pace: "even", finish: "look" },
    idle: { eyebrow: 5, slowBlink: 3, sideEye: 4, smirk: 3, eyeRoll: 1 },
    wrong: { disbelief: 6, really: 3, silly: 2 },
    right: { satisfied: 6 },
    special: "longStare", dances: ["smooth", "funky"],
  },
  /* The competitive cool one: he takes winning very seriously */
  mustache: {
    energy: .7, confidence: 1, curiosity: .4, patience: .3, expressiveness: .7, silliness: .5,
    rest: { face: "smirk", loop: "swagger", hello: "proud" },
    wonder: { face: "sideR", tilt: -6 },
    walk: { stride: 50, up: 15, lean: 14, beat: .3, pace: "even", finish: "pose" },
    idle: { pose: 4, smirk: 4, glanceAtChoices: 3, footTap: 1, headBob: 1 },
    wrong: { excuseMe: 6, silly: 2, phone: 1 },
    right: { ofCourse: 6 },
    special: "champion", dances: ["funky", "climb"],
  },
  /* The adventurer: small, fast, and up to something */
  shaggy: {
    energy: 1, confidence: .7, curiosity: .9, patience: .1, expressiveness: 1, silliness: 1,
    rest: { face: "smirk", loop: "bounce", hello: "sneaky" },
    wonder: { face: "puzzled", tilt: 12 },
    walk: { stride: 34, up: 24, lean: 13, beat: .21, wild: .8, pace: "even", finish: "still" },
    idle: { impatientHops: 5, lookAround: 4, sneakyGrin: 5, goofyGrin: 2 },
    wrong: { crackUp: 4, balanceIt: 4, silly: 5, chicken: 2 },
    right: { bigJumps: 7 },
    special: "upToSomething", dances: ["gallop", "funky"],
  },
  /* The nervous one: what was that?! */
  aussie: {
    energy: .8, confidence: .05, curiosity: .6, patience: .6, expressiveness: .9, silliness: .3,
    rest: { face: "smirk", loop: "tremble", hello: "peekL" },
    wonder: { face: "peekR", tilt: 7 },
    walk: { stride: 22, up: 8, lean: 4, beat: .15, wild: .3, pace: "burst", finish: "look" },
    idle: { dartingEyes: 5, earTwitch: 4, doubleTake: 3, startle: 1 },
    wrong: { jumpBack: 7, silly: 1 },
    right: { phew: 6 },
    special: "hide", dances: ["waltz", "smooth"],
  },
  /* The tiny ruler: very important, very busy */
  chihuahua: {
    energy: .65, confidence: 1, curiosity: .3, patience: .2, expressiveness: .7, silliness: .2,
    rest: { face: "smirk", loop: "steady", hello: "content" },
    wonder: { face: "stareR", tilt: -6 },
    walk: { stride: 24, up: 9, lean: 3, beat: .16, pace: "even", finish: "pose" },
    idle: { earTwitch: 4, sideEye: 4, judge: 4, noseUp: 3 },
    wrong: { unimpressed: 7, silly: 2 },
    right: { quickWag: 6 },
    special: "veryBusy", dances: ["climb", "waltz"],
  },
};

/* ---------- Two together ----------
   Anyone can do these with anyone. A bigger number happens more often.
   (A friend who is stuck only does the ones that are just looks.) */
const TOGETHER = { lookAtEachOther: 3, browAtFriend: 3, awkwardSilence: 2, sayHello: 3, silentlyJudging: 3, copycats: 3, whatWasThat: 2 };

/* Some pairs have their own. "who" does it, whenever they are with "near". */
const PAIRS = [
  { who: "aussie",    near: ["goatee"],                 play: "hideBehind", chance: 9 },
  { who: "chihuahua", near: ["mustache"],               play: "adore",      chance: 9 },
  { who: "chihuahua", near: ["curly", "beard"],         play: "happyToSee", chance: 6 },
  { who: "chihuahua", near: ["sunglasses"],             play: "mildInterest", chance: 5 },
  { who: "chihuahua", near: ["shaggy"],                 play: "happyToSee", chance: 4 },
  { who: "chihuahua", near: ["shaggy"],                 play: "oneMoreMinute", chance: 4 },
  { who: "chihuahua", near: ["golfer", "wavy", "stubble", "redhead", "catglasses", "specs", "goatee", "jolly", "aussie"], play: "notImpressed", chance: 5 },
  { who: "jolly",     near: ["shaggy"],                 play: "cheerOn",    chance: 9 },
];

/* ---------- How often ---------- */
const PACING = {
  gap: [6.5, 2.8],         // seconds between moves, for the calmest and for the liveliest
  special: .16,            // the chance that a turn is their special routine...
  specialRest: 35,         // ...but never again within this many seconds
  together: .5,            // the chance of doing something with a friend who is there
  favorite: .6,            // the chance of a favorite dance
};
