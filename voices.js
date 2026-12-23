/* ============================================================
   THE VOICES. Real recordings, kept in the "voices" folder.
   Each file is named for the character and the sound, like
   voices/mustache-heck.mp3.
   ============================================================ */

/* The six sounds each character can make */
const SOUNDS = ["heck", "huh", "grunt", "uhoh", "yum", "yeah"];

/* ---------- Who has recordings ----------
   own: true      plays this character's own files.
   borrow, speed  no recordings yet, so play someone else's. Speed 1 is the same voice,
                  1.2 is a little higher, .85 is a little lower.
   To give a character a real voice: add six files to the "voices" folder, change the
   line below to { own: true }, and add the character to VOICED in sw.js. */
const VOICES = {
  mustache:   { own: true },
  shaggy:     { borrow: "mustache", speed: 1.22 },
  sunglasses: { borrow: "mustache", speed: 1.3 },
  chihuahua:  { borrow: "mustache", speed: .86 },
  curly:      { borrow: "mustache", speed: 1.26 },
  goatee:     { borrow: "mustache", speed: .93 },
  catglasses: { borrow: "mustache", speed: 1.14 },
};

/* ---------- What they say when they walk up to each thing ----------
   One is picked at random each time. */
const SEES = {
  campfire: ["heck", "uhoh"],  gap: ["huh", "uhoh"],     gate: ["huh"],             cave: ["huh", "uhoh"],     bear: ["heck", "uhoh"],
  snowman: ["huh", "heck"],    rain: ["huh", "uhoh"],    dog: ["huh", "heck"],      river: ["huh", "uhoh"],    wall: ["grunt", "huh"],
  baby: ["huh", "uhoh"],       bee: ["uhoh", "heck"],    leaves: ["huh", "grunt"],  pig: ["heck", "huh"],      rock: ["grunt", "huh"],
  robot: ["heck", "huh"],      vines: ["huh", "grunt"],  car: ["grunt", "huh"],     elephant: ["heck", "huh"], mountain: ["grunt", "huh"],
  tree: ["huh", "heck"],       mud: ["heck", "uhoh"],    ice: ["heck", "huh"],      cage: ["heck", "uhoh"],
  monkey: ["huh", "heck"],     bunny: ["huh", "uhoh"],   mamaduck: ["uhoh", "huh"],  lion: ["heck", "uhoh"],    penguin: ["huh", "heck"],
};
const OOPS = ["uhoh", "huh", "heck", "grunt"];           // after a silly wrong answer

for (const who in VOICES) if (VOICES[who].own) for (const word of SOUNDS) Sound.record(`${who}-${word}`, `voices/${who}-${word}.mp3`);

/* ---------- How often each sound plays ----------
   1 is every time, .5 is half the time, 0 is never. */
const HOW_OFTEN = { heck: .5, huh: .5, grunt: .5, uhoh: .45, yum: .35, yeah: .2 };
let lastWord = null;

/* Maybe say a sound, and never the same one twice in a row. Returns how long it takes, in seconds. */
function speak(who, word, delay = 0) {
  if (word === lastWord || Math.random() >= HOW_OFTEN[word]) return 0;
  lastWord = word;
  const { borrow, speed = 1 } = VOICES[who];
  return Sound.talk(who, `${borrow || who}-${word}`, speed * (.97 + Math.random() * .06), delay);      // never quite the same twice
}
