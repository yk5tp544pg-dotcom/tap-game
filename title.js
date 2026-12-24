/* ============================================================
   THE TITLE SCREEN. "The Legwee'ers" in bouncy letters, with the
   main characters up front and the extras singing backup behind them.
   Phones only allow sound after a tap, so the first tap on Play
   starts the show. Tap the arrow to skip ahead at any time.
   ============================================================ */

/* Each letter is a line to trace: how wide it is, and its path. The bottom of a letter is at 0. */
const LETTERS = {
  T: [52, "M0,-78 H52 M26,-78 V0"],
  h: [36, "M0,-80 V0 M0,-26 Q3,-48 19,-48 Q36,-48 36,-28 V0"],
  e: [40, "M1,-25 H40 Q40,-48 21,-48 Q0,-48 0,-24 Q0,0 22,0 Q34,0 39,-9"],
  L: [42, "M0,-78 V0 H42"],
  g: [38, "M38,-46 V10 Q38,28 18,28 Q6,28 1,21 M38,-24 Q38,-48 19,-48 Q0,-48 0,-24 Q0,0 19,0 Q38,0 38,-24"],
  w: [54, "M0,-47 L13,-2 L27,-36 L41,-2 L54,-47"],
  r: [26, "M0,-48 V0 M0,-24 Q4,-47 26,-46"],
  s: [34, "M33,-41 Q28,-49 17,-48 Q2,-47 3,-35 Q4,-27 18,-25 Q35,-22 34,-11 Q32,1 16,0 Q4,0 0,-9"],
  "'": [4, "M4,-82 L0,-64"],
};
const LETTER_COLORS = [CORAL, BUTTER, TEAL, ORANGE, BLUE, MINT];

/* Lay out one word, with room between the letters */
function lettering(word, x, y, size) {
  let art = "", color = word.length;
  for (const letter of word) {
    const [width, path] = LETTERS[letter];
    art += `<g transform="translate(${x},${y}) scale(${size})"><g class="letter">${line(path, INK, 31)}${line(path, LETTER_COLORS[color++ % LETTER_COLORS.length], 16)}</g></g>`;
    x += (width + 31) * size;
  }
  return art;
}
$("title").innerHTML = `<svg viewBox="-22 -92 686 236" role="img" aria-label="The Legwee'ers">${lettering("The", 232, -10, .8)}${lettering("Legwee'ers", 4, 102, 1)}</svg>`;

/* ---------- The band ---------- */

const BAND = EVERYONE;
$("band").innerHTML = groupedCast(who => `<div class="singer">${characterPicture(who)}</div>`);
$("play").innerHTML = SYMBOLS.play;

const BEAT = 60 / 128, SONG_BEATS = 64;                // 64 beats at 128 a minute is 30 seconds
let showing = false, showBegan = 0;

/* The stars that fly when the two enemies crash into each other */
$("band").querySelectorAll(".singer")[BAND.indexOf(FEUD[0])].insertAdjacentHTML("beforeend", `<svg class="bonk" viewBox="-100 -60 200 120" aria-hidden="true">${badgeStar(-62, 0, 24, BUTTER, 7)}${badgeStar(62, 4, 26, CORAL, 7)}${badgeStar(-30, -36, 17, CORAL, 6)}${badgeStar(34, -34, 18, BUTTER, 6)}</svg>`);

function startShow() {
  showing = true;
  $("play").innerHTML = SYMBOLS.next;
  $("start").classList.add("singing");
  const begin = showBegan = performance.now(), letters = [...$("title").querySelectorAll(".letter")], crowd = [...$("band").querySelectorAll(".singer")];
  const bonk = $("band").querySelector(".bonk");
  const [front, back] = FEUD.map(who => crowd[BAND.indexOf(who)]), measure = () => {        // where the front one stands, seen from the back one
    apart = { x: (front.offsetLeft - back.offsetLeft) / back.offsetWidth * 100, y: (front.offsetTop - back.offsetTop) / back.offsetHeight * 100 };
  };
  let lastBeat = -1, bonked = -1;
  Sound.startTheme();
  (function frame() {
    if (!showing) return;
    const beat = (performance.now() - begin) / 1000 / BEAT, bar = Math.floor(beat / 4);
    if (beat > SONG_BEATS + 2) return openPicker();    // the song is over: on to the game
    letters.forEach((el, i) => el.setAttribute("transform", `translate(0,${-13 * Math.max(0, Math.sin(beat * Math.PI - i * .5))})`));
    crowd.forEach((el, i) => { el.style.transform = danceMove(beat, bar, i); });
    const hit = crash(beat);
    bonk.style.opacity = hit < 0 ? 0 : 1 - hit ** 3;
    bonk.style.transform = starBurst(beat, hit);
    if (hit >= 0 && bar !== bonked) { bonked = bar; Sound.play("bop"); }
    if (Math.floor(beat) !== lastBeat) {               // new faces on every beat
      lastBeat = Math.floor(beat);
      measure();                                       // the phone may have been turned
      const dancing = bar >= 8 && bar < 12;
      crowd.forEach((el, i) => { el.querySelector(".layer-face").innerHTML = faceLayer(BAND[i], looks[BAND[i]], feudFace(BAND[i], lastBeat) || rivalFace(BAND[i], lastBeat) || (dancing || (lastBeat + i) % 2 ? "happy" : "surprised")); });
    }
    requestAnimationFrame(frame);
  })();
}

/* The two rivals have to sing side by side. They lean away from each other, and every four beats
   one of them bumps the other. They take turns. */
const bumping = (who, beat) => RIVALS[Math.floor(beat / 4) % 2] === who;
function rivalMove(who, beat, hop) {
  const toward = who === RIVALS[0] ? 1 : -1, moment = beat % 4;
  if (moment < 2) return [-7 * toward, -4 * hop, -9 * toward];                                             // leaning away
  if (bumping(who, beat)) { const push = Math.sin((moment - 2) * Math.PI / 2); return [toward * (30 * push - 7), -6 * push, toward * (22 * push - 9)]; }
  const shove = Math.max(0, Math.sin((moment - 2.5) * Math.PI / 1.5));
  return [-toward * (7 + 20 * shove), -14 * shove, -toward * (9 + 20 * shove)];                            // bumped!
}
function rivalFace(who, beat) {
  if (!rivalOf(who) || beat >= 62) return null;
  return beat % 4 < 2 ? "smirk" : bumping(who, beat) ? "happy" : "surprised";
}

/* The other two can't stand each other at all. They stand one below the other, or side by side when the phone is sideways. Of every four bars, the last two are theirs:
   first the one in back jumps on the front one's head, then the front one pops up and sends him flying.
   Even at the big finish, when everyone else is happy, they are still mad. */
let apart = { x: 0, y: 88 };
const feuding = beat => beat < 62 && Math.floor(beat / 4) % 4 >= 2, stomping = beat => Math.floor(beat / 4) % 4 === 2;
const arch = t => t > 0 && t < 1 ? Math.sin(t * Math.PI) : 0;            // up and back down, as t goes from 0 to 1
function crash(beat) {                                                   // 0 to 1 while the stars fly, or -1
  const t = beat % 4 - (stomping(beat) ? 2 : 1.3);
  return feuding(beat) && t >= 0 && t < 1 ? t : -1;
}
/* The stars grow as they fly. They ride on the front one, so this undoes his squash. */
const starBurst = (beat, hit) => { const size = .7 + .7 * Math.max(0, hit); return stomping(beat) ? `translateY(-12%) scale(${size * .7},${size * 1.7})` : `scale(${size})`; };
function feudMove(who, beat) {                                           // sideways, up and down, turn, size, squash
  const t = beat % 4, front = who === FEUD[0];
  if (stomping(beat)) {
    const flat = t < 2 ? 0 : t < 3 ? .42 : .42 * (1 - smooth(t - 3));    // how squashed the front one is
    return front ? [0, 0, t > 2.9 ? 5 * Math.sin(t * 40) : 0, 1, 1 - flat] : (() => {
      const there = smooth(Math.max(0, Math.min(1, t < 3 ? (t - .7) / 1.3 : 4 - t)));                  // over to the front one's head, and home again
      return [apart.x * there, (apart.y - 88) * there - 70 * arch((t - .7) / 1.3) + 80 * flat, -14 * arch((t - .7) / 1.3), 1, t < .7 ? 1 - .2 * t / .7 : 1];
    })();
  }
  if (front) return [-apart.x * .6 * arch((t - 1) / 1), -42 * arch((t - 1) / 1), 0, 1, t < 1 ? 1 - .28 * t : 1 + .12 * arch((t - 1) / 1)];
  return [0, -85 * arch((t - 1.3) / 1.9), t > 1.3 && t < 3.2 ? -360 * (t - 1.3) / 1.9 : 0, 1];
}
function feudFace(who, beat) {
  if (!FEUD.includes(who)) return null;
  if (beat >= 62) return "mad";
  if (!feuding(beat)) return who === FEUD[0] ? "mad" : null;             // glaring while the back one bumps his other rival
  const t = beat % 4, winner = FEUD[stomping(beat) ? 1 : 0];
  return t < (stomping(beat) ? 2 : 1) ? "mad" : who === winner ? "happy" : "surprised";
}

/* Where each singer is at this moment of the song */
function danceMove(beat, bar, i) {
  const hop = Math.abs(Math.sin(beat * Math.PI)), sway = Math.sin(beat * Math.PI / 2);
  const at = (x, y, turn, size = 1, squash = 1) => `translate(${x.toFixed(1)}%,${y.toFixed(1)}%) rotate(${turn.toFixed(1)}deg) scale(${(size * (2 - squash)).toFixed(3)},${(size * squash).toFixed(3)})`;
  if (beat >= 62 && FEUD.includes(BAND[i])) return at(3 * Math.sin(beat * 30), 0, 0);                      // shaking with rage
  if (beat >= 62) return at(0, -22 * Math.max(0, Math.sin((beat - 62) * Math.PI / 2)), 0, 1.08);             // ta-da!
  if (feuding(beat) && FEUD.includes(BAND[i])) return at(...feudMove(BAND[i], beat));
  if (feuding(beat) && rivalOf(BAND[i])) return at(5 * sway, -6 * hop, sway * 9);                          // their break
  if (rivalOf(BAND[i])) return at(...rivalMove(BAND[i], beat, hop));
  if (i >= MAIN_CAST.length) return at(5 * sway, -6 * hop, sway * 9);                                      // the backup singers sway together
  if (bar >= 4 && bar < 8) return i === bar - 4 ? at(0, -15 * hop, sway * 10, 1.1) : at(0, -4 * hop, sway * 5, .94);   // each main character gets a turn
  if (bar === 11) return at(0, -12 * Math.sin((beat % 4) * Math.PI / 4), 360 * smooth(Math.min(1, (beat % 4) / 3)));     // spin!
  if (bar >= 8 && bar < 12) return at(12 * Math.sin(beat * Math.PI / 2 + i * Math.PI), -7 * hop, 13 * Math.sin(beat * Math.PI));
  if (bar >= 12) return at(0, -14 * Math.max(0, Math.sin(beat * Math.PI / 2 - i * .8)), sway * 6);            // the wave
  return at(0, -8 * hop, sway * 7);
}

function endShow() {
  if (!showing) return;
  showing = false;
  Sound.stopTheme();
}

onTap($("play"), async () => {
  if (showing) {
    if (performance.now() - showBegan < 600) return;   // an accidental double tap
    Sound.play("tap");
    return openPicker();
  }
  await Sound.unlock();
  if (!$("start").hidden && !showing) startShow();
});

/* Tap anyone in the band to hear them */
[...$("band").querySelectorAll(".singer")].forEach((el, i) => onTap(el, async () => {
  await Sound.unlock();
  await Sound.voicesReady();                         // the very first tap has to wait a moment
  if (!$("start").hidden) sayAnything(BAND[i]);
}));

/* If the phone is put away mid-song, start fresh next time */
document.addEventListener("visibilitychange", () => {
  if (!document.hidden || !showing) return;
  endShow();
  $("play").innerHTML = SYMBOLS.play;
  $("start").classList.remove("singing");
});
