/* ============================================================
   SKITS. The little moments during the title song, one after
   another, so your eyes travel across the stage. Everyone who
   isn't in one keeps dancing quietly.

   To move a skit, change "from" and "to". They are beats of the
   song: 128 a minute, 64 in all. The fight is in title.js (beats 8 to 16),
   and everyone comes back together at beat 45.

   In each skit, t is how many beats it has been going, and each
   character has a pose:
     x, y     sideways and up, in hundredths of their own size
     turn     lean, in degrees        tip   just the head
     size, squash, flip               flip goes to -1 to face left
     face     any face from stares.js
     hands, things, behind            little drawings, in the same units as the characters (224 is the middle, 505 is the floor)
     glasses  how far the glasses slide down, for a look over the top
     z        who is in front
   ============================================================ */

const part01 = (t, from, to) => smooth(Math.max(0, Math.min(1, (t - from) / (to - from))));        // 0 before, 1 after, and smooth in between
const between = (t, from, to, ease = .4) => part01(t, from, from + ease) * (1 - part01(t, to - ease, to));      // 0, then 1, then 0 again

/* ---------- Things to hold ----------
   Nobody has arms, so hands are little mittens in their own skin color. They only show up when they are needed. */
const HANDS = {
  mitt:  color => solid("M-26,18 C-40,-4 -34,-40 -4,-42 C26,-44 40,-16 30,14 C22,38 -10,42 -26,18Z", color) + pen("M-10,-14 C2,-10 10,-2 12,10", INK, 7),
  point: color => solid("M-34,-14 C-32,-34 -14,-36 -8,-30 L-6,-52 C-4,-66 16,-66 16,-52 L16,-26 H64 C80,-26 80,-2 64,-2 H30 C34,26 14,36 -8,34 C-30,32 -38,10 -34,-14Z", color) + pen("M30,-2 H6 M22,14 H4", INK, 7),
  fist:  color => solid("M-32,-10 C-32,-34 -12,-38 10,-36 C34,-34 40,-16 38,4 C36,28 16,36 -6,34 C-26,32 -34,14 -32,-10Z", color) + pen("M20,-20 H36 M20,-4 H38 M18,12 H34", INK, 7),
};
const hand = (who, kind, x, y, turn = 0, size = 1) => size > .02 ? move(HANDS[kind](CHARACTER_LAYERS[who].skin), x, y, turn, size) : "";
const other = (x, y, turn, size) => `<g transform="translate(${2 * MIDDLE - x},${y}) scale(-1,1) rotate(${turn}) scale(${size})">`;        // the hand on the other side
const otherHand = (who, kind, x, y, turn = 0, size = 1) => size > .02 ? other(x, y, turn, size) + HANDS[kind](CHARACTER_LAYERS[who].skin) + "</g>" : "";
const flowerArt = tube("M0,70 C-6,40 4,20 0,0", OLIVE, 8, 9) + solid("M0,46 C14,26 34,26 40,34 C32,50 14,54 0,46Z", OLIVE, { edge: 8 }) +
  [0, 72, 144, 216, 288].map(a => `<g transform="translate(0,-14) rotate(${a})">${solid("M0,-4 C-24,-18 -20,-46 0,-46 C20,-46 24,-18 0,-4Z", WHITE, { edge: 8 })}</g>`).join("") + dot(0, -14, 13, BUTTER, 8);
const heartArt = solid("M0,40 C-70,-4 -46,-52 -20,-48 C-8,-46 0,-34 0,-28 C0,-34 8,-46 20,-48 C46,-52 70,-4 0,40Z", RED);
/* She has no tail in her everyday picture, because she faces us. Here it shows, so it can be tucked. */
const tailArt = solid("M-14,8 C-6,-30 10,-70 44,-86 C62,-92 74,-78 68,-62 C60,-32 34,2 10,20Z", SMOKE, { inside: paint("M20,-50 L52,-34 L90,-60 L60,-110 L20,-90Z", FLUFF) });

/* ---------- The skits ---------- */

const SKITS = [
  /* The fight is the worst thing that has ever happened to anybody, and it is happening to her */
  { from: 8.6, to: 18, play(t, { catglasses: me }) {
    const cheeks = between(t, 1, 5.2, .5), chest = between(t, 5.1, 8.8, .5), no = between(t, 3, 5.2, .3);
    Object.assign(me, { size: 1.16, z: 4, y: -9 * Math.sin(part01(t, .4, 1) * Math.PI) });
    me.tip = 9 * between(t, 1, 3.2, .3) * Math.sin(t * Math.PI) + 12 * no * Math.sin(t * Math.PI * 2) - 9 * chest;
    me.turn = -11 * chest + 5 * no * Math.sin(t * Math.PI * 2);
    me.face = t < 1 ? "sideR" : t < 3.1 ? (Math.sin(t * Math.PI) > 0 ? "aghastR" : "aghastL") : t < 5.1 ? "woe" : t < 7 ? "whyMe" : t < 8 ? "woe" : "eyebrow";       // ...is anyone watching?
    const jaw = 292 - 6 * Math.sin(t * 9) * cheeks;
    me.hands = hand("catglasses", "mitt", mix(60, 128, cheeks) + me.tip, jaw + 60 * (1 - cheeks), -16, cheeks * 1.15) + otherHand("catglasses", "mitt", mix(60, 128, cheeks) - me.tip, jaw + 60 * (1 - cheeks), -16, cheeks * 1.15) +
      hand("catglasses", "mitt", 196, 374, 30, chest * 1.1) + otherHand("catglasses", "mitt", 186, 390, 40, chest * 1.1);
  } },

  /* A quick kiss */
  { from: 18, to: 24, play(t, { stubble: him, redhead: her }, gap) {
    const near = between(t, .9, 4, .8), smack = between(t, 1.9, 3.3, .25), far = gap("stubble", "redhead").x;
    her.flip = 1 - 2 * between(t, .3, 5.4, .5);
    him.x = near * (far - 74) / 2; her.x = -him.x;
    him.turn = 7 * near; her.turn = -7 * near;
    him.tip = 8 * near + 4 * smack; her.tip = 8 * near + 4 * smack;               // she is turned around, so hers goes the other way
    him.y = -7 * Math.abs(Math.sin(t * Math.PI)) * part01(t, 4, 4.5); her.y = him.y;
    him.face = her.face = t < .8 ? "friendly" : t < 1.8 ? "content" : t < 3.3 ? "kiss" : "happy";
    him.size = her.size = 1.14; him.z = 5; her.z = 4;
    const up = part01(t, 2.1, 4.8);
    him.things = move(heartArt, MIDDLE + (far / 2 - him.x) * 5.2, 90 - 130 * up, 8 * Math.sin(t * 5), 1.5 * between(t, 2.1, 5, .5));
  } },

  /* He had it behind his back the whole time */
  { from: 24, to: 31, play(t, { beard: him, curly: her }, gap) {
    const reach = 224 + (-gap("beard", "curly").x) * 2.6, given = t >= 3.9;       // halfway between them. He is turned around, so it is the same number for both
    him.flip = 1 - 2 * between(t, .2, 6.6, .5);
    him.size = her.size = 1.14; him.z = 5; her.z = given ? 6 : 4;
    const out = part01(t, 1, 1.7), shy = between(t, 2.1, 2.8, .3), offer = part01(t, 1.7, 2.1) * (1 - .55 * shy), gone = part01(t, 4.1, 4.7);
    him.turn = 7 * between(t, 1.8, 4.2, .4) - 3 * shy; him.tip = 9 * between(t, 2.7, 4.1, .4) - 7 * shy;       // a small bow, after a wobble
    him.face = t < 1 ? "sideR" : t < 2 ? "smug" : t < 2.8 ? "wide" : t < 4.2 ? "kind" : "friendly";
    const hx = mix(mix(150, 330, out), reach, offer), hy = mix(420, 372, out) - 26 * offer;
    const holding = move((given ? "" : move(flowerArt, 0, -62, 8, 1.4)) + HANDS.mitt(CHARACTER_LAYERS.beard.skin), hx, hy, 0, part01(t, .8, 1.2) * (1 - gone));
    if (out < .55) him.behind = holding; else him.hands = holding;
    const take = part01(t, 3.2, 3.8), hug = part01(t, 4.1, 4.8), away = 1 - part01(t, 6.5, 7);
    her.turn = 6 * between(t, 3, 4.4, .5) + 7 * between(t, 4.8, 7, .5) * Math.sin(t * Math.PI); her.tip = -10 * hug * away;
    her.y = -8 * Math.abs(Math.sin(t * Math.PI)) * between(t, 4.2, 5.6, .3);
    her.face = t < 1.3 ? "sideR" : t < 2 ? "wide" : t < 4 ? "friendly" : t < 5.8 ? "happy" : "friendly";
    her.hands = move((given ? move(flowerArt, 0, -62, 8, 1.4) : "") + HANDS.mitt(CHARACTER_LAYERS.curly.skin), mix(reach + 10, 318, hug), mix(352, 372, hug), 0, take * away);
  } },

  /* Two cool guys. What fight? */
  { from: 31, to: 37.5, play(t, { golfer: one, wavy: two }, gap) {
    const far = gap("wavy", "golfer"), beside = Math.abs(far.y) < 25;               // next to each other when the phone is sideways
    const shimmy = between(t, 1, 3, .25), guns = between(t, 3, 4.6, .3), last = between(t, 4.6, 6.2, .3);
    for (const [who, me] of [["golfer", one], ["wavy", two]]) {
      const facing = who === "golfer" ? -1 : 1;
      me.flip = facing < 0 ? 1 - 2 * between(t, .1, 6.4, .4) : 1;
      me.size = 1.16; me.z = 5;
      me.x = 5 * shimmy * Math.sin(t * Math.PI * 4); me.turn = 6 * shimmy * Math.sin(t * Math.PI * 2) - 10 * guns * facing;
      me.face = t < 1 ? "sideR" : t < 3 ? "content" : t < 3.7 ? "smug" : t < 4.5 ? "wink" : "smug";
      me.tip = beside ? 0 : 11 * last * Math.max(0, Math.sin((t - 4.6) * Math.PI * 1.25));               // a nod
      me.squash = 1 - me.tip * .008;
      const kick = 10 * Math.max(0, Math.sin((t - 3.2) * Math.PI * 2)) * guns;
      me.hands = hand(who, "point", 330, 372 - kick, -kick, 1.15 * guns) + hand(who, "point", 236, 398 - kick, -kick, 1.15 * guns);
      if (beside && last > 0) { me.hands = hand(who, "fist", mix(300, 224 + far.x * 2.6 - 34, between(t, 5, 5.8, .3)), 372, 0, 1.15 * last); me.turn = 5 * facing * last; }
    }
    const bump = t - 5.3;
    if (beside && bump > 0 && bump < .8) two.things = move(badgeStar(0, 0, 40, BUTTER, 9), 224 + far.x * 2.6, 320 - 40 * bump, 40 * bump, 1 - bump);
  } },

  /* Too loud. Under the chair she goes */
  { from: 37, to: 46.2, play(t, { aussie: dog, goatee: boss, stubble: him }, gap) {
    const to = gap("aussie", "goatee").x, run = part01(t, 2.1, 2.9) - part01(t, 7.2, 8), low = part01(t, 1, 1.8) - part01(t, 8, 8.7), under = t > 2.85 && t < 7.25;
    dog.x = to * run + (low > .5 && !run ? 1.3 * Math.sin(t * 40) : 0);
    dog.y = run > 0 && run < 1 ? -5 * Math.abs(Math.sin(t * Math.PI * 5)) : 0;
    dog.squash = 1 - .22 * low; dog.z = 1; dog.size = 1.1 - .1 * run; dog.hidden = under;
    dog.face = t < 1.6 ? (t % .8 < .4 ? "peekL" : "peekR") : t < 8 ? "peekL" : t < 8.6 ? "peekR" : "kind";
    const wag = t < 1 ? 14 * Math.sin(t * 16) : 0;
    dog.behind = move(tailArt, mix(318, 300, low), mix(420, 438, low), mix(wag, 200, low), 1 - .1 * low);        // up and wagging, then down and tucked
    Object.assign(boss, { on: boss.on * .55, size: 1.14, z: 3 });                 // he just keeps on dancing, a little
    boss.face = t < 4.4 ? "smug" : t < 5.4 ? "down" : t < 6.4 ? "proud" : "smug";
    if (under) boss.under = { side: innerWidth > innerHeight ? 1 : -1, out: between(t, 3.6, 4.9, .35) * .75 + between(t, 5.3, 7, .4), face: "peekL" };

    /* He sees her go, looks down at her over his glasses, and out she peeks. "No!" She ducks. She tries again. "No, no!" Oh... he means it. Back under */
    const way = Math.sign(gap("stubble", "goatee").x) || 1, side = way > 0 ? "R" : "L";
    const sees = between(t, 2.5, 8.2, .5), no1 = between(t, 4.1, 5.2, .3), no2 = between(t, 5.7, 7.3, .35), no = no1 + no2, shake = Math.sin((t - 4.1) * Math.PI * 2);
    Object.assign(him, { on: between(t, 2.3, 9, .6), size: 1.1, z: no > 0 ? 6 : 4 });
    him.turn = way * (3 * sees + 9 * no); him.tip = way * (6 * sees + 5 * no) + 2.5 * shake * no; him.x = way * 7 * no;
    him.glasses = 34 * sees;
    him.face = t < 2.5 ? null : t < 3.2 ? "side" + side : no > .3 ? (shake > 0 ? "scold" : "scoldNo") + side : t < 7.3 ? "scold" + side : t < 8.1 ? "sigh" : "friendly";
    const finger = [330, 352 - 8 * shake, 14 + 20 * shake, 1.2 * no];
    him.hands = way > 0 ? hand("stubble", "point", ...finger) : otherHand("stubble", "point", ...finger);
    if (under) {                                          // she looks around, until she notices who is looking at her
      const out = innerWidth > innerHeight ? 1 : -1, atHim = -way === out ? "L" : "R";              // her drawing is turned around on the right side of the chair
      boss.under.face = t < 4.05 ? "peekL" : t < 5.4 ? "sorry" + atHim : t < 5.95 ? "peekL" : "sorry" + atHim;
    }
  } },
];
const SKIT_CAST = SKITS.map(({ play }) => [...play.toString().match(/\{([^}]*)\}/)[1].matchAll(/(\w+):/g)].map(m => m[1]));

/* Everyone who is in a skit right now, and their pose */
function skitPoses(beat, crowd) {
  const poses = {}, at = who => crowd[BAND.indexOf(who)];
  const gap = (from, to) => ({ x: (left(at(to)) - left(at(from))) / at(from).offsetWidth * 100, y: (at(to).offsetTop - at(from).offsetTop) / at(from).offsetHeight * 100 });
  SKITS.forEach(({ from, to, play }, i) => {
    if (beat < from || beat >= to) return;
    const cast = {}, on = between(beat, from, to, .5);
    for (const who of SKIT_CAST[i]) cast[who] = { on, x: 0, y: 0, turn: 0, tip: 0, size: 1, squash: 1, flip: 1, z: 3 };
    play(beat - from, cast, gap);
    for (const who in cast) poses[who] = cast[who];
  });
  return poses;
}
const left = el => el.offsetLeft;

/* ---------- Putting it on the stage ---------- */

const ownGlasses = el => [...el.querySelectorAll(".layer-glasses")].find(glasses => !glasses.closest(".underneath"));
/* Their own face, and not the one of somebody hiding under their chair */
const ownFace = el => [...el.querySelectorAll(".layer-face")].find(face => !face.closest(".underneath"));

function showFace(el, who, face) {
  if (el.dataset.face === face) return;
  el.dataset.face = face;
  ownFace(el).innerHTML = faceLayer(who, looks[who], face);
}

/* Hands, flowers, and hearts go in two see-through pictures: one behind the character and one in front */
const PROP_VIEW = `viewBox="${MIDDLE - 260} -38 520 548" aria-hidden="true"`;
function dressSet(el, who, pose) {
  if (!pose && !el.dataset.busy) return;
  if (!el.dataset.busy) {
    el.insertAdjacentHTML("afterbegin", `<svg class="prop back" ${PROP_VIEW}></svg>`);
    el.insertAdjacentHTML("beforeend", `<svg class="prop" ${PROP_VIEW}></svg>`);
    el.dataset.busy = "yes";
  }
  if (!pose) {                                           // all done: everything goes back the way it was
    for (const svg of el.querySelectorAll(".prop")) svg.remove();
    el.style.zIndex = el.style.opacity = "";
    tipHead(el, who, 0);
    ownGlasses(el).removeAttribute("transform");
    const under = el.querySelector(".underneath");
    if (under) under.innerHTML = "";
    delete el.dataset.busy;
    return;
  }
  const [back, front] = el.querySelectorAll(".prop");
  back.innerHTML = pose.behind || "";
  front.innerHTML = (pose.hands || "") + (pose.things || "");
  el.style.zIndex = pose.z;
  el.style.opacity = pose.hidden ? 0 : "";
  tipHead(el, who, pose.tip);
  if (pose.glasses) ownGlasses(el).setAttribute("transform", `translate(0,${pose.glasses.toFixed(1)})`); else ownGlasses(el).removeAttribute("transform");
  if (pose.face) showFace(el, who, pose.face);
  const under = el.querySelector(".underneath");
  if (under) crouch(under, pose.under);
}

/* She lies flat under the seat, behind the wheels and the frame, and pokes her head out at the front. When the phone is sideways there is more room at the back */
function crouch(under, pose) {
  if (!pose) { if (under.firstChild) under.innerHTML = ""; return; }
  if (!under.firstChild) under.innerHTML = `<clipPath id="floor"><path d="M-500,-200 H900 V${GROUND - 2} H-500Z"/></clipPath><g clip-path="url(#floor)"><g class="dog">${blobArt("aussie", looks.aussie, pose.face)}</g></g>`;
  const dog = under.querySelector(".dog"), face = dog.querySelector(".layer-face");
  dog.setAttribute("transform", `translate(${(MIDDLE - 10 + (pose.side > 0 ? 225 : -205) * pose.out).toFixed(1)},${GROUND + 142}) scale(${-.86 * pose.side},.86) translate(${-MIDDLE},${-GROUND})`);
  if (under.dataset.face !== pose.face) { under.dataset.face = pose.face; face.innerHTML = faceLayer("aussie", looks.aussie, pose.face); }
}

function clearSet() {
  [...$("band").querySelectorAll(".singer")].forEach((el, i) => { dressSet(el, BAND[i]); el.style.transform = ""; });
}
