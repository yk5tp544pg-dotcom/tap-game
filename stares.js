/* ============================================================
   THE STARE. Three deadpan faces for every character, made from
   a few numbers: "stare" looks right at you, "stareL" looks left,
   and "stareR" looks right. Used by the wrong answers in reactions.js.
   ============================================================ */

/* left, right = the middle and size of each eye.  mouthAt = the middle and width of the mouth.
   lids = the eyelid colors.  under, over = drawn below and on top, such as a nose or a mustache. */
function staresFor({ left, right, mouthAt: [mx, my, mw], under = () => "", over = () => "", lids, browColor = INK, fit = art => art }) {
  const eye = ([x, y, r], look, lid) => dot(x, y, r, "#fffaf0", r * .26) + dot(x + look * r * .46, y + r * .2, r * .42, INK) +
    `<path d="M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y}Z" fill="${lid}" stroke="${INK}" stroke-width="${r * .28}" stroke-linejoin="round"/>`;
  const brow = ([x, y, r], up) => tube(`M${x - r * .8},${y - r * (1.5 + up)} Q${x},${y - r * (1.62 + up * 1.5)} ${x + r * .85},${y - r * (1.5 + up)}`, browColor, r * .3, browColor === INK ? 0 : r * .4);
  const draw = look => c => {
    const [a, b] = lids ? lids(c) : [c.lids || c.skin, c.lids || c.skin];
    return fit(under(c) + eye(left, look, a) + eye(right, look, b) + brow(left, 0) + brow(right, .4) + pen(`M${mx - mw * .62},${my + mw * .08} Q${mx},${my} ${mx + mw * .62},${my - mw * .08}`, INK, left[2] * .34) + over(c));
  };
  return { stare: draw(0), stareL: draw(-1), stareR: draw(1) };
}

Object.assign(FACES,            staresFor({ left: [163, 196, 36], right: [273, 194, 37], mouthAt: [219, 264, 46], under: leafyNose }));
Object.assign(MUSTACHE_FACES,   staresFor({ left: [176, 206, 31], right: [277, 204, 37], mouthAt: [224, 326, 44], under: nose }));
Object.assign(SUNGLASSES_FACES, staresFor({ left: [511, 154, 23], right: [580, 152, 26], mouthAt: [545, 208, 34], under: () => herNose, over: () => lashes }));
Object.assign(CURLY_FACES,      staresFor({ left: [158, 170, 20], right: [217, 172, 24], mouthAt: [184, 226, 32], under: () => curlyNose, over: () => curlyLashes }));
Object.assign(ROLL_FACES,       staresFor({ left: [460, 535, 66], right: [692, 535, 86], mouthAt: [622, 802, 90], over: stacheAnd }));
Object.assign(NANA_FACES,       staresFor({ left: [490, 605, 70], right: [738, 606, 84], mouthAt: [630, 815, 100], under: nanaHead, over: () => nanaNose }));
Object.assign(PUP_FACES,        staresFor({ left: [262, 510, 48], right: [558, 555, 84], mouthAt: [366, 742, 80], under: pupHead, over: () => pupNose }));
Object.assign(AUS_FACES,        staresFor({ left: [109, 122, 15], right: [195, 137, 27], mouthAt: [134, 206, 32], under: ausHead, over: () => ausNose, lids: () => [FLUFF, SMOKE] }));

/* The bell-shaped characters already list these numbers in heads.js */
for (const { faces, faceKit } of Object.values(CHARACTER_LAYERS)) if (faceKit) {
  const { left, right, mouthAt, head, nose = "", over = () => "", browColor, fit = onBell } = faceKit, smaller = ([x, y, r]) => [x, y, r * .92];
  Object.assign(faces, staresFor({ left: smaller(left), right: smaller(right), mouthAt, under: c => head(c) + nose, over, browColor, fit }));
}
