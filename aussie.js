/* ============================================================
   THE FLUFFY DOG. Black ears, a white stripe down the face, gray
   spots, and big blue eyes: the head, faces, and paws, then the
   drawings for the dog's own clothes.
   Uses the drawing tools from blob.js and chihuahua.js.
   ============================================================ */

/* Drawn at the size of the outfit pictures, then fitted to the same space as everyone else */
const AUS_SIZE = 1.12, AUS_X = 14.5, AUS_Y = -1;
const onAus = art => `<g transform="translate(${AUS_X},${AUS_Y}) scale(${AUS_SIZE})">${art}</g>`;
const ausView = bigView(AUS_SIZE, AUS_X, AUS_Y);
const ausShape = (d, color, inside = "", edge = 9) => solid(d, color, { edge, inside });
const FLUFF = "#fef0d9", SMOKE = "#aa9d97", SOOT = "#2a2828", GINGER = "#e2945f", SKYBLUE = "#5f809c";

/* ---------- Body and paws ---------- */

const AUS_BODY = "M98,238 C84,264 52,310 50,345 C50,372 74,388 100,392 C150,402 225,402 272,392 C308,386 326,368 324,340 C320,308 292,262 278,236 C240,212 130,212 98,238Z";
const AUS_CHEST = "M104,262 C98,276 95,286 96,293 L104,288 C98,300 98,312 102,322 L108,318 C106,334 110,340 116,344 C125,354 123,364 116,372 C112,380 112,390 112,410 H248 C249,388 246,376 236,366 C230,356 232,348 238,342 L244,341 C245,332 246,326 246,322 L252,321 C256,306 254,298 250,292 L261,298 C262,286 258,274 252,262 L240,220 H110Z";
const ausSpots = [[74, 298, 15], [66, 364, 17], [92, 352, 17], [102, 360, 13], [80, 374, 14], [300, 303, 17], [290, 321, 14], [314, 324, 20], [302, 337, 13], [255, 356, 11]].map(([x, y, r]) => dot(x, y, r, SOOT)).join("");
const ausBody = c => ausShape(AUS_BODY, SMOKE, paint(AUS_CHEST, c.skin) + ausSpots);
const AUS_PAWS = ["M92,384 C92,410 104,421 120,421 C138,421 149,408 149,384Z", "M229,384 C231,410 242,422 257,422 C274,422 286,408 286,384Z"];

/* ---------- Faces ---------- */

const AUS_HEAD = "M96,62 C120,40 150,31 180,31 C212,31 244,42 264,60 L306,136 C314,142 318,152 322,158 C332,160 337,170 338,177 C332,182 324,182 319,180 C329,190 326,203 318,207 C312,207 308,205 304,202 C307,214 299,223 290,223 C284,221 280,217 277,213 C274,230 244,241 225,241 C170,257 120,241 92,223 C78,221 66,213 62,199 C54,204 45,196 48,181 C49,176 52,174 54,171 C44,176 33,172 35,164 C34,158 44,156 48,153 C54,148 58,140 62,132Z";
const ausHead = c => ausShape(AUS_HEAD, c.skin,
  paint("M232,52 C212,62 198,76 194,88 C168,96 152,116 157,140 C162,156 176,174 200,175 C222,175 236,166 246,170 L262,199 C276,208 290,200 294,190 C302,176 318,172 342,184 L336,100 L262,40Z M158,48 C142,64 138,80 137,100 C136,112 132,122 126,130 L84,120 C90,80 116,56 158,48Z", SMOKE) +
  pupOval(217, 86, 7, 8, SOOT, 0, -40) + pupOval(167, 118, 9, 10, "#4a4644") +
  paint("M34,166 C54,152 74,150 88,136 L97,150 L74,172 C64,172 58,176 55,184 L44,172Z M192,174 C215,176 226,166 236,165 C254,168 262,184 264,201 L256,197 C258,208 252,216 247,221 C238,204 222,196 206,187Z", GINGER) +
  pupOval(122, 90, 10, 11, GINGER) + pupOval(193, 94, 13, 9, "#eda97a")) +
  pen("M90,209 C96,217 104,223 112,227 M232,227 C228,234 232,237 244,235 M262,217 C264,226 260,230 258,232", INK, 6) +
  ausShape("M150,42 C120,35 92,38 74,50 C52,62 40,80 45,92 C38,102 37,116 40,124 C46,128 53,124 56,120 C58,132 54,146 50,154 C66,156 84,146 92,134 C92,112 104,76 150,42Z", SOOT) + pen("M66,86 C57,96 55,108 52,120", INK, 7) +
  ausShape("M238,44 C272,37 300,50 306,62 C326,70 341,88 340,98 C347,112 344,134 332,138 C326,138 318,134 313,129 C318,140 312,150 308,158 L300,150 C300,166 292,182 282,186 C262,182 246,158 245,120 C245,112 245,100 246,92 C236,82 232,60 238,44Z", SOOT) + pen("M250,74 C246,96 245,130 252,152 M288,182 C286,174 288,168 290,162", INK, 7);
const ausNose = pen("M88,152 C74,160 71,177 79,190 C85,200 96,200 100,188", INK, 7) + paint("M79,160 C81,150 96,147 106,149 C120,151 127,160 123,169 C118,181 108,187 100,187 C88,187 77,172 79,160Z", "#15110f") + pupOval(100, 158, 12, 4, "#4a4543");
const ausEyes = (big = 0) => dot(195, 137, 28 + big, FLUFF, 9) + dot(190, 137 - big, 22 + big, SKYBLUE) + dot(185, 132 - big, 19 + big / 2, "#15110f") + dot(195, 128 - big, 7, "#fff") + pen(`M167,${122 - big} C180,${99 - big} 210,${102 - big} 231,${129 - big}`, INK, 10) +
  ausShape("M94,141 C90,120 98,103 110,103 C124,104 129,118 125,127 C116,136 104,138 94,141Z", FLUFF, dot(111, 121, 15, SKYBLUE) + dot(105, 121, 13, "#15110f") + dot(113, 119, 5.5, "#fff"), 8);
const ausShut = pen("M170,138 C180,156 212,156 224,134 M96,126 C102,136 116,134 124,122", INK, 8);
const ausGrin = pen("M168,144 C174,116 214,114 224,142 M95,132 C98,110 118,108 125,126", INK, 9);

const AUS_FACES = {
  smirk: c => ausHead(c) + ausEyes() + `<g class="blink">${dot(195, 137, 33, SMOKE)}${pupOval(110, 121, 18, 22, SMOKE)}${ausShut}</g>` + ausNose + pen("M100,190 C112,208 146,212 168,197", INK, 7),
  happy: c => ausHead(c) + ausGrin + ausNose + ausShape("M102,192 C120,206 148,206 168,194 C167,216 150,227 134,225 C116,223 104,208 102,192Z", INK, pupOval(138, 224, 20, 11, "#f07d78"), 6) + pen("M164,196 L172,192", INK, 6),
  surprised: c => ausHead(c) + ausEyes(4) + ausNose + pupOval(128, 210, 13, 14, INK) + pupOval(129, 218, 9, 5, "#f07d78"),
  sleepy: c => ausHead(c) + ausShut + ausNose + pupOval(126, 208, 8, 7, INK),
  chewing: c => ausHead(c) + ausGrin + ausNose + `<g class="munchA">${pen("M103,202 C114,212 124,198 136,206 C148,214 156,200 168,200", INK, 7)}</g><g class="munchB">${ausShape("M106,202 C124,196 150,196 164,200 C160,222 114,224 106,202Z", INK, pupOval(136, 220, 18, 8, "#f07d78"), 5)}</g>`,
};

/* Tufts of fur on top, only when there is no hat */
const ausTufts = () => onAus(
  ausShape("M144,42 C138,28 118,22 105,28 C104,35 109,42 114,48Z", SOOT) + ausShape("M224,42 C236,40 244,27 259,29 C261,38 256,44 252,50 L240,56Z", SOOT) +
  paint("M145,40 C154,30 170,30 183,38 L178,22 C192,14 212,26 222,40 L236,48 L224,58 H158Z", FLUFF) + pen("M145,39 C154,30 170,30 183,37 C183,31 180,27 178,21 C194,14 212,26 223,40 L237,45", INK, 9));

CHARACTER_LAYERS.aussie = {
  skin: FLUFF, ground: 477, drawn: [15, 282, 118, 332], hair: (color, hat) => hat ? "" : ausTufts(),
  body: c => onAus(ausBody(c)),
  feet: () => onAus(AUS_PAWS.map(d => ausShape(d, FLUFF)).join("")),
  faces: AUS_FACES, fitFace: onAus,
  hatRoom: look => look.hat ? 8 : 0,
};

/* ---------- The dog's clothes ---------- */

const AUS_BAND = "M101,226 C95,238 96,248 100,257 C140,284 230,284 276,257 C281,248 279,238 273,226 Z";
const ausCenter = 178;                                       // the middle of the front
const ausBow = (x, y, color, size = 1) => move(ausMirror(ausShape("M0,-4 C-12,-20 -36,-26 -44,-18 C-48,-6 -48,10 -42,20 C-30,22 -12,14 0,4Z", color, "", 8) + pen("M-12,0 H-24", INK, 5)) + pupOval(0, 0, 9, 12, color, 8), x, y, 0, size);
const ausMirror = art => art + `<g transform="scale(-1,1)">${art}</g>`;
const ausFlake = (x, y, r, color) => move([0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a})">${pen(`M0,0 V${-r} M0,${-r * .55} L${-r * .3},${-r * .85} M0,${-r * .55} L${r * .3},${-r * .85}`, color, 6)}</g>`).join(""), x, y);
const crescent = (x, y, size, color) => move(paint("M6,-20 C-14,-20 -24,-4 -16,10 C-8,24 12,24 20,8 C8,14 -4,8 -4,-4 C-4,-12 0,-18 6,-20Z", color), x, y, 0, size);
const plainStar = (x, y, r, color) => badgeStar(x, y, r, color, 0);

Object.assign(SHAPES, {
  /* ---------- outfits ---------- */
  auscollar: ({ main, trim }) => onAus(ausShape(AUS_BAND, main) + tube("M173,262 V280", "#d9e0dc", 8, 11) + ausShape("M173,336 C140,314 142,288 158,288 C168,288 172,296 173,300 C174,296 180,288 190,288 C206,288 208,314 173,336Z", trim, pupOval(156, 300, 6, 3, "#f9a5b5", 0, -40))),

  auspuffer: ({ main, trim }) => onAus(
    ausShape("M64,326 C42,346 44,382 80,391 C150,402 225,402 290,391 C328,382 332,350 312,326Z", main, paint("M40,376 Q180,402 340,376 V410 H40Z", "#e0456f")) + ausShape("M78,274 C58,292 54,318 62,333 C130,349 240,349 314,333 C322,316 314,292 298,274Z", main) +
    ausShape("M96,224 C78,236 76,262 92,273 C140,288 236,288 284,273 C300,262 298,236 280,222Z", main, pen("M126,244 Q120,260 128,276 M240,244 Q248,260 240,276", "#c43a63", 4)) + tube("M176,276 V392", trim, 11, 10) + ausShape("M168,258 H184 L190,302 H162Z", trim, "", 7) + dot(176, 258, 9, trim, 6)),

  ausharness: ({ main, trim }) => onAus(
    ausShape("M100,226 C94,242 86,252 78,262 C106,280 136,304 142,338 L146,398 H222 L226,338 C234,304 264,280 292,260 C284,250 280,242 274,226Z", main, pen("M92,250 C130,276 230,276 280,250 M94,264 C124,282 150,308 154,344 V400 M276,264 C246,282 218,308 214,344 V400", "#6f97c4", 3, 'stroke-dasharray="9 5"') + pen("M138,346 H230 M138,372 H230 M118,250 L104,278 M134,256 L120,288", INK, 5)) +
    tube("M175,262 V284", "#d9e0dc", 6, 9) + dot(175, 304, 17, trim, 7) + pen("M166,300 Q170,293 177,292", "#fff", 3.5)),

  ausribbon: ({ main, trim }) => onAus(
    ausShape(AUS_BAND, main) + ausShape("M170,262 C150,248 134,248 130,254 L128,300 C144,300 160,290 172,276Z", main) + pen("M168,268 L150,268", INK, 5) +
    [[-1, 178], [1, 236]].map(([side, x]) => ausShape(`M${x - 18 - side * 6},308 H${x + 18 - side * 6} L${x + 18 + side * 12},398 L${x + side * 12},386 L${x - 18 + side * 12},398Z`, trim, pen(`M${x - side * 6},300 L${x + side * 12},400`, "#f8c545", 13), 7)).join("") +
    [...Array(12)].map((_, i) => `<ellipse cx="207" cy="246" rx="12" ry="12" transform="rotate(${i * 30} 207 284)" fill="${i % 2 ? "#f0742c" : trim}" stroke="${INK}" stroke-width="7"/>`).join("") + dot(207, 284, 36, trim) + [...Array(12)].map((_, i) => pen("M207,256 V246", INK, 4).replace("/>", ` transform="rotate(${i * 30 + 15} 207 284)"/>`)).join("") + dot(207, 284, 27, FLUFF, 7) +
    pupOval(207, 293, 10, 8, INK) + [[193, 283], [201, 273], [213, 273], [221, 283]].map(([x, y]) => pupOval(x, y, 4, 5.5, INK)).join("")),

  ausraincoat: ({ main, trim }) => onAus(
    ausShape("M250,236 C280,226 300,204 322,202 C346,212 352,248 336,264 C322,276 300,272 280,262Z", main) + ausShape(AUS_BODY, main, pen("M155,400 C152,340 148,300 170,268", INK, 8) + pen("M214,262 V400", INK, 4)) +
    ausShape("M100,226 C82,230 76,244 84,254 C116,254 148,262 170,272 C200,252 256,246 294,264 C308,250 300,232 282,224Z", main) + dot(182, 302, 10, trim, 7) + dot(182, 354, 10, trim, 7) +
    ausShape("M82,312 L136,320 L132,346 Q124,358 106,356 Q82,354 76,336Z", main, "", 6) + ausShape("M234,322 L294,312 L300,342 Q290,356 264,360 Q242,360 238,346Z", main, "", 6)),

  ausprincess: ({ main, trim }) => onAus(
    ausShape(AUS_BODY, main) + frill(28, 344, 366, 24, 6, "M296,290 C240,310 140,310 80,290", trim, 9) + frill(31, 341, 358, 24, 6, "M296,290 C240,310 140,310 80,290", main, 1) + frill(50, 322, 310, 28, 5, "M280,236 C236,260 140,260 96,236", trim, 9) + frill(53, 319, 302, 28, 5, "M280,236 C236,260 140,260 96,236", main, 1) +
    [[84, 296, 8], [132, 316, 7], [238, 312, 9], [284, 298, 7], [66, 356, 9], [122, 372, 7], [180, 376, 9], [244, 372, 7], [306, 354, 9]].map(([x, y, r]) => sparkle(x, y, r, trim)).join("") +
    frill(88, 286, 244, 26, 9, "M272,222 L104,222", trim, 8) + ausShape("M172,276 L146,304 L160,308 L168,316 L180,282Z M186,276 L212,304 L198,308 L190,316 L178,282Z", main, "", 7) + ausBow(179, 270, main, 1.12)),

  aussnowy: ({ main, trim }) => onAus(
    ausShape(AUS_BODY, main, pen("M40,346 C100,376 270,376 336,342", INK, 7) + [76, 98, 122, 148, 176, 204, 232, 258, 284, 304].map(x => pen(`M${x},${372 - Math.abs(x - 184) * .11} L${184 + (x - 184) * .93},400`, INK, 4)).join("")) +
    ausFlake(102, 310, 28, trim) + ausFlake(188, 322, 32, trim) + ausFlake(274, 308, 28, trim) + [[142, 318], [234, 317], [60, 334], [312, 330]].map(([x, y]) => dot(x, y, 4, trim)).join("") +
    ausShape("M96,222 C80,236 82,262 92,270 C140,290 236,290 286,268 C300,254 296,234 280,220Z", main, [106, 132, 160, 190, 220, 248, 272].map(x => pen(`M${x},230 L${184 + (x - 184) * .96},290`, INK, 4)).join(""))),

  ausbandana: ({ main, trim }) => onAus(
    ausShape("M272,236 C290,222 322,226 336,252 C320,266 292,262 276,250Z", main, sprinkle([[306, 242]], paint("M-6,0 L6,3 L2,-5Z", "#f0b070")), 8) + ausShape("M274,248 C300,254 322,280 334,302 C312,308 288,302 280,292 C270,280 268,262 274,248Z", main, sprinkle([[296, 276], [310, 290]], dot(0, 0, 4, "#f0b070")), 8) +
    ausShape("M94,226 C94,266 130,318 160,352 C194,322 246,288 264,250 L274,226Z", main, sprinkle([[120, 262, 0, 1.05], [214, 262, 20, 1.05], [162, 306, 0, 1.05]], simpleFlower(trim, "#9e1c14")) + sprinkle([[164, 262], [132, 292, 60, .7], [200, 294, -60, .7], [100, 244, 30, .5]], paint("M0,-13 L4,-4 L13,-2 L4,3 L0,12 L-4,3 L-13,-2 L-4,-4Z", "#dba85c"))) + pupOval(268, 240, 14, 15, main, 8)),

  ausbutterfly: ({ main, trim }, skin) => {
    const wing = ausShape("M96,250 C60,206 14,190 -4,206 C-16,240 -2,286 34,296 L94,300Z", main, pupOval(44, 238, 32, 17, trim, 0, 40) + pupOval(52, 274, 26, 13, trim, 0, 10) + pen("M30,254 L90,270", "#ef7fb0", 5) + dot(10, 216, 7, trim) + dot(8, 242, 4.5, trim) + dot(16, 262, 4, trim)) +
      ausShape("M90,296 C50,288 12,302 14,330 C16,350 34,364 70,358Z", main, pupOval(50, 318, 16, 13, trim) + dot(30, 336, 5, trim));
    return onAus(wing + `<g transform="translate(375,0) scale(-1,1)">${wing}</g>` + ausBody({ skin }) +
      frill(60, 172, 334, -12, 4, "M176,262 L100,230", main, 8) + frill(184, 316, 324, 14, 4, "M276,230 L182,262", main, 8) + pen("M98,250 C130,268 230,268 280,248", INK, 6) +
      tube("M174,276 L156,322 M182,276 L200,322", main, 11, 9) + ausBow(178, 268, main, 1.1));
  },

  auspajamas: ({ main, trim }) => onAus(
    ausShape(AUS_BODY, main, crescent(108, 316, 1.15, trim) + crescent(240, 336, 1.1, trim) + [[70, 330, 9], [134, 362, 9], [76, 368, 10], [140, 300, 6], [268, 290, 13], [300, 340, 10], [228, 292, 6], [268, 372, 7], [212, 378, 7], [102, 280, 6]].map(([x, y, r]) => plainStar(x, y, r, trim)).join("") + pen("M160,400 C156,350 152,310 178,276", INK, 14) + pen("M160,400 C156,350 152,310 178,276", FLUFF, 7)) +
    dot(188, 316, 8, FLUFF, 6) + dot(188, 360, 8, FLUFF, 6) + paint("M136,240 L178,276 L222,240Z", FLUFF) +
    [`M100,224 C92,240 92,252 96,264 C106,272 114,270 118,264 C124,276 134,276 140,270 C148,280 160,280 176,278 C162,262 146,248 126,236Z`, `M274,222 C284,240 286,252 282,262 C272,270 264,268 260,262 C252,274 242,274 236,268 C226,278 200,280 180,278 C196,260 214,248 234,236Z`].map(d => ausShape(d, main, pen(d, FLUFF, 15) , 7)).join("")),

  /* ---------- hats ---------- */
  austiara: ({ main, trim }) => onAus(
    ausShape("M124,62 C118,54 116,46 120,42 C128,44 134,48 138,52 C138,40 142,30 150,26 C156,30 160,34 164,38 C166,26 172,14 179,8 C186,14 192,26 194,38 C198,34 202,30 208,26 C216,30 220,40 220,52 C224,48 230,44 238,42 C242,46 240,54 234,62 Q179,52 124,62Z", main, "", 8) +
    pupOval(179, 34, 6, 11, trim, 5) + dot(150, 44, 6, "#b9c6d2", 5) + dot(208, 44, 6, "#b9c6d2", 5) + dot(179, 5, 5, main, 5) + dot(132, 54, 3, INK) + dot(226, 54, 3, INK)),
  ausbeanie: ({ main, trim }) => onAus(
    pompom(282, 26, 27, trim, "#b57f86") + ausShape("M176,20 C200,0 252,6 276,36 L240,54Z", main) +
    ausShape("M142,40 C150,18 172,12 190,14 C250,22 312,58 332,96 C332,116 318,126 304,122 C290,104 244,82 200,66 C174,58 150,54 142,40Z", main, pen("M172,10 L160,56 M196,12 L184,66 M222,20 L206,72 M250,30 L230,84 M276,44 L256,98 M300,62 L276,112 M322,82 L300,126", INK, 4.5))),
  ausranchhat: ({ main, trim }) => onAus(
    ausShape("M132,44 C142,22 142,-2 158,-6 C172,-8 178,2 186,2 C200,-6 222,-8 231,2 C239,14 241,26 244,40 L200,64Z", main, pen("M130,34 C160,48 216,48 248,30", trim, 18) + pen("M130,22 C160,36 216,36 248,20", INK, 5)) +
    ausShape("M92,28 C100,14 118,18 134,36 C170,56 220,54 252,34 C274,26 288,42 282,58 C268,66 248,66 232,68 C200,80 150,80 120,64 C104,54 88,42 92,28Z", main)),
  ausfeelers: ({ main }) => onAus(tube("M157,54 C154,36 144,22 132,14 M184,54 C188,34 198,20 210,14", main, 7, 11) + dot(129, 12, 10, main, 9) + dot(214, 12, 10, main, 9) + tube("M112,84 C126,62 152,53 172,53 C202,53 224,66 236,86", main, 7, 11)),
});

Object.assign(CLOSE_UP, { auscollar: ausView(70, 216, 236, 134), austiara: ausView(106, -6, 146, 76), ausbeanie: ausView(132, -10, 212, 146), ausranchhat: ausView(80, -18, 214, 106), ausfeelers: ausView(100, -4, 146, 102) });
