/* ============================================================
   THE VOICES. Grunts, mehs, and "ehhhh?"s. No real words.
   The phone makes these up on the spot: a buzz, like a throat,
   shaped by filters, like a mouth. (The voice box is in sounds.js.)
   ============================================================ */

/* ---------- Who sounds like what ----------
   pitch   how high the voice is (a deep voice is 110, a small child is 300)
   mouth   1 is a grown-up. Bigger numbers sound smaller and cuter
   gravel  0 is smooth, 1 is very growly
   ruff    starts each sound with a little "rrr", like a dog
   loud    1 is normal. Deep voices need a boost
   hello   the sound when you choose them */
const VOICES = {
  shaggy:     { pitch: 285, mouth: 1.26, gravel: .15, hello: "yeah" },
  sunglasses: { pitch: 225, mouth: 1.12, gravel: .05, hello: "ooh" },
  mustache:   { pitch: 118, mouth: .95,  gravel: .6,  hello: "grunt", loud: 1.7 },
  curly:      { pitch: 250, mouth: 1.18, gravel: 0,   hello: "heh" },
  chihuahua:  { pitch: 330, mouth: 1.4,  gravel: .4,  hello: "huh", ruff: true },
};

/* ---------- The sounds ----------
   Each { ... } is one syllable.
   say     mouth shapes to slide through: ah eh ee oh oo uh er mm (h is a puff of breath)
   pitch   how the voice moves. 1 is normal, 1.5 is higher, .7 is lower
   time    how long, in seconds.  rest = the pause after it
   growl   extra gravel.  shake = a wobbly, nervous voice */
const WORDS = {
  ehh:   [{ say: "h eh eh eh", pitch: "1 .87 .9 1.4 1.6", time: .85, growl: .25 }],                                   // "ehhhh?"
  huh:   [{ say: "h uh uh", pitch: ".95 .9 1.45 1.55", time: .38 }],                                                        // "huh?"
  hmm:   [{ say: "mm mm", pitch: "1.05 .9", time: .32, rest: .05 }, { say: "mm mm", pitch: ".9 1.3 1.45", time: .42 }],   // "hm-hmmm?"
  meh:   [{ say: "mm eh eh uh", pitch: "1.1 1.05 .85 .68", time: .5 }],                                              // "mehhh"
  bleh:  [{ say: "eh ah eh uh", pitch: "1 1.15 .8 .6", time: .55, growl: .4, shake: 1 }],                            // "blehhh"
  uhoh:  [{ say: "h uh uh", pitch: "1.35 1.3", time: .18, rest: .09 }, { say: "oh oh oo", pitch: "1 .85 .75", time: .45 }],
  ooh:   [{ say: "oo oo oo", pitch: ".9 1.45 1.05", time: .65 }],                                                    // "oooOOooh"
  whoa:  [{ say: "oo oh ah oh", pitch: ".8 1.4 1.3 .8", time: .8 }],                                                 // "whooaaa"
  eek:   [{ say: "h ee ee", pitch: "1.3 1.7 1.6", time: .5, shake: 1 }],                                             // "eeeek!"
  grunt: [{ say: "h uh er", pitch: ".85 .75", time: .17, growl: .4, rest: .07 }, { say: "h uh er", pitch: ".85 .75", time: .17, growl: .4, rest: .07 }, { say: "h eh uh er", pitch: ".9 1.15 .7", time: .5, growl: .5 }],   // "huh huh HEHHH"
  aww:   [{ say: "ah ah oh", pitch: "1.15 1.3 .8", time: .75 }],                                                      // "awww"
  nuhuh: [{ say: "mm mm", pitch: "1.15 1.1", time: .18, rest: .08 }, { say: "mm mm", pitch: ".85 .75", time: .3 }],  // "mm-mm" (nope)
  heh:   [0, 1, 2, 3].map(i => ({ say: "h eh eh", pitch: `${1.3 - i * .09} ${1.15 - i * .09}`, time: .11, rest: .05 })),   // "heh heh heh heh"
  oh:    [{ say: "h oh oh", pitch: "1 1.6 1.4", time: .26 }],                                                        // "oh!"
  yeah:  [{ say: "ee eh ah ah", pitch: "1 1.5 1.6 1.1", time: .55 }],                                                // "yeahhh!"
  yum:   [{ say: "mm mm mm", pitch: "1 1.35 .9", time: .7 }],                                                        // "mmmMMmm"
  help:  [{ say: "h eh eh", pitch: "1.2 1.35", time: .2, rest: .07 }, { say: "h eh eh uh", pitch: "1.3 1.6 1.1", time: .55, shake: 1 }],   // "eh-ehhhh!"
};

/* ---------- What they say when they walk up to each thing ---------- */
const SEES = {
  campfire: "whoa",  gap: "whoa",    gate: "hmm",    cave: "eek",       bear: "uhoh",
  snowman: "ooh",    rain: "meh",    dog: "huh",     river: "hmm",      wall: "ehh",
  baby: "aww",       bee: "eek",     leaves: "bleh", pig: "bleh",       rock: "grunt",
  robot: "ooh",      vines: "ehh",   car: "grunt",   elephant: "whoa",  mountain: "ehh",
  tree: "ehh",       mud: "uhoh",    ice: "huh",     cage: "uhoh",
};
const OOPS = ["meh", "nuhuh", "heh", "bleh", "huh"];   // after a silly wrong answer

/* Say a sound. Returns how long it takes. */
function speak(who, word, delay = 0) {
  Sound.talk(VOICES[who], WORDS[word], delay);
  return WORDS[word].reduce((total, s) => total + s.time + (s.rest || 0), 0);
}
