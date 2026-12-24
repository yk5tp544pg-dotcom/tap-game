/* ============================================================
   THE CHIHUAHUA. A brown and cream dog with big ears: the head,
   faces, ears, and paws, then the drawings for the dog's own clothes.
   Uses the drawing tools from blob.js.
   ============================================================ */

/* Drawn large, then fitted to the same space as everyone else */
const PUP_SIZE = .38, PUP_X = 25.6, PUP_Y = -25.8;
const onPup = art => `<g transform="translate(${PUP_X},${PUP_Y}) scale(${PUP_SIZE})">${art}</g>`;
const pupShape = (d, color, inside = "", edge = 28) => solid(d, color, { edge, inside });
const pupOval = (x, y, rx, ry, color, edge = 0, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${turn} ${x} ${y})" fill="${color}" ${edge ? `stroke="${INK}" stroke-width="${edge}"` : ""}/>`;
const PUP_FUR = "#a27862", PUP_CREAM = "#fbe6bd", PUP_PINK = "#f5a284", PUP_NOSE = "#5b2d23";

/* ---------- Body, ears, and paws ---------- */

const PUP_BODY = "M245,780 C200,860 130,960 115,1040 C105,1130 150,1200 270,1220 C430,1245 610,1245 780,1215 C900,1190 945,1120 930,1040 C910,950 850,830 800,760 C790,730 770,705 750,700 L300,740Z";
const PUP_BELLY = "M310,1260 C300,1090 380,1000 510,1000 C650,1000 725,1090 712,1260Z";
const PUP_PAWS = ["M255,1200 C250,1280 290,1310 335,1310 C385,1310 425,1280 422,1210Z", "M612,1210 C618,1285 660,1310 700,1310 C745,1310 790,1280 786,1200Z"];
const PUP_HEAD = "M262,432 C310,330 400,285 500,285 C640,285 745,400 752,540 C757,650 730,740 650,790 C560,840 430,840 330,790 C290,765 255,748 225,732 C180,715 152,680 158,630 C162,600 175,580 208,566 L210,524 C182,515 175,495 187,472 C200,455 235,440 262,432Z";

const pupEars = `<g class="ears">` +
  pupShape("M240,460 C165,340 125,220 130,110 C132,60 165,35 210,50 C310,90 420,180 480,285 L420,420Z", PUP_FUR, paint("M225,440 C180,330 165,200 175,120 C180,95 205,100 230,120 C310,170 365,230 385,300 L330,440Z", PUP_PINK) + pen("M205,108 C300,150 370,230 390,310", "#5a3a2c", 7)) +
  pupShape("M600,305 C680,200 780,110 890,85 C940,78 970,110 970,190 C972,330 900,500 765,580 L690,500Z", PUP_FUR, paint("M665,345 C740,240 830,170 895,140 C925,132 930,170 928,220 C920,360 850,490 765,562 L700,480Z", PUP_PINK) + pen("M668,338 C730,245 810,180 890,140", "#5a3a2c", 7) + pen("M722,372 C760,345 765,400 742,415", "#c4745e", 12)) + "</g>";

/* ---------- Faces ---------- */

const pupHead = c => pupShape(PUP_HEAD, c.skin,
  paint("M130,560 C260,530 330,520 380,532 C420,545 440,570 465,610 C500,650 560,660 620,665 C665,690 660,750 625,830 C500,880 100,850 130,560Z", PUP_CREAM) +
  pupOval(318, 402, 40, 36, PUP_CREAM, 0, -40) + paint("M470,430 C475,380 530,360 570,362 C620,365 655,410 648,440 C600,452 540,442 490,450 C476,450 468,442 470,430Z", PUP_CREAM)) +
  pen("M700,742 C722,724 734,706 742,690", INK, 12);
const pupNose = pen("M240,562 C300,520 400,520 446,570", INK, 17) + pupOval(250, 630, 72, 54, PUP_NOSE, 24, 6) + pupOval(238, 608, 30, 13, "#8a5140", 0, -8) + pen("M205,650 q14,-8 18,10 M282,650 q-16,-6 -16,12 M245,686 V704", INK, 13);
const pupEye = (big = 0) => paint("M585,478 C640,488 672,535 664,560 C645,612 605,645 555,656Z", "#fff6e2") + pen("M664,560 C650,602 622,630 590,640", INK, 9) +
  dot(535, 560 - big, 86 + big, INK) + pupOval(535, 580 - big, 66 + big, 62 + big, "#55301f") + dot(535, 548 - big, 58 + big, "#120b08") + dot(507, 518 - big, 21 + big * .4, "#fff") + pen("M478,496 C530,456 625,466 662,545", INK, 17) +
  pupOval(262, 508 - big / 2, 56 + big / 2, 46 + big, INK, 0, 8) + pupOval(258, 526, 36, 24, "#55301f") + dot(262, 500 - big / 2, 30, "#120b08") + dot(246, 494 - big / 2, 15 + big * .3, "#fff");
const pupShut = pen("M455,570 C490,618 590,618 645,560 M215,520 C240,545 285,545 315,515", INK, 22);
const pupGrin = pen("M450,590 C480,500 600,495 650,575 M212,532 C232,478 290,475 316,522", INK, 24);
const pupSmile = pen("M246,700 C300,765 420,762 492,716 M478,708 L510,730", INK, 16);

const PUP_FACES = {
  smirk: c => pupHead(c) + pupEye() + `<g class="blink">${paint("M448,575 C440,500 490,462 550,466 C620,470 672,520 668,562 C650,640 590,660 535,652 C485,645 455,620 448,575Z M200,508 C200,470 240,455 270,460 C305,464 322,490 318,518 C300,545 215,550 200,508Z", c.skin)}${pupShut}</g>` + pupNose + pupSmile,
  happy: c => pupHead(c) + pupGrin + pupNose + pupShape("M262,704 C330,745 430,742 512,700 C512,770 450,812 382,804 C318,796 272,756 262,704Z", INK, pupOval(400, 795, 72, 42, "#e8705e"), 16) + pen("M500,690 L526,706", INK, 14),
  surprised: c => pupHead(c) + pupEye(12) + pupNose + pupShape("M362,712 C398,712 418,730 418,756 C418,784 396,800 364,800 C332,800 312,782 312,756 C312,730 330,712 362,712Z", INK, pupOval(366, 800, 40, 24, "#e8705e"), 12),
  sleepy: c => pupHead(c) + pupShut + pupNose + pupOval(362, 752, 26, 24, INK),
  chewing: c => pupHead(c) + pupGrin + pupNose + `<g class="munchA">${pen("M262,728 C300,760 340,716 380,744 C420,770 450,724 494,728", INK, 17)}</g><g class="munchB">${pupShape("M280,728 C330,712 440,712 484,722 C470,790 310,800 280,728Z", INK, pupOval(390, 790, 60, 30, "#e8705e"), 14)}</g>`,
};

CHARACTER_LAYERS.chihuahua = {
  skin: PUP_FUR, hair: () => "",
  body: c => onPup(pupEars + pupShape(PUP_BODY, c.skin, paint(PUP_BELLY, PUP_CREAM))),
  feet: () => onPup(PUP_PAWS.map(d => pupShape(d, PUP_CREAM)).join("")),
  faces: PUP_FACES, fitFace: onPup,
  ground: 478, drawn: [-14, 294, 111, 338],
  hatRoom: look => ({ bubble: 20, antennae: 12, sharkhood: 10 })[look.hat] || 8,
};

/* ---------- The dog's clothes ---------- */

const PUP_NECK = "M252,772 C350,858 650,862 762,722 C786,738 802,768 808,792 C700,944 360,960 238,812Z";
const seed = (x, y, turn) => pupOval(x, y, 11, 19, "none", 0, turn).replace('fill="none"', 'fill="#f2b765" stroke="#a5672a" stroke-width="8"');

/* A frill: bumps along a curve from one side to the other */
function frill(left, right, y, sag, bumps, top, color, edge = 26) {
  const at = i => { const t = i / bumps; return [left + (right - left) * t, y + sag * Math.sin(t * Math.PI)]; };
  let d = `${top} L${at(0)}`;
  for (let i = 1; i <= bumps; i++) { const [x0, y0] = at(i - 1), [x, y1] = at(i), r = Math.hypot(x - x0, y1 - y0) * .56; d += ` A${r},${r} 0 0 0 ${x},${y1}`; }
  return pupShape(d + "Z", color, "", edge);
}

/* The bubble helmet and its glass go behind the dog. Only the shine is in front. */
BEHIND_HAIR.bubble = ({ main }) => onPup(pupOval(530, 445, 575, 535, main, 26));

Object.assign(SHAPES, {
  /* ---------- outfits ---------- */
  pupcollar: ({ main, trim }) => onPup(
    pupShape(PUP_NECK, main) + pen("M640,842 V912", INK, 12) + dot(596, 882, 8, INK) +
    `<rect x="446" y="838" width="106" height="88" rx="24" fill="none" stroke="${INK}" stroke-width="48"/><rect x="446" y="838" width="106" height="88" rx="24" fill="none" stroke="${trim}" stroke-width="24"/>` + tube("M498,930 V985", trim, 20, 24) +
    pupShape("M445,1000 C445,945 375,945 380,1000 C360,1035 365,1050 385,1060 C370,1115 440,1125 460,1078 H538 C558,1125 628,1115 612,1060 C635,1045 635,1030 615,1000 C622,945 552,945 552,1000Z", trim, "", 24)),

  pupspace: ({ main, trim }) => onPup(
    pupShape(PUP_BODY, main, paint("M80,1130 C300,1215 740,1215 960,1130 V1280 H80Z", trim) + pen("M80,1125 C300,1208 740,1208 960,1125", INK, 20)) +
    pupOval(182, 975, 58, 88, trim, 22, 12) + pupOval(858, 965, 58, 88, trim, 22, -12) +
    `<rect x="312" y="968" width="420" height="172" rx="42" fill="${main}" stroke="${INK}" stroke-width="16"/>` + dot(405, 1054, 44, "#e2402c", 14) + dot(522, 1054, 44, "#f6c23c", 14) + dot(640, 1054, 44, "#3f7fc0", 14) +
    pupShape(PUP_NECK, "#f08a78", pen("M240,812 C370,920 680,920 800,770", trim, 34))),

  pupcowboy: ({ main, trim }) => onPup(
    pupShape("M760,800 C800,720 880,690 925,715 C945,745 900,770 860,790 C930,790 970,840 945,880 C890,900 810,870 765,825Z", main, pen("M790,800 L860,760 M800,820 L880,850", INK, 9), 24) +
    pupShape("M250,765 C350,858 650,862 770,715 C800,745 805,790 780,830 C690,950 570,1060 474,1112 C390,1040 280,930 250,765Z", main, [[310, 860, -20], [388, 950, -15], [470, 1015, 0], [566, 960, 25], [655, 872, 35], [735, 800, 40]].map(([x, y, a]) => pupOval(x, y, 15, 27, "none", 0, a).replace('fill="none"', 'fill="none" stroke="#fff3dc" stroke-width="13"')).join("")) +
    pen("M340,866 C440,914 590,914 690,846", INK, 11) + badgeStar(712, 1000, 118, trim, 24)),

  puphotdog: ({ main, trim }) => onPup(
    pupShape("M250,770 C250,900 270,1130 290,1225 C430,1245 610,1245 750,1225 C770,1100 790,900 780,740Z", main) +
    pen("M470,880 C560,850 610,930 530,970 C440,1010 440,1060 530,1065 C610,1075 590,1140 540,1165", INK, 72) + pen("M470,880 C560,850 610,930 530,970 C440,1010 440,1060 530,1065 C610,1075 590,1140 540,1165", "#f8bf2d", 46) +
    pupShape("M300,650 C180,590 60,660 30,850 C10,1050 50,1220 200,1235 C310,1240 338,1200 328,1000 C322,850 325,740 300,650Z", trim, seed(140, 790, 10) + seed(200, 890, -10) + seed(90, 900, 20) + seed(120, 1010, 30) + seed(180, 1100, -15) + seed(250, 990, 10)) +
    pupShape("M720,700 C790,590 900,590 970,690 C1040,800 1050,1050 980,1170 C930,1250 780,1250 710,1220 C680,1100 690,900 720,700Z", trim, seed(890, 790, 0) + seed(930, 890, 10) + seed(830, 930, -10) + seed(910, 1020, 20) + seed(820, 1100, 15) + seed(810, 820, 25))),

  pupbee: ({ main, trim }) => onPup(
    pupShape("M250,880 C130,950 -10,930 -20,800 C-20,690 110,660 200,720 C250,750 280,810 250,880Z", "#d6ebec", pen("M230,820 L30,760 M150,795 L60,850 M150,795 L110,730", "#6fb3d3", 9), 24) +
    pupShape("M770,850 C880,930 1020,910 1035,790 C1035,680 910,650 830,700 C770,740 750,790 770,850Z", "#d6ebec", pen("M800,810 L990,745 M880,782 L970,840 M880,782 L910,710", "#6fb3d3", 9), 24) +
    pupShape(PUP_BODY, main, [905, 1140].map((y, i) => pen(`M60,${y - 20} C300,${y + 70} 740,${y + 70} 990,${y - 40}`, trim, i ? 0 : 88)).join("") + paint("M60,1095 C300,1190 740,1190 990,1080 V1300 H60Z", trim))),

  puptutu: ({ main, trim }) => onPup(
    pupShape(PUP_BODY, main) +
    frill(85, 960, 1060, 90, 9, "M250,800 C420,900 660,880 800,770", main) + frill(105, 940, 940, 100, 9, "M250,790 C420,890 660,870 795,760", main) +
    pupShape("M252,772 C350,858 650,862 762,722 C790,745 808,775 815,805 C700,930 360,945 235,830Z", trim, "", 24)),

  pupdetective: ({ main, trim }) => onPup(
    pupShape(PUP_BODY, main, pen("M80,985 C300,1070 740,1070 960,975 M80,1120 C300,1190 740,1190 960,1110", INK, 16) + pen("M478,880 V1260", INK, 18)) +
    dot(345, 948, 32, trim, 14) + dot(640, 945, 32, trim, 14) + `<rect x="418" y="1008" width="130" height="106" rx="14" fill="#efb03a" stroke="${INK}" stroke-width="22"/><rect x="455" y="1038" width="56" height="46" rx="6" fill="${trim}" stroke="${INK}" stroke-width="13"/>` +
    paint("M300,780 L478,905 L700,770Z", PUP_CREAM) +
    pupShape("M232,690 C300,770 390,850 480,905 L436,960 L240,880 L262,822 L140,770Z", main, "", 24) + pupShape("M765,670 C720,770 600,850 480,905 L540,955 L770,860 L752,808 L884,752Z", main, "", 24)),

  pupdiva: ({ main, trim }) => onPup(
    pupShape(PUP_BODY, PUP_CREAM) +
    pupShape("M800,760 C850,830 910,950 930,1040 C945,1120 900,1190 780,1215 C610,1245 430,1245 270,1220 C390,1190 560,1040 640,930Z", main, [[860, 900, 44], [765, 1040, 52], [900, 1080, 34], [620, 1130, 40]].map(([x, y, r]) => snowflake(x, y, r, trim, 11)).join("")) +
    pupShape("M245,800 C200,860 130,960 115,1040 C105,1130 150,1200 270,1220 C390,1190 500,1110 590,1000 C470,960 330,890 245,800Z", main, [[245, 925, 54], [375, 1000, 44], [190, 1060, 34], [300, 1110, 30]].map(([x, y, r]) => snowflake(x, y, r, trim, 11)).join("")) +
    [[218, 768], [272, 842], [360, 888], [456, 912], [554, 912], [650, 884], [732, 828], [784, 750]].map(([x, y]) => dot(x, y, 47, "#fff3dc", 20)).join("")),

  pupshark: ({ main, trim }) => onPup(
    pupShape("M850,900 C900,890 930,870 950,820 C970,750 1010,700 1062,690 C1080,740 1070,800 1030,850 C1040,920 1080,960 1082,1010 C1010,1010 950,970 920,950 L870,980Z", main, "", 24) +
    pupShape(PUP_BODY, main, paint(PUP_BELLY.replaceAll("1000", "950"), trim) + pen("M770,920 q34,38 14,84 M822,900 q34,38 14,84", INK, 14))),

  pupsuit: ({ main, trim }) => onPup(
    pupShape(PUP_BODY, main, pen("M517,1000 V1260", INK, 12)) + pupShape("M252,790 C350,850 650,860 780,735 L812,800 C740,890 620,975 517,1010 C420,975 310,890 252,790Z", "#fff6e2", "", 20) +
    pupShape("M480,858 H556 L570,968 L517,1040 L464,968Z", trim, "", 18) + pupShape("M468,832 H568 L548,892 H488Z", trim, "", 18) +
    pupShape("M255,768 C320,820 410,850 480,855 L392,950 L350,905 L310,915Z", "#fff6e2", "", 20) + pupShape("M556,855 C650,845 730,790 775,722 L806,790 L735,880 L690,868 L642,945Z", "#fff6e2", "", 20) +
    dot(517, 1090, 36, "#f8c530", 18) + `<rect x="685" y="980" width="150" height="66" rx="8" transform="rotate(-7 760 1010)" fill="${main}" stroke="${INK}" stroke-width="13"/>`),

  /* ---------- hats ---------- */
  bubble: () => onPup(pen("M95,300 C130,170 210,70 330,10", "#fff", 40, 'opacity=".9"') + pen("M75,410 L80,375", "#fff", 34, 'opacity=".9"') + pen("M930,720 C970,680 1000,630 1015,580", "#fff", 34, 'opacity=".9"')),
  pupcowboyhat: ({ main, trim }) => onPup(
    pupShape("M315,300 C330,200 350,110 380,80 C410,50 450,70 495,105 C540,60 590,50 620,85 C650,130 665,210 680,290Z", main, pen("M300,240 C420,290 580,285 690,232", INK, 82) + pen("M300,240 C420,290 580,285 690,232", trim, 58)) +
    pupShape("M130,240 C150,212 210,245 330,282 C440,306 580,298 660,268 C720,240 770,212 785,240 C780,310 650,402 460,404 C300,402 170,330 130,240Z", main)),
  antennae: ({ main }) => onPup(tube("M430,300 C425,230 405,170 385,130 M590,300 C595,230 610,170 632,130", INK, 16, 8) + dot(375, 98, 48, main, 24) + dot(642, 98, 48, main, 24) + pen("M268,436 C330,330 420,292 510,292 C640,296 730,400 742,535", INK, 78) + pen("M272,430 C330,330 420,292 510,292 C640,296 730,400 741,528", main, 50)),
  pupbow: ({ main }) => onPup(
    pupShape("M360,250 C330,215 250,205 222,235 C210,270 240,290 240,320 C245,370 280,390 300,370 C330,340 350,320 365,285Z", main, pen("M345,265 L285,262 M345,280 L300,310", "#c2485a", 11), 24) +
    pupShape("M365,245 C370,195 410,130 450,125 C485,135 480,175 490,205 C525,225 525,265 495,275 C450,290 410,285 375,280Z", main, pen("M392,250 L440,205 M395,262 L450,255", "#c2485a", 11), 24) + pupOval(366, 264, 34, 40, main, 22, 20)),
  fedora: ({ main, trim }) => onPup(
    pupShape("M320,330 C330,220 360,110 400,85 C440,60 470,80 505,120 C550,75 610,70 640,110 C675,160 690,260 690,350Z", main, pen("M300,262 C420,240 590,258 710,310", INK, 96) + pen("M300,262 C420,240 590,258 710,310", trim, 70)) +
    pupShape("M165,322 C190,285 260,300 330,300 C470,292 600,310 690,340 C740,340 800,345 818,385 C800,425 730,390 640,372 C520,350 400,365 300,372 C220,378 170,360 165,322Z", main)),
  sharkhood: ({ main, trim }) => {
    const spike = (from, to, n, size) => [...Array(n)].map((_, i) => { const p = (a, k) => `${(455 + 298 * k * Math.cos(a)).toFixed(0)},${(560 + 286 * k * Math.sin(a)).toFixed(0)}`, a = from + (to - from) * i / n, b = from + (to - from) * (i + 1) / n; return `M${p(a, 1.03)} L${p((a + b) / 2, size)} L${p(b, 1.03)}Z`; }).join(" ");
    return onPup(pupShape("M340,270 C400,130 540,20 690,5 C650,90 640,190 665,300Z", main) +
      `<path d="M455,220 a372,340 0 1 0 .1,0Z M455,274 a298,286 0 1 1 -.1,0Z" fill="${main}" fill-rule="evenodd" stroke="${INK}" stroke-width="26"/>` +
      `<path d="${spike(Math.PI * 1.16, Math.PI * 1.84, 6, .76)} ${spike(Math.PI * .84, Math.PI * .16, 6, .82)}" fill="${trim}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>` +
      `<ellipse cx="455" cy="560" rx="306" ry="293" fill="none" stroke="${trim}" stroke-width="20"/><ellipse cx="455" cy="560" rx="294" ry="281" fill="none" stroke="${INK}" stroke-width="10"/>`);
  },

  /* ---------- glasses and shoes ---------- */
  pupsunnies: ({ main, lens }) => onPup(
    tube("M700,500 L752,520", main, 24, 22) + pupShape("M148,425 C200,410 330,425 385,472 C395,520 370,590 300,590 C220,590 165,520 148,425Z", main, "", 24) + pupShape("M435,480 C510,420 640,425 735,452 C725,550 670,645 570,640 C480,632 435,560 435,480Z", main, "", 24) + tube("M375,492 Q410,470 446,492", main, 22, 22) +
    paint("M190,455 C240,448 310,462 350,490 C350,530 335,558 295,555 C240,550 205,510 190,455Z M476,498 C540,460 630,462 690,482 C675,550 635,605 575,602 C515,598 478,555 476,498Z", lens) + pen("M222,480 L240,474 M516,510 L545,494", "#fff", 18)),
  ballet: ({ main, trim }) => onPup(PUP_PAWS.map(d => pupShape(d, main)).join("") + pen("M275,1240 L400,1282 M402,1240 L278,1282 M635,1240 L760,1282 M768,1240 L640,1282", trim, 13)),
});

/* Zoomed-in pictures for the cards, measured on the big drawing */
const pupView = (x, y, w, h) => [x * PUP_SIZE + PUP_X, y * PUP_SIZE + PUP_Y, w * PUP_SIZE, h * PUP_SIZE].map(n => n.toFixed(0)).join(" ");
Object.assign(CLOSE_UP, {
  pupcollar: pupView(200, 690, 650, 460), bubble: pupView(-80, -120, 1220, 1130), pupcowboyhat: pupView(90, 20, 740, 420), antennae: pupView(210, 10, 590, 590), pupbow: pupView(170, 70, 400, 380),
  fedora: pupView(120, 30, 740, 420), sharkhood: pupView(50, -30, 800, 970), pupsunnies: pupView(110, 370, 690, 310), ballet: pupView(220, 1160, 600, 180),
});
