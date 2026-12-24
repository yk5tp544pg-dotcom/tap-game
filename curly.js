/* ============================================================
   THE CURLY BLOB. Her head, faces, and hair, then the drawings
   for her own clothes. Her straw hat and glasses come on and off.
   Uses the drawing tools from blob.js, and a few patterns from
   mustache.js and sunglasses.js.
   ============================================================ */

/* Her head is drawn at the size of the outfit picture, then fitted to the shared body */
const onCurly = (art, x = 0, y = 0) => `<g transform="translate(-26.9,-38.4) scale(1.3) translate(${x},${y})">${art}</g>`;
const CURL_LINE = "#b86f14";

/* ---------- Faces ---------- */

const ROUND_EYE_L = "M140,168 C140,178 148,184 158,184 C170,184 177,176 177,167 C176,158 166,152 156,152 C146,152 140,159 140,168Z";
const ROUND_EYE_R = "M192,174 C192,185 203,191 216,191 C230,191 242,182 242,171 C241,161 230,155 217,155 C204,155 193,163 192,174Z";
const curlyEye = (d, x, y, size) => solid(d, "#fffaf0", { edge: 5, inside: dot(x, y, size, "#0b7b80") + dot(x + 3, y - 3, size * .64, INK) });
const curlyLashes = paint("M142,159 C134,157 129,152 129,146 C133,150 136,151 139,151 C136,149 135,146 137,142 C141,148 146,152 150,153Z M235,157 C240,155 241,153 242,149 C245,152 246,155 244,157 C247,156 249,155 251,152 C253,158 250,161 247,163 C250,163 252,162 255,160 C253,168 246,170 240,169Z", INK);
const curlyLids = pen("M140,162 C145,151 165,148 176,161", INK, 7) + pen("M193,167 C202,152 230,150 242,164", INK, 7.5);
const curlyBrows = lift => pen(`M143,${138 - lift} C149,${131 - lift} 164,${131 - lift} 173,${140 - lift}`, INK, 5) + pen(`M204,${140 - lift} C214,${134 - lift} 231,${136 - lift} 240,${146 - lift}`, INK, 5);
const curlyNose = pen("M164,185 C157,196 162,204 176,203 Q182,202 185,198", skinOf("curly").skinLine, 4);
const dimples = pen("M134,212 Q136,204 142,202 M219,201 Q228,203 231,211", INK, 4.5);
const curlyGrinEyes = pen("M141,170 C146,153 170,153 176,170 M194,176 C202,157 232,155 241,172", INK, 7) + curlyLashes;

const CURLY_FACES = {
  smirk: c => curlyEye(ROUND_EYE_L, 167, 169, 9) + curlyEye(ROUND_EYE_R, 228, 171, 10) +
    `<g class="blink">${paint(ROUND_EYE_L + ROUND_EYE_R, c.skin, `stroke="${c.skin}" stroke-width="6"`)}${pen("M141,167 C148,178 170,178 176,166 M194,172 C204,184 232,184 241,170", INK, 5)}</g>` + curlyLids + curlyLashes + curlyBrows(0) + curlyNose +
    solid("M152,218 C172,224 200,220 221,207 C215,228 200,242 183,242 C168,242 158,230 152,218Z", "#fffaf0", { edge: THIN }) + pen("M137,205 C150,222 196,222 224,204", INK, 6) + dimples + pen("M168,250 Q181,257 194,252", c.skinLine, 2.5),

  happy: c => curlyGrinEyes + curlyBrows(3) + curlyNose +
    solid("M145,210 C170,222 200,218 225,204 C222,232 204,250 184,250 C164,250 148,232 145,210Z", INK, { edge: THIN, inside: paint("M156,240 C170,226 198,226 212,236 L200,262 H168Z", "#d2453c") + paint("M138,200 C170,222 206,216 232,196 L222,220 C200,232 166,232 149,223Z", "#fffaf0") }) + dimples,

  surprised: c => curlyEye("M158,150 C172,150 180,159 180,170 C180,182 172,189 158,189 C144,189 137,182 137,170 C137,159 144,150 158,150Z", 159, 171, 9) + curlyEye("M217,152 C234,152 244,161 244,172 C244,185 234,193 217,193 C200,193 191,185 191,172 C191,161 200,152 217,152Z", 217, 173, 10) + curlyLashes + curlyBrows(4) + curlyNose +
    solid("M184,212 C197,212 204,219 204,229 C204,241 197,248 184,248 C171,248 164,241 164,229 C164,219 171,212 184,212Z", INK, { edge: 5, inside: `<ellipse cx="184" cy="248" rx="16" ry="10" fill="#d2453c"/>` }),

  sleepy: c => pen("M140,167 C148,180 170,180 177,166 M193,172 C203,186 233,186 242,170", INK, 7) + curlyLashes + curlyBrows(-2) + curlyNose + `<ellipse cx="184" cy="226" rx="10" ry="11" fill="${INK}"/>`,

  chewing: c => curlyGrinEyes + curlyBrows(2) + curlyNose +
    `<g class="munchA">${pen("M152,224 C164,232 174,218 186,224 C198,230 208,218 220,222", INK, 6.5)}</g>
     <g class="munchB">${solid("M158,224 C170,216 202,214 212,220 C206,238 166,240 158,224Z", INK, { edge: 6, inside: paint("M150,210 H220 V224 H150Z", "#fffaf0") })}</g>`,
};

/* ---------- Hair ---------- */

function curlyHair(color, hat) {
  const art = solid("M66,304 C48,294 38,280 43,264 C30,256 26,240 34,228 C40,218 52,217 54,211 C46,200 38,188 44,172 C52,156 74,152 77,140 C71,128 69,116 76,104 C84,91 98,87 110,85 C104,72 114,60 126,62 C134,66 140,66 146,60 C158,40 178,27 202,27 C228,27 244,40 255,57 C292,54 322,90 321,124 C321,134 318,144 326,150 C342,160 354,174 350,192 C346,200 342,204 346,209 C362,216 368,232 364,246 C360,258 352,266 344,268 C352,278 346,290 328,296 L316,306 L284,250 C276,238 274,226 276,212 C280,198 268,186 266,170 C264,158 267,151 269,146 C258,146 244,140 236,130 C226,136 214,134 205,122 C196,133 181,131 174,125 C165,130 156,126 152,118 C147,128 140,131 131,131 C128,150 122,168 106,180 C98,196 102,206 104,220 C108,236 103,246 100,250Z", color, { edge: THIN, inside:
    pen("M131,131 C122,131 114,125 110,116 M269,146 C276,146 283,143 287,138 M132,90 C122,94 113,92 109,84 M174,126 C164,104 178,80 204,74 M205,122 C198,104 206,86 221,80 M236,130 C226,112 228,92 238,84", INK, 5.5) +
    pen("M118,114 C136,118 148,96 166,82 M287,138 C262,140 248,112 246,90 M106,180 C98,186 88,188 85,198 M76,200 C80,210 88,216 80,228 C72,238 52,236 62,262 M280,154 C284,178 312,186 306,206 C296,224 304,230 314,238 C322,248 324,256 320,264", INK, 4.5) +
    pen("M128,86 C156,88 160,48 202,47 C222,47 236,56 240,68 M168,80 C182,68 206,62 228,71 M248,75 C280,64 304,90 302,124 C300,156 334,160 330,186 C318,206 330,212 340,228 C348,242 338,256 332,264 M104,107 C86,120 94,132 90,144 M114,134 C110,164 72,162 73,190 L76,200 M252,81 C270,88 282,108 284,126 M156,96 Q150,106 152,116", CURL_LINE, 3.2) });
  if (!hat) return onCurly(art);
  const id = "clip" + ++clipCount;                            // tuck the top of her hair under the hat
  return onCurly(`<clipPath id="${id}"><path d="M-20,64 L100,70 L135,88 L180,110 L240,130 H300 L400,144 V330 H-20Z"/></clipPath><g clip-path="url(#${id})">${art}</g>`);
}

CHARACTER_LAYERS.curly = {
  ...skinOf("curly"), hairColor: "#fdd36c", hair: curlyHair,
  head: c => onCurly(solid("M131,131 C160,64 262,80 268,140 C264,150 264,164 267,174 C271,192 284,204 284,226 C284,256 238,275 189,275 C140,275 96,256 96,226 C96,206 101,192 106,180 C122,168 128,150 131,131Z", c.skin, { edge: THIN })), drawn: [-16, 325, 18, 429], headLift: 7,
  faces: CURLY_FACES, fitFace: onCurly,
  hairBehindClothes: 193, hairBehindJaw: color => onCurly(paint("M84,238 L98,226 H150 V285 H84Z M230,226 H282 L297,240 V285 H230Z", color)),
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
  ovals: item => curlyShades(item, "M110,186 a34,21 0 1 0 68,0 a34,21 0 1 0 -68,0Z M187,186 a34,21 0 1 0 68,0 a34,21 0 1 0 -68,0Z", "M117,186 a27,15 0 1 0 54,0 a27,15 0 1 0 -54,0Z M194,186 a27,15 0 1 0 54,0 a27,15 0 1 0 -54,0Z", 0, 0, tube("M174,182 Q182,176 191,182 M252,182 L266,185 M112,182 L102,186", item.main, 5, 6)),
  goldrims: ({ main, lens }) => {
    const d = "M110,161 C122,154 158,154 169,161 C173,176 166,194 154,201 C138,206 122,202 115,192 C109,182 107,170 110,161Z M190,161 C202,154 240,154 251,161 C255,174 250,192 240,200 C224,206 206,203 197,195 C188,184 186,172 190,161Z";
    return onCurly(tube("M168,166 Q180,160 191,166 M252,170 L264,174 M110,170 L101,174", main, 4, 6) + `<path d="${d}" fill="${lens}" stroke="${INK}" stroke-width="13"/><path d="${d}" fill="none" stroke="${main}" stroke-width="5.5"/>` + paint("M116,166 H138 L122,190Z M196,166 H218 L202,190Z", "#fff", 'opacity=".16"'));
  },

  slippers: ({ main, trim }, skin) => both(solid("M118,420 V474 H176 V420Z", skin) + solid("M78,484 C76,474 84,468 90,464 C96,454 106,450 114,452 C122,446 134,444 142,449 C152,446 164,450 168,457 C180,460 188,470 186,482 C188,494 178,502 168,501 C156,507 146,503 140,504 C128,507 118,503 110,504 C96,505 76,500 78,484Z", main, { edge: 9 }) + pen("M100,472 q7,-8 14,0 M128,466 q7,-8 14,0 M154,474 q7,-8 14,0 M112,488 q7,-8 14,0 M140,488 q7,-8 14,0", trim, 4)),
});

Object.assign(CLOSE_UP, {
  folkblouse: "4 262 440 196", strawhat: "-24 -18 498 276", curlysunnies: "112 0 244 88", ovals: "92 162 238 86", goldrims: "92 148 238 88", slippers: "68 408 128 104",
});
