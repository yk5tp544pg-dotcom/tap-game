/* ============================================================
   THE CAT-GLASSES BLOB. Short dark curls with a silver streak,
   hoop earrings, and leopard glasses: her head and faces, then the
   drawings for her own clothes. Uses the drawing tools from blob.js,
   and a few helpers from goatee.js.
   ============================================================ */

const NANA_SIZE = .3, NANA_X = 20, NANA_Y = -17;
const onNana = art => `<g transform="translate(${NANA_X},${NANA_Y}) scale(${NANA_SIZE})">${art}</g>`;
const SILVER = "#cfc4c0", SKIN_LINE = skinOf("catglasses").skinLine, TEAL_EYE = "#1c8a94";
const acrossBoth = art => art + `<g transform="translate(1356,0) scale(-1,1)">${art}</g>`;          // the same on the left and right

/* ---------- Faces (her head is part of the face, in front of her hair) ---------- */

const NANA_HEAD = "M392,480 C430,440 540,440 600,372 C640,332 700,318 765,322 C820,345 862,410 892,490 C915,560 940,620 960,655 C1010,630 1052,650 1052,695 C1050,735 1010,752 972,742 C962,790 965,830 975,865 L960,900 C880,970 780,1000 680,1000 C560,1000 440,950 372,870 L362,700 C360,620 370,540 392,480Z";
const NANA_EYE_L = "M412,585 C425,545 505,545 562,582 C566,618 540,652 490,648 C440,642 412,614 412,585Z", NANA_EYE_R = "M642,602 C650,558 722,538 775,554 C822,562 842,590 832,612 C802,658 742,668 700,658 C660,644 642,625 642,602Z";
const hoop = (x, y) => `<circle cx="${x}" cy="${y}" r="42" fill="none" stroke="${INK}" stroke-width="62"/><circle cx="${x}" cy="${y}" r="42" fill="none" stroke="#fdf6e6" stroke-width="28"/>`;
const nanaHead = c => hoop(328, 768) + bigShape(NANA_HEAD, c.skin, "", 26) + pen("M1010,668 Q1032,685 1010,715", SKIN_LINE, 12) + hoop(1000, 772);
const nanaBrows = lift => `<g transform="translate(0,${-lift})">${pen("M402,470 C450,438 512,440 552,478 M672,478 C710,430 792,430 832,494", INK, 22)}</g>`;
const nanaNose = pen("M528,640 C518,692 560,730 616,712", SKIN_LINE, 15);
const nanaDimples = pen("M440,780 Q440,742 472,732 M790,722 Q836,735 836,785 M585,922 Q625,934 665,920", SKIN_LINE, 11);
const nanaSmile = bigShape("M462,738 C560,792 700,782 800,722 C772,802 702,902 620,896 C556,886 520,822 496,768Z", INK, "", 12) + paint("M535,790 C610,806 690,794 752,760 C722,832 672,868 620,864 C580,856 552,824 535,790Z", "#fff4dc") + pen("M450,735 L478,748 M790,718 L812,728", INK, 18);
const nanaShut = pen("M415,600 C450,640 520,635 562,600 M645,605 C690,655 790,650 835,598", INK, 20), nanaArcs = pen("M415,625 C430,550 540,550 562,618 M645,630 C665,545 810,540 835,618", INK, 22);
const nanaLids = pen("M408,582 C430,540 510,540 566,582 M640,592 C655,552 725,532 778,550 C815,556 836,575 842,600 M832,565 L872,535 M842,590 L882,570", INK, 20);

const NANA_FACES = {
  smirk: c => nanaHead(c) + bigShape(NANA_EYE_L, "#fff4dc", dot(533, 595, 40, TEAL_EYE) + dot(546, 590, 28, INK), 14) + bigShape(NANA_EYE_R, "#fff4dc", dot(792, 602, 46, TEAL_EYE) + dot(808, 596, 33, INK), 14) + nanaLids +
    `<g class="blink">${paint(NANA_EYE_L + NANA_EYE_R, c.skin, `stroke="${c.skin}" stroke-width="30"`)}${nanaShut}</g>` + nanaBrows(0) + nanaNose + nanaSmile + nanaDimples,
  happy: c => nanaHead(c) + nanaArcs + nanaBrows(14) + nanaNose + bigShape("M448,740 C560,796 710,786 815,722 C800,850 722,930 624,926 C530,918 465,830 448,740Z", INK, paint("M520,920 C560,840 690,830 740,880 L700,960 H560Z", "#d2553c") + paint("M430,730 C560,796 710,786 830,712 L795,790 C700,840 560,846 482,812Z", "#fff4dc"), 14) + nanaDimples,
  surprised: c => nanaHead(c) + bigShape("M490,532 C540,532 568,560 568,600 C568,640 538,664 490,664 C442,664 412,640 412,600 C412,560 442,532 490,532Z", "#fff4dc", dot(490, 600, 36, TEAL_EYE) + dot(490, 600, 24, INK), 16) + bigShape("M738,530 C800,530 838,560 838,605 C838,650 800,678 738,678 C676,678 642,650 642,605 C642,560 676,530 738,530Z", "#fff4dc", dot(738, 604, 40, TEAL_EYE) + dot(738, 604, 27, INK), 16) + nanaBrows(34) + nanaNose +
    bigShape("M630,762 C685,762 712,798 712,836 C712,880 680,908 630,908 C580,908 548,880 548,836 C548,798 575,762 630,762Z", INK, pupOval(630, 912, 58, 36, "#d2553c"), 14),
  sleepy: c => nanaHead(c) + nanaShut + nanaBrows(-8) + nanaNose + pupOval(630, 820, 40, 38, INK),
  chewing: c => nanaHead(c) + nanaArcs + nanaBrows(8) + nanaNose + `<g class="munchA">${pen("M490,800 C540,840 580,780 630,810 C680,840 720,780 770,795", INK, 22)}</g><g class="munchB">${bigShape("M500,800 C570,775 700,770 760,790 C730,870 550,880 500,800Z", INK, paint("M480,760 H780 V808 H480Z", "#fff4dc"), 16)}</g>`,
};

/* ---------- Hair ---------- */

const nanaHair = () => onNana(
  bigShape("M372,700 C320,700 290,682 278,652 C298,660 312,652 316,640 C260,630 224,590 234,552 C254,570 276,562 286,550 C220,530 178,480 189,428 C210,450 240,450 256,440 C208,390 214,308 246,268 C250,310 276,320 301,305 C310,240 350,200 386,196 C350,180 354,155 357,148 C375,165 392,165 406,160 C378,130 400,88 432,82 C420,110 432,130 461,125 C520,58 620,38 702,65 C690,40 680,28 690,18 C712,38 736,58 746,80 C822,30 932,50 952,110 C982,120 1000,130 1012,122 C1052,150 1072,190 1077,215 C1100,220 1115,210 1117,198 C1152,250 1132,310 1102,330 C1140,370 1180,370 1197,332 C1222,390 1192,450 1162,470 C1192,500 1216,510 1228,502 C1232,560 1192,612 1152,612 C1162,640 1176,660 1188,665 C1182,712 1132,727 1082,716 C1072,760 1082,790 1102,796 C1082,828 1042,828 1008,820 L900,700 L420,640Z", "#48291d",
    pen("M560,90 C640,60 720,80 740,150 M746,80 C800,60 880,80 920,130 M740,150 C840,110 960,140 1040,250 M430,220 C500,150 620,120 740,150 M330,330 C420,310 520,260 600,170 M250,470 C360,470 500,420 590,300 M300,590 C360,570 390,520 400,470 M740,150 C700,200 690,260 700,310 M1040,250 C1090,310 1110,370 1100,440 M900,250 C980,320 1050,420 1080,540 M1060,480 C1100,520 1110,580 1090,650", INK, 14) +
    pen("M480,200 C540,160 600,150 660,155 M340,400 C430,390 510,350 560,290 M820,100 Q870,105 900,130 M380,250 Q440,240 480,205 M980,230 Q1020,270 1035,320", "#8a6a5c", 9), 26) +
  bigShape("M775,322 C850,335 890,390 925,460 C975,535 1040,542 1088,548 C1050,572 1005,582 965,572 C1005,612 1062,622 1074,668 C1012,650 950,625 922,575 C882,505 850,420 775,322Z", SILVER, pen("M830,360 C890,410 920,520 1000,555 M900,520 C930,570 980,610 1040,635", "#8b7f7c", 10), 12));

CHARACTER_LAYERS.catglasses = {
  ...skinOf("catglasses"), hair: nanaHair, hairBehindClothes: true, headSize: [1.24, 1], ground: 475, drawn: [-16, 287, 38, 409],
  body: c => onNana(bigShape(NANA_TOP, c.skin)),
  feet: () => nanaShoes("#fff6e6", "#fff6e6"),
  faces: NANA_FACES, fitFace: onNana,
  hatRoom: look => look.hat ? 8 : 2,
};

/* ---------- Her clothes ---------- */

const NANA_BASE = "C1150,930 1248,1070 1276,1220 C1300,1370 1226,1452 1090,1488 C960,1518 820,1532 678,1532 C536,1532 396,1518 266,1488 C130,1452 56,1370 80,1220 C108,1070 206,930 350,868";
const NANA_COLLAR = "M350,868 C430,955 560,990 680,990 C800,990 920,955 1006,868", NANA_TOP = NANA_COLLAR + NANA_BASE + "Z";
const NANA_VEE = "M350,868 C450,940 590,1000 680,1120 C770,1000 910,940 1006,868", NANA_V = NANA_VEE + NANA_BASE + "Z";
const belly = y => `M40,${y - 110} C300,${y + 30} 1056,${y + 30} 1316,${y - 110}`;                       // a line that wraps around her belly
const nanaHem = color => paint(belly(1470) + " V1700 H40Z", color) + pen(belly(1470), INK, 20);
const nanaBand = (color, width = 60, y = 30) => `<g transform="translate(0,${y})"><path d="${NANA_COLLAR}" fill="none" stroke="${INK}" stroke-width="${width + 34}"/><path d="${NANA_COLLAR}" fill="none" stroke="${color}" stroke-width="${width}"/></g>`;
const nanaShoes = (main, trim) => onNana(acrossBoth(bigShape("M342,1572 C348,1505 420,1470 482,1480 C552,1490 578,1530 572,1562 C562,1610 482,1632 430,1627 C370,1622 337,1602 342,1572Z", main, paint("M330,1600 C400,1560 480,1560 580,1540 V1400 H330Z", trim) + pen("M372,1560 C430,1585 500,1570 545,1535 M420,1500 C450,1530 490,1535 520,1525", INK, 13), 26)));
const spots = (list, size = 1) => list.map(([x, y, s = 1, a = 0]) => move(paint("M-20,-14 C-6,-26 16,-22 22,-4 C24,14 6,24 -10,20 C-26,14 -30,-2 -20,-14Z", "#2a1a10"), x, y, a, s * size)).join("");

Object.assign(SHAPES, {
  zipjacket: ({ main, trim }) => onNana(
    bigShape(NANA_TOP, main, paint("M540,960 H820 L680,1150Z", trim) + pen("M560,1035 Q680,1055 800,1035", "#123a78", 10) + nanaHem(trim) + pen(belly(1415), INK, 14)) + pen("M680,1130 V1460", INK, 70) + pen("M680,1240 V1440", "#fdf6e6", 26, 'stroke-dasharray="6 24"') +
    acrossBoth(bigShape("M350,868 C450,940 590,1000 672,1125 L640,1150 C560,1060 470,1060 390,1030 C330,1000 300,960 305,920Z", main, "", 24) + bigShape("M310,1160 L352,1172 C305,1250 285,1320 278,1400 L228,1385 C235,1300 262,1225 310,1160Z", main, "", 18)) + bigShape("M648,1140 H708 L718,1250 H638Z", "#fdf6e6", dot(678, 1215, 14, INK), 20)),

  sailorstripes: ({ main, trim }) => onNana(bigShape(NANA_TOP, main, [1035, 1140, 1245, 1350, 1450].map(y => pen(belly(y), trim, 50)).join("") + nanaHem("#1f4f9e"))),

  wavysweater: ({ main, trim }) => onNana(
    bigShape(NANA_TOP, main, [1150, 1290].map(y => `<path d="${belly(y)}" fill="none" stroke="${trim}" stroke-width="66"/><path d="${belly(y - 36)}" fill="none" stroke="${main}" stroke-width="34" stroke-linecap="round" stroke-dasharray="1 50"/><path d="${belly(y + 36)}" fill="none" stroke="${trim}" stroke-width="34" stroke-linecap="round" stroke-dasharray="1 50"/>`).join("") +
      `<path d="${belly(1470)}" fill="none" stroke="${INK}" stroke-width="112"/><path d="${belly(1475)}" fill="none" stroke="${main}" stroke-width="88"/><path d="${belly(1475)}" fill="none" stroke="#1a7f84" stroke-width="88" stroke-dasharray="9 38"/>`) + nanaBand(main, 74, 38) + `<path d="${NANA_COLLAR}" transform="translate(0,38)" fill="none" stroke="#1a7f84" stroke-width="74" stroke-dasharray="9 38"/>`),

  geometric: ({ main, trim }) => {
    const quilt = [["M60,1180 L330,960 L430,1190Z", "#a9dfe0"], ["M200,1000 L420,1180 L160,1400Z", trim], ["M420,1180 L560,1040 L620,1330 L400,1370Z", trim], ["M100,1380 L300,1290 L440,1540 L160,1560Z", "#d9dc35"], ["M440,1190 L640,1080 V1240Z", "#d9dc35"], ["M430,1370 L640,1290 V1540 L470,1540Z", "#3b9cc4"], ["M740,1040 L960,1000 L900,1200Z", "#d9dc35"], ["M960,900 L1160,1080 L960,1180Z", trim], ["M740,1240 L900,1190 L960,1400 L760,1400Z", "#a9dfe0"], ["M980,1190 L1200,1130 L1130,1340Z", "#d9dc35"], ["M740,1560 L860,1380 L1040,1540Z", trim], ["M980,1380 L1260,1300 L1200,1520Z", trim]].map(([d, color]) => paint(d, color)).join("");
    return onNana(bigShape(NANA_V, main, quilt + nanaHem(trim)) + bigShape("M640,1100 H716 V1470 H640Z", main, "", 18) + [1210, 1330, 1440].map(y => dot(678, y, 20, "#fdf6e6", 10)).join("") +
      acrossBoth(bigShape("M350,868 C450,940 590,1000 672,1110 L580,1140 L520,1080 L460,1180 L300,930Z", main, paint("M300,930 L420,930 L430,1140Z", "#a9dfe0"), 22)));
  },

  apron: ({ main, trim }) => {
    const checks = [...Array(15)].map((_, i) => pen(`M${60 + i * 88},840 V1560`, main, 42, 'opacity=".55"')).join("") + [900, 985, 1070, 1155, 1240, 1325, 1410, 1495].map(y => pen(`M60,${y} H1300`, main, 42, 'opacity=".55"')).join("");
    return onNana(bigShape(NANA_TOP, "#fdf6e6", checks) + acrossBoth(tube("M455,945 L430,1120", trim, 54, 28)) + pen("M130,1130 C400,1230 960,1230 1230,1130", INK, 78) + pen("M130,1130 C400,1230 960,1230 1230,1130", trim, 50) +
      bigShape("M325,1205 C500,1238 860,1238 1035,1205 C1065,1230 1060,1262 1040,1280 C1062,1305 1055,1345 1030,1360 C1030,1395 990,1415 960,1402 C945,1435 895,1440 875,1418 C855,1448 800,1452 780,1428 C758,1455 705,1458 680,1432 C655,1458 602,1455 580,1428 C560,1452 505,1448 485,1418 C465,1440 415,1435 400,1402 C370,1415 330,1395 330,1360 C305,1345 298,1305 320,1280 C300,1262 295,1230 325,1205Z", trim, "", 22) +
      pen("M490,1340 C560,1400 640,1385 680,1370 C720,1385 800,1400 870,1340", "#3f7f38", 13) + pupOval(585, 1385, 30, 13, "#3f7f38", 0, 20) + pupOval(775, 1385, 30, 13, "#3f7f38", 0, -20) +
      [[490, 1300, 1.7], [680, 1315, 2.1], [870, 1300, 1.7]].map(([x, y, s]) => blossom(x, y, s, "#e2343c", "#f8cf5a", 4)).join("") +
      bigShape("M1050,1150 C1010,1080 940,1080 925,1110 C920,1160 960,1190 1040,1180Z", trim, "", 20) + bigShape("M1070,1150 C1090,1070 1170,1060 1195,1090 C1205,1140 1150,1180 1080,1180Z", trim, "", 20) + bigShape("M1040,1170 L990,1350 L1050,1370 L1068,1200 L1110,1360 L1170,1330 L1085,1165Z", trim, "", 20) + dot(1060, 1162, 28, trim, 16));
  },

  starrytop: ({ main, trim }) => onNana(
    bigShape(NANA_TOP, main, `<path d="${belly(1500)}" fill="none" stroke="#b9b4b0" stroke-width="70"/>` + [...Array(34)].map((_, i) => dot(130 + (i * 197) % 1100, 1040 + (i * 113) % 380, 5 + i % 3 * 3, trim)).join("") + [...Array(40)].map((_, i) => dot(120 + i * 29, 1452 + Math.sin(i / 39 * Math.PI) * 46 + i % 3 * 12 - 12, 6, "#efece8")).join("")) +
    [[330, 1160, 105], [560, 1300, 90], [860, 1220, 95], [1010, 1080, 105]].map(([x, y, r]) => sparkle(x, y, r, "#fff") + sparkle(x, y, r * .5, "#fff")).join("") +
    [...Array(15)].map((_, i) => { const t = i / 14 * 2 - 1; return dot(678 + t * 335, 1040 - 165 * t * t, 27, "#fdf6e6", 13); }).join("") + bigShape("M678,1085 C640,1130 635,1180 678,1185 C721,1180 716,1130 678,1085Z", "#efece8", "", 16)),

  safarishirt: ({ main, trim }) => onNana(
    bigShape(NANA_TOP, main, nanaHem("#6d6a2a")) + pen("M640,1050 V1462 M735,1050 V1462", INK, 13) + dot(688, 1230, 15, "#b98a4a", 9) + dot(688, 1380, 15, "#b98a4a", 9) +
    acrossBoth(bigShape("M215,1170 H480 L470,1400 C390,1425 290,1420 225,1390Z", main, pen("M300,1240 V1410 M390,1240 V1415", "#a87c42", 10), 18) + bigShape("M200,1160 H492 L482,1225 L346,1262 L212,1225Z", main, "", 18) + dot(346, 1215, 14, "#b98a4a", 8)) +
    bigShape("M350,868 C430,955 560,990 680,990 C800,990 920,955 1006,868 L1050,935 C960,1040 800,1085 680,1085 C560,1085 400,1040 306,935Z", trim, spots([[400, 980], [470, 1020, .9, 40], [540, 1010, .7], [590, 1055, .9, 80], [800, 1045, 1, 20], [870, 1000, .8, 60], [930, 1010, .9], [985, 950, .8, 30], [350, 925, .7]]), 22) +
    bigShape("M650,1070 C560,1140 500,1250 505,1370 C570,1370 660,1300 690,1130Z", trim, spots([[600, 1190], [560, 1270, 1, 40], [630, 1240, .8], [545, 1335, .7]]), 22) + bigShape("M710,1070 C800,1130 860,1230 870,1390 C800,1390 720,1290 690,1130Z", trim, spots([[750, 1180], [800, 1250, 1, 40], [760, 1290, .7], [835, 1330, .8]]), 22) + dot(688, 1080, 48, trim, 22)),

  polkadress: ({ main, trim }) => onNana(
    bigShape(NANA_TOP, main, [...Array(44)].map((_, i) => dot(110 + (i % 11) * 118 + (Math.floor(i / 11) % 2) * 58, 1090 + Math.floor(i / 11) * 135, 34, "#fdf6e6")).join("") + pen(belly(1410), INK, 122) + pen(belly(1410), trim, 90)) +
    [1080, 1165, 1250].map(y => dot(680, y, 30, trim, 12)).join("") + `<rect x="600" y="1330" width="160" height="104" rx="16" fill="#fdf6e6" stroke="${INK}" stroke-width="22"/><rect x="640" y="1362" width="80" height="42" rx="6" fill="${trim}" stroke="${INK}" stroke-width="14"/>` +
    acrossBoth(bigShape("M350,868 C430,950 550,985 676,990 C670,1060 610,1100 540,1100 C430,1090 330,1020 300,930Z", "#fdf6e6", "", 22))),

  hibiscustop: ({ main, trim }) => onNana(
    bigShape(NANA_V, main, [[250, 1080, 30], [330, 1060, -10], [500, 1330, 60], [440, 1410, 100], [170, 1330, -50], [920, 1050, 40], [1010, 1090, 70], [850, 1130, 10], [1080, 1180, 90], [860, 1400, -60], [1190, 1300, 20], [300, 1450, 90]].map(([x, y, a]) => move([-1, 0, 1].map(k => pupOval(0, 0, 24, 82, "#3f7a3a", 0, k * 38)).join(""), x, y, a)).join("") + nanaHem("#e0952c")) +
    rollFlower(370, 1220, 1.45, trim) + rollFlower(1010, 1370, 1.25, trim)),

  tulipcardi: ({ main, trim }) => {
    const zig = (y, color) => { let d = ""; for (let i = 0; i <= 28; i++) { const t = i / 28; d += `${i ? "L" : "M"}${60 + t * 1240},${(y - 90 + 105 * Math.sin(t * Math.PI) + (i % 2 ? 16 : -16)).toFixed(0)} `; } return pen(d, color, 15); };
    return onNana(bigShape(NANA_V, "#fdf0d6", zig(1030, "#e23b48") + zig(1085, "#2f7fb8") + zig(1130, "#e8b52e") + zig(1330, "#e8b52e") + zig(1380, "#2f7fb8") + zig(1425, "#e23b48") + [190, 310, 430, 550, 810, 930, 1050, 1170].map(x => { const y = 1150 + 95 * Math.sin((x - 60) / 1240 * Math.PI); return pen(`M${x},${y} V${y + 48}`, "#3f7a3a", 11) + pen(`M${x - 24},${y + 24} L${x},${y + 44} L${x + 24},${y + 24}`, "#3f7a3a", 11) + paint(`M${x - 30},${y - 34} L${x - 12},${y - 16} L${x},${y - 42} L${x + 12},${y - 16} L${x + 30},${y - 34} C${x + 34},${y + 6} ${x + 14},${y + 16} ${x},${y + 16} C${x - 14},${y + 16} ${x - 34},${y + 6} ${x - 30},${y - 34}Z`, trim); }).join("") +
        `<path d="${belly(1490)}" fill="none" stroke="${INK}" stroke-width="104"/><path d="${belly(1495)}" fill="none" stroke="${main}" stroke-width="82"/><path d="${belly(1495)}" fill="none" stroke="#132f66" stroke-width="82" stroke-dasharray="9 36"/>`) +
      acrossBoth(tube("M352,900 C450,970 590,1030 680,1150", main, 66, 28) + pen("M352,900 C450,970 590,1030 680,1150", "#132f66", 8, 'stroke-dasharray="1 40"')) + bigShape("M632,1110 H726 V1524 H632Z", main, "", 22) + [1200, 1320, 1440].map(y => dot(679, y, 30, "#e9b44a", 14) + dot(679, y, 8, INK)).join(""));
  },

  /* ---------- hats ---------- */
  leopardband: ({ main }) => onNana(bigShape("M428,284 C480,182 620,134 742,140 C905,160 1036,312 1044,512 C965,402 862,282 740,236 C620,202 500,222 428,284Z", main, spots([[560, 185], [650, 165, .7], [730, 180, 1.2], [800, 230, .9, 40], [870, 235, 1, 20], [945, 330, 1.1, 50], [890, 300, .6], [1000, 390, .8], [620, 210, .6], [500, 225, .8], [1015, 450, .6]]), 26)),
  whitecap: ({ main }) => onNana(
    bigShape("M470,270 C500,90 660,8 800,20 C970,40 1130,220 1160,480 C1080,400 1000,360 900,340Z", main, pen("M790,30 C720,80 660,150 640,240 M800,30 C930,110 1000,220 1010,360", "#b9ac98", 9, 'stroke-dasharray="18 16"')) + bigShape("M760,20 C765,-6 830,-6 842,26Z", main, "", 20) +
    bigShape("M186,352 C186,250 330,170 480,178 C660,190 850,240 1010,336 C970,402 890,424 800,392 C660,342 520,302 440,312 C340,332 290,424 240,424 C196,412 184,382 186,352Z", main, pen("M230,350 C260,270 370,225 480,228 C650,238 820,290 960,350", "#b9ac98", 9, 'stroke-dasharray="18 16"'))),
  chefhat: ({ main }) => onNana(
    bigShape("M362,360 C262,300 250,140 385,95 C425,10 600,-30 700,20 C800,-40 985,-15 1012,75 C1160,70 1285,200 1245,335 C1222,425 1150,450 1100,440 C900,280 620,260 362,360Z", main, pen("M560,180 C540,140 540,110 550,80 M690,170 V80 M820,185 C840,150 850,120 850,90 M960,240 C990,210 1010,180 1020,150 M450,220 C430,190 420,170 420,150", "#b9ac98", 11)) +
    bigShape("M362,340 C600,220 930,250 1112,425 L1096,522 C920,370 620,330 366,436Z", main)),
  safarihat: ({ main, trim }) => onNana(
    bigShape("M370,270 C410,100 550,24 690,24 C890,24 1045,160 1076,450Z", main, pen("M690,30 C620,80 570,150 560,220", "#a87c42", 9, 'stroke-dasharray="18 16"') + dot(890, 160, 17, trim, 9) + dot(980, 205, 17, trim, 9) + pen("M360,235 C620,190 900,260 1080,400", INK, 13) + pen("M360,275 C620,230 900,300 1080,440", INK, 13)) +
    bigShape("M48,402 C80,250 250,190 420,208 C700,220 950,312 1120,442 C1232,522 1322,622 1292,682 C1202,744 1110,692 1060,622 C900,422 700,322 520,312 C400,322 330,422 200,472 C110,482 46,452 48,402Z", main, pen("M110,400 C170,300 290,262 430,262 C700,280 980,410 1230,640", trim, 10))),
  redscarf: ({ main }) => onNana(
    bigShape("M330,390 C430,240 560,180 700,180 C880,190 1010,330 1040,500 C960,390 850,290 700,262 C560,262 440,310 330,390Z", main, "", 26) + bigShape("M670,165 C590,60 470,-20 420,20 C410,100 450,190 510,215 C570,220 630,210 672,195Z", main, pen("M640,170 L520,110", "#8c1a16", 13), 26) + bigShape("M745,160 C820,70 1000,30 1080,75 C1090,150 1030,230 960,245 C880,250 800,225 745,200Z", main, pen("M780,172 L940,130", "#8c1a16", 13), 26) + pupOval(708, 172, 56, 60, main, 24)),
  sunhat: ({ main, trim }) => onNana(
    bigShape("M450,250 C520,70 690,18 830,36 C990,66 1110,190 1140,420Z", main, pen("M560,110 Q760,60 1010,160 M500,180 Q760,120 1080,260 M700,30 Q680,120 690,200 M880,50 Q880,140 910,230", "#d1912e", 10) + pen("M430,232 C700,190 930,240 1140,400", INK, 82))),
  /* ---------- glasses and shoes ---------- */
  leopardframes: ({ main }) => onNana(["M333,512 C420,504 505,522 558,582 C562,635 540,674 490,676 C420,672 358,620 333,512Z", "M642,594 C680,530 790,522 906,552 C892,622 830,692 740,692 C680,682 642,652 642,594Z"].map(d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="46" stroke-linejoin="round"/>`).join("") + pen("M556,594 Q600,578 644,600 M900,560 L945,580", INK, 44) + ["M333,512 C420,504 505,522 558,582 C562,635 540,674 490,676 C420,672 358,620 333,512Z", "M642,594 C680,530 790,522 906,552 C892,622 830,692 740,692 C680,682 642,652 642,594Z"].map(d => `<path d="${d}" fill="none" stroke="${main}" stroke-width="22" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#5b2f10" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 34"/>`).join("") + pen("M556,594 Q600,578 644,600 M900,560 L945,580", main, 20)),
  yellowshades: ({ main, lens }) => onNana(tube("M895,560 L950,580", main, 22, 24) + bigShape("M325,508 C420,496 512,516 566,580 C572,642 545,690 490,692 C412,686 350,626 325,508Z", main, "", 24) + bigShape("M632,592 C676,520 792,508 918,546 C902,630 836,708 740,708 C672,696 632,656 632,592Z", main, "", 24) + tube("M560,594 Q600,574 642,602", main, 22, 24) + paint("M372,544 C440,538 500,556 532,594 C532,630 516,656 486,658 C436,652 392,610 372,544Z M668,602 C708,552 790,546 868,574 C848,628 800,672 740,672 C700,664 670,640 668,602Z", lens) + pen("M420,572 L440,566 M720,590 L750,574", "#fff", 14)),
  nanashoes: ({ main, trim }) => nanaShoes(main, trim),
});

/* The wide brim of the sun hat goes behind her head, with the front edge and flower on top */
BEHIND_HAIR.sunhat = ({ main }) => onNana(bigShape("M6,430 C10,250 150,150 350,150 C700,150 1100,280 1290,480 C1402,600 1442,720 1352,782 C1252,832 1130,792 1040,780 L330,700 C120,690 8,570 6,430Z", main, ["M60,430 C80,300 200,220 350,210", "M120,450 C140,350 230,280 340,270", "M180,480 C200,400 260,340 330,330", "M100,560 L200,470 M60,480 L170,440 M130,300 L220,380 M250,220 L290,330 M1130,560 L1330,700 M1180,500 L1380,640 M1100,640 L1270,780 M1150,470 C1290,570 1350,680 1300,760"].map(d => pen(d, "#d1912e", 11)).join("")));
SHAPES.sunhat = (crown => item => crown(item) + onNana(bigShape("M20,330 C60,210 190,150 350,150 C700,150 1100,280 1290,480 C1350,545 1395,615 1398,672 C1200,500 900,330 540,310 C400,305 330,330 270,400 C170,330 80,330 20,330Z", item.main, pen("M80,290 C180,210 300,205 420,210 C760,225 1080,360 1330,580 M640,170 L620,300 M860,225 L800,350 M1060,320 L980,440 M420,160 L400,290 M240,170 L250,320", "#d1912e", 11)) +
  pupOval(1130, 175, 40, 92, "#3f8a3a", 18, 25) + pupOval(1200, 270, 38, 88, "#3f8a3a", 18, 80) + pupOval(1140, 385, 36, 80, "#3f8a3a", 18, 135)) + onNana(rollFlower(1010, 285, 1.15, item.trim)))(SHAPES.sunhat);

const nanaView = bigView(NANA_SIZE, NANA_X, NANA_Y), nanaClip = bigClip(NANA_SIZE, NANA_X, NANA_Y);
Object.assign(CLOSE_UP, {
  zipjacket: nanaView(70, 820, 1220, 750), leopardband: nanaView(390, 100, 690, 450), whitecap: nanaView(150, -30, 1050, 560), chefhat: nanaView(230, -60, 1060, 620), safarihat: nanaView(10, -10, 1330, 750), redscarf: nanaView(290, -40, 850, 580), sunhat: nanaView(-20, -10, 1450, 850),
  leopardframes: nanaView(290, 460, 690, 270), yellowshades: nanaView(290, 460, 690, 290), nanashoes: nanaView(300, 1440, 760, 220),
});
/* How each hat tucks in her curls */
Object.assign(TUCKS_HAIR, {
  whitecap: nanaClip([[-300, 350], [330, 350], [560, 270], [880, 320], [1150, 410], [1600, 410], [1600, 2000], [-300, 2000]]),
  chefhat: nanaClip([[-300, 720], [225, 480], [366, 380], [600, 320], [900, 370], [1110, 470], [1600, 470], [1600, 2000], [-300, 2000]]),
  safarihat: nanaClip([[-300, 440], [240, 420], [520, 290], [800, 350], [1060, 560], [1300, 690], [1600, 690], [1600, 2000], [-300, 2000]]),
  sunhat: nanaClip([[-300, 360], [330, 340], [560, 260], [900, 370], [1180, 520], [1600, 760], [1600, 2000], [-300, 2000]]),
});
