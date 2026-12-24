/* ============================================================
   THE TITLE SCREEN. "The Legwee'ers" in bouncy letters, with the
   two stars up front, two more behind them, and the extras singing backup.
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
/* The four main colors, one for each letter in order. The same color is never next to itself. */
const LETTER_COLORS = { g: BRAND.grapefruit, s: BRAND.shortbread, p: BRAND.pistachio, o: BRAND.ocean };
const TITLE_COLORS = { "The": "gso", "Legwee'ers": "opgsopgosp" };

/* Lay out one word, with room between the letters */
function lettering(word, x, y, size) {
  let art = "", i = 0;
  for (const letter of word) {
    const [width, path] = LETTERS[letter];
    art += `<g transform="translate(${x},${y}) scale(${size})"><g class="letter">${line(path, SLATE, 31)}${line(path, LETTER_COLORS[TITLE_COLORS[word][i++]], 16)}</g></g>`;
    x += (width + 31) * size;
  }
  return art;
}
$("title").innerHTML = `<svg viewBox="-22 -92 686 236" role="img" aria-label="The Legwee'ers">${lettering("The", 232, -10, .8)}${lettering("Legwee'ers", 4, 102, 1)}</svg>`;

/* ---------- The shore behind them: a low sun, two rows of waves, and the sand ----------
   It is paler than everything in front of it on purpose. */
const waveLine = (y, wide, high) => { let d = `M-1200,${y}`; for (let x = -1200; x < 1200; x += wide * 2) d += ` q${wide / 2},${-high} ${wide},0 t${wide},0`; return d + " V1400 H-1200Z"; };
$("start").insertAdjacentHTML("afterbegin", `<svg id="shore" viewBox="-600 0 1200 460" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${
  circle(0, 0, 190, "#F8DDB4") + shape("M-1200,0 H1200 V1400 H-1200Z", "#CFE1DF") + shape(waveLine(62, 60, 16), "#BBD5D8") + shape(waveLine(132, 80, 20), WHITE) + shape(waveLine(146, 80, 20), "#F3E2B8")}</svg>`);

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
    if (Math.floor(beat) !== lastBeat) measure();      // the phone may have been turned
    const poses = skitPoses(beat, crowd);              // skits.js
    crowd.forEach((el, i) => { el.style.transform = danceMove(beat, bar, i, poses[BAND[i]]); dressSet(el, BAND[i], poses[BAND[i]]); });
    const hit = crash(beat);
    bonk.style.opacity = hit < 0 ? 0 : 1 - hit ** 3;
    bonk.style.transform = starBurst(beat, hit);
    if (hit >= 0 && bar !== bonked) { bonked = bar; Sound.play("bop"); }
    if (Math.floor(beat) !== lastBeat) {               // singing faces, on every beat
      lastBeat = Math.floor(beat);
      crowd.forEach((el, i) => { if (!poses[BAND[i]]?.face) showFace(el, BAND[i], feudFace(BAND[i], lastBeat) || (bar === 11 || (lastBeat + i) % 2 ? "happy" : "friendly")); });
    }
    requestAnimationFrame(frame);
  })();
}

/* These two can't stand each other at all. They stand one below the other, or side by side when the phone is sideways. They have one fight, near the start of the song:
   first the one in back jumps on the front one's head, then the front one pops up and sends him flying. After that they sing like everyone else. */
let apart = { x: 0, y: 88 };
const FIGHT = 8;                                                         // the beat it starts on. It lasts 8 beats
const feuding = beat => beat >= FIGHT && beat < FIGHT + 8, stomping = beat => beat >= FIGHT && beat < FIGHT + 4;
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
      return [apart.x * there, (apart.y - SIZES[FEUD[0]].tall / 100 * STANDARD_TALL / 5.48) * there - 70 * arch((t - .7) / 1.3) + 80 * flat, -14 * arch((t - .7) / 1.3), 1, t < .7 ? 1 - .2 * t / .7 : 1];
    })();
  }
  if (front) return [-apart.x * .6 * arch((t - 1) / 1), -42 * arch((t - 1) / 1), 0, 1, t < 1 ? 1 - .28 * t : 1 + .12 * arch((t - 1) / 1)];
  return [0, -85 * arch((t - 1.3) / 1.9), t > 1.3 && t < 3.2 ? -360 * (t - 1.3) / 1.9 : 0, 1];
}
function feudFace(who, beat) {
  if (!FEUD.includes(who)) return null;
  if (!feuding(beat)) return who === FEUD[0] && beat < FIGHT ? "mad" : null;       // glaring until then
  const t = beat % 4, winner = FEUD[stomping(beat) ? 1 : 0];
  return t < (stomping(beat) ? 2 : 1) ? "mad" : who === winner ? "happy" : "puzzled";
}

/* Where each singer is at this moment of the song: sideways, up and down, turn, size, squash.
   Anyone in a skit follows their pose instead, and slides back into the dance at the end of it. */
function danceMove(beat, bar, i, pose) {
  let [x, y, turn, size = 1, squash = 1] = danceStep(beat, bar, i), wide = 1;
  if (pose) {
    const d = 1 - pose.on;
    x = x * d + pose.x; y = y * d + pose.y; turn = turn * d + pose.turn; size = mix(size, pose.size, pose.on); squash = mix(squash, pose.squash, pose.on); wide = pose.flip;
  }
  return `translate(${x.toFixed(1)}%,${y.toFixed(1)}%) rotate(${turn.toFixed(1)}deg) scale(${(size * (2 - squash) * wide).toFixed(3)},${(size * squash).toFixed(3)})`;
}
function danceStep(beat, bar, i) {
  const hop = Math.abs(Math.sin(beat * Math.PI)), sway = Math.sin(beat * Math.PI / 2);
  if (beat >= 62) return [0, -22 * Math.max(0, Math.sin((beat - 62) * Math.PI / 2)), 0, 1.08];             // ta-da!
  if (feuding(beat) && FEUD.includes(BAND[i])) return feudMove(BAND[i], beat);
  const lively = .55 + .75 * PERSONALITIES[BAND[i]].energy;                                                   // the calm ones hardly bounce
  if (i >= MAIN_CAST.length) return [5 * sway, -6 * hop * lively, sway * 9 * lively];                                      // the backup singers sway together
  if (bar < 2) return i === Math.floor(beat / 2) ? [0, -15 * hop, sway * 10, 1.1] : [0, -4 * hop, sway * 5, .94];        // each main character gets a turn
  if (bar < 11) return [0, -4 * hop * lively, sway * 5 * lively];                                              // quietly now: the others have the stage (skits.js)
  if (bar === 11) return [0, -12 * Math.sin((beat % 4) * Math.PI / 4), 360 * smooth(Math.min(1, (beat % 4) / 3))];     // spin!
  return [0, -14 * Math.max(0, Math.sin(beat * Math.PI / 2 - i * .8)), sway * 6];                              // the wave
}

function endShow() {
  if (!showing) return;
  showing = false;
  Sound.stopTheme();
  clearSet();                                          // skits.js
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
