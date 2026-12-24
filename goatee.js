/* ============================================================
   THE GOATEE BLOB. Big curls, a curly mustache, and a wheelchair
   with rainbow spokes that turn when he rolls: his head, faces,
   and chair, then the drawings for his own clothes.
   Uses the drawing tools from blob.js.
   ============================================================ */

/* Drawn large, then fitted to the same space as everyone else */
const ROLL_SIZE = .31, ROLL_X = 10, ROLL_Y = -36.4;
const onRoller = art => `<g transform="translate(${ROLL_X},${ROLL_Y}) scale(${ROLL_SIZE})">${art}</g>`;
const bigShape = (d, color, inside = "", edge = 32) => solid(d, color, { edge, inside });
const bigView = (scale, dx, dy) => (x, y, w, h) => [x * scale + dx, y * scale + dy, w * scale, h * scale].map(n => n.toFixed(0)).join(" ");
const bigClip = (scale, dx, dy) => points => "M" + points.map(([x, y]) => `${(x * scale + dx).toFixed(0)},${(y * scale + dy).toFixed(0)}`).join(" L") + "Z";
const sparkle = (x, y, r, color) => paint(`M${x},${y - r} Q${x + r * .12},${y - r * .12} ${x + r},${y} Q${x + r * .12},${y + r * .12} ${x},${y + r} Q${x - r * .12},${y + r * .12} ${x - r},${y} Q${x - r * .12},${y - r * .12} ${x},${y - r}Z`, color);

const CURLS = "#4a291c", CURL_DARK = "#24120b", BLONDE = "#f9cd62", STEEL = "#f4e6cc", RUBBER = "#5a524d", STACHE = "#40221a";

/* ---------- The wheelchair ---------- */

const chairBack = tube("M1130,1040 V850 Q1130,792 1190,790 H1262", RUBBER, 48, 32) + pen("M1128,840 Q1135,800 1180,793", STEEL, 22) + bigShape("M1010,850 L1092,850 V1080 H1000Z", "#2a2422", "", 24) +
  bigShape("M190,1310 H900 V1450 H300 L200,1400Z", "#1c1817", "", 20);
const SPOKES = ["#f36a22", "#ec4a8c", "#b557c4", "#a98ae0", "#4a9fe6", "#5fc05a", "#3f7a3a", "#f7d32c", "#f36a22", "#f58a2a"];
const bigWheel = `<g transform="translate(1088,1332) scale(.75,1)">${dot(0, 0, 272, RUBBER, 32) + pen("M-262,-40 A265,265 0 0 1 40,-262", "#8a807a", 14)}${dot(0, 0, 214, "#241f1d", 16)}
  <g class="rim">${SPOKES.map((color, i) => `<path d="M-13,-62 L-24,-205 H24 L13,-62Z" transform="rotate(${i * 36})" fill="${color}" stroke="${INK}" stroke-width="9"/>`).join("")}</g>${dot(0, 0, 40, RUBBER, 16)}</g>`;
const caster = (x, y, r) => `<g transform="translate(${x},${y}) scale(.88,1)">${dot(0, 0, r, RUBBER, 30) + dot(0, 0, r * .3, "#8a807a")}</g>`;        // the chair is sized wider than it is tall
const chairFront = tube("M285,1420 V1530 Q285,1570 330,1570 H650 M285,1470 Q285,1410 340,1410 H660", STEEL, 32, 30) +
  caster(145, 1512, 72) + tube("M165,1500 V1420 Q170,1350 240,1330", STEEL, 38, 30) +
  caster(685, 1562, 72) + tube("M665,1545 V1470 Q680,1330 830,1322 H900", STEEL, 44, 30) + bigWheel;

/* ---------- Faces ---------- */

const ROLL_HEAD = "M440,410 C480,290 560,262 640,265 C760,275 830,340 845,440 C850,510 860,570 890,600 C920,580 940,565 960,568 C1012,590 1012,680 940,708 C945,760 980,800 1020,830 L1120,1020 V1180 H190 L245,880 C255,780 270,690 330,560 C345,500 370,450 440,410Z";
const ROLL_EYE_L = "M383,503 L522,490 C536,520 536,545 526,566 C490,568 452,576 425,594 C395,575 378,540 383,503Z", ROLL_EYE_R = "M588,490 L794,480 C798,540 752,606 690,606 C630,602 592,550 588,490Z";
const rollBrows = (lift = 0) => `<g transform="translate(0,${-lift})">${paint("M362,432 C420,416 480,418 522,424 L532,492 C470,484 400,490 345,506Z M575,405 C640,372 720,355 752,370 L778,428 C700,420 640,446 582,472 C562,456 562,424 575,405Z", INK)}</g>`;
const rollNose = c => paint("M560,568 C480,562 420,580 408,622 C400,674 440,704 500,700 C560,696 605,660 628,638Z", c.skin) + pen("M548,568 C480,562 420,580 408,622 C400,674 440,704 500,700 C556,697 598,668 622,645", INK, 24);
const curlyStache = bigShape("M312,690 C303,655 328,652 334,682 C352,706 390,682 422,692 C480,716 560,690 612,652 C660,640 720,668 762,660 C802,655 814,640 796,612 C812,594 852,606 857,650 C862,702 800,732 740,716 C680,706 640,742 580,757 C520,777 440,767 400,781 C340,787 304,746 312,690Z", STACHE, "", 22);
const goatee = bigShape("M498,868 C512,838 550,852 575,832 C600,852 642,838 658,868 C672,915 640,960 600,968 H556 C510,956 482,910 498,868Z", STACHE, pen("M555,870 Q545,915 562,950 M598,868 Q610,910 594,950", CURL_DARK, 9), 22);
const rollTeeth = pen("M545,770 L556,835 M690,735 L720,800", "#c98f55", 8);
const rollShut = pen("M390,540 C430,580 490,570 525,545 M592,540 C640,590 740,580 790,525", INK, 24), rollArcs = pen("M390,565 C410,490 500,490 525,552 M592,560 C620,465 750,460 792,548", INK, 26);
const stacheAnd = c => rollNose(c) + curlyStache + goatee;

const gaze = pupils => `<g class="gaze">${pupils}</g>`;                 // so he can look the way he is rolling (style.css)

const ROLL_FACES = {
  smirk: c => bigShape(ROLL_EYE_L, "#fff4dc", gaze(dot(512, 530, 32, "#14525a") + dot(518, 526, 22, INK)), 22) + bigShape(ROLL_EYE_R, "#fff4dc", gaze(dot(757, 520, 44, "#14525a") + dot(765, 514, 31, INK)), 22) +
    `<g class="blink">${paint(ROLL_EYE_L + ROLL_EYE_R, c.skin, `stroke="${c.skin}" stroke-width="28"`)}${rollShut}</g>` + rollBrows() + bigShape("M462,772 C560,776 680,735 778,722 C748,802 662,848 590,842 C530,832 488,812 462,772Z", "#fff4dc", rollTeeth, 22) + stacheAnd(c),
  happy: c => rollArcs + rollBrows(34) + bigShape("M448,768 C560,776 680,735 790,716 C780,830 690,890 600,888 C520,880 460,840 448,768Z", INK, paint("M500,880 C560,810 680,800 740,840 L700,920 H520Z", "#d2553c") + paint("M440,760 C560,776 690,735 800,706 L770,785 C680,820 560,835 480,815Z", "#fff4dc"), 22) + stacheAnd(c),
  sleepy: c => rollShut + rollBrows(-6) + pupOval(600, 800, 34, 28, INK) + stacheAnd(c),
  chewing: c => rollArcs + rollBrows(24) + `<g class="munchA">${pen("M485,800 C530,830 570,785 610,808 C650,830 690,780 740,790", INK, 22)}</g><g class="munchB">${bigShape("M500,796 C560,776 680,768 725,782 C705,845 530,852 500,796Z", INK, paint("M480,760 H740 V802 H480Z", "#fff4dc"), 18)}</g>` + stacheAnd(c),
};

/* ---------- Hair ---------- */

const rollHair = (color, hat) => onRoller(
  bigShape("M440,415 C400,428 372,440 356,500 C345,540 322,588 300,602 C240,602 203,562 198,522 C225,542 250,535 268,520 C210,500 178,440 190,390 C200,345 232,322 268,325 C262,370 290,410 330,420Z", CURLS, pen("M225,400 C235,450 270,470 330,470", CURL_DARK, 12), 26) +
  bigShape("M440,240 C455,110 540,60 592,64 C660,70 705,115 716,160 C730,110 770,98 800,100 C850,105 882,160 870,205 C950,180 1030,230 1032,330 C1060,335 1080,310 1070,268 C1110,290 1122,350 1095,395 C1088,418 1072,430 1060,434 C1100,442 1130,440 1142,418 C1178,470 1150,550 1100,566 C1130,580 1145,576 1157,564 C1162,640 1110,692 1050,690 C1058,715 1070,720 1082,714 C1072,772 1030,792 1000,786 C950,752 934,722 940,706 C1012,690 1012,600 960,566 C950,600 922,612 890,600 C850,542 862,512 842,480 C852,400 830,342 770,310 C700,268 590,262 490,286Z", CURLS,
    pen("M500,230 C520,150 640,150 680,270 M560,240 Q600,200 640,265 M716,160 C705,210 715,250 740,285 M760,160 C800,190 780,240 745,275 M870,205 C820,220 790,260 775,310 M850,330 C900,310 930,350 905,400 Q890,430 850,430 M880,270 C960,230 1010,300 985,380 C985,430 1030,430 1060,434 M900,500 C960,450 1040,480 1040,540 C1045,560 1070,566 1100,566 M930,600 Q960,540 985,560", INK, 14) + pen("M530,250 C560,190 620,200 650,262 M1040,380 Q1020,400 1000,395 M1080,500 Q1040,490 1010,475 M1060,640 Q1030,640 1010,630", "#6b4230", 9), 28) +
  `<g transform="translate(${hat && TUCKS_HAIR[hat.shape] ? "95,72" : "0,0"})">` +            // under a hat, his swoop peeks out lower down
  bigShape("M690,196 C660,130 600,92 540,96 C450,106 452,202 392,246 C340,262 300,240 304,204 C262,228 254,290 282,330 C268,362 290,412 360,420 C440,425 492,362 497,290 C470,230 500,160 580,152 C630,152 662,172 690,196Z", BLONDE, pen("M430,285 C410,330 350,352 285,335", INK, 14) + pen("M470,200 Q440,260 400,285", "#c9922e", 9), 24) + "</g>");

CHARACTER_LAYERS.goatee = {
  ...skinOf("goatee"), hair: rollHair, rolls: true, ground: 475, drawn: [-21, 267, 28, 414],
  behind: () => onRoller(chairBack), body: c => onRoller(bigShape(ROLL_HEAD, c.skin)), bodyIsHead: true,
  feet: () => "", front: () => onRoller(chairFront),
  faces: ROLL_FACES, fitFace: onRoller,
  hatRoom: look => look.hat ? 12 : 4,
};

/* ---------- His clothes ---------- */

const ROLL_BASE = "C1060,890 1120,990 1150,1060 V1360 C900,1392 700,1402 500,1386 C300,1370 180,1310 130,1210 C98,1130 130,1040 180,970 C210,925 232,885 250,850";
const ROLL_NECK = "M250,850 C330,920 450,972 590,972 C760,972 920,900 1015,820", ROLL_ROUND = ROLL_NECK + ROLL_BASE + "Z";
const ROLL_VEE = "M250,850 C360,930 480,1010 560,1110 C680,1010 880,930 1015,820", ROLL_V = ROLL_VEE + ROLL_BASE + "Z";
const across = y => `M60,${y - 95} C300,${y + 40} 800,${y + 40} 1200,${y - 95}`;           // a line that wraps around his belly
const neckband = (color, width = 46, d = ROLL_NECK) => `<g transform="translate(0,26)"><path d="${d}" fill="none" stroke="${INK}" stroke-width="${width + 36}"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/></g>`;
const flapPocket = (x, y, color, stud) => bigShape(`M${x},${y} h150 l-8,140 h-134Z`, color, "", 16) + bigShape(`M${x - 8},${y} h166 l-10,52 l-72,26 l-74,-26Z`, color, "", 16) + dot(x + 74, y + 40, 14, stud, 8);
const rollFlower = (x, y, size, color) => move(turns.map(a => `<ellipse cy="-62" rx="46" ry="60" transform="rotate(${a})" fill="${color}" stroke="${INK}" stroke-width="24"/>`).join("") + turns.map(a => `<g transform="rotate(${a})"><ellipse cy="-62" rx="46" ry="60" fill="${color}"/>${pen("M0,-20 V-64", "#fbb03a", 12)}</g>`).join("") + pen("M0,0 Q20,-50 52,-84", "#ffe08a", 14) + dot(56, -90, 14, "#ffe08a"), x, y, 0, size);
const monstera = (x, y, turn, size = 1) => move(paint("M0,110 C-110,90 -120,-30 -50,-90 L0,-120 L50,-90 C120,-30 110,90 0,110Z", "#6fae4a") + pen("M0,130 V-90 M-104,20 L-30,30 M104,20 L30,30 M-92,-36 L-26,-14 M92,-36 L26,-14 M-70,74 L-24,66 M70,74 L24,66", "#1f5a34", 13), x, y, turn, size);

Object.assign(SHAPES, {
  greenstripes: ({ main, trim }) => onRoller(
    bigShape(ROLL_ROUND, trim, [1010, 1180, 1370].map(y => pen(across(y), main, 82)).join("")) + neckband(trim) +
    pen("M392,950 L545,1120 M800,935 L560,1120", INK, 14) +
    `<g fill="none" stroke-linejoin="round"><path d="M546,1128 L600,1220 H492Z M546,1250 L600,1158 H492Z" stroke="${INK}" stroke-width="42"/><path d="M546,1128 L600,1220 H492Z M546,1250 L600,1158 H492Z" stroke="#fbf3e2" stroke-width="16"/></g>`),

  denimjacket: ({ main, trim }) => onRoller(
    bigShape(ROLL_ROUND, trim, pen("M340,960 C450,1025 700,1030 860,950", INK, 12)) +
    bigShape("M250,850 C300,895 350,930 408,952 L372,1050 C352,1160 350,1280 368,1375 C250,1340 160,1290 130,1210 C98,1130 130,1040 180,970 C210,925 232,885 250,850Z", main, "", 26) +
    bigShape("M1015,820 C940,885 850,930 742,960 L700,1060 C690,1180 690,1300 700,1398 L1150,1360 V1060 C1120,990 1060,890 1015,820Z", main, "", 26) + pen("M722,1070 C708,1180 708,1300 720,1390 M350,1060 C332,1180 332,1290 346,1360", "#2c4a6e", 9) +
    bigShape("M250,850 C300,895 350,930 408,952 L372,1062 L306,1000 L232,1010 L196,950Z", main, "", 20) + bigShape("M1015,820 C940,885 850,930 742,960 L790,1080 L860,1000 L960,1010 L1062,900Z", main, "", 20) +
    flapPocket(190, 1110, main, "#f3bd3a") + dot(742, 1150, 20, "#f3bd3a", 10) + dot(746, 1270, 20, "#f3bd3a", 10)),

  cometsweater: ({ main, trim }) => onRoller(
    bigShape(ROLL_ROUND, main) + neckband(main, 52) + `<path d="${ROLL_NECK}" transform="translate(0,26)" fill="none" stroke="#8e1a16" stroke-width="52" stroke-dasharray="9 34"/>` +
    pen("M330,1240 C430,1230 560,1200 690,1120 M380,1280 C480,1270 600,1230 715,1155", INK, 40) + pen("M330,1240 C430,1230 560,1200 690,1120 M380,1280 C480,1270 600,1230 715,1155", trim, 18) +
    badgeStar(748, 1110, 88, trim, 18) + sparkle(360, 1100, 44, trim) + sparkle(600, 1300, 40, trim)),

  giraffe: ({ main, trim }) => onRoller(
    bigShape(ROLL_ROUND, main, [[250, 1000, 1.1, 10], [400, 1060, 1.1, 40], [230, 1160, 1.2, 70], [560, 1090, .9, 0], [390, 1230, 1.2, 15], [690, 1060, 1.1, 60], [560, 1230, 1.1, 80], [240, 1300, .9, 20], [730, 1230, 1.2, 30], [500, 1360, 1, 50], [860, 1010, 1.1, 10], [340, 1370, .8, 0], [680, 1370, .9, 15], [890, 1170, 1, 45], [980, 1000, 1, 70], [1050, 930, .9, 20], [150, 1080, .8, 0]].map(([x, y, s, a]) => move(paint("M-62,-20 L-20,-62 L42,-54 L66,4 L30,58 L-36,54Z", trim, `stroke="${trim}" stroke-width="14" stroke-linejoin="round"`), x, y, a, s * .8)).join("")) + neckband("#fdf0d6", 42)),

  armor: ({ main, trim }) => onRoller(
    bigShape(ROLL_ROUND, main, pen("M150,1000 C130,1130 180,1260 330,1330", "#f1f1ee", 26) + pen(across(1390), "#8b8f90", 26)) +
    bigShape("M330,1040 C480,1090 760,1080 900,1020 V1290 C760,1350 480,1360 350,1320Z", "#23458c", "", 22) +
    pen("M615,1090 C575,1130 575,1180 602,1215 H628 C655,1180 655,1130 615,1090Z", trim, 14) + paint("M615,1085 C570,1130 575,1185 600,1225 H630 C655,1185 660,1130 615,1085Z M585,1220 C560,1220 520,1210 520,1170 C520,1135 560,1135 562,1165 C580,1165 590,1190 592,1220Z M645,1220 C670,1220 710,1210 710,1170 C710,1135 670,1135 668,1165 C650,1165 640,1190 638,1220Z M600,1240 H630 L645,1300 L615,1325 L585,1300Z", trim) + pen("M560,1230 H670", trim, 20) +
    pen("M400,1130 C400,1210 430,1270 490,1300 M830,1120 C830,1200 800,1265 740,1295", trim, 10) + [[395, 1150, 20], [405, 1200, 0], [430, 1250, -25], [835, 1140, -20], [825, 1190, 0], [798, 1245, 25]].map(([x, y, a]) => pupOval(x - 16, y, 9, 22, trim, 0, a - 35) + pupOval(x + 16, y, 9, 22, trim, 0, a + 35)).join("") +
    bigShape("M250,850 C330,920 450,972 590,972 C760,972 920,900 1015,820 L1050,900 C940,990 760,1045 590,1045 C430,1045 290,985 205,915Z", main, "", 24) +
    bigShape("M205,900 C260,940 330,985 370,1010 C350,1080 250,1130 150,1120 C125,1050 150,960 205,900Z", main, "", 22) + dot(215, 1062, 14, "#7b8082", 8) + dot(285, 1048, 14, "#7b8082", 8) + bigShape("M1040,870 C980,930 900,980 850,1000 C870,1070 950,1110 1090,1080 C1110,1000 1090,930 1040,870Z", main, "", 22) + dot(930, 1035, 14, "#7b8082", 8) + dot(1000, 1040, 14, "#7b8082", 8)),

  tuxedo: ({ main, trim }) => onRoller(
    bigShape(ROLL_ROUND, "#fdf4e2") + dot(598, 1130, 18, INK) + dot(598, 1210, 18, INK) +
    bigShape("M250,850 C330,960 420,1140 545,1290 L560,1392 C300,1376 180,1310 130,1210 C98,1130 130,1040 180,970 C210,925 232,885 250,850Z", main, "", 26) + bigShape("M1015,820 C900,960 700,1140 545,1290 L560,1392 C760,1400 980,1385 1150,1360 V1060 C1120,990 1060,890 1015,820Z", main, "", 26) +
    pen("M215,1010 L310,1050 L272,1100 L540,1290 M1040,930 L930,1000 L960,1060 L550,1290", INK, 16) + dot(590, 1340, 25, "#f5b52a", 12) +
    bigShape("M590,1010 C540,950 480,940 462,968 C450,1010 455,1060 475,1085 C520,1090 560,1070 590,1040 C620,1070 670,1085 712,1070 C730,1040 728,985 710,952 C680,935 625,960 590,1010Z", trim, "", 20) + dot(590, 1025, 30, trim, 14) +
    pupOval(840, 1105, 62, 28, "#4f9a3e", 14, 35) + pupOval(985, 1000, 62, 28, "#4f9a3e", 14, -20) + turns.map(a => `<ellipse cx="905" cy="1002" rx="30" ry="36" transform="rotate(${a} 905 1045)" fill="#fff8e8" stroke="${INK}" stroke-width="12"/>`).join("") + dot(905, 1045, 22, "#f5b52a", 8)),

  squiggles: ({ main, trim }) => onRoller(
    bigShape(ROLL_ROUND, main) + neckband("#2c2828", 50) + `<path d="${ROLL_NECK}" transform="translate(0,26)" fill="none" stroke="#a49a92" stroke-width="44" stroke-dasharray="8 32"/>` +
    pen("M225,1010 L300,1055 L240,1110", "#f8cf2f", 34) + pen("M440,1160 C420,1130 380,1150 395,1190 C410,1235 480,1225 480,1165 C480,1090 370,1080 345,1150 C325,1220 370,1280 440,1275", trim, 28) + pen("M590,1150 L660,1080 L670,1140 L750,1070 L770,1130", "#f8cf2f", 30) +
    `<path d="M560,1240 L500,1340 L625,1340Z" fill="none" stroke="#33bdb6" stroke-width="30" stroke-linejoin="round"/>` + paint("M650,1200 H770 L712,1300Z", "#a45bd6", 'stroke="#a45bd6" stroke-width="14" stroke-linejoin="round"') + pen("M170,1190 L240,1220 L250,1280 L320,1310", "#f0502e", 28) + pen("M880,1090 C860,1010 960,960 1000,1030 C1020,1070 960,1100 940,1060", "#a45bd6", 28) + pen("M800,1210 L850,1290 M420,1040 L470,1050", "#33bdb6", 26)),

  explorer: ({ main, trim }) => onRoller(
    bigShape(ROLL_ROUND, "#fdf0d6") +
    bigShape("M250,850 C300,960 430,1040 480,1090 L470,1384 C300,1370 180,1310 130,1210 C98,1130 130,1040 180,970 C210,925 232,885 250,850Z", main, "", 26) + bigShape("M1015,820 C940,950 760,1040 690,1090 L700,1400 L1150,1360 V1060 C1120,990 1060,890 1015,820Z", main, "", 26) +
    pen("M200,965 L330,1020 L300,1070 L455,1120 M1060,910 L900,1010 L930,1060 L720,1120", INK, 16) + flapPocket(200, 1140, main, "#eab23a") + flapPocket(760, 1130, main, "#eab23a") + dot(425, 1200, 16, "#eab23a", 8) + dot(425, 1300, 16, "#eab23a", 8) +
    bigShape("M250,850 C330,920 450,972 590,972 C760,972 920,900 1015,820 L1045,880 C920,990 760,1050 610,1065 C450,1050 300,970 215,900Z", trim, "", 24) + bigShape("M560,1060 C500,1130 480,1220 500,1290 L560,1320 L600,1100 L650,1330 L720,1270 C710,1190 680,1110 620,1050Z", trim, pen("M560,1100 L545,1260 M640,1110 L665,1260", "#4e5a2a", 9), 24) + bigShape("M535,1010 C560,985 640,985 660,1010 C675,1050 660,1090 635,1100 C590,1110 555,1105 535,1080 C522,1060 525,1030 535,1010Z", trim, "", 22)),

  tropicalshirt: ({ main, trim }) => onRoller(
    bigShape(ROLL_V, main, monstera(240, 960, -30, .8) + monstera(820, 1000, 20, .9) + monstera(700, 1210, -20, 1.15) + monstera(440, 1330, 60, .9) + monstera(1000, 930, 50, .8) + monstera(170, 1290, 100, .7) + monstera(420, 1030, 20, .6)) +
    rollFlower(290, 1170, 1.25, trim) + rollFlower(890, 1160, 1, trim) + pen("M560,1110 V1392", INK, 20) + dot(600, 1210, 21, "#fdf0d6", 10) + dot(604, 1320, 21, "#fdf0d6", 10) +
    bigShape("M250,850 C360,930 480,1010 560,1110 L470,1150 L400,1070 L330,1100 L205,920Z", main, monstera(320, 990, 20, .6), 22) + bigShape("M1015,820 C880,930 680,1010 560,1110 L680,1150 L740,1070 L830,1090 L1060,890Z", main, monstera(860, 960, 50, .7), 22)),

  goldblazer: ({ main, trim }) => {
    const glitter = [...Array(70)].map((_, i) => dot(130 + (i * 173) % 1000, 880 + (i * 97) % 500, 7 + i % 3 * 3, i % 2 ? "#fbe08a" : "#b27e1c")).join("");
    return onRoller(bigShape(ROLL_ROUND, trim) + pen("M430,1000 C470,1100 720,1090 770,975", INK, 50) + pen("M430,1000 C470,1100 720,1090 770,975", "#f6c22e", 28) + pen("M430,1000 C470,1100 720,1090 770,975", INK, 10, 'stroke-dasharray="2 34"') +
      bigShape("M250,850 C320,980 440,1140 560,1240 V1392 C300,1376 180,1310 130,1210 C98,1130 130,1040 180,970 C210,925 232,885 250,850Z", main, glitter, 26) + bigShape("M1015,820 C930,980 700,1140 560,1240 V1392 C760,1400 980,1385 1150,1360 V1060 C1120,990 1060,890 1015,820Z", main, glitter, 26) +
      pen("M215,960 L330,1030 L290,1085 L548,1240 M1050,900 L920,1000 L950,1060 L572,1240", INK, 17) + sparkle(260, 940, 52, "#fff8dc") + sparkle(410, 1300, 60, "#fff8dc") + sparkle(200, 1190, 40, "#fff8dc") + sparkle(900, 930, 50, "#fff8dc") + sparkle(760, 1200, 50, "#fff8dc"));
  },

  /* ---------- hats and glasses ---------- */
  ringcap: ({ main, trim }) => onRoller(
    bigShape("M430,330 C440,170 560,42 740,38 C900,40 1015,130 1030,270 C1040,330 1035,390 1025,440 C920,330 700,280 430,330Z", main, pen("M880,70 C960,140 990,240 985,350", "#4a4644", 10)) + bigShape("M740,38 C745,15 800,15 810,45Z", main, "", 20) +
    bigShape("M138,345 C130,270 260,245 400,235 C560,225 740,260 850,340 C720,330 560,330 460,372 C370,402 320,432 260,432 C190,422 144,392 138,345Z", main) + `<circle cx="600" cy="150" r="62" fill="none" stroke="${INK}" stroke-width="50"/><circle cx="600" cy="150" r="62" fill="none" stroke="${trim}" stroke-width="28"/>`),
  mouseears: ({ main, trim, bow }) => onRoller(
    dot(390, 150, 145, main, 30) + dot(390, 158, 88, trim) + dot(985, 190, 150, main, 30) + dot(985, 198, 92, trim) + pen("M455,235 C560,170 740,170 830,260 C880,320 900,400 905,480", INK, 52) + pen("M455,235 C560,170 740,170 830,260 C880,320 900,400 905,474", bow, 26) +
    bigShape("M650,170 C590,100 520,60 490,80 C470,140 470,210 490,260 C540,270 600,240 650,205Z", bow, dot(520, 120, 18, "#fff8e8") + dot(560, 180, 18, "#fff8e8") + dot(510, 220, 18, "#fff8e8"), 24) + bigShape("M690,170 C740,100 810,80 850,100 C870,160 860,240 830,290 C780,290 720,250 690,210Z", bow, dot(800, 130, 18, "#fff8e8") + dot(760, 190, 18, "#fff8e8") + dot(820, 230, 18, "#fff8e8"), 24) + pupOval(670, 190, 38, 46, bow, 22)),
  knighthelm: ({ main, trim }) => onRoller(
    bigShape("M960,170 C940,60 1020,-20 1130,-30 C1220,-30 1290,40 1290,120 C1310,180 1290,260 1230,330 C1230,290 1220,270 1200,260 C1200,310 1190,340 1160,370 C1150,300 1110,230 1040,210Z", trim, pen("M1010,150 C1060,90 1150,90 1190,160 M1050,190 C1120,160 1170,210 1180,270 M1120,50 C1190,50 1240,110 1240,190", "#9c1f1a", 12), 26) +
    bigShape("M850,330 C980,300 1090,390 1080,540 C1110,620 1080,720 1010,760 L990,850 L905,760 C930,620 890,480 830,400Z", main, pen("M930,480 C960,560 960,660 940,740 M1040,560 C1000,570 990,640 1030,680", "#7b8082", 12), 26) +
    bigShape("M205,385 C225,270 390,95 600,52 C790,50 960,130 1040,270 C1060,340 1040,400 1000,430 C880,330 700,285 540,290 C420,300 320,360 240,425Z", main, [[330, 285, 38], [440, 215, 30], [550, 170, 18], [660, 160, 2], [770, 180, -12], [870, 230, -24]].map(([x, y, a]) => `<rect x="${x - 17}" y="${y - 45}" width="34" height="90" rx="15" transform="rotate(${a} ${x} ${y})" fill="#241f1d"/>`).join("") + pen("M240,400 C330,330 430,265 550,255 C710,250 880,300 990,400", "#7b8082", 12)) + dot(960, 420, 48, main, 22) + dot(960, 420, 15, "#7b8082")),
  daisyhat: ({ main, trim }) => onRoller(
    bigShape("M400,280 C410,130 470,50 620,40 C770,32 910,60 955,120 C990,190 1015,270 1030,370Z", main) + bigShape("M158,405 C190,330 330,240 480,230 C700,220 900,260 1010,340 C1090,400 1185,500 1172,592 C1125,645 1060,605 1010,540 C900,400 700,322 520,312 C380,312 270,420 205,445 C170,440 150,425 158,405Z", main, pen("M230,375 C330,280 420,262 520,262 C720,262 940,340 1080,520", "#4a4644", 10)) +
    [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="670" cy="90" rx="22" ry="38" transform="rotate(${a} 670 135)" fill="${trim}" stroke="${INK}" stroke-width="12"/>`).join("") + dot(670, 135, 28, "#f5b52a", 10)),
  explorerhat: ({ main, trim }) => onRoller(
    bigShape("M465,260 C515,130 555,20 640,18 C700,18 745,58 795,58 C850,38 925,60 965,110 C998,190 1020,290 1035,410Z", main, pen("M440,215 C620,170 850,230 1050,345", INK, 88) + pen("M440,215 C620,170 850,230 1050,345", trim, 62)) +
    bigShape("M118,292 C128,208 280,178 440,190 C700,202 960,302 1130,420 C1212,482 1264,572 1222,622 C1150,642 1090,592 1040,532 C900,402 680,322 500,312 C380,312 280,402 200,402 C150,382 113,342 118,292Z", main, pen("M175,330 C260,270 380,250 500,252 C720,262 960,370 1150,560", "#8a5320", 10))),
  goldvisor: ({ main, lens }) => onRoller(
    tube("M880,430 L985,470", main, 26, 24) + bigShape("M328,412 C450,392 760,382 886,398 C905,482 872,572 802,602 C722,622 642,612 602,552 C586,512 560,512 545,552 C530,612 462,627 390,612 C338,582 322,492 328,412Z", main, "", 26) +
    `<clipPath id="visorclip"><path d="M368,448 C430,436 500,432 545,434 C535,480 520,540 495,575 C465,592 430,588 408,578 C378,550 366,500 368,448Z M610,434 C700,428 790,428 848,436 C855,490 835,545 790,568 C735,582 670,578 640,540 C615,510 608,470 610,434Z"/></clipPath><g clip-path="url(#visorclip)">${paint("M340,420 H870 V480 H340Z", lens)}${paint("M340,478 H870 V535 H340Z", "#f0604a")}${paint("M340,533 H870 V600 H340Z", "#fba63c")}${pen("M430,590 L500,430 M740,590 L810,430", "#fff", 18, 'opacity=".4"')}</g>`),
});

const rollView = bigView(ROLL_SIZE, ROLL_X, ROLL_Y), rollClip = bigClip(ROLL_SIZE, ROLL_X, ROLL_Y);
Object.assign(CLOSE_UP, {
  greenstripes: rollView(60, 780, 1140, 680), ringcap: rollView(90, -30, 1000, 520), mouseears: rollView(200, -30, 980, 560), knighthelm: rollView(170, -70, 1170, 960), daisyhat: rollView(110, -10, 1120, 680), explorerhat: rollView(80, -20, 1210, 690), goldvisor: rollView(290, 350, 740, 310),
});
/* How each hat tucks in his curls */
Object.assign(TUCKS_HAIR, {
  ringcap: rollClip([[-300, 330], [300, 330], [560, 310], [800, 330], [1020, 420], [1500, 420], [1500, 2000], [-300, 2000]]),
  knighthelm: rollClip([[-300, 380], [300, 370], [560, 280], [800, 320], [880, 420], [900, 640], [930, 800], [-300, 800]]),
  daisyhat: rollClip([[-300, 400], [260, 380], [520, 290], [800, 350], [1010, 520], [1180, 600], [1500, 600], [1500, 2000], [-300, 2000]]),
  explorerhat: rollClip([[-300, 360], [260, 350], [500, 290], [760, 340], [1040, 520], [1220, 620], [1500, 620], [1500, 2000], [-300, 2000]]),
});
