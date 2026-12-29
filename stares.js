/* ============================================================
   MORE FACES. A set of expressions for every character, all made
   from a few numbers: where the eyes and the mouth are, and what
   each expression does with them. acting.js decides who makes
   which face, and when.
   ============================================================ */

/* To add an expression, copy a line and change it. Every character gets it.
     look    where the eyes point: across (-1 left, 1 right), and up or down (-1 up, 1 down)
     lids    how far each eyelid is closed: 0 is wide open, 1 is shut
     brows   how high each eyebrow is: 0 is resting, 1 is way up
     worry   above 0, the inside ends of the eyebrows go up. Below 0, they go down
     mouth   one of the shapes in mouthsFor */
const EXPRESSIONS = {
  stare:    { look: [0, .2],    lids: [.5, .5],  brows: [0, .4],    mouth: "flat" },
  stareL:   { look: [-1, .2],   lids: [.5, .5],  brows: [0, .4],    mouth: "flat" },
  stareR:   { look: [1, .2],    lids: [.5, .5],  brows: [0, .4],    mouth: "flat" },
  friendly: { look: [0, 0],     lids: [.12, .12], brows: [.4, .4],  mouth: "grin" },
  kind:     { look: [0, .1],    lids: [.2, .2],  brows: [.3, .3],   worry: .5, mouth: "smile" },
  sneaky:   { look: [.9, .1],   lids: [.42, .42], brows: [-.1, .7], worry: -.5, mouth: "smug" },
  smug:     { look: [.5, .1],   lids: [.55, .55], brows: [.1, .6],  mouth: "smug" },
  proud:    { look: [0, .1],    lids: [.62, .62], brows: [.7, .7],  mouth: "smug" },
  eyebrow:  { look: [0, .1],    lids: [.55, .3], brows: [-.2, 1.5], mouth: "flat" },
  sideL:    { look: [-1.1, .1], lids: [.42, .42], brows: [.2, .5],  mouth: "smug" },
  sideR:    { look: [1.1, .1],  lids: [.42, .42], brows: [.2, .5],  mouth: "smug" },
  peekL:    { look: [-1.1, 0],  lids: [0, 0],    brows: [.5, .5],   worry: .7, mouth: "wavy" },
  peekR:    { look: [1.1, 0],   lids: [0, 0],    brows: [.5, .5],   worry: .7, mouth: "wavy" },
  upL:      { look: [-.8, -.9], lids: [.1, .1],  brows: [.6, .6],   mouth: "flat" },
  upR:      { look: [.8, -.9],  lids: [.1, .1],  brows: [.6, .6],   mouth: "flat" },
  thinking: { look: [.7, -.9],  lids: [.15, .15], brows: [.2, 1],   mouth: "small" },
  down:     { look: [.5, 1],    lids: [.45, .45], brows: [.1, .3],  mouth: "small" },
  puzzled:  { look: [.8, .5],   lids: [.25, .4], brows: [1.1, -.1], mouth: "wavy" },
  wide:     { look: [0, 0],     lids: [.12, .12], brows: [1, 1],    mouth: "small" },
  wink:     { look: [.2, 0],    lids: [.12, 1],  brows: [.7, -.1],  mouth: "smug" },
  content:  { look: [0, 0],     lids: [1, 1],    brows: [.2, .2],   mouth: "smile" },
  aghastL:  { look: [-1, .2],   lids: [.1, .1],  brows: [.8, .8],   worry: 1, mouth: "wavy" },
  aghastR:  { look: [1, .2],    lids: [.1, .1],  brows: [.8, .8],   worry: 1, mouth: "wavy" },
  woe:      { look: [0, 0],     lids: [1, 1],    brows: [.7, .7],   worry: 1.2, mouth: "wavy" },
  whyMe:    { look: [.2, -1],   lids: [.2, .2],  brows: [.7, .7],   worry: 1.1, mouth: "wavy" },
  downR:    { look: [.9, .8],   lids: [.5, .5],  brows: [0, .5],    mouth: "flat" },
  glareUp:  { look: [-.8, -.8], lids: [.3, .3],  brows: [0, 0],     worry: -.7, mouth: "flat" },
  glareDown: { look: [.9, .8],  lids: [.42, .42], brows: [0, 0],    worry: -.7, mouth: "flat" },
  away:     { look: [0, 0],     lids: [1, 1],    brows: [.6, .6],   mouth: "flat" },
  scoldR:   { look: [.9, .9],   lids: [.36, .36], brows: [-.1, -.1], worry: -.9, mouth: "flat" },
  scoldL:   { look: [-.9, .9],  lids: [.36, .36], brows: [-.1, -.1], worry: -.9, mouth: "flat" },
  scoldNoR: { look: [.9, .9],   lids: [.36, .36], brows: [.1, .1],  worry: -.9, mouth: "small" },
  scoldNoL: { look: [-.9, .9],  lids: [.36, .36], brows: [.1, .1],  worry: -.9, mouth: "small" },
  sorryL:   { look: [-1, -.7],  lids: [.15, .15], brows: [.4, .4],  worry: 1.1, mouth: "wavy" },
  sorryR:   { look: [1, -.7],   lids: [.15, .15], brows: [.4, .4],  worry: 1.1, mouth: "wavy" },
  kiss:     { look: [0, 0],     lids: [1, 1],    brows: [.4, .4],   mouth: "pucker" },
  sigh:     { look: [0, .9],    lids: [.6, .6],  brows: [.2, .2],   worry: .4, mouth: "small" },
};

/* left, right = the middle and size of each eye.  mouthAt = the middle and width of the mouth.  iris = the color of the eyes.
   lids = the eyelid colors.  under, over = drawn below and on top, such as a nose or a mustache. */
function expressionsFor({ left, right, mouthAt: [mx, my, mw], under = () => "", over = () => "", lids, iris, browColor = INK, browSize = .3, fit = art => art }) {
  const thick = left[2] * .34;
  const eye = ([x, y, r], [across, up], closed, lid) => {
    if (closed >= 1) return pen(`M${x - r},${y} Q${x},${y + r * .9} ${x + r},${y}`, INK, r * .3);
    const px = x + across * r * .46, py = y + up * r * .42, edge = -r + 2 * r * closed, half = Math.sqrt(Math.max(0, r * r - edge * edge));
    return dot(x, y, r, "#fffaf0", r * .26) + (iris ? dot(px, py, r * .54, iris) : "") + dot(px, py, r * (iris ? .34 : .42), INK) +
      (closed > .05 ? `<path d="M${x - half},${y + edge} A${r},${r} 0 ${closed > .5 ? 1 : 0} 1 ${x + half},${y + edge}Z" fill="${lid}" stroke="${INK}" stroke-width="${r * .28}" stroke-linejoin="round"/>` : "");
  };
  const brow = ([x, y, r], up, inner, outer) => tube(`M${x - r * .8},${y - r * (1.5 + up * .6 + inner)} Q${x},${y - r * (1.62 + up * .9)} ${x + r * .85},${y - r * (1.5 + up * .6 + outer)}`, browColor, r * browSize, browColor === INK ? 0 : r * .4);
  const mouths = {
    flat:  () => pen(`M${mx - mw * .62},${my + mw * .08} Q${mx},${my} ${mx + mw * .62},${my - mw * .08}`, INK, thick),
    small: () => pen(`M${mx - mw * .3},${my + mw * .05} Q${mx},${my - mw * .05} ${mx + mw * .3},${my + mw * .05}`, INK, thick),
    smile: () => pen(`M${mx - mw * .7},${my - mw * .16} Q${mx},${my + mw * .5} ${mx + mw * .7},${my - mw * .16}`, INK, thick),
    smug:  () => pen(`M${mx - mw * .6},${my + mw * .1} Q${mx + mw * .2},${my + mw * .36} ${mx + mw * .78},${my - mw * .3} M${mx + mw * .62},${my - mw * .38} L${mx + mw * .92},${my - mw * .2}`, INK, thick),
    wavy:  () => pen(`M${mx - mw * .62},${my + mw * .06} q${mw * .2},${-mw * .26} ${mw * .41},0 t${mw * .41},0 t${mw * .41},0`, INK, thick),
    pucker: () => pen(`M${mx - mw * .06},${my - mw * .26} q${mw * .34},${mw * .08} 0,${mw * .24} q${mw * .34},${mw * .1} 0,${mw * .26}`, INK, thick),
    grin:  () => solid(`M${mx - mw * .8},${my - mw * .22} Q${mx},${my + mw * .12} ${mx + mw * .8},${my - mw * .22} Q${mx + mw * .5},${my + mw * .68} ${mx},${my + mw * .68} Q${mx - mw * .5},${my + mw * .68} ${mx - mw * .8},${my - mw * .22}Z`, "#fffaf0", { edge: thick }),
  };
  const faces = {};
  for (const [name, { look, lids: shut, brows, worry = 0, mouth }] of Object.entries(EXPRESSIONS)) faces[name] = c => {
    const [a, b] = lids ? lids(c) : [c.lids || c.skin, c.lids || c.skin], tip = worry * .5;
    return fit(under(c) + eye(left, look, shut[0], a) + eye(right, look, shut[1], b) + brow(left, brows[0], -tip, tip) + brow(right, brows[1], tip, -tip) + mouths[mouth]() + over(c));
  };
  return faces;
}

Object.assign(FACES,            expressionsFor({ left: [163, 196, 36], right: [273, 194, 37], mouthAt: [219, 264, 46], iris: "#0a86bd" }));
Object.assign(MUSTACHE_FACES,   expressionsFor({ left: [794, 344, 36], right: [903, 338, 43], mouthAt: [868, 443, 50], browSize: .8, under: nose }));
Object.assign(SUNGLASSES_FACES, expressionsFor({ left: [289, 370, 35], right: [397, 367, 40], mouthAt: [347, 447, 48], iris: "#0c7276", over: () => lashes }));
Object.assign(CURLY_FACES,      expressionsFor({ left: [1381, 375, 28], right: [1479, 370, 31], mouthAt: [1441, 443, 44], iris: "#3f8f1c", over: () => curlyLashes }));
Object.assign(ROLL_FACES,       expressionsFor({ left: [460, 535, 66], right: [692, 535, 86], mouthAt: [622, 802, 90], iris: "#14525a", over: stacheAnd }));
Object.assign(NANA_FACES,       expressionsFor({ left: [490, 605, 70], right: [738, 606, 84], mouthAt: [630, 815, 100], iris: TEAL_EYE, under: nanaHead }));
Object.assign(PUP_FACES,        expressionsFor({ left: [262, 510, 48], right: [558, 555, 84], mouthAt: [366, 742, 80], iris: "#55301f", under: pupHead, over: () => pupNose }));
Object.assign(AUS_FACES,        expressionsFor({ left: [109, 122, 15], right: [195, 137, 27], mouthAt: [134, 206, 32], iris: SKYBLUE, under: ausHead, over: () => ausNose, lids: () => [FLUFF, SMOKE] }));

/* The bell-shaped characters already list these numbers in heads.js */
for (const { faces, faceKit } of Object.values(CHARACTER_LAYERS)) if (faceKit) {
  const { left, right, mouthAt, head, nose = "", over = () => "", browColor, iris, fit = onBell } = faceKit, smaller = ([x, y, r]) => [x, y, r * .92];
  Object.assign(faces, expressionsFor({ left: smaller(left), right: smaller(right), mouthAt, under: c => head(c) + nose, over, browColor, iris, fit }));
}

/* Dark glasses hide the eyes, so they slide down a little for these faces. These ones never need to. */
const SEE_THROUGH = new Set(["clearframes", "amberframes", "readers", "leopardframes", "goldhoops", "topsunnies", "sunglasses"]);
const hidesEyes = (who, look) => { const item = findItem(who, "glasses", look.glasses); return !!item && !item.clear && !SEE_THROUGH.has(item.shape); };
