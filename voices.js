/* ============================================================
   THE VOICES. Grunts, "huhhhhh"s, and "what the heck?!"s that
   are almost words. The phone makes them up on the spot, a little
   different every time. (The voice box is in sounds.js.)
   ============================================================ */

/* ---------- Who sounds like what ----------
   pitch   how high the voice is (85 is a deep rumble, 200 is high)
   mouth   1 is a big grown-up mouth. Bigger numbers sound smaller
   gravel  0 is smooth, 1 is very growly
   ruff    starts sounds with an "rrr", like a talking dog
   hello   the sound when you choose them */
const VOICES = {
  shaggy:     { pitch: 150, mouth: 1.1,  gravel: .3,  hello: "heck" },
  sunglasses: { pitch: 165, mouth: 1.12, gravel: .15, hello: "ooh" },
  mustache:   { pitch: 88,  mouth: .96,  gravel: .65, hello: "grunt" },
  chihuahua:  { pitch: 118, mouth: 1,    gravel: .55, hello: "huh", ruff: true },
  curly:      { pitch: 155, mouth: 1.1,  gravel: .1,  hello: "heh" },
  goatee:     { pitch: 98,  mouth: .98,  gravel: .45, hello: "heh" },
  catglasses: { pitch: 136, mouth: 1.06, gravel: .35, hello: "aww" },
};

/* ---------- The sounds ----------
   Each { ... } is one syllable.
   say     mouth shapes to slide through: ah eh ee oh oo uh er mm
   start   h is a puff of breath, d is a tap of the tongue.  end: k is a hard stop
   pitch   how the voice moves. 1 is normal, 1.5 is higher, .7 is lower
   time    how long, in seconds.  rest = the pause after it
   growl   extra gravel.  shake = a wobbly, nervous voice */
const WORDS = {
  heck:  [{ say: "oo uh uh", pitch: ".95 1.1", time: .17, rest: .02 }, { start: "d", say: "uh", pitch: "1 .95", time: .09, rest: .02 },
          { start: "h", say: "eh eh eh", pitch: "1.3 1.7 1.45", time: .42, end: "k", growl: .15 }],                         // "wuh-duh-HEHK?!"
  whuh:  [{ say: "oo uh uh ah", pitch: ".9 1 1.35 1.6", time: .5, growl: .2 }],                                            // "whuuuh?!"
  huhh:  [{ start: "h", say: "uh uh uh er", pitch: "1.15 1.05 .9 .72", time: 1.15, growl: .2 }],                         // "huhhhhhhh"
  huh:   [{ start: "h", say: "uh uh uh", pitch: ".9 .85 1.3 1.5", time: .5 }],                                             // "huhhh?"
  ehh:   [{ start: "h", say: "eh eh eh uh", pitch: ".95 .88 .92 1.3 1.5", time: .95, growl: .2 }],                         // "ehhhh?"
  grunt: [{ start: "h", say: "uh er", pitch: ".95 .8", time: .16, growl: .3, rest: .06 }, { start: "h", say: "uh er", pitch: ".95 .8", time: .16, growl: .3, rest: .06 },
          { start: "h", say: "er uh eh uh", pitch: ".85 1.05 1.35 1.5", time: .7, growl: .35 }],                          // "uh uh UHHHHH?"
  hmm:   [{ say: "mm mm", pitch: "1.05 .9", time: .32, rest: .05 }, { say: "mm mm", pitch: ".88 1.2 1.35", time: .5 }],
  meh:   [{ say: "mm eh eh uh", pitch: "1.1 1.05 .85 .7", time: .55 }],
  bleh:  [{ say: "eh ah eh uh", pitch: "1.05 1.15 .8 .65", time: .6, growl: .4, shake: 1 }],
  uhoh:  [{ start: "h", say: "uh uh", pitch: "1.3 1.25", time: .19, rest: .09 }, { say: "oh oh oo", pitch: "1 .85 .72", time: .55 }],
  ooh:   [{ say: "oo oo oo", pitch: ".9 1.35 1", time: .7 }],
  whoa:  [{ say: "oo oh ah oh", pitch: ".85 1.3 1.2 .75", time: .85, growl: .1 }],
  yikes: [{ say: "ee ah ah ee", pitch: "1.2 1.65 1.5 1.3", time: .5, end: "k", shake: 1, growl: .2 }],                    // "yyyAIIK!"
  aww:   [{ say: "ah ah oh", pitch: "1.1 1.25 .78", time: .8 }],
  nuhuh: [{ say: "mm mm", pitch: "1.1 1.05", time: .18, rest: .08 }, { say: "mm mm", pitch: ".85 .72", time: .34 }],
  heh:   [0, 1, 2, 3].map(i => ({ start: "h", say: "uh eh uh", pitch: `${1.2 - i * .08} ${1.02 - i * .08}`, time: .13, rest: .05 })),   // "huh huh huh huh"
  oh:    [{ start: "h", say: "oh oh", pitch: ".95 1.4 1.3", time: .3 }],
  yeah:  [{ say: "ee eh ah ah", pitch: ".95 1.35 1.4 .95", time: .65, growl: .2 }],
  yum:   [{ say: "mm mm mm", pitch: "1 1.25 .85", time: .8 }],
  help:  [{ start: "h", say: "eh eh", pitch: "1.15 1.25", time: .22, rest: .07 }, { start: "h", say: "eh eh uh", pitch: "1.2 1.55 1.05", time: .65, shake: 1 }],
};

/* ---------- What they say when they walk up to each thing ----------
   One is picked at random each time. */
const SEES = {
  campfire: ["heck", "whoa"],  gap: ["huhh", "whuh"],      gate: ["huhh", "hmm"],      cave: ["huh", "uhoh"],       bear: ["heck", "yikes"],
  snowman: ["whuh", "huh"],    rain: ["meh", "huhh"],      dog: ["huh", "whuh"],       river: ["huhh", "hmm"],      wall: ["grunt", "ehh"],
  baby: ["aww", "huh"],        bee: ["yikes", "heck"],     leaves: ["huhh", "bleh"],   pig: ["bleh", "heck"],       rock: ["grunt", "huhh"],
  robot: ["heck", "whuh"],     vines: ["ehh", "huhh"],     car: ["grunt", "huh"],      elephant: ["heck", "whuh"],  mountain: ["whoa", "huhh"],
  tree: ["ehh", "heck"],       mud: ["heck", "uhoh"],      ice: ["heck", "whuh"],      cage: ["heck", "whuh"],
};
const OOPS = ["huhh", "meh", "heck", "nuhuh", "heh", "whuh", "bleh"];   // after a silly wrong answer

/* Say a sound. Returns how long it takes. */
function speak(who, word, delay = 0) {
  Sound.talk(VOICES[who], WORDS[word], delay);
  return WORDS[word].reduce((total, s) => total + s.time + (s.rest || 0), 0);
}
