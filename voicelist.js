/* ============================================================
   WHO HAS WHICH RECORDINGS, AND WHEN THEY USE THEM.
   Everybody has a list of their own. The lists don't have to match:
   some have more recordings than others, and nobody ever borrows one.

   To add a recording:
     1. Put the file in the "voices" folder, named for the character and
        the word, like voices/stubble-googa.mp3.
     2. Add the word to that character's list, with when to use it:
          puzzle   meets the puzzle. They always say one of these, some kind of "what the heck?"
                   (unless they have a rule of their own in voices.js)
          look     something odd, later on
          oops     a wrong answer, or something didn't work
          effort   pushing, pulling, or lifting
          eat      eating a treat. They always say this
          win      finished the whole round
          help     stuck, and calling to be rescued
     If a character has nothing for a moment, they stay quiet.

   voices.js decides how often. sw.js uses this list too, so everything
   on it also works without internet.
   ============================================================ */

/* For everybody who has no recordings of their own yet */
const FIRST_FOUR = { heck: "puzzle look oops", huh: "puzzle look oops", uhoh: "look oops help", yum: "eat" };

const VOICES = {
  shaggy:     { heck: "puzzle look", huh: "puzzle look", googa: "puzzle look", grunt: "effort", yum: "eat", alright: "win", castle: "win", dodedo: "win" },
  stubble:    { heck: "puzzle look", huh: "puzzle look", googa: "puzzle look", ohno: "look oops", grunt: "effort", yum: "eat", yeah: "win" },
  mustache:   { ...FIRST_FOUR, grunt: "effort oops" },
  goatee:     { ...FIRST_FOUR, grunt: "effort oops" },
  sunglasses: { heck: "puzzle look", huh: "puzzle look", what: "puzzle look", yum: "eat", alright: "win", woohoo: "win", yay: "win", castle: "win" },
  chihuahua:  FIRST_FOUR,
  curly:      FIRST_FOUR,
  catglasses: FIRST_FOUR,
  beard:      FIRST_FOUR,
  golfer:     FIRST_FOUR,
  wavy:       FIRST_FOUR,
  redhead:    FIRST_FOUR,
  jolly:      FIRST_FOUR,
  specs:      FIRST_FOUR,
  aussie:     FIRST_FOUR,
};

/* The face that goes with each word, and for how many seconds. "startle" is a little jump first. */
const WORD_FACES = {
  heck:    { face: "puzzled", tapped: "happy", seconds: 1.6 },
  huh:     { face: "puzzled", seconds: 1.3 },
  googa:   { face: "puzzled", tapped: "happy", seconds: 1.6, startle: true },
  what:    { face: "puzzled", tapped: "happy", seconds: 1.3 },
  ohno:    { face: "kind", seconds: 1.4, startle: true },
  uhoh:    { face: "kind", seconds: 1.3 },
  grunt:   { face: "whyMe", tapped: "happy", seconds: 1.6 },
  yum:     { face: "chewing", seconds: 1.8 },
  alright: { face: "happy", seconds: 1.7 },
  yeah:    { face: "happy", seconds: 1.4 },
  woohoo:  { face: "happy", seconds: 1.5 },
  yay:     { face: "happy", seconds: 1.5 },
  castle:  { face: "happy", seconds: 3 },
  dodedo:  { face: "happy", seconds: 3 },
};

const voiceFile = (who, word) => `voices/${who}-${word}.mp3`;
