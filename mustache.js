/* ============================================================
   THE MUSTACHE BLOB. His head, faces, and hair, then the
   drawings for his own clothes. His mustache is an accessory
   that he can put on: it is an item in his list in wardrobe.js, like a hat.
   Uses the drawing tools from blob.js.
   ============================================================ */

/* His head is traced from his picture, at that size, then fitted to the shared body */
const onDad = art => `<g transform="translate(-516,-105.1) scale(.84)">${art}</g>`;
/* His cap, glasses, and mustache are drawn at the size of an older picture */
const onHead = (art, x = 0, y = 0) => `<g transform="translate(${-1 + x},${-21 + y}) scale(.9)">${art}</g>`;

/* ---------- Faces ---------- */

const brows = (lift = 0) => paint(`M756,${291 - lift} L822,${291 - lift} Q833,${293 - lift} 834,${304 - lift} L833,${323 - lift} C806,${325 - lift} 780,${327 - lift} 757,${334 - lift} Q748,${326 - lift} 746,${310 - lift} Q748,${296 - lift} 756,${291 - lift}Z M862,${285 - lift} C880,${277 - lift} 910,${274 - lift} 936,${276 - lift} Q950,${278 - lift} 953,${296 - lift} L952,${318 - lift} C920,${316 - lift} 890,${318 - lift} 858,${324 - lift} Q850,${312 - lift} 851,${298 - lift} Q852,${288 - lift} 862,${285 - lift}Z`, INK);
const NOSE_LINE = "M834,358 C806,360 792,372 792,386 C793,402 806,411 824,411 C842,411 850,404 856,396";
/* Short stubble: where each hair is, and which way it leans */
const STUBBLE = [[740, 414, 40], [771, 416, 32], [745, 431, 34], [753, 447, 30], [746, 457, 28], [771, 454, 22], [762, 472, 26], [787, 476, 20], [813, 488, 12], [843, 495, 6], [874, 496, -4], [898, 492, -10], [922, 487, -18], [943, 473, -22], [965, 455, -30], [979, 432, -30], [1001, 444, -28], [985, 464, -26], [961, 483, -16], [996, 408, -46], [879, 408, -22], [902, 398, -60]];
const stubble = pen(STUBBLE.map(([x, y, lean]) => { const a = lean * Math.PI / 180, dx = 4.4 * Math.sin(a), dy = 4.4 * Math.cos(a); return `M${(x + dx).toFixed(1)},${(y - dy).toFixed(1)} L${(x - dx).toFixed(1)},${(y + dy).toFixed(1)}`; }).join(" "), "#27485a", 5);
const nose = c => stubble + paint(NOSE_LINE + "Z", c.skin) + pen(NOSE_LINE, INK, 11);
const DAD_EYE_L = "M757,326 C757,356 772,374 794,374 C814,374 830,360 832,342 L832,316Z", DAD_EYE_R = "M858,316 C856,352 876,375 903,375 C932,375 950,356 950,332 L948,310Z";

const MUSTACHE_FACES = {
  smirk: c => solid(DAD_EYE_L, "#fff1d8", { edge: 11, inside: dot(822, 340, 18, INK) }) + solid(DAD_EYE_R, "#fff1d8", { edge: 11, inside: dot(935, 333, 19, INK) }) +
    `<g class="blink">${paint(DAD_EYE_L + DAD_EYE_R, c.skin, `stroke="${c.skin}" stroke-width="15"`)}${pen("M758,344 C772,362 816,360 832,342 M858,342 C876,364 932,360 950,336", INK, 11)}</g>` +
    brows() + nose(c) + solid("M800,434 C850,438 900,428 943,404 C940,440 910,470 864,471 C826,471 804,454 800,434Z", "#fff1d8", { edge: 11 }) + pen("M791,430 C846,437 896,424 946,400", INK, 11) + pen("M941,392 C950,392 956,397 957,404", INK, 8),
  ...closedFaces({ l: [794, 350, 36], r: [903, 344, 44], mouth: [868, 431, 76], tilt: 28, brows: lift => brows(lift + 4), under: nose, teeth: "#fff1d8", line: 12 }),
};

/* ---------- Hair: one drawing for a bare head, one for under a cap ---------- */

const hairStrand = (d, width = 4) => pen(d, "#4c2a12", width);
const fromSheet = (x, y, art) => `<g transform="matrix(1.361 0 0 1.39 ${x} ${y})">${art}</g>`;      // traced from the outfit picture

const DAD_SIDE_L = "C752,246 746,238 748,222 C749,218 750,219 744,220 C724,222 710,240 711,262 C712,280 718,290 730,297 C718,304 706,304 698,298 C696,318 712,338 742,341 L753,318 C750,306 752,300 758,294";
const DAD_SIDE_R = "C968,320 974,350 994,368 C1006,376 1022,372 1032,382 C1042,394 1040,410 1030,424 C1036,432 1048,432 1056,426 C1068,416 1070,398 1064,382 C1078,374 1082,352 1074,332";
const DAD_CURLS = "M733,257 C738,276 752,280 772,274 M993,284 C992,312 1004,344 1030,352 C1046,356 1058,356 1064,348";
function mustacheHair(color, hat) {
  const ear = pen("M1035,410 L1026,420", INK, 8);
  if (hat) return onDad(solid(`M812,250 L764,250 ${DAD_SIDE_L} C784,288 804,272 812,250Z`, color, { edge: 13, inside: pen(DAD_CURLS, INK, 6) }) +
    solid(`M968,250 ${DAD_SIDE_R} C1060,334 1046,326 1040,296 L1036,262Z`, color, { edge: 13, inside: pen(DAD_CURLS, INK, 6) }) + ear);
  /* The same sides, and the waves that are usually under the cap */
  return onDad(solid(`M758,294 C788,286 806,268 816,246 C846,264 900,264 944,246 C958,258 966,274 968,290 ${DAD_SIDE_R} C1092,304 1082,262 1056,236 C1050,186 1000,156 944,158 C900,136 836,142 806,170 C786,162 764,168 752,184 C766,186 772,194 768,206 C758,210 752,218 748,226 C744,218 750,219 744,220 C724,222 710,240 711,262 C712,280 718,290 730,297 C718,304 706,304 698,298 C696,318 712,338 742,341 L753,318 C750,306 752,300 758,294Z`, color, { edge: 13, inside:
    pen(DAD_CURLS + " M816,246 C806,220 826,194 864,188 M944,246 C964,226 960,196 930,182 M1056,236 C1036,226 1012,228 994,240", INK, 7) + hairStrand("M848,244 C842,226 854,212 878,208 M890,248 C908,240 918,226 914,210 M962,186 C986,190 1006,202 1018,216 M780,232 C784,212 794,198 812,188 M1012,268 C1012,290 1022,312 1044,322", 5) }) + ear);
}

CHARACTER_LAYERS.mustache = {
  ...skinOf("mustache"), hairColor: "#8a4a20", hair: mustacheHair,
  head: c => onDad(solid("M752,322 C744,352 720,376 716,418 C713,456 728,478 760,492 C800,512 850,520 885,520 C935,520 985,506 1012,484 C1030,466 1034,444 1034,422 C1042,408 1040,390 1026,380 C1014,372 1010,350 1010,320 C1010,250 960,204 885,204 C808,204 764,258 752,322Z", c.skin, { edge: 13 })), drawn: [0, 323, 15, 433], shoulders: { x: 104, y: 284, side: 186, low: 330, bend: 3 }, bareFeet: () => bellFeet("#fff1d8"),
  faces: MUSTACHE_FACES, fitFace: onDad,
  hatRoom: () => 6,
};

/* ---------- His clothes ---------- */

const DAD_HEM = "C392,304 408,322 413,338 Q419,356 407,364 C424,376 433,390 430,406 C425,432 398,440 360,442 C316,446 268,447 224,447 C180,447 132,446 88,442 C50,440 23,432 18,406 C15,390 24,376 41,364 Q29,356 35,338 C40,322 56,304 77,278Z";
const DAD_ROUND = ROUND_LINE + " " + DAD_HEM, DAD_V = V_LINE + " " + DAD_HEM;
const LAPEL_L = "M78,279 C120,296 180,314 222,342 L196,364 L158,332 L148,342 Q96,318 78,279Z";
const LAPEL_R = "M370,281 C330,296 264,314 222,342 L250,364 L288,332 L298,342 Q350,318 370,281Z";

const goldChain = d => pen(d, INK, 23) + pen(d, "#f0bd2c", 13) + pen(d, INK, 5, 'stroke-dasharray="1 13"');
const turns = [0, 72, 144, 216, 288];
const bigFlower = (x, y, size = 1) => move(turns.map(a => `<ellipse cy="-26" rx="20" ry="24" transform="rotate(${a})" fill="#fdb14b" stroke="${INK}" stroke-width="9"/>`).join("") + turns.map(a => `<g transform="rotate(${a})"><ellipse cy="-26" rx="20" ry="24" fill="#fdb14b"/><ellipse cy="-24" rx="13" ry="18" fill="#fb6a42"/>${pen("M0,-9 V-22", INK, 4)}</g>`).join("") + dot(0, 0, 7, "#fbe08a"), x, y, 0, size);
const sprig = (x, y, turn, size = 1) => move(paint("M0,16 C-10,4 -10,-16 0,-28 C10,-16 10,4 0,16Z M-2,18 C-20,16 -30,4 -32,-10 C-16,-10 -4,0 -2,18Z M2,18 C20,16 30,4 32,-10 C16,-10 4,0 2,18Z", "#92b04c"), x, y, turn, size);
const grass = (x, y, size = 1) => move(paint("M-3,10 C-16,10 -20,4 -21,-2 C-12,-3 -6,0 -4,4 C-8,-6 -4,-14 0,-18 C4,-14 8,-6 4,4 C6,0 12,-3 21,-2 C20,4 16,10 3,10Z", "#4a9632"), x, y, 0, size);
const golfCart = (x, y, color, turn = 0, size = 1) => move(
  pen("M-22,-6 L-15,-32 M20,-6 L15,-32 M2,-4 V-32", INK, 5) + solid("M-25,-39 H22 Q27,-38 26,-32 H-26 Q-29,-36 -25,-39Z", color, { edge: 6 }) +
  solid("M-36,14 C-38,0 -30,-6 -20,-6 H-12 L-8,6 H4 L6,-8 H26 Q36,-6 36,14Z", color, { edge: 6 }) + pen("M-10,0 Q-6,-12 -14,-13", INK, 5) + dot(-21, 15, 8, "#fffaf0", 7) + dot(22, 15, 8, "#fffaf0", 7), x, y, turn, size);

const openShirt = (main, print, chain) => (chain ? goldChain("M172,296 C186,336 262,336 276,296") : "") +
  solid(DAD_V, main, { inside: print }) + pen("M222,344 V444", INK, 9) + button(242, 378, "#f6c23c", 9) + button(242, 418, "#f6c23c", 9) +
  solid(LAPEL_L, main, { edge: 9, inside: print }) + solid(LAPEL_R, main, { edge: 9, inside: print });

const visorLens = "M1490,146 C1540,139 1610,140 1650,148 Q1654,156 1640,156 C1636,170 1630,180 1610,184 C1590,188 1575,188 1564,174 C1556,162 1556,152 1547,152 C1538,152 1536,166 1528,175 C1515,180 1505,182 1496,174 C1490,166 1488,156 1490,146Z";

Object.assign(SHAPES, {
  flowers: ({ main }) => openShirt(main, bigFlower(92, 374) + bigFlower(350, 372, 1.1) + sprig(166, 408, 130) + sprig(280, 420, 215) + sprig(104, 310, 20, .8) + sprig(346, 304, 30, .8) + sprig(48, 424, 50, .7) + sprig(410, 424, -60, .8) + sprig(176, 340, -30, .6) + sprig(290, 344, 50, .6) + sprig(154, 432, 10, .5)),

  carts: ({ main, chain }) => openShirt(main, golfCart(94, 362, "#4f9a32") + golfCart(170, 418, "#e8402a", 0, .92) + golfCart(306, 404, "#f3b81f", -2) + golfCart(374, 356, "#e8402a", -5) +
    [[88, 306], [134, 330, .7], [64, 414], [110, 426, .8], [180, 372, .8], [272, 344, .7], [300, 354, .7], [368, 410, 1.1], [330, 306, .8], [412, 400, .7], [268, 436, .7], [48, 366, .6]].map(g => grass(...g)).join(""), chain),

  swirlhoodie: ({ main, trim, hood }) => both(solid("M80,262 C48,268 40,296 50,318 C36,330 30,350 34,366 L100,330Z", hood)) +
    solid(DAD_V, main, { inside: paint("M20,300 H86 C122,322 116,350 104,376 C96,394 94,420 94,460 H-10Z", trim) + paint("M298,460 C294,390 326,318 440,304 V354 C384,356 356,392 362,460Z", trim) + paint("M362,460 C356,392 384,356 460,352 V460Z", "#25409c") }) +
    solid("M88,262 C58,268 52,298 68,322 C120,324 176,340 222,366 C272,340 330,324 380,320 C396,298 390,268 362,262 C336,298 276,318 224,346 C174,318 114,298 88,262Z", hood) + pen("M112,306 C140,310 164,320 184,332 M342,302 C310,306 286,316 262,330", "#4f9a32", 5) +
    [176, 270].map(x => tube(`M${x},348 V402`, "#fff1d8", 12, 11) + solid(`M${x - 15},406 q4,-10 15,-8 q11,-2 15,8 q-2,10 -7,10 q0,10 -10,9 q-9,0 -8,-9 q-6,-2 -5,-10Z`, "#fff1d8", { edge: 8 })).join(""),

  rugby: ({ main, trim }) =>
    solid(DAD_V, main, { inside: paint("M0,270 H224 V386 C140,382 70,376 0,362Z", "#338a35") + paint("M0,372 C70,384 140,390 222,392 L196,424 C130,424 60,418 0,408Z", "#f96f17") + paint("M224,270 H460 V330 C360,342 290,360 224,386Z", "#1c4aa6") + paint("M224,388 C260,372 300,360 336,352 L286,422 H198Z", trim) + paint("M336,352 C370,344 410,338 460,330 V398 C400,412 340,420 284,422Z", "#fbc912") }) +
    both(solid("M78,280 C125,297 176,306 206,316 L222,336 L204,352 Q194,332 182,336 L164,352 L56,316Z", trim, { edge: 9 })) + solid("M198,352 Q200,340 224,330 Q248,340 250,352 V390 Q250,398 242,398 H206 Q198,398 198,390Z", trim, { edge: 9 }) + button(224, 366, "#f6c23c", 9),

  tracksuit: ({ main, trim }) =>
    solid(DAD_ROUND, main) + pen("M46,368 C150,398 300,398 402,368", INK, 9) + pen("M96,386 C180,406 270,406 352,386", INK, 5) + pen("M112,388 v12 M130,391 v12 M148,394 v12 M166,396 v12 M282,396 v12 M300,394 v12 M318,391 v12 M336,388 v12", INK, 4) +
    both(pen("M48,330 C70,342 88,346 108,350 M118,322 Q110,352 104,374", INK, 7) + pen("M74,386 L52,430 M106,392 Q96,424 72,436", INK, 6)) + goldChain("M138,304 C160,376 288,376 310,304") +
    pen("M224,398 L200,440 M224,398 L248,440 M224,396 C206,390 190,398 182,408 M224,396 C242,390 258,398 266,408", INK, 22) + pen("M224,398 L202,438 M224,398 L246,438 M224,396 C206,392 192,398 184,406 M224,396 C242,392 256,398 264,406", trim, 11) + dot(224, 396, 10, trim, 7),

  suit: ({ main, trim, shirt, stripes, pocket }) => {
    const bars = stripes ? [...Array(13)].map((_, i) => `<path d="M${50 + i * 29},250 L${-28 + i * 42},470" stroke="${stripes}" stroke-width="${17}"/>`).join("") : "";
    return solid(DAD_ROUND, main, { inside: bars }) +
      solid("M122,299 C170,312 278,312 326,299 L224,428Z", shirt, { edge: 9 }) + both(pen("M146,308 L188,352 L222,322", INK, 8)) +
      solid("M207,322 H241 L236,344 L250,388 L224,418 L198,388 L212,344Z", trim, { edge: 9 }) + pen("M212,344 H236", INK, 6) +
      both(solid("M88,287 L128,300 L222,430 L142,378 L160,358 L108,346Z", main, { edge: 9, inside: bars && pen("M70,300 L190,460 M100,290 L220,450 M100,340 L160,420", stripes, 13) })) + pen("M224,428 V446", INK, 9) + dot(240, 432, 7, stripes ? "#fff1d8" : "#f6c23c", 6) +
      both(pen("M92,372 L78,402", INK, 7)) + (pocket ? solid("M310,386 L326,362 L338,374 L350,360 L366,382Z", pocket, { edge: 7 }) : "");
  },

  rainbow: ({ main }) =>
    solid(DAD_ROUND, main, { inside: ["#338a35", "#fbc912", "#e8402a", "#1c4aa6"].map((color, i) => pen(`M-10,${326 + i * 31} C140,${354 + i * 31} 308,${354 + i * 31} 460,${326 + i * 31}`, color, 32)).join("") + paint("M-10,434 C140,462 308,462 460,434 V480 H-10Z", "#1c4aa6") }) +
    `<path d="${ROUND_LINE}" transform="translate(0,9)" fill="none" stroke="${INK}" stroke-width="27"/><path d="${ROUND_LINE}" transform="translate(0,8)" fill="none" stroke="${main}" stroke-width="14"/><path d="${ROUND_LINE}" transform="translate(0,8)" fill="none" stroke="#5f93d6" stroke-width="14" stroke-dasharray="4 16"/>` + both(pen("M92,368 L80,400", INK, 7)),

  birdsweater: ({ main, trim }) =>
    solid(DAD_ROUND, main) + `<path d="${ROUND_LINE}" transform="translate(0,12)" fill="none" stroke="${INK}" stroke-width="33"/><path d="${ROUND_LINE}" transform="translate(0,12)" fill="none" stroke="${main}" stroke-width="19"/><path d="${ROUND_LINE}" transform="translate(0,12)" fill="none" stroke="${INK}" stroke-width="19" stroke-dasharray="4 15"/>` +
    tube("M76,302 C110,340 160,370 206,392", trim, 17, 13) + solid("M204,376 L280,388 L274,446 Q272,456 260,455 L200,448 Q190,446 191,436Z", trim) + pen("M204,380 Q206,416 236,418 Q270,422 278,392", INK, 8) + dot(238, 404, 6, "#f6c23c", 6) +
    move(pen("M296,378 C320,388 340,390 376,388", "#e0a02a", 7) + sprig(288, 372, -50, .45) + sprig(384, 390, 80, .45) + pen("M336,376 L330,388 M350,374 L348,388", "#e0a02a", 5) +
    solid("M322,330 C318,360 332,378 356,374 C372,372 384,362 398,352 L356,330Z", "#fff1d8", { edge: 7, inside: pen("M336,354 Q346,366 360,368", "#ee8a4a", 6) }) + solid("M346,336 C360,328 376,342 418,364 C392,372 356,366 346,336Z", "#2f6fc0", { edge: 7 }) +
    solid("M312,322 L292,328 L314,334Z", "#f6c23c", { edge: 6 }) + solid("M312,336 C306,312 322,298 338,302 C352,306 356,320 360,332 C346,342 326,344 312,336Z", "#e8402a", { edge: 7 }) + dot(328, 319, 4.5, INK), -14, 34),

  /* ---------- cap, glasses, mustache ---------- */
  backcap: ({ main, dark }) => onDad(
    solid("M764,250 C776,190 824,148 895,148 C985,148 1050,196 1048,296 C1010,278 980,263 940,255 C880,243 820,244 764,250Z", main, { edge: 13 }) +
    solid("M815,246 C814,222 818,214 826,208 C838,188 858,180 880,180 C912,181 934,196 941,216 C945,230 944,242 940,255 C900,246 856,244 815,246Z", CHARACTER_LAYERS.mustache.hairColor, { edge: 10, inside:
      pen("M866,212 Q872,196 888,186 M900,216 Q902,204 912,196", INK, 5) + paint("M806,212 C850,206 900,212 950,226 V270 H806Z", main) + pen("M812,212 C856,207 902,212 942,224", INK, 9) }) + [[831, 230], [853, 229], [874, 229], [897, 232], [918, 236]].map(([x, y]) => dot(x, y, 5, dark)).join("")),
  visor: ({ main, trim, shine }) => onHead(`<g transform="matrix(1.361 0 0 1.52 -1897.5 -50)">${solid(visorLens, main, { edge: 9, inside:
    paint("M1480,190 L1500,130 H1520 L1498,190Z M1606,190 L1634,130 H1670 V190Z", shine) + paint("M1505,190 L1527,130 H1536 L1514,190Z M1556,190 L1584,130 H1606 L1574,190Z M1594,190 L1622,130 H1632 L1604,190Z", trim) + pen("M1488,146 C1540,140 1610,141 1652,149", "#fff1c4", 4) })}</g>`, 5, 20),

  sunglasses: ({ main, trim }) => onHead(fromSheet(-1885, -601,
    tube("M1645,482 L1672,538", main, 6, 8) + solid("M1506,470 C1530,464 1560,468 1580,470 C1605,468 1630,470 1646,477 L1645,489 C1638,490 1636,500 1628,504 C1612,512 1592,510 1584,498 C1578,488 1580,480 1576,478 C1566,474 1560,477 1558,482 C1552,496 1540,504 1522,504 C1508,502 1502,490 1506,470Z", main, { edge: 7 }) +
    solid("M1512,476 Q1534,470 1552,476 C1550,490 1538,498 1525,497 C1513,496 1510,486 1512,476Z", trim, { edge: 4, inside: paint("M1505,505 L1535,465 H1500Z", "#fdb63e") }) + solid("M1586,478 C1600,474 1620,476 1632,480 C1630,494 1616,502 1602,501 C1590,500 1584,490 1586,478Z", trim, { edge: 4, inside: paint("M1580,506 L1616,470 H1580Z", "#fdb63e") }))),

  mustache: ({ main }) => onHead(solid("M88,252 C80,270 84,292 108,298 C130,316 180,320 215,314 C240,308 256,298 266,288 C282,292 298,302 322,300 C345,296 352,268 338,256 C338,268 326,268 318,260 C300,240 270,232 246,238 C228,242 220,262 196,270 C180,274 160,272 148,250 C146,246 144,246 140,246 C122,246 116,262 100,262 C90,262 88,258 88,252Z", main, { edge: 13, inside:
    hairStrand("M252,257 C282,254 302,284 326,282 M104,280 C116,280 126,274 136,268 M142,298 Q152,292 160,284 M178,302 Q184,294 186,284 M210,276 Q212,286 217,292") }) + pen("M112,298 Q130,292 141,283 M236,271 Q250,274 262,284", INK, 6), 18, 12),

  /* ---------- shoes ---------- */
  slides: ({ main, trim }, skin) => both(solid("M118,420 V474 H176 V420Z", skin) + solid("M78,484 C78,456 108,450 134,452 C170,454 188,466 186,484 Q184,503 132,503 Q78,503 78,484Z", main, { edge: 9 }) + solid("M94,482 C98,464 132,460 150,480 Q122,474 94,482Z", trim, { edge: 5 }) + paint("M98,488 Q120,480 142,488 Q120,494 98,488Z", skin)),
  dressshoes: ({ main, trim }, skin) => both(solid("M118,420 V474 H176 V420Z", skin) + solid("M78,488 C80,466 108,468 126,452 Q150,464 180,450 Q190,470 186,494 Q184,503 172,503 H92 Q78,503 78,488Z", main, { edge: 9 }) + pen("M96,482 Q104,474 118,474", trim, 6) + pen("M84,494 H182", INK, 5)),
});

/* The brim of his backwards cap goes behind his hair */
BEHIND_HAIR.backcap = ({ main }) => onDad(solid("M1036,288 C1078,302 1110,332 1111,358 C1111,382 1092,395 1072,395 C1066,362 1046,326 1016,302Z", main, { edge: 13 }));

Object.assign(CLOSE_UP, {
  backcap: "112 -26 330 236", visor: "105 109 228 138", sunglasses: "132 -8 232 150", mustache: "76 184 270 110",
  slides: "68 408 128 104", dressshoes: "68 408 128 104", flowers: "4 262 440 196", swirlhoodie: "4 240 440 220",
});
