/* ============================================================
   THE VOICES. Real recordings, kept in the "voices" folder.
   Each file is named for the character and the sound, like
   voices/mustache-heck.mp3.
   ============================================================ */

/* The sounds each character can make. The first recordings were made for
   the mustache character. The others are the same recordings, reshaped to sound
   like women, a kid, or a dog. To give someone new sounds, replace their files. */
const SOUNDS = ["heck", "huh", "grunt", "uhoh", "yum"];
const GRUNTERS = ["mustache", "goatee"];                 // only these two grunt. Everyone else says "huh" instead
const canSay = (who, word) => word !== "grunt" || GRUNTERS.includes(who);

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

for (const who in CHARACTERS) for (const word of SOUNDS) if (canSay(who, word)) Sound.record(`${who}-${word}`, `voices/${who}-${word}.mp3`);

/* ---------- "Really?" ----------
   Nobody has this recording yet, so a slow, dry "huh" stands in for it.
   To add one: put voices/shaggy-really.mp3 in the folder (with the character's
   own name), then add that name to this list, and to REALLY in sw.js too. */
const REALLY = [];
for (const who of REALLY) Sound.record(`${who}-really`, `voices/${who}-really.mp3`);
const sayReally = who => REALLY.includes(who) ? Sound.talk(who, `${who}-really`) : Sound.talk(who, `${who}-huh`, .84);

/* ---------- How often each sound plays ----------
   1 is every time, .5 is half the time, 0 is never. */
const HOW_OFTEN = { heck: .5, huh: .5, grunt: .5, uhoh: .45, yum: .35 };
let lastWord = null;

/* Maybe say a sound, and never the same one twice in a row. Returns how long it takes, in seconds. */
function speak(who, word, delay = 0) {
  if (!canSay(who, word)) word = "huh";
  if (word === lastWord || Math.random() >= HOW_OFTEN[word]) return 0;
  lastWord = word;
  return Sound.talk(who, `${who}-${word}`, .97 + Math.random() * .06, delay);      // never quite the same twice
}

/* Tapping a character always makes a sound: any of theirs, but never the same one twice in a row. */
function sayAnything(who, delay = 0) {
  const word = pick(SOUNDS.filter(w => w !== lastWord && canSay(who, w)));
  lastWord = word;
  Sound.talk(who, `${who}-${word}`, .97 + Math.random() * .06, delay);
  return word;
}
