/* ============================================================
   THE VOICES. Decides who says something, and when.
   The recordings themselves are listed in voicelist.js.
   ============================================================ */

/* These always get a voice: meeting the puzzle, and "mmmm" for every character who eats a treat */
const ALWAYS = ["puzzle", "eat"];

/* Everything else is an extra: wrong answers, hard work, cheering, and taps.
   There is only an extra if the whole round stays at this many, and those two come first. Make it 2 for less talking. */
const MOST_IN_A_ROUND = 3;

/* How often each extra gets a voice, if there is room. 1 is always, .5 is half the time. */
const HOW_OFTEN = { look: .45, oops: .35, effort: .6, eat: .5, win: .6, help: .3 };

/* Rules for just one character, if they need any. The numbers here are used instead of the ones above.
     most    how many times they can talk in a round, with the "mmmm" and taps counted too
     evenly  every word for a moment comes up equally often, whatever is going on
   The rest are how often each moment gets a voice. Here, about half the rounds start with a word, and the other half end with a cheer. */
const OWN_RULES = {
  sunglasses: { most: 2, evenly: true, puzzle: .5, win: 1 },
};
/* A level can ask for less talking ("voices" in levels.js). Then anybody with a cheer uses it about half the time, instead of a word at the start */
const quietHere = () => inRound && dressedFor?.voices;
const ruleFor = who => quietHere() && wordsFor(who, "win").length ? { ...OWN_RULES[who], most: 2, puzzle: .5, win: 1 } : OWN_RULES[who] || {};

for (const who in VOICES) for (const word in VOICES[who]) Sound.record(`${who}-${word}`, voiceFile(who, word));

const wordsFor = (who, moment) => Object.keys(VOICES[who] || {}).filter(word => VOICES[who][word].split(" ").includes(moment));

/* ---------- Keeping count ---------- */

let inRound = false, saidBy = {}, saidThisRound = 0, stillToCome = 0, quietAt = 0;
const lastSaid = {};                                     // each character's last word

function startRound() { inRound = true; quietAt = 0; saidBy = {}; saidThisRound = stillToCome = 0; }
/* (A long cheer from the last round just stops when somebody has something new to say.) */
/* How many of the ones that always happen are still ahead (game.js). Friends who are there will want a bite too. */
function expectVoices(many) { stillToCome = many; }
const roomForMore = () => saidThisRound + stillToCome + (stillToCome && friend.here ? pals().length : 0) < (quietHere() || MOST_IN_A_ROUND);
function endRound() { inRound = false; }
/* For somebody with a "most" of their own. One is saved for the treat, until they have had it. */
const hasSaidEnough = (who, saved = stillToCome ? 1 : 0) => (saidBy[who] || 0) + saved >= (ruleFor(who).most ?? Infinity);
const someoneIsTalking = () => performance.now() < quietAt;

/* Every word for a moment comes up equally often, like dealing from a pack of cards (helpers.js). Never the same one twice in a row if there is another. */
const pickWord = (who, moment, words) => dealFrom(`say-${who}-${moment}`, words, { fits: word => words.length < 2 || word !== lastSaid[who] });

/* Returns how long it takes in seconds, or 0 if nothing came out */
function playWord(who, word, delay) {
  const seconds = Sound.talk(who, `${who}-${word}`, 1, delay);
  if (!seconds) return 0;
  if (inRound) { saidThisRound++; saidBy[who] = (saidBy[who] || 0) + 1; }
  lastSaid[who] = word;
  quietAt = performance.now() + (delay + seconds) * 1000;
  return seconds;
}

/* ---------- Something happened, so somebody might say something ----------
   "extra" is for things that aren't really treats.
   "moment" is one of the words in voicelist.js. "like" is the word that suits it best, for those who have it.
   Returns { word, seconds } when they do, and null when they stay quiet. */
function voice(who, moment, { delay = 0, like, extra = false } = {}) {
  const always = ALWAYS.includes(moment) && !extra, words = wordsFor(who, moment), rule = ruleFor(who);
  if (!inRound || !words.length) return null;
  if (always) {
    stillToCome = Math.max(0, stillToCome - 1);
    if (hasSaidEnough(who, moment === "eat" ? 0 : undefined) || Math.random() >= (rule[moment] ?? 1)) return null;
    delay = Math.max(delay, (quietAt - performance.now()) / 1000 + .05);       // wait for whoever is talking
  } else if (!roomForMore() || hasSaidEnough(who) || (someoneIsTalking() && moment !== "win") || Math.random() >= (rule[moment] ?? HOW_OFTEN[moment])) return null;
  if (moment === "win") delay = Math.max(delay, (quietAt - performance.now()) / 1000 + .05);      // the cheer comes after the "mmmm"
  const word = !rule.evenly && words.includes(like) && like !== lastSaid[who] ? like : pickWord(who, moment, words), seconds = playWord(who, word, delay);
  return seconds ? { word, seconds: always && delay > .05 ? delay + seconds : seconds } : null;
}

/* Tapping a character goes through all of their sounds. During a round, the ones for finishing are saved for the end.
   In a round, taps count too. Once there have been enough, a tap is just a soft pop. */
function sayAnything(who, delay = 0) {
  const words = Object.keys(VOICES[who]).filter(word => !inRound || VOICES[who][word] !== "win"), word = pickWord(who, inRound ? "tap" : "hello", words);
  if (inRound && (!roomForMore() || hasSaidEnough(who) || someoneIsTalking())) Sound.play("bop");
  else playWord(who, word, delay);
  return word;
}

/* ---------- Moments that come with a face ---------- */

/* Hard work. The grunt goes with the pushing */
function effort(actor) {
  const said = voice(actor.who, "effort");
  if (said) actor.face(WORD_FACES[said.word].face);
}

/* The whole round is done! */
function sayHooray() {
  const said = voice(character, "win");
  if (said) blob.mood("happy");
}
