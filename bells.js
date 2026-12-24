/* ============================================================
   THE BELL-SHAPED BLOBS. Seven characters share this one body, so
   they share a clothes kit too: shirts, suits, jackets, and tees
   that change color, pattern, and picture. Their heads are in
   heads.js and specs.js, and their clothes are listed in wardrobe.js.
   Uses the drawing tools from blob.js and goatee.js.
   ============================================================ */

/* Drawn at the size of the outfit pictures, then fitted to the same space as everyone else */
const BELL_SIZE = 1.16, BELL_X = -4.5, BELL_Y = -27.4;
const onBell = art => `<g transform="translate(${BELL_X},${BELL_Y}) scale(${BELL_SIZE})">${art}</g>`;
const bellView = bigView(BELL_SIZE, BELL_X, BELL_Y), bellClip = bigClip(BELL_SIZE, BELL_X, BELL_Y);
const piece = (d, color, inside = "", edge = 7) => solid(d, color, { edge, inside });
const twoSided = art => art + `<g transform="translate(394,0) scale(-1,1)">${art}</g>`;                    // the same on the left and right
const OFFWHITE = "#fdf0d6", COAL = "#2a2829";

const BELL = "M99,230 C74,262 48,298 37,328 C24,362 36,384 72,394 C112,403 160,406 197,406 C236,406 286,403 326,394 C360,384 372,360 359,326 C348,296 320,252 295,222 L250,196 H140Z";
const NECKLINE = "M99,234 C126,264 160,278 197,278 C236,277 270,258 295,226";
const V_GAP = "M130,240 L195,306 L262,240Z";
/* A band around the neck, trimmed to the shoulders */
function atNeck(art) {
  const id = "clip" + ++clipCount;
  return `<clipPath id="${id}"><path d="${BELL}"/></clipPath><g clip-path="url(#${id})">${art}</g><path d="${BELL}" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
}
const girth = y => `M10,${y - 16} Q197,${y + 18} 384,${y - 16}`;                                            // a line that wraps around the belly

/* ---------- Shoes ---------- */

const bellFeet = (sole = OFFWHITE) => onBell(twoSided(piece("M86,404 C76,410 76,430 100,433 C122,436 148,432 150,416 L148,398 H88Z", sole, paint("M80,390 H156 V408 Q118,424 80,406Z", OFFWHITE) + pen("M80,407 Q118,424 156,407", INK, 7), 8)));

/* ---------- Patterns that go inside a shirt ---------- */

const downs = (xs, color, width, faint = 1) => xs.map(x => pen(`M${x},220 L${x + (x - 197) * .12},420`, color, width, `opacity="${faint}"`)).join("");
const arounds = (ys, color, width, faint = 1) => ys.map(y => pen(girth(y), color, width, `opacity="${faint}"`)).join("");
const every = (from, step, to) => { const list = []; for (let n = from; n <= to; n += step) list.push(n); return list; };
const checks = (color, width, faint = .5) => downs(every(30, width * 2, 370), color, width, faint) + arounds(every(232, width * 2, 410), color, width, faint);
const chance = i => Math.abs(Math.sin(i * 12.9898 + 4) * 43758.5453) % 1;                                 // looks random, but always the same
const sprinkle = (list, draw) => list.map(([x, y, turn = 0, size = 1]) => move(draw, x, y, turn, size)).join("");

const simpleFlower = (petals, middle) => [0, 72, 144, 216, 288].map(a => `<ellipse cy="-11" rx="8" ry="10" transform="rotate(${a})" fill="${petals}"/>`).join("") + dot(0, 0, 5.5, middle);
const smallLeaf = color => paint("M0,12 C-12,4 -10,-8 2,-14 C12,-4 10,6 0,12Z", color) + pen("M0,10 L2,-8", "#2f5a2c", 1.5);
const frond = [-60, -30, 0, 30, 60].map(a => `<ellipse cy="-15" rx="5" ry="14" transform="rotate(${a})" fill="#7f9f5c"/>`).join("") + pen("M0,0 V14", "#7f9f5c", 3);
const shirtFlower = color => [0, 72, 144, 216, 288].map(a => `<ellipse cy="-20" rx="17" ry="20" transform="rotate(${a})" fill="${color}" stroke="${INK}" stroke-width="7"/>`).join("") + [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})"><ellipse cy="-20" rx="17" ry="20" fill="${color}"/>${pen("M0,-8 V-24", "#fbb91f", 3)}</g>`).join("") + dot(0, 0, 6, "#fbd23c");
const partyLeaf = color => paint("M0,36 C-34,30 -38,-6 -18,-28 L0,-40 L18,-28 C38,-6 34,30 0,36Z", color) + pen("M0,40 V-26 M-36,8 L-12,8 M36,8 L12,8 M-30,-12 L-11,-6 M30,-12 L11,-6 M-26,26 L-11,20 M26,26 L11,20", "#1d3b2a", 4);
const crest = paint("M-52,24 C-40,-14 -8,-32 22,-20 C36,-14 40,0 30,6 C26,-4 14,-6 8,2 C20,2 22,14 12,16 C4,10 -6,14 -8,24Z", "#2f5f95") + pen("M-40,20 C-28,-6 -6,-18 14,-13 M-26,22 C-20,8 -8,-2 2,-4", "#1d3f6e", 4) + [[24, -22, 4], [34, -12, 4], [38, 0, 3.5]].map(([x, y, r]) => dot(x, y, r, OFFWHITE)).join("");
const swirl = pen("M0,34 C-4,14 6,0 0,-18 C-4,-32 12,-38 14,-26 C14,-20 6,-20 6,-26 M0,8 C-14,8 -20,-4 -12,-10 C-6,-12 -4,-4 -9,-3 M1,18 C14,18 20,6 13,0 C7,-2 5,6 10,7", "#d3a13e", 4.5);
const lily = paint("M0,14 C-6,2 -4,-14 0,-24 C4,-14 6,2 0,14Z M-3,12 C-16,8 -22,-4 -18,-14 C-10,-12 -4,-2 -3,12Z M3,12 C16,8 22,-4 18,-14 C10,-12 4,-2 3,12Z", "#d3a13e") + pen("M0,14 V44 M0,34 C-10,34 -16,26 -14,20 M0,34 C10,34 16,26 14,20", "#d3a13e", 4.5);

const PATTERNS = {
  gingham: ({ trim }) => checks(trim, 24, .55),
  buffalo: ({ trim }) => checks(trim, 28, .62),
  night: ({ trim }) => checks(trim, 22, .5) + downs([64, 152, 240, 328], "#5d8ac4", 6, .35),
  lumber: ({ trim }) => checks(trim, 26, .6),
  autumn: ({ trim }) => checks(trim, 30, .55) + downs([72, 172, 272, 350], OFFWHITE, 11, .85) + arounds([282, 344], OFFWHITE, 11, .75) + downs([84, 184, 284], "#b8452f", 3.5, .9) + arounds([294, 356], "#b8452f", 3.5, .9),
  meadow: ({ trim }) => checks(trim, 26, .5) + downs([62, 118, 232, 288, 344], "#e6e0b8", 7, .8) + arounds([272, 326, 380], "#e6e0b8", 7, .8) + downs([74, 130, 244, 300], "#e6e0b8", 2.5, .7) + arounds([284, 338], "#e6e0b8", 2.5, .7),
  windowpane: ({ trim }) => downs([52, 92, 132, 172, 226, 266, 306, 346], trim, 3.5) + arounds([256, 292, 328, 364, 396], trim, 3.5),
  thinstripes: ({ trim }) => downs(every(24, 15, 380), trim, 4.5),
  bigstripes: ({ trim }) => downs([106, 288], trim, 16) + downs([128, 266], trim, 22),
  dots: ({ trim }) => every(0, 1, 83).map(i => dot(22 + (i % 12) * 31 + (Math.floor(i / 12) % 2) * 15, 246 + Math.floor(i / 12) * 26, 5, trim)).join(""),
  tiedye: ({ trim }) => [262, 318, 378].map(y => pen(girth(y), trim, 13) + `<path d="${girth(y)}" fill="none" stroke="${trim}" stroke-width="25" stroke-dasharray="4 5 2 6 5 4"/>`).join(""),
  waves: () => sprinkle([[74, 300, 0, .9], [150, 338, 0, 1.05], [262, 312, 0, 1.1], [334, 350, 0, .95], [90, 380, 0, 1.1], [220, 384, 0, 1], [300, 398, 0, 1], [196, 290, 0, .7], [330, 280, 0, .8], [40, 348, 0, .8]], crest) + pen("M20,330 Q90,300 160,366 T330,376 M170,320 Q230,270 330,316", "#2f5f95", 6),
  greek: ({ trim }) => every(0, 1, 53).map(i => { const x = 34 + (i % 9) * 41, y = 250 + Math.floor(i / 9) * 30; return i % 4 === 1 ? pen(`M${x - 13},${y + 10} V${y - 9} H${x + 12} V${y + 9} H${x - 3} V${y}`, trim, 4.5) : `<rect x="${x - 12}" y="${y - 10}" width="24" height="20" rx="2" fill="none" stroke="${trim}" stroke-width="4.5"/>`; }).join(""),
  diamonds: ({ trim }) => [[96, 344], [292, 344]].map(([x, y]) => [18, 44, 70, 96].map(r => `<path d="M${x},${y - r} L${x + r},${y} L${x},${y + r} L${x - r},${y}Z" fill="none" stroke="${trim}" stroke-width="11"/>`).join("")).join(""),
  diner: ({ trim }) => arounds([268, 296, 326], trim, 16) + every(0, 1, 27).map(i => { const x = 34 + Math.floor(i / 2) * 25 + (i % 2) * 12.5; return `<rect x="${x}" y="${346 + (i % 2) * 14 + 16 * (1 - ((x - 197) / 180) ** 2)}" width="13" height="14" fill="${INK}"/>`; }).join("") + pen(girth(402), trim, 10),
  hibiscus: ({ trim }) => sprinkle([[88, 340, 0, 1.45], [330, 350, 20, 1.15], [150, 250, 0, .9], [276, 240, 40, .8]], shirtFlower(trim)) + sprinkle([[262, 342, 20, 1.2], [160, 392, 60, .7], [50, 290, -30, .7]], partyLeaf("#8fbf3c")) + sprinkle([[60, 262, 0, 1.3], [334, 268, 0, 1.4], [184, 388, 0, 1.3]], simpleFlower("#fff8e2", "#f7cb2d")),
  islands: ({ trim }) => sprinkle([[82, 262, -20, .9], [148, 282, 30, .8], [262, 334, 15, 1.2], [320, 262, -20, .9], [150, 384, 60, .8]], partyLeaf("#9ab53c")) + sprinkle([[96, 336, 0, 1.25], [330, 340, 0, 1.1]], shirtFlower(trim)),
  hearts: ({ trim }) => sprinkle([[76, 288], [118, 322], [66, 340], [104, 366], [158, 350], [250, 346], [286, 306], [330, 330], [296, 370], [346, 366], [312, 270], [240, 390], [150, 396], [120, 270, 0, .8]], paint("M0,13 C-18,0 -15,-13 -7,-12 C-2,-12 0,-7 0,-5 C0,-7 2,-12 7,-12 C15,-13 18,0 0,13Z", trim)),
  brocade: () => sprinkle([[62, 344], [100, 306, 10, .9], [330, 344], [294, 306, -10, .9], [48, 384, 0, .7], [346, 384, 0, .7]], swirl) + sprinkle([[142, 348], [250, 348]], lily),
  blossoms: () => sprinkle([[100, 312], [156, 384], [60, 372, 0, .9], [330, 372, 0, 1.1], [286, 314, 0, 1.1], [236, 386, 0, 1.2], [96, 388, 0, 1.1]], simpleFlower(OFFWHITE, "#c23b3e")) + sprinkle([[158, 318], [60, 338, 0, .8], [286, 372, 0, .9], [196, 356, 0, .8], [336, 330], [126, 350, 0, .8], [190, 400, 0, .9], [246, 330, 0, .9]], simpleFlower("#f59a94", "#c23b3e")) + sprinkle([[132, 320, 40], [220, 316, -30], [262, 350, 60], [130, 372, -40], [212, 386, 20], [310, 344, 50], [306, 394, -60], [78, 316, 70], [70, 396, 30]], smallLeaf("#4f9a45")),
};
const patternOf = item => item.pattern ? PATTERNS[item.pattern](item) : "";

/* ---------- Pieces of clothing ---------- */

/* A trim color along the inside edge of a flap */
const edged = (d, color, trim, inside = "", width = 19) => piece(d, color, inside + (trim ? pen(d, trim, width) : ""));
const COLLARS = {
  pointed: "M97,232 C108,260 118,280 129,298 L158,277 L193,308 C184,284 168,264 146,250Z",
  camp: "M97,232 L101,284 L145,285 L147,297 L193,314 C182,286 166,264 146,250Z",
  round: "M103,240 C104,286 136,304 166,298 C186,293 194,284 196,274 C170,272 136,262 112,236Z",
};
const collarOf = (kind, color, trim, inside) => twoSided(edged(COLLARS[kind], color, trim, inside));
const buttonsDown = (ys, color, x = 199) => ys.map(y => dot(x, y, 6.5, color, 5)).join("");
const placket = (color, inside = "") => piece("M181,306 Q196,296 213,304 V404 H181Z", color, inside, 6);
const chestPocket = (x, y, color, { stud, trim, tall = 0 } = {}) => (tall ? piece(`M${x + 2},${y + 8} H${x + 62} L${x + 60},${y + tall} Q${x + 32},${y + tall + 5} ${x + 4},${y + tall}Z`, color, "", 6) : "") +
  piece(`M${x},${y} H${x + 64} V${y + 20} L${x + 32},${y + 31} L${x},${y + 20}Z`, color, trim ? pen(`M${x},${y} H${x + 64} V${y + 20} L${x + 32},${y + 31} L${x},${y + 20}Z`, trim, 13) : "", 6) + (stud ? dot(x + 32, y + 15, 5, stud, 4) : "");
const zipper = (top, color = OFFWHITE) => pen(`M197,${top} V400`, INK, 20) + pen(`M197,${top + 38} V398`, color, 7) + piece(`M190,${top + 4} H204 L207,${top + 34} H187Z`, OFFWHITE, dot(197, top + 24, 4, INK), 6);
const neckGap = color => piece(V_GAP, color, "", 6);

/* Glasses hanging from the front of a shirt */
const hangingGlasses = (x, y, frame, lens, tilt = 0) => move([0, 40].map(dy => `<rect x="-14" y="${dy}" width="28" height="34" rx="9" fill="${lens}" stroke="${INK}" stroke-width="16"/><rect x="-14" y="${dy}" width="28" height="34" rx="9" fill="${lens}" stroke="${frame}" stroke-width="7"/>${pen(`M-5,${dy + 23} L6,${dy + 9}`, "#fff", 3.5, 'opacity=".55"')}`).join("") + pen("M0,34 V40", frame, 6), x, y, tilt);

/* ---------- Pictures for the front of a tee ---------- */

const twinkles = list => list.map(([x, y, r]) => sparkle(x, y, r, OFFWHITE)).join("");
const PRINTS = {
  rocket: () => twinkles([[187, 304, 14], [312, 336, 20], [282, 364, 14], [110, 342, 9], [94, 290, 6], [306, 296, 7], [158, 322, 5], [256, 380, 5], [68, 356, 5]]) +
    pen("M98,386 C116,358 146,342 188,336 M118,390 C134,366 154,356 186,350 M136,392 C148,376 162,368 186,362", "#e2492f", 8.5) + piece("M172,386 C176,372 184,364 196,360 L202,368 C194,380 186,386 172,386Z", "#f8bd1c", "", 5) +
    move(piece("M-18,10 L-40,28 L-34,2Z M18,10 L40,28 L34,2Z", "#e2492f", "", 6) + piece("M0,-56 C24,-32 26,6 14,30 H-14 C-26,6 -24,-32 0,-56Z", OFFWHITE, paint("M-40,-60 H40 V-26 Q0,-16 -40,-26Z", "#e2492f") + pen("M-40,-26 Q0,-16 40,-26", INK, 5), 6) + dot(0, -2, 10, "#1f6d8a", 6), 236, 332, 52) +
    dot(126, 304, 20, "#5fb3a8", 6) + pen("M107,308 C78,322 82,330 128,314 C176,296 170,286 145,295", INK, 13) + pen("M107,308 C78,322 82,330 128,314 C176,296 170,286 145,295", OFFWHITE, 5),
  sunroad: ({ trim }) => dot(120, 316, 33, trim) + [0, 18, 36].map(y => pen(`M10,${354 + y} H150 C200,${354 + y} 190,${296 + y} 246,${296 + y} H390`, trim, 11)).join(""),
  raceline: ({ trim }) => pen("M30,366 C60,320 90,322 130,322 H190 C222,322 212,286 250,284 H390", OFFWHITE, 13) + pen("M46,386 C72,344 100,342 132,342 H198 C232,342 224,306 262,304 H390", trim, 13),
  ghost: () => [["#e4523a", 100, 104], ["#eaa61d", 82, 84], ["#2a7a94", 64, 64]].map(([color, rx, ry]) => pen(`M${196 - rx},376 C${196 - rx},${376 - ry * 1.3} ${196 + rx},${376 - ry * 1.3} ${196 + rx},376`, color, 20)).join("") + twinkles([[96, 296, 12], [298, 296, 12], [72, 338, 11], [322, 338, 11]]) +
    piece("M190,386 C184,392 178,384 176,386 C166,392 160,386 166,376 C176,372 178,366 176,358 C164,358 160,346 168,344 C178,346 182,338 184,328 C190,306 226,306 228,332 V384 C222,392 218,384 212,388 C204,394 198,382 190,386Z", OFFWHITE, "", 5) + pupOval(200, 332, 4.5, 7, INK) + pupOval(216, 334, 4.5, 7, INK) + paint("M200,344 H216 Q214,354 207,354 Q201,353 200,344Z", INK),
  golf: () => paint("M100,374 C98,354 150,346 210,344 C262,342 306,352 306,360 C304,372 226,384 150,390 C116,392 102,386 100,374Z", "#8bbb6a") + pupOval(218, 366, 16, 5, INK) + tube("M218,362 V298", OFFWHITE, 5, 7) + paint("M223,296 L266,308 L223,324Z", "#e2553a") + pupOval(172, 364, 17, 4, INK) + dot(172, 350, 15, OFFWHITE, 5) + [[166, 354], [172, 357], [178, 354]].map(([x, y]) => dot(x, y, 1.6, INK)).join(""),
  motorcycle: () => [142, 238].map(x => `<circle cx="${x}" cy="358" r="19" fill="none" stroke="${OFFWHITE}" stroke-width="7"/>` + dot(x, 358, 4, OFFWHITE)).join("") + pen("M238,358 L214,316 L206,312 M216,320 L226,322 M142,358 L160,334 M144,362 H190", OFFWHITE, 5.5) + paint("M134,328 C146,326 160,328 172,330 C176,318 200,314 212,326 C206,336 196,340 176,340 L140,336Z M168,342 H202 L206,362 H176Z", OFFWHITE) + pen("M178,348 H196 M180,355 H198 M170,330 L172,340", COAL, 3) + dot(230, 322, 7, OFFWHITE),
  mountains: () => pen("M142,340 L166,314 L180,330 L198,306 L216,330 L230,314 L254,340Z M138,352 H258 M138,362 H258", OFFWHITE, 5),
  rose: () => sprinkle([[116, 330, -60, 1.3], [134, 304, -20, 1.4], [108, 372, -120, 1.4], [142, 392, 200, 1.1], [246, 342, 90, 1.4], [240, 366, 130, 1.4], [186, 388, 160, .9]], smallLeaf("#5d9a46")) + pen("M218,346 C234,336 240,326 246,314", "#5d9a46", 4) + piece("M240,300 C236,316 252,320 260,312 C264,304 258,298 254,302 C250,294 242,294 240,300Z", "#f07a80", "", 4) +
    piece("M116,346 C106,330 122,316 134,320 C142,308 164,312 168,324 C184,324 186,344 178,352 C184,368 168,380 156,374 C144,386 124,378 124,366 C112,364 110,352 116,346Z", "#ef6f78", pen("M148,346 C140,342 142,334 150,334 C162,336 160,354 146,354 C130,352 130,328 150,324 M124,360 C140,374 168,366 172,344", "#7d1e2c", 4), 5) +
    piece("M170,330 C168,298 234,296 232,332 C232,342 226,348 220,350 L218,364 H186 L184,350 C176,348 171,342 170,330Z", OFFWHITE, dot(187, 332, 9, INK) + dot(215, 332, 9, INK) + paint("M201,340 L196,350 H206Z", INK) + pen("M194,356 V366 M202,356 V366 M210,356 V366", INK, 2.5), 5),
};

/* ---------- The clothes ---------- */

const sleeves = trim => twoSided(pen("M88,322 C82,344 78,362 76,384", INK, 6) + (trim ? pen("M40,348 Q56,360 76,364", trim, 10) + pen("M36,361 Q54,372 74,377", INK, 6) : ""));
const V_SHIRT = "M99,230 C124,250 170,270 195,310 C222,272 268,252 295,222";

Object.assign(SHAPES, {
  belltee: ({ main, trim, print, cuffs, ...more }) => onBell(piece(BELL, main, print ? PRINTS[print]({ ...more, trim: more.accent || trim }) : "", 8) + atNeck(pen(NECKLINE, INK, 24) + pen(NECKLINE, trim, 11)) + (cuffs ? sleeves(trim) : "") + (more.hang ? hangingGlasses(192, 286, "#e23a2e", COAL) : "")),

  bellsweater: ({ main, trim }) => onBell(piece(BELL, main, pen(girth(398), INK, 40) + pen(girth(400), main, 33) + `<path d="${girth(400)}" fill="none" stroke="${trim}" stroke-width="33" stroke-dasharray="4 18"/>`, 8) + sleeves() + atNeck(pen(NECKLINE, INK, 34) + pen(NECKLINE, main, 22) + `<path d="${NECKLINE}" fill="none" stroke="${trim}" stroke-width="22" stroke-dasharray="3 15"/>`) + pen("M172,296 L197,326 L222,296", INK, 5)),

  /* Any shirt with a collar. "pockets" can be flaps, big, or one. */
  bellshirt: (item, skin) => {
    const { main, trim, collar = "pointed", collarColor = main, edge, pockets, button = OFFWHITE, buttons = [330, 362, 392], hang, badge } = item, pattern = patternOf(item);
    const plain = collarColor !== main;
    return onBell(piece(BELL, main, pattern, 8) + neckGap(item.under || skin) + (item.polo ? piece("M181,300 H215 V372 H181Z", item.placketColor || main, "", 6) : item.pattern && item.collarPattern !== false ? pen("M182,312 V404 M214,312 V404", INK, 6) : placket(main)) +
      (edge && !item.polo ? pen("M187,318 V402", edge, 5) : "") + buttonsDown(item.polo ? [322, 350] : buttons, button) +
      (pockets === "flaps" ? chestPocket(74, 318, main, { stud: button }) + chestPocket(256, 318, main, { stud: button }) : pockets === "big" ? [74, 256].map(x => chestPocket(x, 312, main, { stud: button, tall: item.tall || 70 })).join("") :
        pockets === "one" ? piece("M246,316 H306 V350 Q304,374 276,375 Q248,374 246,350Z", main, pattern + (edge ? pen("M246,316 H306 V350 Q304,374 276,375 Q248,374 246,350Z", edge, 17) : pen("M246,336 H306", INK, 5)), 6) + (edge ? "" : dot(276, 334, 5, button, 4)) : "") +
      collarOf(collar, collarColor, edge, plain ? "" : pattern) + (item.studs ? dot(130, 284, 4.5, OFFWHITE, 3.5) + dot(264, 284, 4.5, OFFWHITE, 3.5) : "") +
      (badge ? pen("M256,316 L306,352 M314,316 L264,352", OFFWHITE, 5) + pen("M258,350 Q262,360 274,354 M312,350 Q308,360 296,354", OFFWHITE, 9) + dot(285, 320, 13, OFFWHITE, 5) : "") +
      (hang ? hangingGlasses(hang.x || 196, 306, hang.frame, hang.lens, hang.tilt) : ""));
  },

  /* Suits: lapels, a shirt, and a tie, a bow, or an open collar */
  bellsuit: (item, skin) => {
    const { main, trim, shirt = OFFWHITE, tie = "long", lapel = main, vest, flower, square, button = main } = item, pattern = patternOf(item);
    const stripes = `<g transform="rotate(-38 140 300)">${pattern}</g>`;
    return onBell(piece(BELL, main, pattern, 8) + piece("M126,238 L194,384 L266,238Z", shirt, "", 6) + (vest ? piece("M120,262 L196,344 L272,262 L262,406 H132Z", vest, sprinkle([[150, 316], [172, 350], [150, 380], [226, 330], [244, 372], [214, 384], [246, 306], [180, 392]], pen("M-10,4 C-10,-10 8,-10 8,0 C8,8 -2,8 -2,2", "#0f2f86", 5)), 6) + pen("M196,344 V404", INK, 6) + buttonsDown([364, 390], INK, 206) : "") +
      (tie === "long" ? twoSided(piece("M138,250 L190,276 L164,312Z", shirt, "", 6)) + piece("M184,272 H210 L216,290 L206,300 L216,348 L197,376 L178,348 L188,300 L178,290Z", trim, item.dotted ? sprinkle(every(0, 1, 13).map(i => [186 + (i % 3) * 11, 282 + i * 6]), dot(0, 0, 1.8, INK)) : "", 6) + pen("M188,300 H206", INK, 5) :
        tie === "bow" ? twoSided(piece("M136,250 L190,268 L168,304Z", shirt, "", 6)) + buttonsDown(vest ? [316] : [318, 346], INK) + twoSided(piece("M190,284 C174,268 156,264 150,270 C146,284 148,302 154,310 C168,310 182,302 190,294Z", trim, "", 6)) + `<rect x="187" y="278" width="20" height="22" rx="6" fill="${trim}" stroke="${INK}" stroke-width="6"/>` :
          paint("M160,252 L196,302 L232,252Z", skin) + pen("M196,302 V392", INK, 5) + twoSided(piece("M132,244 L156,300 L176,280 L197,306 C186,284 172,264 152,250Z", shirt, "", 6)) + buttonsDown([326, 350, 374], shirt)) +
      twoSided(vest ? piece("M99,232 L88,284 L116,290 L90,306 C108,342 130,380 152,406 L158,400 C146,350 136,300 130,246Z", lapel, "", 7) : piece("M99,232 L86,280 L116,286 L95,300 C116,336 150,366 190,392 L196,380 C166,344 146,302 128,246Z", lapel, stripes, 7)) +
      (vest ? "" : pen("M192,386 V404", INK, 7) + dot(203, 393, 6, button, 5)) +
      (square ? piece("M262,340 L290,318 L298,326 L308,320 L318,338Z", OFFWHITE, "", 6) : "") + (flower ? FLOWERS[flower]() : ""));
  },

  /* A jacket worn open over a dark top */
  belljacket: ({ main, trim, under = COAL, underPattern, stud = "#e9b44a", stitches, wide }, skin) => {
    const side = piece("M99,230 C74,262 48,298 37,328 C24,362 36,384 72,394 C104,402 140,405 166,406 C172,366 172,330 160,300 C148,276 128,250 112,236Z", main, stitches ? pen("M46,304 C90,312 130,312 166,308 M152,314 V404 M48,386 C90,398 130,400 166,400", stitches, 3.5, 'stroke-dasharray="13 6"') : pen("M150,306 C160,336 160,370 156,404", trim, 5), 7);
    return onBell(piece(BELL, under, underPattern ? PATTERNS[underPattern]({ trim: "#6b6868" }) : "", 8) + (underPattern ? neckGap(skin) + collarOf("pointed", under, null, PATTERNS[underPattern]({ trim: "#6b6868" })) + pen("M197,312 V404", INK, 6) + buttonsDown([336, 372], OFFWHITE, 206) : paint("M130,236 H264 C240,286 158,286 130,236Z", skin) + pen("M130,250 C160,286 236,286 262,250", INK, 7)) +
      twoSided(side) + twoSided(chestPocket(66, 324, main, { stud, trim: stitches, tall: 66 })) + (stitches ? [330, 356, 384].map(y => dot(158, y, 5.5, stud, 4.5) + pen(`M230,${y} H242`, INK, 5)).join("") : "") +
      twoSided(wide ? piece("M99,230 L78,284 L112,288 L98,304 C124,304 144,312 156,334 C164,300 146,262 118,236Z", main, "", 7) + dot(114, 296, 4, stud, 3) : edged("M99,230 C102,262 108,284 118,304 L150,290 L166,306 C160,280 140,254 116,236Z", main, stitches, "", 14)));
  },

  /* Zip-up jackets */
  bellzip: ({ main, trim, edge, under = OFFWHITE, stripe, arms, slits, hood, lining, zip = OFFWHITE, yoke, collar = main, puffy, half, logo }, skin) => onBell(
    piece(BELL, main, (stripe ? [330, 348].map(y => pen(`M10,${y - 18} C80,${y - 26} 120,${y + 4} 197,${y + 4} C274,${y + 4} 314,${y - 26} 384,${y - 18}`, stripe, 6)).join("") : "") + (arms ? twoSided(pen("M96,292 C66,322 54,350 62,398", arms, 9)) : "") + (yoke ? piece("M0,200 H394 V302 Q197,322 0,302Z", yoke, "", 6) : ""), 8) + neckGap(under === "skin" ? skin : under) +
    (slits ? twoSided(tube("M96,328 L78,372", slits, 6, 10)) : "") +
    (hood ? twoSided(piece("M84,356 C82,372 72,380 66,386 V396 L170,404 V360Z", main, "", 6)) + twoSided(piece("M96,232 C70,242 58,262 68,276 C96,300 150,296 192,326 C186,300 160,276 118,252Z", main, "", 7) + piece("M100,238 C92,250 96,258 110,264 C140,276 170,290 194,316 C186,290 160,266 126,246Z", lining, "", 6) + tube("M124,296 V340", OFFWHITE, 7, 11)) :
      twoSided(edged(puffy ? "M100,232 C84,240 80,256 90,266 C112,280 168,284 193,326 C186,292 168,264 146,250Z" : "M97,232 C94,250 96,268 102,284 C136,280 172,290 193,324 C186,290 168,264 146,250Z", collar, edge, "", 17))) +
    (half ? piece("M190,318 H204 L208,352 H186Z", OFFWHITE, dot(197, 341, 4.5, INK), 6) : zipper(318, zip)) + (logo ? pen("M246,344 L262,326 L268,332 L280,314 L292,332 L298,326 L314,344Z", OFFWHITE, 4) : "")),

  /* Motorcycle jackets */
  bellbiker: ({ main, trim }, skin) => onBell(
    piece(BELL, main, "", 8) + piece("M130,240 L192,330 L262,240Z", OFFWHITE, pen("M140,268 Q197,290 252,266", "#cfc2a8", 5), 6) + pen("M194,330 C184,350 180,376 180,404", INK, 7) + pen("M286,286 C250,320 206,322 196,360 V402", INK, 15) + pen("M286,286 C250,320 206,322 196,360 V402", trim, 6) +
    tube("M250,372 L306,336", trim, 8, 11) + pen("M250,372 L306,336", INK, 8, 'stroke-dasharray="2.5 11"') + tube("M96,334 L82,380", trim, 7, 11) +
    twoSided(piece("M99,232 L74,284 L118,294 L92,322 C130,336 164,346 192,340 C176,310 148,272 128,246Z", main, "", 7) + dot(98, 268, 6, OFFWHITE, 5) + dot(118, 316, 6, OFFWHITE, 5))),

  bellgamer: ({ main, trim }) => onBell(
    piece(BELL, main, "", 8) + pen("M98,404 L116,368 H278 L296,404 M86,398 L98,358 M308,398 L296,358", INK, 7) + piece("M84,236 C68,250 70,276 88,284 C124,298 156,296 178,306 L197,288 L216,306 C238,296 270,298 306,284 C324,276 326,250 306,232 L250,250 H140Z", main, "", 7) + pen("M168,272 L197,292 L226,272", INK, 6) +
    twoSided(tube("M136,296 L126,336", OFFWHITE, 7, 10) + tube("M126,336 L124,344", OFFWHITE, 11, 9)) + `<rect x="146" y="322" width="104" height="46" rx="6" fill="${COAL}" stroke="${INK}" stroke-width="15"/><rect x="146" y="322" width="104" height="46" rx="6" fill="${COAL}" stroke="${OFFWHITE}" stroke-width="6"/>` +
    pen("M170,336 V354 M161,345 H179", OFFWHITE, 9) + dot(212, 347, 8.5, trim) + dot(232, 347, 8.5, trim)),

  bellvarsity: ({ main, trim }, skin) => onBell(
    piece(BELL, main, pen(girth(394), trim, 34) + pen(girth(390), main, 6) + pen(girth(400), main, 6), 8) + neckGap(skin) + piece("M172,300 H224 V408 H172Z", main, "", 6) + twoSided(edged("M97,232 C104,262 150,280 178,318 L194,310 C184,284 164,262 140,248Z", trim, null, pen("M99,246 C120,272 160,288 184,316", main, 6))) +
    twoSided(tube("M92,330 L66,358", OFFWHITE, 12, 10) + pen("M90,332 L68,356", INK, 3)) + buttonsDown([332, 362, 390], OFFWHITE, 212) + hangingGlasses(186, 300, OFFWHITE, COAL)),

  /* Vests with lots of pockets */
  bellvest: ({ main, trim, under, pattern }, skin) => {
    const leaves = pattern ? sprinkle([[106, 262, 160], [150, 300, 20], [186, 348, 0], [170, 386, 60], [228, 330, 30], [222, 388, -20], [286, 258, 200], [240, 290, 0, .8]], frond) : "", side = "M112,236 C92,262 88,300 60,326 L38,336 C26,364 38,384 72,394 C104,402 140,405 164,406 L166,330 C150,300 134,268 122,240Z";
    return onBell(piece(BELL, under === "skin" ? skin : under, leaves, 8) + (pattern ? neckGap(skin) + pen("M196,310 V404", INK, 6) + buttonsDown([346, 380], main, 206) : "") +
      twoSided(piece(pattern ? "M99,230 C74,262 48,298 37,328 C24,362 36,384 72,394 C104,402 140,405 164,406 L166,320 C150,300 118,268 99,230Z" : side.replace("L166,330 C150,300 134,268 122,240Z", "L197,406 V318 C170,296 146,268 128,240Z"), main, "", 7) + chestPocket(76, 326, main, { stud: trim, tall: 58 }) + (pattern ? "" : piece("M98,284 H142 V312 H98Z", main, "", 6) + dot(120, 298, 4, trim, 3))) +
      (pattern ? collarOf("pointed", under, null, leaves) : zipper(320, "#a87c42")));
  },

  belloveralls: ({ main, trim }) => onBell(
    piece(BELL, OFFWHITE, piece("M10,340 C60,342 96,326 104,292 H290 C298,326 334,342 384,340 V420 H10Z", main, pen("M20,352 C74,352 108,334 116,306 M374,352 C320,352 286,334 278,306 M122,302 H272", OFFWHITE, 4, 'stroke-dasharray="12 7"'), 8), 8) +
    twoSided(piece("M92,238 L118,230 L136,296 L110,304Z", main, pen("M99,240 L117,300 M112,236 L129,294", OFFWHITE, 3.5, 'stroke-dasharray="10 6"'), 7) + dot(122, 302, 12, trim, 7)) +
    tube("M168,318 V350", "#c98a3f", 9, 9) + piece("M136,316 C140,302 160,306 176,304 C192,304 200,312 202,324 C190,318 184,320 180,326 H150 C146,320 142,322 136,328Z", "#aaa7a4", "", 6) + tube("M224,350 L236,322", trim, 10, 9) + paint("M229,321 L244,326 L243,310Z", INK) +
    piece("M134,338 H262 V382 Q260,392 250,392 H146 Q136,392 134,382Z", main, pen("M142,346 H254 M142,352 V378 Q144,384 150,384 H246 Q253,384 254,378 V352 M178,350 V384 M218,350 V384", OFFWHITE, 3.5, 'stroke-dasharray="10 6"'), 6)),

  /* Dresses */
  bellsundress: ({ main, trim, ...item }, skin) => onBell(
    piece(BELL, skin, "", 8) + twoSided(item.jewels ? "" : tube("M118,240 C112,266 108,288 106,310", main, 13, 11)) +
    `<clipPath id="bellin${++clipCount}"><path d="${BELL}"/></clipPath><g clip-path="url(#bellin${clipCount})">${piece("M20,330 H56 C70,298 90,294 118,294 C156,294 182,306 197,324 C212,306 238,294 276,294 C304,294 324,298 338,330 H380 V420 H20Z", main, item.jewels ? every(0, 1, 190).map(i => dot(22 + 350 * chance(i), 292 + 112 * chance(i + 300), 2.4 + i % 3 * 1.1, ["#f4f1ec", "#8f8b8a", "#5f5b5b", "#b9b4b2"][i % 4])).join("") : patternOf({ ...item, trim }) + pen(girth(352), INK, 6), 7)}</g><path d="${BELL}" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    (item.jewels ? every(-6, 1, 6).map(i => dot(196 + i * 11, 298 - i * i * .85, 6.5, "#f3f1ee", 5) + dot(196 + i * 11, 298 - i * i * .85, 2, "#b9b6b4")).join("") + piece("M196,304 C186,318 188,328 196,329 C204,328 206,318 196,304Z", "#f3f1ee", "", 5) : "")),

  bellgarden: ({ main, trim, ...item }) => onBell(piece(BELL, main, patternOf({ ...item, trim }) + pen(girth(346), INK, 20) + pen(girth(346), trim, 9), 8) + buttonsDown([306, 332], OFFWHITE, 197) + collarOf("round", trim)),

  bellleopard: ({ main, trim }) => onBell(
    piece(BELL, main, sprinkle(every(0, 1, 79).map(i => [30 + (i % 20) * 17 + 9 * chance(i), 250 + Math.floor(i / 20) * 21 + 11 * chance(i + 90), i * 67, .4]), paint("M-20,-14 C-6,-26 16,-22 22,-4 C24,14 6,24 -10,20 C-26,14 -30,-2 -20,-14Z", trim) + dot(2, 0, 8, main)) + paint("M0,338 Q197,372 394,338 V420 H0Z", "#3d3a3a") + `<clipPath id="skirt${++clipCount}"><path d="M0,338 Q197,372 394,338 V420 H0Z"/></clipPath><g clip-path="url(#skirt${clipCount})">${checks("#1b1919", 20, .6) + downs([60, 120, 180, 240, 300], "#8d8380", 2.5) + arounds([364, 392], "#8d8380", 2.5)}</g>` + every(14, 24, 390).map(x => dot(x, 340 + 14 * (1 - ((x - 197) / 190) ** 2), 13, main, 6)).join("") + every(14, 24, 390).map(x => dot(x, 334 + 14 * (1 - ((x - 197) / 190) ** 2), 12.5, main)).join(""), 8) +
    piece("M184,292 H210 V358 H184Z", main, "", 6) + buttonsDown([308, 328, 348], OFFWHITE, 197) + collarOf("round", "#3d3a3a")),
});

const FLOWERS = {
  poppy: () => pen("M274,304 C268,318 262,326 254,336", "#7f9f4c", 5) + pupOval(260, 320, 5, 10, "#7f9f4c", 0, -40) + pupOval(276, 322, 5, 9, "#7f9f4c", 0, 40) + move(simpleFlower("#e0402f", "#7d1a14"), 282, 292, 0, 1.15),
  daisy: () => pupOval(302, 288, 7, 13, "#3f7a4c", 4, 30) + pupOval(270, 314, 6, 14, "#8abf4c", 4, 40) + dot(284, 296, 17, INK) + move(simpleFlower(OFFWHITE, "#e28a2c"), 284, 296, 0, .95),
  peacock: () => pen("M262,356 C270,336 282,318 296,300", "#1d2a10", 12) + piece("M276,334 C262,310 276,286 312,250 C330,282 322,318 290,334Z", "#a9c92c", pen("M284,330 L304,266 M280,316 L268,310 M300,318 L320,306", "#5d7a1c", 3), 5) + pen("M262,356 C270,336 282,318 292,306", "#a9c92c", 6) + pupOval(300, 298, 13, 17, "#e8873a", 0, 20) + dot(299, 300, 9.5, "#2f9be0") + dot(299, 301, 5, "#16307c"),
};

/* Every outfit shows its middle on a tab */
for (const shape of ["belltee", "bellshirt", "bellsuit", "belljacket", "bellzip", "bellbiker", "bellsundress"]) CLOSE_UP[shape] = bellView(24, 214, 346, 204);
