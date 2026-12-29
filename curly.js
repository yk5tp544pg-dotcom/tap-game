/* ============================================================
   THE CURLY BLOB. (She had curls at first. Now her hair is feathered.) Her head, faces, and hair, then the drawings
   for her own clothes. Her straw hat and glasses come on and off.
   Uses the drawing tools from blob.js, and a few patterns from
   mustache.js and sunglasses.js.
   ============================================================ */

/* Her head is traced from her picture, at that size, then fitted to the shared body */
const onCurl = art => `<g transform="translate(-931.2,-87.4) scale(.8)">${art}</g>`;
/* Her hat and glasses are drawn at the size of the outfit picture */
const onCurly = (art, x = 0, y = 0) => `<g transform="translate(-26.9,-10) scale(1.3) translate(${x},${y})">${art}</g>`;

/* ---------- Faces ---------- */

const CURL_EYE_L = "M1347,367 C1356,358 1382,353 1402,356 C1416,360 1418,372 1414,380 C1406,392 1390,395 1378,395 C1360,394 1347,382 1347,367Z", CURL_EYE_R = "M1443,370 C1446,357 1462,349 1484,348 C1504,348 1514,355 1515,365 C1513,380 1496,390 1470,390 C1450,390 1441,384 1443,370Z";
const curlyLashes = paint("M1358,352 C1351,354 1344,350 1341,344 C1337,353 1343,363 1351,365Z M1351,361 C1342,363 1334,361 1329,356 C1328,367 1339,376 1350,374Z M1500,347 C1513,347 1520,342 1524,334 C1530,342 1524,353 1514,357Z M1511,356 C1520,356 1526,352 1531,347 C1535,356 1525,366 1511,366Z", INK);
const curlyBrows = lift => pen(`M1484,${311 - lift} C1493,${311 - lift} 1502,${315 - lift} 1507,${321 - lift}`, "#a8752e", 6);

const CURLY_FACES = {
  smirk: c => irisEye(CURL_EYE_L, 1400, 371, 16, "#3f8f1c") + irisEye(CURL_EYE_R, 1497, 364, 16, "#3f8f1c") +
    `<g class="blink">${paint(CURL_EYE_L + CURL_EYE_R, c.skin, `stroke="${c.skin}" stroke-width="13"`)}${pen("M1348,372 C1360,388 1400,388 1414,372 M1444,370 C1458,386 1502,382 1514,364", INK, 10)}</g>` + pen("M1348,361 C1362,351 1390,348 1407,354 M1445,361 C1456,346 1486,341 1508,350", INK, 11) + curlyLashes + curlyBrows(0) +
    solid("M1393,440 C1430,444 1464,434 1494,414 C1490,444 1470,468 1438,468 C1414,468 1398,456 1393,440Z", "#fffaf0", { edge: 11 }) + pen("M1386,434 C1430,440 1466,430 1495,412", INK, 9.5),
  ...closedFaces({ l: [1381, 375, 33], r: [1479, 370, 36], mouth: [1441, 437, 54], tilt: 20, brows: curlyBrows, over: curlyLashes, teeth: "#fffaf0", line: 10.5 }),
};

/* ---------- Hair: feathered layers down to her shoulders, with bangs ---------- */

const FEATHER_AMBER = "#dc9540", FEATHER_DARK = "#bd7630";
/* A pointed gap between two locks: thick where it starts (x, y) and thin where it ends */
const curlyGap = (x, y, cx, cy, tx, ty, w = 5, color = INK) => { const a = Math.atan2(cy - y, cx - x), dx = w * Math.sin(a), dy = -w * Math.cos(a); return paint(`M${x + dx},${y + dy} Q${cx + dx * .8},${cy + dy * .8} ${tx},${ty} Q${cx - dx * .8},${cy - dy * .8} ${x - dx},${y - dy}Z`, color); };

const curlyHair = color => onCurl(solid("M1528,196 C1524,172 1506,160 1476,161 C1420,163 1366,194 1336,236 C1318,262 1310,280 1306,297 C1284,310 1268,334 1266,362 C1264,384 1274,406 1276,430 C1278,448 1262,464 1239,462 C1240,474 1250,484 1262,489 C1254,494 1246,494 1240,494 C1246,512 1272,524 1306,524 C1332,524 1346,508 1350,484 L1440,440 L1518,486 C1508,502 1510,520 1520,530 C1554,532 1584,522 1598,506 C1612,518 1644,520 1655,504 C1646,504 1640,500 1636,494 C1654,488 1664,478 1667,466 C1650,472 1634,464 1634,446 C1636,430 1646,414 1645,396 C1644,380 1632,368 1631,354 C1632,300 1616,244 1590,214 C1570,194 1546,192 1528,196Z", color, { edge: 13, inside:
  paint("M1336,340 C1308,364 1298,396 1312,430 C1316,470 1314,500 1286,518 C1334,526 1352,500 1352,484 L1322,450Z M1552,350 C1584,366 1596,404 1590,444 C1580,420 1562,404 1552,380Z M1572,426 C1584,460 1566,484 1548,492 C1528,502 1520,514 1518,530 C1504,506 1518,488 1540,476 C1560,462 1570,446 1572,426Z M1602,462 C1610,474 1618,494 1646,504 C1626,518 1608,510 1598,502Z", FEATHER_AMBER) +
  paint("M1330,344 C1312,364 1304,390 1312,420 L1332,372Z M1552,350 C1572,370 1586,392 1588,408 C1570,402 1556,384 1552,370Z", FEATHER_DARK) +
  curlyGap(1332, 340, 1304, 360, 1288, 430, 5, DARK_STRAND) + curlyGap(1326, 466, 1328, 488, 1310, 505, 5, DARK_STRAND) + curlyGap(1254, 492, 1286, 488, 1298, 454) + curlyGap(1284, 516, 1306, 506, 1310, 471) +
  pen("M1556,372 C1580,404 1590,428 1584,452 C1580,470 1572,480 1562,488", INK, 8) + curlyGap(1518, 526, 1564, 514, 1580, 485) + curlyGap(1592, 512, 1606, 494, 1602, 458) + curlyGap(1650, 497, 1628, 498, 1616, 484) + curlyGap(1580, 362, 1614, 396, 1627, 451, 6) }));

const curlyBangs = color => onCurl(
  /* the right side, tucked behind her ear */
  paint("M1512,206 C1502,252 1506,288 1524,312 C1546,338 1584,346 1608,370 L1628,392 L1630,340 C1626,290 1612,244 1586,216 C1566,198 1544,198 1528,200Z", color) + paint("M1520,208 C1512,250 1516,278 1534,298 C1558,324 1594,338 1622,356 C1606,336 1600,316 1602,294 L1625,340 C1622,290 1604,236 1578,214 C1558,200 1536,202 1520,208Z", "#eda63f") + paint("M1518,226 C1512,262 1520,284 1540,300 C1556,312 1572,316 1584,322 C1570,286 1558,246 1522,222Z", FEATHER_DARK) +
  curlyGap(1522, 214, 1572, 208, 1592, 274, 6, DARK_STRAND) + curlyGap(1518, 220, 1534, 252, 1550, 298, 4, DARK_STRAND) + curlyGap(1520, 220, 1558, 236, 1586, 323, 7) + curlyGap(1628, 346, 1602, 324, 1599, 299, 6) +
  /* the bangs, swept to the left */
  paint("M1530,198 C1510,230 1508,264 1504,280 C1494,308 1470,323 1446,323 C1438,323 1434,321 1430,318 C1416,323 1404,322 1397,318 C1380,322 1366,322 1350,317 C1334,328 1330,348 1328,366 L1290,372 L1272,362 L1280,320 L1310,296 L1342,238 L1400,186 L1476,166 L1512,174Z", color) +
  paint("M1524,206 C1480,180 1412,186 1376,230 C1362,246 1352,262 1350,276 C1374,268 1386,256 1392,246 C1390,268 1374,290 1354,304 C1406,292 1444,262 1452,248 C1470,234 1496,222 1518,220Z", "#f0ad4a") + paint("M1520,210 C1484,194 1450,202 1430,236 C1416,262 1400,286 1380,298 C1420,284 1440,254 1450,242 C1470,230 1496,220 1518,220Z", FEATHER_DARK) + paint("M1496,218 C1472,238 1466,264 1462,286 C1458,300 1452,308 1446,314 C1474,304 1482,284 1484,262 C1486,244 1494,230 1504,222Z", FEATHER_AMBER) +
  curlyGap(1518, 208, 1412, 154, 1356, 256, 6, DARK_STRAND) + curlyGap(1512, 214, 1454, 210, 1438, 272, 6, DARK_STRAND) + curlyGap(1516, 216, 1482, 222, 1476, 252, 4, DARK_STRAND) +
  paint("M1520,204 C1484,186 1452,192 1430,216 C1408,248 1396,290 1353,303 C1362,308 1374,304 1384,300 C1414,280 1420,252 1438,226 C1456,200 1484,200 1518,216Z", INK) + curlyGap(1304, 298, 1352, 288, 1374, 255, 5) + curlyGap(1400, 319, 1424, 308, 1433, 283) + curlyGap(1436, 320, 1458, 304, 1464, 277) +
  pen("M1514,214 C1503,250 1508,276 1498,296 C1486,314 1466,323 1446,323 C1438,323 1434,321 1430,318 C1416,323 1404,322 1397,318 C1380,322 1366,322 1350,317 C1322,320 1300,332 1288,352 M1350,318 C1334,328 1330,348 1328,372", INK, 9.5) + curlyGap(1291, 344, 1276, 360, 1276, 380, 5) +
  pen("M1514,214 C1503,254 1506,288 1524,312 C1546,340 1584,346 1608,372", INK, 9.5) + curlyGap(1604, 366, 1630, 388, 1636, 418, 5));

CHARACTER_LAYERS.curly = {
  ...skinOf("curly"), hairColor: "#fdc859", hair: curlyHair, bangs: curlyBangs, hairOverClothes: true,
  head: c => onCurl(solid("M1336,340 C1334,366 1318,380 1317,416 C1316,446 1334,474 1364,488 C1392,502 1420,507 1444,507 C1480,507 1512,498 1536,482 C1560,464 1566,442 1566,412 C1562,394 1553,376 1553,350 C1552,290 1510,240 1444,240 C1380,240 1340,290 1336,340Z", c.skin, { edge: 13 })), drawn: [34, 318, 18, 429], headLift: 7, bareFeet: () => bellFeet(CREAMY),
  faces: CURLY_FACES, fitFace: onCurl,
  hatRoom: () => 6,
};

/* ---------- Her clothes ---------- */

const CURLY_VEE = "M101,284 C130,300 170,308 190,314 L224,354 L258,314 C278,308 316,300 345,284";
const CURLY_V = HER_TOP.replace(HER_NECK, CURLY_VEE);

const leafy = (x, y, turn, size = 1, color = "#3f6b3a", edge = 4) => move(`<ellipse rx="7" ry="15" fill="${color}" ${edge ? `stroke="${INK}" stroke-width="${edge}"` : ""}/>`, x, y, turn, size);
const blossom = (x, y, size, color, middle, edge = 0) => move((edge ? turns.map(a => `<ellipse cy="-15" rx="11" ry="13" transform="rotate(${a})" fill="${color}" stroke="${INK}" stroke-width="${edge * 2}"/>`).join("") : "") + turns.map(a => `<ellipse cy="-15" rx="11" ry="13" transform="rotate(${a})" fill="${color}"/>`).join("") + dot(0, 0, 7, middle, edge ? 3 : 0), x, y, 0, size);
const scatter = (spots, draw) => spots.map((s, i) => draw(...s, i)).join("");
const ribbed = (d, width, color, line) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width + 10}"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/><path d="${d}" fill="none" stroke="${line}" stroke-width="${width}" stroke-dasharray="4 15"/>`;
const ribs = (color, line, y = 412) => ({ hem: ribbed(curve(y), 28, color, line), neck: `<g transform="translate(0,11)">${ribbed(HER_NECK, 18, color, line)}</g>` });
const collar = (color, inside = "") => both(solid("M100,284 C130,300 170,308 192,314 L222,350 L196,342 L156,356 Q112,328 88,302Z", color, { edge: 8, inside }));

const weave = (d, width = 9) => pen(d, "#d9922c", 2.5) + `<path d="${d}" fill="none" stroke="#d9922c" stroke-width="${width}" stroke-dasharray="2.2 12"/>`;
BEHIND_HAIR.strawhat = ({ trim }) => onCurly(solid("M52,184 C20,164 9,130 14,100 C20,70 60,50 96,51 L300,104 C345,118 377,150 375,174 C373,196 358,210 342,219 L300,160 L110,150Z", trim, { edge: THIN, inside:
  ["M60,200 C20,160 20,90 80,76 C100,72 120,80 140,92", "M76,190 C36,150 44,96 86,90 C104,88 118,94 130,102", "M86,170 C58,146 64,112 92,106 C106,104 116,108 124,112", "M300,130 C340,140 366,170 344,226", "M290,138 C330,150 348,180 328,214"].map(d => pen(d, "#a8671a", 3) + `<path d="${d}" fill="none" stroke="#a8671a" stroke-width="11" stroke-dasharray="2.2 11"/>`).join("") }));

const curlyShades = (item, frame, lenses, dx, dy, arm = "") => eyewear(dx, dy, frame, lenses, item, arm, onCurly);

Object.assign(SHAPES, {
  folkblouse: ({ main, trim }) =>
    solid(CURLY_V, main) + pen("M224,354 V430", INK, 8) + both(pen("M94,316 q10,8 20,8 t20,8 t20,4 t18,8 q10,4 12,16 t8,14 t8,14 t2,16 t0,16 t4,14", INK, 4.5) + [[104, 306, 70], [126, 314, 72], [148, 321, 74], [170, 328, 76], [190, 344, 30], [200, 362, 25], [208, 382, 14], [210, 402, 0], [210, 420, 0]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="8.5" transform="rotate(${-a} ${x} ${y})" fill="${trim}"/>`).join("") +
      pen("M146,378 L178,412", INK, 4) + leafy(100, 346, -40, 1) + leafy(150, 408, 75, 1.2) + leafy(172, 390, 5, 1) + blossom(132, 366, 1.15, "#f4502f", "#ffef8a", 5)),

  heartsweater: ({ main, trim }) => {
    const r = ribs(main, "#cf9f62");
    return solid(HER_TOP, main, { inside: r.hem }) + r.neck + both(pen("M212,388 C186,376 160,372 128,362 M150,370 C150,356 146,350 144,342", "#3f6b3a", 5) + leafy(150, 344, -12) + leafy(118, 376, 80) + leafy(152, 390, 20) + solid("M122,358 C104,352 100,336 104,322 L114,330 L122,316 L130,328 L140,322 C142,340 138,354 122,358Z", trim, { edge: 4 }) + solid("M222,388 C204,370 178,378 182,390 C188,400 206,398 222,388Z", "#5c8a4e", { edge: 4 })) + dot(224, 388, 7, "#5c8a4e", 4) +
      solid("M224,374 C196,354 186,340 192,328 C200,314 218,318 224,332 C230,318 248,314 256,328 C262,340 252,354 224,374Z", trim, { edge: 6 });
  },

  guitartee: ({ main, trim }) =>
    solid(HER_TOP, main, { inside: jeans("#6fa3d2") + `<path d="${HER_NECK}" transform="translate(0,14)" fill="none" stroke="${trim}" stroke-width="3.5"/>` }) + pen("M130,318 L186,364 M112,342 L180,372 M108,366 L178,382 M322,318 L272,360 M340,342 L276,370 M342,366 L280,380", trim, 4) +
    [[104, 324, 13], [350, 324, 13], [100, 384, 18], [344, 384, 18]].map(([x, y, r]) => badgeStar(x, y, r, trim, 1)).join("") +
    paint("M212,322 C220,308 240,312 242,324 L238,340 C250,346 252,356 250,366 L262,392 L252,410 H240 L228,396 L214,410 H198 L208,386 C196,376 196,356 206,346 C198,348 196,340 204,336Z", trim) + pen("M206,392 C196,380 212,370 222,380 C226,370 236,376 232,386 C232,398 214,404 206,392Z", main, 5) + paint("M206,392 C196,380 212,370 222,380 C226,370 236,376 232,386 C232,398 214,404 206,392Z", trim) + pen("M226,382 L292,328", main, 9) + pen("M226,382 L292,328 M288,326 L298,322", trim, 5) + pen("M232,350 L250,360", main, 3.5),

  gingham: ({ main, trim }) => {
    const checks = `<g opacity=".62">${[-3, -2, -1, 0, 1, 2, 3, 4].map(i => pen(`M${202 + i * 34},280 L${198 + i * 52},440`, main, 17)).join("")}</g><g opacity=".62">${[276, 308, 340, 372].map(y => pen(curve(y), main, 17)).join("")}</g>`;
    return solid(CURLY_V, trim, { inside: checks + jeans("#6fa3d2") }) + pen("M206,350 V418 M242,350 V418", INK, 6) + [366, 386, 406].map(y => dot(224, y, 7, "#fffaf0", 5)).join("") + collar(trim, checks);
  },

  dollshirt: ({ main, trim, skin }) =>
    solid(HER_TOP, main, { inside: jeans("#6fa3d2") + scatter([[120, 318, 6], [92, 340, 6], [106, 374, 7], [66, 382, 6], [140, 354, 7], [142, 398, 8], [96, 402, 5], [164, 320, 5], [328, 318, 6], [356, 342, 6], [340, 374, 6], [384, 382, 6], [306, 354, 7], [306, 398, 8], [354, 402, 5], [284, 320, 5]], (x, y, r) => dot(x, y, r, trim)) }) + badgeStar(130, 334, 15, trim, 1) + badgeStar(318, 334, 15, trim, 1) +
    solid("M224,346 C192,346 184,364 182,384 C168,392 172,410 190,408 C196,406 198,402 198,400 C212,412 236,412 250,400 C250,402 252,406 258,408 C276,410 280,392 266,384 C264,364 256,346 224,346Z", skin, { edge: 6 }) + pen("M198,400 C194,388 200,374 204,366 M250,400 C254,388 248,374 244,366 M204,366 q8,8 14,0 q8,8 14,-1 q6,6 12,1", INK, 4) + dot(214, 382, 4, INK) + dot(234, 382, 4, INK) + pen("M216,393 Q224,400 232,393", INK, 4) +
    both(solid("M222,340 C206,318 186,316 184,330 C182,350 190,356 222,342Z", trim, { edge: 6 })) + dot(224, 341, 8, trim, 5),

  tulipblouse: ({ main, trim }) => {
    const tulip = (x, y, i) => move(pen("M0,6 V18", "#6e6a4c", 3) + leafy(-6, 14, -50, .5, "#6e6a4c", 0) + leafy(6, 14, 50, .5, "#6e6a4c", 0) + paint("M-8,-6 L-3,-2 L0,-8 L3,-2 L8,-6 C9,4 5,8 0,8 C-5,8 -9,4 -8,-6Z", trim), x, y, i % 2 ? 12 : -10);
    const print = scatter([[92, 340], [70, 374], [118, 372], [96, 398], [150, 392], [162, 360], [188, 404], [44, 392], [262, 404], [290, 364], [302, 396], [330, 370], [354, 396], [356, 344], [384, 376], [406, 396], [128, 404], [330, 404]], tulip);
    return solid(CURLY_V, main, { inside: print + jeans("#6fa3d2") }) + both(fluff([[96, 312], [116, 328], [140, 340], [166, 344], [190, 338]], 12, main) + paint("M103,290 C134,304 172,312 192,318 L212,344 C180,350 126,334 92,308Z", main) + dot(120, 312, 4, trim) + dot(146, 324, 4, trim) + dot(172, 330, 4, trim)) + pen(CURLY_VEE, INK, 11) +
      both(pen("M224,356 C200,360 184,382 194,388 C206,390 218,374 224,358 M224,358 L212,418", INK, 16)) + both(pen("M224,356 C200,360 184,382 194,388 C206,390 218,374 224,358 M224,358 L212,418", "#fff6e2", 7)) + dot(224, 356, 9, "#fff6e2", 5);
  },

  flowersweater: ({ main, trim }) => {
    const r = ribs(main, "#3d0f1f", 404), sprigs = scatter([[172, 344, 70], [150, 392, -30], [268, 344, 30], [300, 386, 40], [86, 392, -20], [366, 384, 20], [206, 392, -30]], (x, y, a) => move(leafy(-8, 0, -40, .7, trim, 0) + leafy(8, 0, 40, .7, trim, 0) + leafy(0, -12, 0, .6, trim, 0) + pen("M0,14 V-6", trim, 3), x, y, a));
    return solid(HER_TOP, main, { inside: sprigs + scatter([[124, 346], [222, 352], [326, 344], [70, 366], [382, 368], [168, 374], [268, 380], [340, 398, .7], [108, 392, .8]], (x, y, s) => blossom(x, y, typeof s === "number" && s < 1 && s > 0 ? s : .95, trim, main)) + r.hem + paint(curve(424) + " V480 H-10Z", "#6fa3d2") + pen(curve(424), INK, 7) }) + r.neck;
  },

  bagblouse: ({ main, trim, bag }) =>
    solid(CURLY_V, main, { inside: jeans("#6fa3d2") + fluff(along(20, [0, 386], [224, 426], [448, 386]), 11, "#fff3dc") + pen(curve(372), main, 20) + pen(curve(381), INK, 3) + `<path d="${CURLY_VEE}" transform="translate(0,9)" fill="none" stroke="#fff3dc" stroke-width="7"/>` }) + pen("M224,354 V404", INK, 6) + both([350, 368, 386, 402].map((y, i) => dot(206 - (i % 2) * 5, y, 5, trim)).join("")) +
    both(pen("M132,350 C132,370 150,384 176,392 M136,372 L112,366", "#4c7a42", 5) + leafy(108, 366, 80, .9, "#4c7a42", 0) + leafy(126, 390, 60, .9, "#4c7a42", 0) + leafy(158, 376, 30, .9, "#4c7a42", 0) + blossom(134, 342, .95, trim, "#ffef8a") + blossom(172, 364, .6, trim, "#ffef8a") + blossom(168, 394, .6, trim, "#ffef8a") + blossom(112, 320, .45, trim, "#ffef8a")) +
    tube("M198,316 L300,382", bag, 9, 8) + solid("M298,372 L366,356 Q380,354 384,368 L392,412 Q394,424 382,426 L322,434 Q308,436 306,422Z", bag, { edge: 8 }) + pen("M300,378 C308,408 324,406 344,402 C366,398 382,394 384,370", INK, 6) + dot(350, 396, 7, "#f6c23c", 4),

  cablecardi: ({ main, trim }) =>
    solid(CURLY_V, "#fff6e2", { inside: scatter([[188, 350], [262, 344], [184, 394], [252, 386], [206, 414], [276, 410]], (x, y) => blossom(x, y, .72, main, "#fff6e2")) + scatter([[204, 368, 30], [172, 372, -30], [240, 366, -40], [276, 372, 30], [200, 392, 60], [236, 410, 20], [150, 322, 60], [298, 322, -60], [172, 326, 40], [276, 326, -40]], (x, y, a) => leafy(x, y, a, .6, main, 0)) + jeans("#6fa3d2") }) + pen("M224,354 V412", INK, 6) + both(pen("M190,314 L164,346 L196,340", INK, 6)) +
    both(solid("M101,284 C134,304 164,336 166,372 V420 C126,417 94,412 64,404 C30,396 22,380 34,358 C46,332 70,306 101,284Z", main, { edge: 9, inside: pen("M100,330 C76,360 64,380 58,408 M80,332 C58,360 50,380 44,404 M126,350 C116,376 112,396 110,420", "#17213f", 4) + pen("M96,346 q-14,10 -4,20 q10,8 -4,20 q-12,10 -2,22 M88,346 q12,10 0,20 q-12,8 0,20 q10,10 -4,22", "#17213f", 4) }) + pen("M88,300 C126,322 140,350 140,376 V418", INK, 6)) + [352, 378, 406].map((y, i) => dot(294 + (i ? 1 : -5), y, 7.5, trim, 5)).join(""),

  sashshirt: ({ main, trim, sash }) => {
    const print = scatter([[128, 330], [100, 356], [150, 362], [76, 384], [188, 344], [184, 380], [124, 386], [322, 330], [350, 354], [298, 362], [374, 384], [262, 348], [268, 382], [328, 388]], (x, y) => blossom(x, y, .72, trim, "#d2453c"));
    return solid(CURLY_V, main, { inside: print + jeans("#6fa3d2") + solid("M120,412 H328 L300,430 H148Z", "#fff3dc", { edge: 6, inside: dot(160, 418, 4, "#ee7a5a") + dot(286, 418, 4, "#ee7a5a") }) + pen(curve(372), INK, 41) + pen(curve(372), sash, 30) + pen("M40,386 C90,398 150,402 190,398 M410,386 C360,398 300,402 258,398", "#121c3a", 4) }) + pen("M206,342 V376 M240,342 V376", INK, 5) + dot(224, 366, 6, "#f8df9a", 4) + collar(main, print) +
      both(solid("M220,398 C196,404 176,424 172,446 Q196,456 210,444 Q218,424 224,404Z", sash, { edge: 9 })) + solid("M208,382 Q224,372 240,382 Q246,398 238,410 Q224,418 210,410 Q202,398 208,382Z", sash, { edge: 9 });
  },

  /* ---------- straw hat (its underside is drawn behind her hair, above) ---------- */
  strawhat: ({ main }) => onCurly(
    solid("M140,64 C156,38 178,27 204,27 C250,27 292,60 297,108Z", main, { edge: THIN, inside: paint("M136,58 C190,58 250,76 300,100 V116 L136,74Z", "#e0a64c") + weave("M150,56 C200,48 262,72 298,98") + weave("M160,44 C206,34 266,56 292,82") + weave("M178,34 C214,26 262,44 282,66") }) +
    solid("M17,90 C30,62 64,50 96,51 C112,52 130,57 146,61 L300,104 C340,116 368,146 374,168 C352,138 320,132 290,132 C230,132 180,110 135,87 C100,62 48,58 17,90Z", main, { edge: THIN, inside: weave("M24,80 C50,54 100,52 146,72 C200,94 260,108 306,114 C336,120 356,136 370,154") + weave("M110,60 C160,74 220,104 296,122 C330,124 350,134 362,146") })),

  /* ---------- glasses ---------- */
  curlysunnies: item => curlyShades(item, "M1496,42 C1515,37 1547,37 1560,44 C1566,50 1574,50 1580,44 C1600,37 1642,37 1656,46 C1655,62 1648,76 1632,84 C1615,88 1595,86 1585,76 C1580,68 1578,60 1572,59 C1566,60 1562,66 1558,74 C1545,84 1520,82 1508,76 C1498,64 1495,52 1496,42Z",
    "M1505,48 C1520,44 1544,46 1555,52 C1556,64 1546,74 1532,75 C1515,74 1506,62 1505,48Z M1583,54 C1595,46 1630,44 1647,50 C1645,66 1634,78 1618,79 C1598,78 1585,70 1583,54Z", -1378, 0, tube("M1500,68 L1498,86 M1650,66 L1656,88", item.main, 5, 6)),
  ovals: item => curlyShades(item, "M110,186 a34,21 0 1 0 68,0 a34,21 0 1 0 -68,0Z M187,186 a34,21 0 1 0 68,0 a34,21 0 1 0 -68,0Z", "M117,186 a27,15 0 1 0 54,0 a27,15 0 1 0 -54,0Z M194,186 a27,15 0 1 0 54,0 a27,15 0 1 0 -54,0Z", 5, -16, tube("M174,182 Q182,176 191,182 M252,182 L266,185 M112,182 L102,186", item.main, 5, 6)),
  goldrims: ({ main, lens }) => {
    const d = "M110,161 C122,154 158,154 169,161 C173,176 166,194 154,201 C138,206 122,202 115,192 C109,182 107,170 110,161Z M190,161 C202,154 240,154 251,161 C255,174 250,192 240,200 C224,206 206,203 197,195 C188,184 186,172 190,161Z";
    return onCurly(tube("M168,166 Q180,160 191,166 M252,170 L264,174 M110,170 L101,174", main, 4, 6) + `<path d="${d}" fill="${lens}" stroke="${INK}" stroke-width="13"/><path d="${d}" fill="none" stroke="${main}" stroke-width="5.5"/>` + paint("M116,166 H138 L122,190Z M196,166 H218 L202,190Z", "#fff", 'opacity=".16"'), 5, -10);
  },

  slippers: ({ main, trim }, skin) => both(solid("M118,420 V474 H176 V420Z", skin) + solid("M78,484 C76,474 84,468 90,464 C96,454 106,450 114,452 C122,446 134,444 142,449 C152,446 164,450 168,457 C180,460 188,470 186,482 C188,494 178,502 168,501 C156,507 146,503 140,504 C128,507 118,503 110,504 C96,505 76,500 78,484Z", main, { edge: 9 }) + pen("M100,472 q7,-8 14,0 M128,466 q7,-8 14,0 M154,474 q7,-8 14,0 M112,488 q7,-8 14,0 M140,488 q7,-8 14,0", trim, 4)),
});

Object.assign(CLOSE_UP, {
  folkblouse: "4 262 440 196", strawhat: "-24 -18 498 276", curlysunnies: "108 28 244 88", ovals: "100 168 238 86", goldrims: "98 166 238 88", slippers: "68 408 128 104",
});
