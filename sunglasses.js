/* ============================================================
   THE SUNGLASSES BLOB. Her head, faces, and hair, then the
   drawings for her own clothes. Her sunglasses, ponytail, and
   braid are all accessories that come on and off.
   Uses the drawing tools from blob.js.
   ============================================================ */

/* Her head is traced from her picture, at that size, then fitted to the shared body */
const onHer = art => `<g transform="translate(-58.7,-115.7) scale(.826)">${art}</g>`;
/* Her glasses, hats, and hairdos are drawn at the size of the outfit picture */
const onHerFace = (art, x = 0, y = 0) => `<g transform="translate(-487,-9) scale(1.3) translate(${x},${y})">${art}</g>`;
const THIN = 8.5;                                             // outline width at that size
const CREAMY = "#fff1d8", HAIR_LINE = "#8a4d14", ROOTS = "#dc9540", DEEP_ROOTS = "#a8622a", DARK_STRAND = "#4a2a14";

/* ---------- Faces ---------- */

const herBrows = lift => pen(`M292,${312 - lift} C304,${309 - lift} 314,${313 - lift} 320,${323 - lift} M362,${317 - lift} C378,${292 - lift} 412,${291 - lift} 430,${310 - lift}`, INK, 10);
const lashes = paint("M416,336 C427,334 431,328 434,323 C439,329 438,335 435,340Z M432,341 C441,338 445,331 449,324 C454,333 448,343 440,348Z M436,350 C446,348 452,344 459,338 C459,349 449,357 437,357Z", INK);
const HER_WHITE_L = "M251,355 C268,349 298,347 320,348 C328,356 329,364 327,372 C322,390 308,398 290,398 C268,398 252,382 251,355Z", HER_WHITE_R = "M354,357 C372,348 408,341 434,344 C442,352 442,362 438,372 C430,390 412,395 392,395 C370,394 354,378 354,357Z";
const HER_LIDS = "M251,351 C270,342 300,340 319,345 M353,353 C372,341 410,335 438,340";
const irisEye = (d, x, y, r, color, edge = 9.5) => solid(d, CREAMY, { edge, inside: dot(x, y, r, color) + dot(x + r * .42, y - r * .24, r * .9, INK) });

const SUNGLASSES_FACES = {
  smirk: c => irisEye(HER_WHITE_L, 311, 364, 17, "#0c7276") + irisEye(HER_WHITE_R, 421, 358, 17, "#0c7276") + pen("M317,338 L323,348 M364,331 L356,345", INK, 4) +
    `<g class="blink">${paint(HER_WHITE_L + HER_WHITE_R, c.skin, `stroke="${c.skin}" stroke-width="13"`)}${pen("M252,364 C266,384 312,384 327,362 M355,362 C370,384 424,380 439,356", INK, 10)}</g>` + pen(HER_LIDS, INK, 13) + lashes + herBrows(0) +
    solid("M293,443 C332,446 372,438 408,420 C403,452 381,478 342,478 C316,478 299,464 293,443Z", CREAMY, { edge: 11 }) + pen("M284,438 C330,446 374,436 412,416", INK, 9.5),
  ...closedFaces({ l: [289, 371, 36], r: [397, 367, 41], mouth: [349, 440, 62], tilt: 20, brows: herBrows, over: `<g transform="translate(0,18)">${lashes}</g>`, teeth: CREAMY }),
};

/* ---------- Hair: long and wavy, with darker roots ---------- */

const HER_HAIR = "M148,536 C124,522 113,508 114,490 C115,468 130,452 152,445 C166,440 166,420 155,407 C140,392 134,378 137,364 C142,336 162,319 190,311 C202,307 203,298 204,284 C207,262 218,250 234,240 C258,206 304,186 356,185 C398,184 440,190 470,206 C506,218 526,248 528,282 C529,296 544,312 545,338 C546,356 538,370 542,386 C548,402 575,420 577,452 C578,474 566,488 558,500 C562,516 556,530 545,536 L480,540 L440,420 H250 L220,540Z";
const sunglassesHair = color => onHer(solid(HER_HAIR, color, { edge: 13, inside:
  paint("M470,206 C500,228 516,254 519,282 L492,270 L446,250Z M463,296 C492,306 508,330 512,384 L487,338Z M482,412 C506,426 526,440 530,468 C540,488 554,498 550,514 L537,540 L474,470Z M203,430 L224,470 C208,488 188,502 170,524 C162,502 172,490 194,476 C206,466 206,450 203,430Z", ROOTS) +
  paint("M470,222 L487,264 L448,247Z M484,440 C500,458 508,482 514,510 L474,466Z M234,372 C214,384 204,398 208,420 L216,446 L236,410Z", DEEP_ROOTS) +
  pen("M232,370 C206,384 200,402 203,426 C206,456 190,468 170,482 C158,492 156,508 158,528 M478,222 C488,238 490,252 494,270", DARK_STRAND, 8) +
  pen("M352,184 C358,200 366,220 372,244", INK, 7) + paint("M352,186 C326,196 300,212 284,236 C312,222 340,222 366,240Z M356,186 C390,196 420,216 436,246 C414,234 392,232 372,242Z", ROOTS) + pen("M336,196 C312,206 294,220 282,238 M376,198 C402,210 422,226 434,246", DARK_STRAND, 5) + pen("M352,189 C358,204 364,222 370,246", INK, 7) + pen("M430,246 C460,268 498,270 524,290 M418,256 C436,270 444,284 462,292 C492,302 510,326 512,352 C514,374 520,388 542,400 M464,388 C482,414 506,420 522,436 C538,456 532,474 554,496", INK, 9.5) + pen("M488,336 C490,360 500,378 511,384", INK, 6) }));

/* The lock that sweeps over her forehead */
const sunglassesBangs = (color, hat) => onHer(paint("M369,254 C332,250 302,266 286,294 C274,320 256,340 230,346 L204,352 L196,316 L214,266 L262,236 L322,224 L372,240Z", color) +
  paint("M330,222 C352,220 368,234 369,254 C358,240 340,236 322,240Z M234,247 L280,254 C262,274 256,292 240,304 C228,311 214,314 202,313 C210,306 208,262 234,247Z", ROOTS) +
  pen("M258,254 C246,264 240,284 212,298 M334,238 C352,238 362,244 366,252", DARK_STRAND, 6) + pen("M280,254 C262,274 256,292 242,302 C228,312 214,315 200,316", INK, 9) +
  pen("M369,254 C332,250 302,266 286,294 C274,320 256,340 230,346 C206,350 188,356 179,376", INK, 10.5) + pen("M181,370 Q176,382 177,393", INK, 6));

CHARACTER_LAYERS.sunglasses = {
  ...skinOf("sunglasses"), hairColor: "#fbcb62", hair: sunglassesHair, bangs: sunglassesBangs,
  head: c => onHer(solid("M380,255 C412,256 440,276 452,303 C462,325 464,345 463,364 C464,384 477,404 479,432 C481,466 468,492 432,509 C405,522 375,526 347,526 C312,526 278,518 255,501 C232,484 220,460 221,428 C222,405 234,392 238,372 C242,350 246,330 256,312 C278,276 318,254 380,255Z", c.skin, { edge: 13 })), drawn: [8, 317, 18, 429], headLift: 7, shoulders: { x: 96, y: 284, side: 170, low: 324, bend: 22 }, bareFeet: () => bellFeet(CREAMY),
  faces: SUNGLASSES_FACES, fitFace: onHer,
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
const eyewear = (dx, dy, frame, lenses, { main, lens, clear }, arm = "", fit = onHerFace) => fit(arm +
  `<path d="${frame} ${lenses}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="${lenses}" fill="${lens}" ${clear ? 'fill-opacity=".62"' : ""}/><path d="${frame} ${lenses}" fill="${main}" fill-rule="evenodd"/><path d="${lenses}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`, dx, dy);
const glare = (d, dx, dy) => onHerFace(paint(d, "#fff", 'opacity=".2"'), dx, dy);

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
  cowgirl: ({ main, trim }) => onHerFace(
    solid("M498,76 C510,40 522,18 545,17 C560,17 568,24 574,28 C592,22 612,26 622,38 L636,62 L560,90Z", main, { edge: THIN }) + pen("M576,30 Q584,38 594,42", "#8e1a1a", 3) +
    solid("M423,143 C400,134 396,100 408,72 C420,50 440,46 460,50 C490,56 512,74 540,74 C575,74 610,52 640,51 C690,48 724,90 724,130 C724,160 706,186 679,189 C662,184 676,160 664,142 C648,112 620,95 590,95 C560,96 520,94 489,91 C470,92 462,112 456,126 C446,138 434,138 423,143Z", main, { edge: THIN }) +
    pen("M420,132 C400,108 405,61 440,58 C480,58 500,82 540,82 C580,82 610,61 645,61 C690,60 716,100 714,134 C712,156 700,174 684,180", trim, 4, 'stroke-dasharray="11 9"')),

  ponytail: ({ main, trim }) => onHerFace(
    solid("M584,50 C584,24 604,17 622,18 C650,22 664,50 670,74 C674,90 688,92 695,84 C704,80 712,90 712,100 C710,114 698,118 688,117 C706,128 714,150 708,168 C702,184 690,190 682,198 L636,184 L600,70Z", main, { edge: THIN, inside: pen("M606,36 C640,28 650,60 654,90 M672,116 C684,128 696,140 692,158 C690,170 686,176 682,184", HAIR_LINE, 3) }) + solid("M580,46 C590,36 612,42 614,58 L606,66 L586,60Z", trim, { edge: 7 })),

  braid: ({ main, trim }) => onHerFace(`<g transform="translate(64,24) scale(.9)">` +
    solid("M672,340 C688,346 694,358 690,370 C686,380 672,384 656,380 C666,372 646,362 652,350 C656,344 664,340 672,340Z", main, { edge: THIN, inside: pen("M672,346 Q684,360 674,376", "#c98225", 3) }) +
    solid("M676,300 C690,290 698,296 694,308 C690,318 682,322 672,322Z", main, { edge: THIN }) + solid("M652,278 C668,284 680,294 676,308 L672,322 C654,322 644,306 652,278Z", main, { edge: THIN }) +
    solid("M676,262 C690,244 702,256 698,272 C696,284 688,292 678,298Z", main, { edge: THIN }) + solid("M640,234 C664,236 682,246 678,266 C676,276 670,280 666,286 C648,280 632,262 640,234Z", main, { edge: THIN, inside: pen("M650,246 C660,250 668,258 668,268", "#c98225", 3) }) + solid("M658,324 H686 V338 H658Z", trim, { edge: 7 }) + "</g>"),

  /* ---------- glasses ---------- */
  bigsquare: item => eyewear(342, -1, "M113,137 C130,131 165,130 180,133 C190,137 188,146 196,148 C204,146 202,136 212,133 C235,130 270,131 283,138 C284,155 282,172 270,182 C250,187 225,188 214,182 C206,176 204,165 197,163 C190,165 188,178 180,184 C165,188 135,186 126,180 C116,168 113,150 113,137Z",
    "M125,142 H178 Q185,143 184,152 C183,168 180,176 172,177 H140 C130,174 125,158 125,142Z M211,146 Q211,141 216,141 H268 Q275,142 274,148 C271,166 266,175 258,177 H222 Q212,174 211,146Z", item) + glare("M130,146 H142 L136,172 Q130,162 130,146Z M216,146 H234 L218,162Z", 342, -1),
  cateye: item => eyewear(-344, -2, "M800,142 C815,138 860,139 876,144 C884,148 882,154 888,155 C894,154 894,146 902,142 C920,137 962,133 981,137 C984,150 973,172 958,184 C940,196 920,196 908,188 C898,180 894,164 888,163 C882,164 880,180 868,190 C850,197 835,194 822,186 C808,176 799,160 800,142Z",
    "M815,149 C835,146 860,147 875,151 C879,162 871,182 855,186 C838,187 818,172 815,149Z M899,152 C910,147 945,144 964,148 C964,164 950,183 932,186 C914,185 901,172 899,152Z", item) + glare("M820,152 H832 L834,176 Q822,166 820,152Z M904,154 H920 L908,172Z", -344, -2),
  amberframes: item => eyewear(-1021, -5, "M1477,136 C1500,130 1545,130 1556,138 C1562,144 1562,146 1567,146 C1573,146 1574,140 1582,135 C1610,128 1650,130 1664,136 C1666,150 1660,175 1650,186 C1630,194 1600,194 1588,188 C1578,180 1574,162 1567,160 C1560,162 1558,180 1546,190 C1530,196 1505,194 1490,188 C1480,176 1474,155 1477,136Z",
    "M1489,144 C1510,139 1540,140 1552,148 C1556,160 1548,180 1534,181 C1515,183 1500,180 1494,170Z M1582,149 C1595,141 1630,139 1652,142 C1652,160 1646,176 1634,179 C1615,183 1595,182 1588,172Z", item),
  topsunnies: item => eyewear(-682, 6, "M1140,26 C1165,17 1205,19 1215,31 C1222,36 1232,35 1238,30 C1255,17 1302,18 1323,29 C1325,44 1312,60 1296,68 C1270,78 1245,70 1238,50 C1232,43 1222,43 1216,46 C1210,62 1190,72 1165,71 C1148,66 1141,45 1140,26Z",
    "M1151,34 C1170,26 1200,28 1211,36 C1207,54 1190,62 1168,63 C1156,58 1151,46 1151,34Z M1246,36 C1262,26 1295,27 1311,36 C1306,52 1292,64 1274,66 C1256,62 1247,50 1246,36Z", item) + glare("M1158,36 H1184 L1164,54Z M1254,36 H1280 L1260,54Z", -682, 6),
  shield: ({ main, trim }) => onHerFace(tube("M936,574 L948,582", "#4a3022", 9, 8) + solid("M780,568 L792,561 H932 L940,568 C942,584 936,598 930,602 C910,612 880,620 868,614 C860,606 858,597 852,596 C846,597 844,608 836,614 C820,618 800,606 790,600 C778,592 778,580 780,568Z", "#2b1d16", { edge: 5 }) +
    solid("M792,571 C830,566 890,566 926,571 C930,584 926,594 918,598 C900,606 884,610 872,608 C862,602 860,591 852,589 C842,590 840,604 832,609 C815,608 800,602 794,594 C790,586 790,578 792,571Z", main, { edge: 3, inside: paint("M838,560 H892 L876,620 H824Z", trim) + paint("M812,560 H838 L824,620 H800Z", "#ffb20a") }), -318, -431),

  /* ---------- shoes ---------- */
  maryjanes: ({ main, trim }, skin) => both(solid("M118,420 V474 H176 V420Z", skin) + solid("M78,484 C80,458 104,448 134,448 C168,448 188,464 186,484 Q184,503 132,503 Q78,503 78,484Z", main, { edge: 9 }) + solid("M108,458 Q134,440 164,458 Q136,466 108,458Z", trim, { edge: 5 }) + pen("M96,474 H124 M92,488 Q130,496 170,486", "#8d7d74", 4)),
  sandals: ({ main, trim }, skin) => both(solid("M118,420 V474 H176 V420Z", skin) + solid("M78,484 C80,460 104,452 134,450 C168,452 188,466 186,484 Q184,503 132,503 Q78,503 78,484Z", main, { edge: 9 }) + solid("M84,484 C90,468 124,464 144,486 Q112,492 84,484Z", trim, { edge: 5 }) + solid("M132,464 L146,452 L166,462 L154,476Z", trim, { edge: 5 }) + dot(149, 464, 4, main, 3)),
  boots: ({ main, trim }, skin) => both(solid("M118,410 V440 H176 V410Z", skin) + solid("M112,428 H182 L184,503 H154 L150,490 Q130,504 88,503 Q70,500 78,488 Q110,474 114,456Z", main, { edge: 9 }) + pen("M152,488 L158,476 H182", INK, 5) + pen("M122,434 L130,450 L142,434 M138,468 q-10,-2 -6,-10 q10,-4 16,6 q8,-4 14,-14 q6,-2 6,4 M92,494 Q116,492 132,480", trim, 4.5)),
});

/* The ponytail goes behind her hair */
DRAWN_BEHIND.add("ponytail");

Object.assign(CLOSE_UP, {
  striped: "4 262 440 196", cowgirl: "14 -14 458 248", ponytail: "249 4 208 256", braid: "314 286 130 194",
  bigsquare: "93 148 244 96", cateye: "97 155 254 96", amberframes: "96 144 262 102", shield: "97 148 250 96", topsunnies: "97 3 262 112",
  maryjanes: "68 408 128 104", sandals: "68 408 128 104", boots: "64 402 132 110",
});
