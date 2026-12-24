/* ============================================================
   THE MUSTACHE BLOB. His head, faces, and hair, then the
   drawings for his own clothes. His mustache is an accessory:
   it is an item in his list in wardrobe.js, like a hat.
   Uses the drawing tools from blob.js.
   ============================================================ */

/* His head is drawn at the size of his original picture, then fitted to the shared body */
const onHead = art => `<g transform="translate(-1,-21) scale(.9)">${art}</g>`;

const HEAD = "M130,190 C116,212 102,232 97,250 C88,275 84,295 84,312 C88,362 160,390 245,390 C330,390 408,360 412,310 L405,284 C420,262 422,232 400,216 L352,196 L352,100 C300,56 180,56 140,110Z";

/* ---------- Faces ---------- */

const BROW_L = "M142,150 Q150,148 158,150 L200,155 Q208,157 209,164 L210,184 Q209,190 202,190 L142,186 Q134,186 134,178 C134,166 136,154 142,150Z";
const BROW_R = "M232,150 L298,137 Q312,137 316,148 L320,172 Q320,179 312,180 L236,188 Q228,188 227,180 L225,158 Q226,152 232,150Z";
const brows = (lift = 0) => `<g transform="translate(0,${lift})">${paint(BROW_L + BROW_R, INK)}</g>`;
const NOSE_LINE = "M211,208 C180,210 150,222 148,244 C148,262 164,271 182,271 C205,271 222,258 234,240";
const nose = c => paint(NOSE_LINE + "Z", c.skin) + pen(NOSE_LINE, INK, 11);
const WINK_L = "M140,180 L140,204 C144,216 150,222 156,224 C170,212 190,208 208,206 L209,180Z";
const WINK_R = "M232,182 C230,215 250,236 276,236 C302,236 320,215 318,176Z";
const teethLines = pen("M200,308 L210,346", "#d9a35c", 4) + pen("M243,300 L260,342", INK, 5);
const GRIN = "M150,310 C190,322 250,308 308,280 C304,328 264,354 222,354 C190,354 164,340 150,310Z";

const MUSTACHE_FACES = {
  smirk: c => solid(WINK_L, "#fff1d8", { inside: dot(197, 197, 13, INK) }) + solid(WINK_R, "#fff1d8", { inside: dot(302, 194, 15, INK) }) +
    `<g class="blink">${paint(WINK_L + WINK_R, c.skin, `stroke="${c.skin}" stroke-width="13"`)}${pen("M142,204 C158,214 185,210 205,202 M236,206 C256,222 296,220 316,200", INK, 8)}</g>` +
    brows() + nose(c) + solid(GRIN, "#fff1d8", { inside: teethLines, edge: 12 }),

  happy: c => pen("M142,212 C152,186 186,184 204,204 M236,214 C250,180 300,178 316,210", INK, 12) + brows(-14) + nose(c) +
    solid("M146,304 C190,318 252,304 314,274 C316,334 268,364 224,364 C184,364 154,342 146,304Z", INK, { edge: 12, inside: paint("M170,350 C196,326 250,326 280,346 L260,380 H190Z", "#d2553c") + paint("M140,296 C190,310 252,300 320,266 L316,304 C262,332 200,336 158,330Z", "#fff1d8") + pen("M236,300 L242,326", INK, 5) }),

  surprised: c => solid("M176,178 C200,178 210,192 210,208 C190,212 166,222 156,234 C142,228 138,216 138,206 C138,190 154,178 176,178Z", "#fff1d8", { inside: dot(178, 204, 11, INK) }) +
    solid("M276,172 C304,172 320,186 320,206 C320,226 302,240 276,240 C250,240 232,226 232,206 C232,186 248,172 276,172Z", "#fff1d8", { inside: dot(276, 206, 14, INK) }) + brows(-24) + nose(c) +
    solid("M224,312 C244,312 254,322 254,336 C254,350 242,358 224,358 C206,358 194,350 194,336 C194,322 204,312 224,312Z", INK, { inside: `<ellipse cx="224" cy="360" rx="22" ry="13" fill="#d2553c"/>` }),

  sleepy: c => pen("M142,202 C154,218 186,216 204,204 M236,206 C254,226 298,224 316,202", INK, 12) + brows(4) + nose(c) + `<ellipse cx="224" cy="334" rx="16" ry="14" fill="${INK}"/>`,

  chewing: c => pen("M142,212 C152,186 186,184 204,204 M236,214 C250,180 300,178 316,210", INK, 12) + brows(-8) + nose(c) +
    `<g class="munchA">${pen("M172,330 C190,342 206,322 224,330 C240,340 256,320 274,326", INK, 11)}</g>
     <g class="munchB">${solid("M184,328 C200,316 250,314 266,324 C258,350 196,354 184,328Z", INK, { inside: paint("M176,310 H274 V328 H176Z", "#fff1d8") })}</g>`,
};

/* ---------- Hair: one drawing for a bare head, one for under a cap ---------- */

const hairStrand = (d, width = 4) => pen(d, "#4c2a12", width);
const fromSheet = (x, y, art) => `<g transform="matrix(1.361 0 0 1.39 ${x} ${y})">${art}</g>`;      // traced from the outfit picture

function mustacheHair(color, hat) {
  if (hat) return onHead(
    solid("M196,110 C190,128 178,142 160,150 L142,160 L136,196 C116,196 98,184 100,162 C106,170 116,168 122,162 C108,150 104,130 112,112 C118,102 126,98 134,96 C130,110 138,120 150,117 C165,114 180,112 196,110Z", color, { edge: 12, inside: pen("M118,118 C122,136 138,144 156,140", INK, 6) }) +
    solid("M340,126 C348,160 344,200 354,220 C364,238 384,236 394,231 C412,228 422,250 412,284 C436,286 448,262 434,238 C446,232 450,212 442,184 C432,196 414,194 404,178 L400,150Z", color, { edge: 12, inside: hairStrand("M366,152 C372,180 385,208 418,210", 5) + pen("M424,217 L444,208", INK, 5) }));
  return onHead(fromSheet(-1897.5, -34,
    solid("M1489,158 C1470,158 1461,146 1461,132 C1467,137 1474,138 1484,135 C1470,130 1463,118 1466,102 C1468,94 1472,89 1477,87 C1476,95 1480,101 1488,101 C1482,82 1488,65 1503,62 C1500,72 1506,80 1514,77 C1520,74 1520,62 1526,55 C1538,38 1572,32 1596,48 C1603,36 1620,34 1632,42 C1642,48 1646,58 1643,70 C1664,64 1690,78 1700,100 C1705,114 1704,126 1700,140 C1706,144 1712,142 1714,140 C1728,145 1732,162 1726,176 C1722,185 1716,188 1711,189 C1720,204 1710,222 1686,222 C1695,212 1698,200 1691,188 C1687,180 1680,182 1674,184 C1660,186 1650,176 1648,160 C1648,140 1648,112 1632,100 C1622,93 1612,95 1602,93 C1585,86 1560,86 1542,93 C1536,108 1528,118 1512,124 C1500,128 1494,140 1489,158Z", color, { edge: 9, inside:
      pen("M1546,90 C1556,62 1588,62 1601,92", INK, 6) + pen("M1598,48 C1610,56 1616,68 1613,80 M1643,66 Q1636,69 1631,74 M1488,100 C1500,108 1514,107 1524,102 M1680,116 C1684,130 1692,138 1704,140 M1684,156 C1700,162 1714,156 1718,146", INK, 5) + hairStrand("M1632,86 C1660,88 1671,105 1671,125 C1672,140 1676,150 1684,156 M1524,76 C1534,60 1548,55 1566,55 M1480,112 C1490,120 1502,120 1512,118 M1666,154 C1674,168 1686,172 1698,170", 2.6) })));
}

CHARACTER_LAYERS.mustache = {
  ...skinOf("mustache"), hairColor: "#7a4520", hair: mustacheHair,
  head: c => onHead(solid(HEAD, c.skin, { edge: 12 })), drawn: [-28, 322, 15, 433],
  faces: MUSTACHE_FACES, fitFace: onHead,
  hatRoom: () => 6,
};

/* ---------- His clothes ---------- */

const DAD_HEM = "L412,344 Q420,358 403,367 C414,382 424,396 427,408 Q430,430 404,435 C350,442 290,447 224,447 C158,447 98,442 44,435 Q18,430 21,408 C24,396 34,382 45,367 Q28,358 36,344 L77,278Z";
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
  backcap: ({ main, dark }) => onHead(
    solid("M300,24 C306,8 334,10 342,34Z", main, { edge: 12 }) + solid("M146,112 C160,60 200,20 270,18 C340,16 400,60 409,120 C412,135 410,148 406,160 C360,128 290,106 215,106 C190,106 168,108 146,112Z", main, { edge: 12 }) + pen("M354,48 C368,80 366,110 358,128", dark, 5) +
    solid("M200,78 C216,34 298,30 309,88Z", "#7a4520", { edge: 11, inside: hairStrand("M242,70 Q248,60 258,56 M266,70 Q274,62 282,62") }) + solid("M194,78 C230,70 280,74 312,88 L304,116 C270,107 215,104 184,108 C186,92 190,82 194,78Z", main, { edge: 10 }) + [[207, 91], [229, 89], [251, 90], [273, 93], [291, 98]].map(([x, y]) => dot(x, y, 5, INK)).join("")),

  visor: ({ main, trim, shine }) => onHead(`<g transform="matrix(1.361 0 0 1.52 -1897.5 -50)">${solid(visorLens, main, { edge: 9, inside:
    paint("M1480,190 L1500,130 H1520 L1498,190Z M1606,190 L1634,130 H1670 V190Z", shine) + paint("M1505,190 L1527,130 H1536 L1514,190Z M1556,190 L1584,130 H1606 L1574,190Z M1594,190 L1622,130 H1632 L1604,190Z", trim) + pen("M1488,146 C1540,140 1610,141 1652,149", "#fff1c4", 4) })}</g>`),

  sunglasses: ({ main, trim }) => onHead(fromSheet(-1885, -601,
    tube("M1645,482 L1672,538", main, 6, 8) + solid("M1506,470 C1530,464 1560,468 1580,470 C1605,468 1630,470 1646,477 L1645,489 C1638,490 1636,500 1628,504 C1612,512 1592,510 1584,498 C1578,488 1580,480 1576,478 C1566,474 1560,477 1558,482 C1552,496 1540,504 1522,504 C1508,502 1502,490 1506,470Z", main, { edge: 7 }) +
    solid("M1512,476 Q1534,470 1552,476 C1550,490 1538,498 1525,497 C1513,496 1510,486 1512,476Z", trim, { edge: 4, inside: paint("M1505,505 L1535,465 H1500Z", "#fdb63e") }) + solid("M1586,478 C1600,474 1620,476 1632,480 C1630,494 1616,502 1602,501 C1590,500 1584,490 1586,478Z", trim, { edge: 4, inside: paint("M1580,506 L1616,470 H1580Z", "#fdb63e") }))),

  mustache: ({ main }) => onHead(solid("M88,252 C80,270 84,292 108,298 C130,316 180,320 215,314 C240,308 256,298 266,288 C282,292 298,302 322,300 C345,296 352,268 338,256 C338,268 326,268 318,260 C300,240 270,232 246,238 C228,242 220,262 196,270 C180,274 160,272 148,250 C146,246 144,246 140,246 C122,246 116,262 100,262 C90,262 88,258 88,252Z", main, { edge: 13, inside:
    hairStrand("M252,257 C282,254 302,284 326,282 M104,280 C116,280 126,274 136,268 M142,298 Q152,292 160,284 M178,302 Q184,294 186,284 M210,276 Q212,286 217,292") }) + pen("M112,298 Q130,292 141,283 M236,271 Q250,274 262,284", INK, 6)),

  /* ---------- shoes ---------- */
  slides: ({ main, trim }, skin) => both(solid("M118,420 V474 H176 V420Z", skin) + solid("M78,484 C78,456 108,450 134,452 C170,454 188,466 186,484 Q184,503 132,503 Q78,503 78,484Z", main, { edge: 9 }) + solid("M94,482 C98,464 132,460 150,480 Q122,474 94,482Z", trim, { edge: 5 }) + paint("M98,488 Q120,480 142,488 Q120,494 98,488Z", skin)),
  dressshoes: ({ main, trim }, skin) => both(solid("M118,420 V474 H176 V420Z", skin) + solid("M78,488 C80,466 108,468 126,452 Q150,464 180,450 Q190,470 186,494 Q184,503 172,503 H92 Q78,503 78,488Z", main, { edge: 9 }) + pen("M96,482 Q104,474 118,474", trim, 6) + pen("M84,494 H182", INK, 5)),
});

/* The brim of his backwards cap goes behind his hair */
BEHIND_HAIR.backcap = ({ main }) => onHead(solid("M396,150 C440,162 478,190 473,220 C470,240 452,244 430,240 L390,200Z", main, { edge: 12 }));

Object.assign(CLOSE_UP, {
  backcap: "112 -26 330 236", visor: "102 90 228 138", sunglasses: "132 -10 232 150", mustache: "58 180 270 110",
  slides: "68 408 128 104", dressshoes: "68 408 128 104", flowers: "4 262 440 196", swirlhoodie: "4 240 440 220",
});
