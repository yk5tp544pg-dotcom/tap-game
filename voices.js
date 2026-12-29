/* ============================================================
   THE VOICES. Decides who says something, and when.
   The recordings themselves are listed in voicelist.js.
   ============================================================ */

/* Never more than this many in one round, counting everybody: words, grunts, "mmmm", and taps */
const MOST_IN_A_ROUND = 2;

/* How many a round is hoping for. One of these is picked at the start of each round, so some rounds are quieter. */
const HOPED_FOR = [0, 1, 1, 2, 2, 2];

/* How often each moment gets a voice, if there is still room. 1 is always, .5 is half the time. */
const HOW_OFTEN = { look: .45, oops: .35, effort: .6, eat: .5, win: .6, help: .3 };

for (const who in VOICES) for (const word in VOICES[who]) Sound.record(`${who}-${word}`, voiceFile(who, word));

const wordsFor = (who, moment) => Object.keys(VOICES[who] || {}).filter(word => VOICES[who][word].split(" ").includes(moment));

/* ---------- Keeping count ---------- */

let inRound = false, saidThisRound = 0, hoping = 0, quietAt = 0;
const lastSaid = {};                                     // each character's last word

function startRound() { inRound = true; saidThisRound = 0; hoping = pick(HOPED_FOR); }
function endRound() { inRound = false; }
const someoneIsTalking = () => performance.now() < quietAt;

/* Every word for a moment comes up equally often, like dealing from a pack of cards (helpers.js). Never the same one twice in a row if there is another. */
const pickWord = (who, moment, words) => dealFrom(`say-${who}-${moment}`, words, { fits: word => words.length < 2 || word !== lastSaid[who] });

/* Returns how long it takes in seconds, or 0 if nothing came out */
function playWord(who, word, delay) {
  const seconds = Sound.talk(who, `${who}-${word}`, 1, delay);
  if (!seconds) return 0;
  if (inRound) saidThisRound++;
  lastSaid[who] = word;
  quietAt = performance.now() + (delay + seconds) * 1000;
  return seconds;
}

/* ---------- Something happened, so somebody might say something ----------
   "moment" is one of the words in voicelist.js. "like" is the word that suits it best, for those who have it.
   Returns { word, seconds } when they do, and null when they stay quiet. */
function voice(who, moment, { delay = 0, like } = {}) {
  if (!inRound || saidThisRound >= Math.min(hoping, MOST_IN_A_ROUND) || someoneIsTalking()) return null;
  const words = wordsFor(who, moment);
  if (!words.length || Math.random() >= HOW_OFTEN[moment]) return null;
  const word = words.includes(like) && like !== lastSaid[who] ? like : pickWord(who, moment, words), seconds = playWord(who, word, delay);
  return seconds ? { word, seconds } : null;
}

/* Tapping a character makes any of their sounds, except the ones for finishing a round.
   In a round, taps count too. Once there have been enough, a tap is just a soft pop. */
function sayAnything(who, delay = 0) {
  const words = Object.keys(VOICES[who]).filter(word => VOICES[who][word] !== "win"), word = pickWord(who, "tap", words);
  if (inRound && (saidThisRound >= MOST_IN_A_ROUND || someoneIsTalking())) Sound.play("bop");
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
