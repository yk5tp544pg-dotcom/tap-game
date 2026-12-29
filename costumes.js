/* ============================================================
   MORE COSTUMES for the shaggy blob: the safari explorer, the pirate,
   the alien, the spooky striped suit, the sorcerer's robe, and the
   temple adventurer, with the
   hats, shoes, and face paint that go with them.

   The list of what he can wear is in wardrobe.js. These are the
   drawings. They work just like the ones at the end of that file.
   ============================================================ */

{                                         // everything in here is only for this file
const speckles = (color, spots) => spots.map(([x, y, rx, ry = rx, turn = 0]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${turn} ${x} ${y})" fill="${color}"/>`).join("");
const sleeves = both(pen("M88,370 Q80,398 76,424", INK, 7));

/* The pirate hat's edges, so the gold can follow the top one */
const TRICORN_TOP = "M22,126 C-18,112 -2,66 36,50 C86,28 108,-42 172,-54 Q196,-56 199,-32 C204,-2 244,-2 249,-32 Q252,-56 276,-54 C340,-42 362,28 412,50 C450,66 466,112 426,126";

Object.assign(SHAPES, {
  /* ---------- outfits ---------- */
  safari: ({ main, trim, dark }) =>
    solid(ROUND_NECK, main) + sleeves + pen("M224,350 V442", dark, 6) + dot(224, 398, 5, dark) +
    both(solid("M104,366 H184 V410 Q184,424 170,424 H118 Q104,424 104,410Z", main, { edge: 7 }) + solid("M98,352 H190 V372 L144,386 L98,372Z", main, { edge: 7 }) + dot(144, 373, 5, dark)) +
    solid("M88,286 C140,312 308,312 360,286 L352,310 Q290,334 236,340 H212 Q158,334 96,310Z", trim, { edge: 9 }) +
    both(solid("M218,336 C196,346 182,366 176,390 L200,386 L212,402 C222,384 228,360 228,340Z", trim, { edge: 8 })) + solid("M206,322 Q224,314 242,322 Q250,340 240,350 Q224,356 208,350 Q198,340 206,322Z", trim, { edge: 8 }),

  pirate: ({ main, trim, vest, gold }) =>
    solid(ROUND_NECK, main, { inside: [322, 358, 394, 430].map(y => pen(`M-10,${y - 8} C130,${y + 12} 318,${y + 12} 460,${y - 8}`, trim, 18)).join("") + both(solid("M108,292 C128,302 152,309 176,313 C168,352 166,398 172,450 H84 C82,392 90,334 108,292Z", vest, { edge: 9, inside: pen("M176,306 C166,352 164,398 170,432 H78", gold, 25) + pen("M165,300 C154,352 152,392 157,420 H78", INK, 5) }) + dot(132, 350, 8, gold, 5) + dot(128, 386, 8, gold, 5)) }),

  alien: ({ main, trim, dark }) =>
    solid(ROUND_NECK, main, { inside: speckles(dark, [[44, 356, 17, 12, -30], [404, 352, 18, 13, 30], [68, 312, 11, 8], [388, 312, 9, 7]]) + speckles(trim, [[40, 420, 20, 13, 20], [408, 422, 20, 13, -20], [92, 330, 6], [358, 334, 6]]) }) +
    solid("M224,300 C290,300 330,330 330,374 C330,416 286,434 224,434 C162,434 118,416 118,374 C118,330 158,300 224,300Z", trim, { edge: 8 }) + sleeves + dot(224, 356, 12, main, 6) + dot(224, 398, 12, main, 6),

  spookysuit: ({ main, trim, shirt }) =>
    solid(ROUND_NECK, main, { inside: [...Array(11)].map((_, i) => `<path d="M${74 + i * 30},260 L${-1 + i * 45},470" stroke="${trim}" stroke-width="18"/>`).join("") }) + sleeves +
    solid("M132,300 C176,312 272,312 316,300 L224,428Z", shirt, { edge: 8 }) + both(solid("M148,300 L196,308 L222,326 L186,350Z", shirt, { edge: 7 })) +
    solid("M206,322 H242 L236,344 L248,392 L224,420 L200,392 L212,344Z", trim, { edge: 8 }) + pen("M212,344 H236", "#8b8890", 4) +
    both(solid("M98,290 L136,302 L222,430 L146,384 L160,362 L112,348Z", main, { edge: 9, inside: pen("M78,300 L190,456 M108,286 L226,448", trim, 14) })) + dot(224, 432, 5, main, 4),

  robe: ({ main, trim }) =>
    solid(ROUND_NECK, main, { inside: pen("M70,288 C130,328 316,328 378,290", trim, 19) + both(pen("M4,388 Q40,410 80,410", trim, 15)) }) +
    pen("M80,304 C140,342 308,342 370,304", INK, 5) + sleeves + pen("M224,334 V352", INK, 6) +
    [[122, 356, 9], [330, 350, 8], [112, 404, 6], [346, 398, 7], [292, 424, 6], [156, 430, 5]].map(([x, y, r]) => badgeStar(x, y, r, trim, 0)).join("") +
    ["M182,350 L262,390 M264,352 L184,390 M182,370 H266 M188,390 L178,424 M184,350 q-14,6 -8,18 M264,352 q14,6 6,18"].map(d => pen(d, INK, 19) + pen(d, trim, 9)).join(""),

  /* A khaki shirt, a worn leather jacket, and a satchel for the treasure */
  adventurer: ({ main, trim, shirt, bag }) =>
    solid(ROUND_NECK, main, { inside: solid("M166,290 H282 C274,350 276,400 284,470 H164 C172,400 174,350 166,290Z", shirt, { edge: 9 }) + both(pen("M20,434 Q90,446 164,444", trim, 9)) }) +
    both(solid("M190,300 L216,316 L224,336 L196,350 L176,320Z", shirt, { edge: 7 })) + pen("M224,338 V436", "#a3824f", 5) + dot(224, 366, 4.5, "#8a6436") + dot(224, 404, 4.5, "#8a6436") +
    both(solid("M104,290 L168,306 L190,356 L162,352 L166,376 L122,342Z", trim, { edge: 8 }) + pen("M100,398 H146", trim, 7) + pen("M62,352 l12,9", "#8a6248", 5)) + sleeves +
    pen("M112,300 C170,336 262,384 326,414", INK, 25) + pen("M112,300 C170,336 262,384 326,414", bag, 13) + dot(196, 348, 7, "#d9a441", 4) +
    solid("M286,386 H372 Q380,386 380,394 V442 Q380,456 366,456 H292 Q278,456 278,442 V394 Q278,386 286,386Z", bag, { edge: 9 }) + solid("M280,386 H378 V408 Q356,430 329,430 Q302,430 280,408Z", "#b98a56", { edge: 8 }) + solid("M320,416 H338 V438 H320Z", "#d9a441", { edge: 6 }),

  /* ---------- hats ---------- */
  trailfedora: ({ main, trim }) =>
    solid("M88,104 C84,44 98,-22 142,-46 C176,-62 196,-40 224,-40 C254,-40 276,-60 308,-44 C350,-20 364,46 360,104Z", main) + pen("M198,-36 C206,-8 212,6 222,18 M140,-22 C146,2 156,20 166,30 M308,-20 C302,4 294,20 284,30", "#5d3d26", 6) +
    solid("M84,64 C150,34 298,34 364,64 L366,112 C300,84 148,84 82,112Z", trim, { edge: 9 }) + solid("M338,62 l22,-12 l6,20 l-6,22 l-22,-12Z", trim, { edge: 7 }) +
    solid("M-22,134 C-26,116 -6,112 22,116 C70,122 80,96 124,86 C190,72 258,72 324,86 C368,96 378,122 426,116 C454,112 474,116 470,134 C462,164 424,172 390,160 C340,128 284,112 224,112 C164,112 108,128 58,160 C24,172 -14,164 -22,134Z", main) + pen("M8,138 C50,140 88,112 134,102", "#a87650", 6),

  pithhelmet: ({ main, trim }) =>
    solid("M196,-46 C196,-68 252,-68 252,-46Z", main, { edge: 10 }) + solid("M76,92 C76,2 136,-48 224,-48 C312,-48 372,2 372,92Z", main) +
    pen("M150,60 C152,16 166,-16 188,-40 M298,60 C296,16 282,-16 260,-40", trim, 5) + dot(224, 0, 11, trim, 5) + pen("M80,72 C146,42 302,42 368,72", trim, 17) +
    solid("M-8,166 C-12,116 62,72 120,64 C190,52 258,52 328,64 C386,72 460,116 456,166 C450,194 424,190 410,168 C380,118 304,98 224,98 C144,98 68,118 38,168 C24,190 -2,194 -8,166Z", main) + pen("M12,152 C38,112 90,88 140,82", "#f3dcae", 6),

  pirathat: ({ main, trim, scarf }) => {
    const tails = solid("M406,158 C436,174 456,202 458,238 L436,230 L422,248 C422,214 414,184 398,170Z", scarf, { edge: 9 }) + solid("M402,164 C422,200 424,236 410,274 L394,258 L374,264 C388,230 392,196 388,172Z", scarf, { edge: 9 });
    return tails + solid("M30,172 C110,104 338,104 418,172 L404,112 C320,50 128,50 44,112Z", scarf) + solid("M388,150 Q404,136 420,148 Q428,166 414,178 Q394,180 386,168Z", scarf, { edge: 8 }) +
      solid(TRICORN_TOP + " C404,136 392,128 384,118 C330,74 118,74 64,118 C56,128 44,136 22,126Z", main, { inside: pen(TRICORN_TOP, trim, 40) + pen("M118,44 l14,-10 M306,24 l12,10 M330,52 l8,6 M148,20 l8,-8", "#5a5458", 5) });
  },

  alienhood: ({ main, trim, dark }) =>
    both(solid("M112,70 L88,-32 L104,-36 L150,52Z", trim, { edge: 9 }) + dot(92, -58, 30, trim, 11) + `<circle cx="82" cy="-68" r="8" fill="#eff3b0"/>`) +
    solid(HELMET + " " + HELMET_HOLE, main).replace(/<path /g, '<path fill-rule="evenodd" ') + speckles(dark, [[108, 84, 22, 15, -40], [338, 78, 24, 17, 40], [66, 212, 11, 17], [384, 226, 10, 16], [128, 292, 13, 8, 30]]) + speckles(trim, [[226, 57, 17, 9], [374, 136, 11, 7, 50], [68, 160, 6], [330, 288, 12, 7, -35]]),

  /* ---------- shoes (with a bit of leg) ---------- */
  explorerboots: ({ main, trim }) => both(
    solid("M112,420 V474 H180 V420Z", main) + pen("M116,452 H176", trim, 7) + solid("M78,486 C78,462 108,464 126,454 Q152,464 182,452 Q190,472 186,490Z", main, { edge: 9 }) +
    solid("M78,486 H186 Q188,503 172,503 H92 Q76,503 78,486Z", trim, { edge: 9 }) + pen("M112,466 L130,474 M124,460 L142,468", "#e8c48c", 5)),
});

Object.assign(TUCKS_HAIR, {
  pithhelmet: "M-40,178 H30 C60,118 144,98 224,98 C304,98 388,118 418,178 H490 V500 H-40Z",
  trailfedora:    "M-40,166 H44 C100,128 164,110 224,110 C284,110 348,128 404,166 H490 V500 H-40Z",
  pirathat:  "M-40,166 H36 C110,106 338,106 412,166 H490 V500 H-40Z",
  alienhood: HELMET_HOLE,
});

/* Stage makeup: a pale face, smoky eyes, and a little moss around the edges */
FACE_PAINT.spookysuit = face => {
  const [left, right] = eyesOpen(face);
  return paint("M100,120 H348 L352,250 C346,292 312,318 224,322 C136,318 102,292 96,250Z", "#8fb05c") + paint("M122,120 H326 C338,160 346,214 340,256 L330,262 L334,274 L316,280 L306,298 C262,310 186,310 142,298 L134,284 L114,276 L120,264 L108,256 C102,214 110,160 122,120Z", "#f5f0e2") +
    speckles("#8fb05c", [[116, 232, 5, 9], [336, 228, 4, 8], [132, 270, 5], [318, 268, 5]]) +
    speckles("#8a7a96", [[162, 194, 53, 41, -6], [274, 191, 54, 41, 6]]) + speckles("#4b4054", [left && [162, 194, 49, 37, -6], right && [274, 191, 50, 37, 6]].filter(Boolean));
};

Object.assign(CLOSE_UP, { trailfedora: "-34 -72 516 262", pithhelmet: "-22 -82 492 284", pirathat: "-22 -78 492 338", alienhood: "20 -104 408 452", explorerboots: CLOSE_UP.sneakers });
}
