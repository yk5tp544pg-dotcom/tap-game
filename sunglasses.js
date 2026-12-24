/* ============================================================
   THE SUNGLASSES BLOB. Her head, faces, and hair, then the
   drawings for her own clothes. Her sunglasses, ponytail, and
   braid are all accessories that come on and off.
   Uses the drawing tools from blob.js.
   ============================================================ */

/* Her head is drawn at the size of the outfit picture, then fitted to the shared body */
const onHer = (art, x = 0, y = 0) => `<g transform="translate(-487,-23.6) scale(1.3) translate(${x},${y})">${art}</g>`;
const THIN = 8.5;                                             // outline width at that size
const CREAMY = "#fff1d8", HAIR_LINE = "#8a4d14";

/* ---------- Faces ---------- */

const LASH_L = "M488,143 C476,145 467,141 466,131 C471,136 476,136 480,136 C474,132 473,126 475,122 C480,129 486,132 493,133Z";
const LASH_R = "M598,135 C606,131 606,127 605,121 C611,126 611,130 609,133 C615,130 617,127 618,122 C621,130 617,134 614,137 C618,137 621,136 624,133 C622,143 614,147 604,147Z";
const LID_L = "M480,143 C488,127 513,125 531,137 C537,144 537,150 535,154 C527,145 506,139 487,145Z";
const LID_R = "M548,154 C555,136 590,125 608,134 C614,138 614,146 610,149 C600,141 575,140 552,153Z";
const WHITE_L = "M486,142 C486,160 498,172 512,172 C526,172 535,160 534,146 L530,136 L490,134Z", WHITE_R = "M550,150 C556,164 566,171 580,171 C598,171 611,157 611,140 L606,132 L560,137Z";
const herBrows = lift => pen(`M486,${112 - lift} C494,${102 - lift} 516,${106 - lift} 524,${116 - lift}`, INK, 7) + pen(`M556,${116 - lift} C566,${102 - lift} 598,${100 - lift} 608,${113 - lift}`, INK, 8);
const lashes = paint(LASH_L + LASH_R, INK);
const herEye = (d, x, y) => solid(d, CREAMY, { edge: 6, inside: dot(x, y, 10, "#0c5a60") + dot(x + 3, y - 5, 6.5, INK) });
const herSmileEyes = pen("M486,152 C492,134 522,134 532,154 M552,154 C562,132 598,130 608,150", INK, 8) + lashes;
const herNose = smallNose(543, 174, .62, skinOf("sunglasses").skinLine);
const HER_MOUTH = "M504,201 C530,206 566,200 594,183 C586,212 566,230 542,230 C522,230 510,214 504,201Z";

const SUNGLASSES_FACES = {
  smirk: c => herNose + herEye(WHITE_L, 521, 152) + herEye(WHITE_R, 597, 149) + pen("M522,126 C528,130 531,135 532,140 M561,126 C556,130 553,136 552,141", INK, 2.5) +
    `<g class="blink">${paint(WHITE_L + WHITE_R, c.skin, `stroke="${c.skin}" stroke-width="7"`)}${pen("M488,152 C500,164 520,164 532,152 M553,154 C566,166 596,164 608,150", INK, 6)}</g>` + paint(LID_L + LID_R, INK) + lashes + herBrows(0) +
    solid(HER_MOUTH, CREAMY, { edge: THIN }) + pen("M491,189 C510,203 560,203 597,182", INK, 7) + dot(491, 188, 4.5, INK) + dot(598, 184, 4.5, INK),

  happy: c => herNose + herSmileEyes + herBrows(6) +
    solid("M498,196 C530,204 568,198 598,180 C594,214 572,238 544,238 C518,238 502,218 498,196Z", INK, { edge: THIN, inside: paint("M510,232 C526,216 556,214 572,226 L560,250 H520Z", "#c93a3e") + paint("M494,190 C530,200 570,194 604,174 L596,198 C568,212 530,216 503,210Z", CREAMY) }) + dot(496, 194, 4.5, INK) + dot(600, 180, 4.5, INK),

  surprised: c => herNose + herEye("M511,132 C526,132 535,142 535,154 C535,168 526,176 511,176 C496,176 486,168 486,154 C486,142 496,132 511,132Z", 511, 155) + herEye("M580,130 C598,130 610,140 610,152 C610,168 598,175 580,175 C562,175 550,168 550,152 C550,140 562,130 580,130Z", 580, 154) + lashes + herBrows(9) +
    solid("M545,192 C558,192 566,200 566,211 C566,224 558,232 545,232 C532,232 524,224 524,211 C524,200 532,192 545,192Z", INK, { edge: 5, inside: `<ellipse cx="545" cy="232" rx="17" ry="11" fill="#c93a3e"/>` }),

  sleepy: c => herNose + pen("M487,150 C500,166 522,166 532,152 M553,154 C566,168 596,166 608,148", INK, 8) + lashes + herBrows(-3) + `<ellipse cx="545" cy="206" rx="11" ry="12" fill="${INK}"/>`,

  chewing: c => herNose + herSmileEyes + herBrows(3) +
    `<g class="munchA">${pen("M512,204 C524,212 534,198 546,204 C558,210 568,198 580,202", INK, 7)}</g>
     <g class="munchB">${solid("M518,204 C530,196 562,194 572,200 C566,218 526,220 518,204Z", INK, { edge: 7, inside: paint("M510,190 H580 V204 H510Z", CREAMY) })}</g>`,
};

/* ---------- Hair ---------- */

function sunglassesHair(color, hat) {
  const art = solid("M440,296 C412,293 386,282 384,258 C384,246 392,234 402,233 C404,241 412,244 420,238 C428,232 426,218 418,208 C408,194 398,182 398,164 C400,142 420,128 440,118 C456,108 462,92 470,76 C484,46 516,28 548,28 C566,28 582,36 593,46 C632,38 668,76 676,120 C680,140 674,158 680,174 C684,186 704,202 706,232 C706,254 694,272 672,284 L650,292 L640,240 C628,222 620,208 619,188 C618,168 628,148 626,132 C622,104 608,90 596,86 C580,78 562,73 550,73 C520,73 508,92 500,110 C490,128 482,144 478,156 C464,174 458,196 457,228 C452,240 446,250 440,296Z", color, { edge: THIN, inside:
    pen("M476,157 C446,164 431,176 432,187 C434,200 444,206 436,224 Q432,232 424,238", INK, 6) + pen("M444,121 C474,112 484,90 500,72 M593,44 L597,56 M606,80 C640,82 656,112 658,145 C660,165 664,176 676,184", INK, 4.5) +
    pen("M500,72 C520,46 570,42 584,69 M646,172 C647,200 676,204 682,226 C684,240 680,252 674,260 M468,128 C450,140 434,146 428,158 M406,256 C412,266 426,262 436,254", HAIR_LINE, 3) });
  if (!hat) return onHer(art);
  const id = "clip" + ++clipCount;                            // tuck the top of her hair under the hat
  return onHer(`<clipPath id="${id}"><path d="M350,116 L414,116 L423,146 L449,132 L469,102 L489,92 H600 L639,113 L667,146 L671,182 L690,190 L730,200 V310 H350Z"/></clipPath><g clip-path="url(#${id})">${art}</g>`);
}

CHARACTER_LAYERS.sunglasses = {
  ...skinOf("sunglasses"), hairColor: "#fbdb82", hair: sunglassesHair,
  head: c => onHer(solid("M478,155 C490,110 505,68 550,68 C604,70 634,110 624,144 C623,168 642,190 642,217 C642,246 596,263 546,263 C496,263 450,246 450,217 C450,194 466,174 478,155Z", c.skin, { edge: THIN })), drawn: [-1, 323, 18, 429], headLift: 7,
  faces: SUNGLASSES_FACES, fitFace: onHer,
  hairBehindClothes: 176, hairBehindJaw: color => onHer(paint("M442,216 H500 V272 H442Z M585,216 H630 L650,240 V272 H585Z", color)),
  hatRoom: look => look.hat || look.hair === "ponytail" ? 8 : 4,
};

/* ---------- Her clothes ---------- */

/* The shared body with narrower shoulders, so her hair shows beside them */
const HER_NECK = "M101,284 C152,310 296,310 345,284";
const HER_TOP = HER_NECK + " C376,308 402,336 416,366 C436,410 412,432 366,438 C320,444 274,447 223,447 C172,447 126,444 80,438 C34,432 10,410 30,366 C44,336 70,308 101,284Z";

const curve = y => `M-10,${y} C140,${y + 34} 308,${y + 34} 458,${y}`;
const stripe = (y, color, width) => pen(curve(y), color, width);
const jeans = (color, stitch = "#fff1d8") => paint(curve(396) + " V480 H-10Z", color) + pen(curve(396), INK, 9) + pen(curve(410), stitch, 3, 'stroke-dasharray="16 9"') + both(pen("M92,412 v16 M160,418 v18", "#234a72", 5)) + `<rect x="208" y="420" width="32" height="30" rx="5" fill="${color}" stroke="#234a72" stroke-width="5"/>` + pen("M216,424 V437 H232 V424", stitch, 4);

/* A fluffy edge: overlapping puffs along a curve */
function fluff(points, size, color = "#fff3dc") {
  return points.map(([x, y]) => dot(x, y, size, color, 10)).join("") + points.map(([x, y]) => dot(x, y, size, color)).join("");
}
const along = (n, [x0, y0], [x1, y1], [x2, y2]) => [...Array(n)].map((_, i) => { const t = i / (n - 1), a = (1 - t) ** 2, b = 2 * t * (1 - t), c = t * t; return [a * x0 + b * x1 + c * x2, a * y0 + b * y1 + c * y2]; });

const daisy = (x, y, size = 1) => move(turns.map(a => `<ellipse cy="-21" rx="15" ry="18" transform="rotate(${a})" fill="#fffaf0" stroke="${INK}" stroke-width="10"/>`).join("") + turns.map(a => `<ellipse cy="-21" rx="15" ry="18" transform="rotate(${a})" fill="#fffaf0"/>`).join("") + dot(0, 0, 13, "#f08a1c") + dot(0, 0, 9, "#fbbd12"), x, y, 0, size);
const petals = (x, y, size = 1) => move([45, 135, 225, 315].map(a => `<ellipse cy="-10" rx="6" ry="9" transform="rotate(${a})" fill="#fff3dc"/>`).join(""), x, y, 0, size);
const zigzag = (x, y, color, turn = 0, size = 1) => move(paint("M10,-40 L-18,4 L-2,2 L-16,40 L20,-8 L4,-6 L24,-40Z", color), x, y, turn, size);

/* One side of an open jacket. "both" makes the other side. */
const JACKET = "M101,284 C136,300 188,328 212,380 V426 C150,426 104,421 66,412 C28,404 22,388 34,362 C46,334 70,308 101,284Z";
const eyewear = (dx, dy, frame, lenses, { main, lens, clear }, arm = "", fit = onHer) => fit(arm +
  `<path d="${frame} ${lenses}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="${lenses}" fill="${lens}" ${clear ? 'fill-opacity=".62"' : ""}/><path d="${frame} ${lenses}" fill="${main}" fill-rule="evenodd"/><path d="${lenses}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`, dx, dy);
const glare = (d, dx, dy) => onHer(paint(d, "#fff", 'opacity=".2"'), dx, dy);

Object.assign(SHAPES, {
  striped: ({ main, stripes, denim }) => solid(HER_TOP, main, { inside: stripes.map(s => stripe(...s)).join("") + jeans(denim) }),

  shearling: ({ main, trim }) =>
    solid(HER_TOP, "#fbcf6c", { inside: [[300, "#f9532f", 10], [318, "#fff0c9", 9], [334, "#f9532f", 11], [352, "#fb8a0c", 9]].map(s => stripe(...s)).join("") + jeans("#1f5a8c") }) +
    both(solid(JACKET, main, { inside: pen("M60,330 q14,-10 24,2 M150,404 q16,-10 26,0 M58,376 q10,10 22,2 M160,350 q10,-10 20,2", "#5e3112", 4) }) + daisy(112, 354, 1.05) + fluff(along(11, [104, 294], [174, 316], [208, 380]), 14, trim) + fluff(along(11, [46, 398], [110, 420], [202, 420]), 13, trim)) +
    solid("M212,386 H236 V430 H212Z", "#3a2a18", { edge: 8 }) + pen("M224,392 V430", "#f3b93a", 12, 'stroke-dasharray="4 5" style="stroke-linecap:butt"') + solid("M216,370 Q224,360 232,370 L236,398 H212Z", "#f3b93a", { edge: 7 }),

  cardigan: ({ main, trim }) =>
    solid(HER_TOP, "#262425", { inside: both(petals(122, 306) + petals(154, 322, 1.1) + petals(186, 346)) + petals(224, 332, 1.1) }) +
    both(solid("M92,296 C126,308 180,330 192,364 L194,418 C146,417 102,411 64,402 C30,394 22,380 34,356 C46,330 66,310 92,296Z", main, { edge: 9, inside: pen("M70,330 q14,-12 26,0 t26,2 M52,366 q14,-12 26,0 t26,2 M126,352 q14,-12 26,0 M112,394 q14,-12 26,0 M150,384 q10,-10 22,0", "#4f4c50", 4) }) + pen("M42,410 L48,424 M66,416 L71,432 M92,420 L96,437 M118,423 L121,440 M144,425 L146,441 M170,427 L171,442", trim, 4)) +
    both(pen("M224,368 L172,356", INK, 19) + pen("M224,372 C200,376 176,394 184,408 C196,416 214,396 224,376 M224,372 L208,430", INK, 19)) + both(pen("M224,368 L172,356", trim, 9) + pen("M224,372 C200,376 176,394 184,408 C196,416 214,396 224,376 M224,372 L208,430", trim, 9)) + dot(224, 370, 11, trim, 6) + dot(224, 370, 3, INK) + both(dot(168, 355, 7, trim, 6)),

  plaintop: ({ main, denim }) => solid(HER_TOP, main, { inside: jeans(denim) + pen("M84,304 C150,336 298,336 362,304", INK, 6) }),

  rocktee: ({ main, denim }) =>
    solid(HER_TOP, main, { inside: jeans(denim) }) + zigzag(94, 346, "#fbc912", 10) + zigzag(352, 330, "#fbc912", 14, .7) + zigzag(346, 378, "#fb6476", 38, .8) + paint("M126,312 L160,324 L144,340Z M310,320 L334,312 L326,338Z", "#2272ae") +
    paint("M214,316 C184,306 160,316 148,336 L162,334 C144,346 134,360 130,376 L146,370 L128,398 L152,390 L148,404 L186,392 L226,340Z", "#fb6476") + pen("M170,330 C184,322 198,322 212,328", "#ff9a86", 7) +
    paint("M228,316 C258,310 284,326 290,350 L280,348 C288,362 288,372 284,384 L274,378 L272,400 L258,390 L250,404 L238,384 L224,344Z", "#fbc912") +
    solid("M190,340 C204,328 226,332 236,344 L244,364 C242,376 238,386 236,398 L240,412 H208 L210,396 C200,400 190,396 188,388 L190,380 L186,374 L189,366 L180,364 C184,356 186,348 190,340Z", "#fff3dc", { edge: 5 }) +
    pen("M196,350 Q206,346 214,352", INK, 4) + pen("M197,359 Q206,366 215,358", INK, 5) + paint("M184,373 L198,374 L186,383Z", "#d9232e") + paint("M240,360 q10,-2 8,10 q-6,8 -10,2Z", "#fff3dc", `stroke="${INK}" stroke-width="4"`),

  ruffledress: ({ main, trim }) => {
    const holes = y => [...Array(11)].map((_, i) => { const x = 30 + i * 39, t = (x - 224) / 224; return move([0, 60, 120].map(a => pen("M0,-7 V7", trim, 3.5, `transform="rotate(${a})"`)).join(""), x, y + 26 * (1 - t * t)); }).join("");
    const scallops = (y, size, fill, edge) => along(12, [-6, y], [224, y + 54], [454, y]).map(([x, b]) => dot(x, b, size, fill, edge)).join("");
    const tier = y => scallops(y, 22, main, 15) + paint(curve(y) + ` V${y - 70} H-10Z`, main) + scallops(y, 21, main);
    return fluff(along(12, [62, 422], [224, 448], [386, 422]), 19, main) + solid(HER_TOP, main, { inside: holes(396) + tier(364) + holes(346) + tier(312) + holes(286) + pen(curve(324), INK, 30) + pen(curve(324), main, 20) }) +
      both(solid("M286,366 L262,420 L292,428 L300,372Z", main, { edge: 9 })).replace("translate(448,0)", "translate(600,0)") + both(solid("M296,356 C276,330 244,330 242,350 C240,374 276,380 296,366Z", main, { edge: 9, inside: pen("M284,358 Q268,350 258,354", trim, 5) })).replace("translate(448,0)", "translate(600,0)") + solid("M286,344 H314 V376 H286Z", main, { edge: 9 });
  },

  sweater: ({ main, trim, dark }) => {
    const rib = (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 11}"/><path d="${d}" fill="none" stroke="${main}" stroke-width="${w}"/><path d="${d}" fill="none" stroke="${dark}" stroke-width="${w}" stroke-dasharray="4 13"/>`;
    return solid(HER_TOP, main, { inside: rib(curve(406), 30) + paint(curve(426) + " V480 H-10Z", "#2f63a0") }) + `<g transform="translate(0,12)">${rib(HER_NECK, 20)}</g>` +
      pen("M282,392 C300,380 314,366 324,344 M294,382 C286,372 286,364 290,358 M308,368 C300,358 302,350 306,344 M300,378 C312,382 320,380 326,376 M314,362 C326,366 334,362 338,356", trim, 4) + [[289, 356, 10], [305, 342, 10], [326, 340, 25], [331, 374, 75], [342, 354, 65]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="10" transform="rotate(${a} ${x} ${y})" fill="${trim}"/>`).join("");
  },

  vest: ({ main, trim }) =>
    solid(HER_TOP, "#fff1d2") + both(solid("M101,284 C126,296 154,304 178,310 L188,340 V392 Q184,416 160,414 C122,413 92,409 64,402 C30,394 22,380 34,356 C46,330 70,306 101,284Z", main, { inside: pen("M22,378 C66,392 112,400 156,401 Q174,400 176,384 V366", "#fff3dc", 5, 'stroke-dasharray="13 9"') }) + badgeStar(116, 366, 25, trim, 5) +
      fluff(along(5, [92, 306], [130, 338], [172, 324]), 15) + paint("M101,288 C126,300 154,308 184,310 L178,330 C140,336 106,322 84,306Z", "#fff3dc") + [[96, 308], [108, 320], [126, 330], [150, 333], [170, 328]].map(([x, y]) => dot(x, y, 2.5, INK)).join("")) + pen("M101,284 C152,310 296,310 345,284", INK, 11) +
    solid("M160,306 C200,314 248,314 288,306 C270,334 248,344 224,344 C200,344 178,334 160,306Z", trim, { edge: 9 }) + both(solid("M220,350 C186,344 160,366 166,404 C194,400 220,382 224,356Z", trim, { edge: 9 }) + pen("M208,364 Q194,374 190,386", INK, 5)) + dot(224, 348, 13, trim, 8),

  /* ---------- hat and hairdos ---------- */
  cowgirl: ({ main, trim }) => onHer(
    solid("M498,76 C510,40 522,18 545,17 C560,17 568,24 574,28 C592,22 612,26 622,38 L636,62 L560,90Z", main, { edge: THIN }) + pen("M576,30 Q584,38 594,42", "#8e1a1a", 3) +
    solid("M423,143 C400,134 396,100 408,72 C420,50 440,46 460,50 C490,56 512,74 540,74 C575,74 610,52 640,51 C690,48 724,90 724,130 C724,160 706,186 679,189 C662,184 676,160 664,142 C648,112 620,95 590,95 C560,96 520,94 489,91 C470,92 462,112 456,126 C446,138 434,138 423,143Z", main, { edge: THIN }) +
    pen("M420,132 C400,108 405,61 440,58 C480,58 500,82 540,82 C580,82 610,61 645,61 C690,60 716,100 714,134 C712,156 700,174 684,180", trim, 4, 'stroke-dasharray="11 9"')),

  ponytail: ({ main, trim }) => onHer(
    solid("M584,50 C584,24 604,17 622,18 C650,22 664,50 670,74 C674,90 688,92 695,84 C704,80 712,90 712,100 C710,114 698,118 688,117 C706,128 714,150 708,168 C702,184 690,190 682,198 L636,184 L600,70Z", main, { edge: THIN, inside: pen("M606,36 C640,28 650,60 654,90 M672,116 C684,128 696,140 692,158 C690,170 686,176 682,184", HAIR_LINE, 3) }) + solid("M580,46 C590,36 612,42 614,58 L606,66 L586,60Z", trim, { edge: 7 })),

  braid: ({ main, trim }) => onHer(`<g transform="translate(64,24) scale(.9)">` +
    solid("M672,340 C688,346 694,358 690,370 C686,380 672,384 656,380 C666,372 646,362 652,350 C656,344 664,340 672,340Z", main, { edge: THIN, inside: pen("M672,346 Q684,360 674,376", "#c98225", 3) }) +
    solid("M676,300 C690,290 698,296 694,308 C690,318 682,322 672,322Z", main, { edge: THIN }) + solid("M652,278 C668,284 680,294 676,308 L672,322 C654,322 644,306 652,278Z", main, { edge: THIN }) +
    solid("M676,262 C690,244 702,256 698,272 C696,284 688,292 678,298Z", main, { edge: THIN }) + solid("M640,234 C664,236 682,246 678,266 C676,276 670,280 666,286 C648,280 632,262 640,234Z", main, { edge: THIN, inside: pen("M650,246 C660,250 668,258 668,268", "#c98225", 3) }) + solid("M658,324 H686 V338 H658Z", trim, { edge: 7 }) + "</g>"),

  /* ---------- glasses ---------- */
  bigsquare: item => eyewear(342, -1, "M113,137 C130,131 165,130 180,133 C190,137 188,146 196,148 C204,146 202,136 212,133 C235,130 270,131 283,138 C284,155 282,172 270,182 C250,187 225,188 214,182 C206,176 204,165 197,163 C190,165 188,178 180,184 C165,188 135,186 126,180 C116,168 113,150 113,137Z",
    "M125,142 H178 Q185,143 184,152 C183,168 180,176 172,177 H140 C130,174 125,158 125,142Z M211,146 Q211,141 216,141 H268 Q275,142 274,148 C271,166 266,175 258,177 H222 Q212,174 211,146Z", item) + glare("M130,146 H142 L136,172 Q130,162 130,146Z M216,146 H234 L218,162Z", 342, -1),
  cateye: item => eyewear(-344, -2, "M800,142 C815,138 860,139 876,144 C884,148 882,154 888,155 C894,154 894,146 902,142 C920,137 962,133 981,137 C984,150 973,172 958,184 C940,196 920,196 908,188 C898,180 894,164 888,163 C882,164 880,180 868,190 C850,197 835,194 822,186 C808,176 799,160 800,142Z",
    "M815,149 C835,146 860,147 875,151 C879,162 871,182 855,186 C838,187 818,172 815,149Z M899,152 C910,147 945,144 964,148 C964,164 950,183 932,186 C914,185 901,172 899,152Z", item) + glare("M820,152 H832 L834,176 Q822,166 820,152Z M904,154 H920 L908,172Z", -344, -2),
  clearframes: item => eyewear(-1028, -5, "M1477,136 C1500,130 1545,130 1556,138 C1562,144 1562,146 1567,146 C1573,146 1574,140 1582,135 C1610,128 1650,130 1664,136 C1666,150 1660,175 1650,186 C1630,194 1600,194 1588,188 C1578,180 1574,162 1567,160 C1560,162 1558,180 1546,190 C1530,196 1505,194 1490,188 C1480,176 1474,155 1477,136Z",
    "M1489,144 C1510,139 1540,140 1552,148 C1556,160 1548,180 1534,181 C1515,183 1500,180 1494,170Z M1582,149 C1595,141 1630,139 1652,142 C1652,160 1646,176 1634,179 C1615,183 1595,182 1588,172Z", item),
  topsunnies: item => eyewear(-682, 6, "M1140,26 C1165,17 1205,19 1215,31 C1222,36 1232,35 1238,30 C1255,17 1302,18 1323,29 C1325,44 1312,60 1296,68 C1270,78 1245,70 1238,50 C1232,43 1222,43 1216,46 C1210,62 1190,72 1165,71 C1148,66 1141,45 1140,26Z",
    "M1151,34 C1170,26 1200,28 1211,36 C1207,54 1190,62 1168,63 C1156,58 1151,46 1151,34Z M1246,36 C1262,26 1295,27 1311,36 C1306,52 1292,64 1274,66 C1256,62 1247,50 1246,36Z", item, tube("M1317,46 L1328,86", item.main, 6, 7)) + glare("M1158,36 H1184 L1164,54Z M1254,36 H1280 L1260,54Z", -682, 6),
  shield: ({ main, trim }) => onHer(tube("M936,574 L948,582", "#4a3022", 9, 8) + solid("M780,568 L792,561 H932 L940,568 C942,584 936,598 930,602 C910,612 880,620 868,614 C860,606 858,597 852,596 C846,597 844,608 836,614 C820,618 800,606 790,600 C778,592 778,580 780,568Z", "#2b1d16", { edge: 5 }) +
    solid("M792,571 C830,566 890,566 926,571 C930,584 926,594 918,598 C900,606 884,610 872,608 C862,602 860,591 852,589 C842,590 840,604 832,609 C815,608 800,602 794,594 C790,586 790,578 792,571Z", main, { edge: 3, inside: paint("M838,560 H892 L876,620 H824Z", trim) + paint("M812,560 H838 L824,620 H800Z", "#ffb20a") }), -318, -431),

  /* ---------- shoes ---------- */
  maryjanes: ({ main, trim }, skin) => both(solid("M118,420 V474 H176 V420Z", skin) + solid("M78,484 C80,458 104,448 134,448 C168,448 188,464 186,484 Q184,503 132,503 Q78,503 78,484Z", main, { edge: 9 }) + solid("M108,458 Q134,440 164,458 Q136,466 108,458Z", trim, { edge: 5 }) + pen("M96,474 H124 M92,488 Q130,496 170,486", "#8d7d74", 4)),
  sandals: ({ main, trim }, skin) => both(solid("M118,420 V474 H176 V420Z", skin) + solid("M78,484 C80,460 104,452 134,450 C168,452 188,466 186,484 Q184,503 132,503 Q78,503 78,484Z", main, { edge: 9 }) + solid("M84,484 C90,468 124,464 144,486 Q112,492 84,484Z", trim, { edge: 5 }) + solid("M132,464 L146,452 L166,462 L154,476Z", trim, { edge: 5 }) + dot(149, 464, 4, main, 3)),
  boots: ({ main, trim }, skin) => both(solid("M118,410 V440 H176 V410Z", skin) + solid("M112,428 H182 L184,503 H154 L150,490 Q130,504 88,503 Q70,500 78,488 Q110,474 114,456Z", main, { edge: 9 }) + pen("M152,488 L158,476 H182", INK, 5) + pen("M122,434 L130,450 L142,434 M138,468 q-10,-2 -6,-10 q10,-4 16,6 q8,-4 14,-14 q6,-2 6,4 M92,494 Q116,492 132,480", trim, 4.5)),
});

/* The ponytail goes behind her hair */
DRAWN_BEHIND.add("ponytail");

Object.assign(CLOSE_UP, {
  striped: "4 262 440 196", cowgirl: "14 -14 458 248", ponytail: "250 -14 208 256", braid: "322 268 130 184",
  bigsquare: "94 134 244 96", cateye: "94 142 254 96", clearframes: "90 130 262 102", shield: "106 134 250 96", topsunnies: "104 -2 262 112",
  maryjanes: "68 408 128 104", sandals: "68 408 128 104", boots: "64 402 132 110",
});
