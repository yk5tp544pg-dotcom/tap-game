/* ============================================================
   THE WARDROBE. This is the list to edit.

   Each line is one item. Easy changes:
     - New color:  change a color code (search "color picker" online)
     - New item:   copy a line, give it a new name, change its colors
     - Remove one: delete its line

   name   any word, but each item needs its own
   shape  which drawing to use (they are further down this file)
   main   the biggest color
   trim   the detail color
   ============================================================ */

const WARDROBE = {
  hat: [
    { name: "beanie",   shape: "beanie",   main: "#d9472f", trim: "#f8cd6b" },
    { name: "cowboy",   shape: "cowboy",   main: "#c98a4a", trim: "#d9472f" },
    { name: "crown",    shape: "crown",    main: "#f6bd3c", trim: "#6fbba6" },
  ],
  outfit: [
    { name: "tunic",    shape: "tunic",    main: "#908b38", trim: "#d9a441" },
    { name: "tropical", shape: "tropical", main: "#27455e", trim: "#f77f62" },
    { name: "overalls", shape: "overalls", main: "#4f7ea8", trim: "#ee8d2f" },
  ],
  accessory: [
    { name: "glasses",  shape: "glasses",  main: "#d9472f", trim: "#fff1d0" },
    { name: "bowtie",   shape: "bowtie",   main: "#ee8d2f", trim: "#fff1d0" },
  ],
};

/* What he wears the very first time (matches the original picture) */
const FIRST_LOOK = { hat: null, outfit: "tunic", accessory: null };


/* ============================================================
   THE DRAWINGS for each shape. Every one is drawn on the same
   invisible body (see blob.js), so it fits any character that
   uses that body. "m" is the main color and "t" is the trim.
   ============================================================ */

/* Every outfit shares this outline from the shoulders down */
const HEM = "C385,300 403,325 407,352 C416,363 421,371 420,381 C418,396 390,402 362,402 C305,401 285,413 221,413 C160,413 140,402 95,402 C50,403 20,396 20,379 C20,368 27,362 36,354 C38,330 55,305 77,278Z";
const V_NECK = "M77,278 C105,297 150,310 188,314 Q194,316 197,322 L213,348 L230,321 Q233,316 240,316 C290,312 335,299 371,280 " + HEM;
const ROUND_NECK = "M77,278 C130,325 315,325 371,280 " + HEM;

function flower(x, y, s, color) {
  const petals = [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-15" rx="12" ry="15" transform="rotate(${a})"/>`).join("");
  return `<g transform="translate(${x},${y}) scale(${s}) rotate(12)"><g fill="${color}" stroke="${INK}" stroke-width="5">${petals}</g><g fill="${color}">${petals}</g>
    <g fill="#fff" opacity=".25">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="-3" cy="-19" rx="4" ry="6" transform="rotate(${a})"/>`).join("")}</g>${dot(0, 0, 7, "#f8cd6b", 3)}</g>`;
}
const leaf = (x, y, turn) => `<path transform="translate(${x},${y}) rotate(${turn})" d="M0,0 Q10,-14 28,-8 Q20,8 0,0Z" fill="#8fae5a" stroke="${INK}" stroke-width="3"/>`;

const SHAPES = {
  /* ----- hats ----- */
  beanie: (m, t) =>
    puffy("M92,86 C86,-22 150,-62 224,-62 C298,-62 362,-22 356,86Z", m, { inside: pen("M224,-62 V80 M172,-52 C140,-10 134,40 138,80 M276,-52 C308,-10 314,40 310,80", "#000", 5, .22) }) +
    shine(150, -14, 26, 40, 25, .55) + puffy("M224,-98 C246,-98 260,-84 260,-66 C260,-46 245,-34 224,-34 C203,-34 188,-46 188,-66 C188,-84 202,-98 224,-98Z", t) + shine(212, -80, 13, 9, -20, .8) +
    puffy("M84,74 Q84,58 102,58 C180,40 268,40 346,58 Q364,58 364,74 L367,100 Q366,116 348,113 C268,95 180,95 100,113 Q82,116 81,100Z", t, { inside: pen("M120,50 V115 M160,44 V108 M202,40 V102 M246,40 V102 M288,44 V108 M328,50 V115", "#000", 4, .22) }),

  cowboy: (m, t) =>
    puffy("M128,72 C126,10 146,-62 188,-62 C206,-62 212,-46 224,-46 C236,-46 242,-62 260,-62 C302,-62 322,10 320,72Z", m) + pen("M224,-44 C221,-28 221,-14 224,0", INK, 5, .55) + shine(168, -22, 15, 30, 14, .6) +
    puffy("M127,38 C180,56 268,56 321,38 L322,74 C268,92 180,92 126,74Z", t, { edge: 8 }) + star(224, 68, 15, "#f8cd6b") +
    puffy("M22,34 C34,76 120,84 224,84 C328,84 414,76 426,34 C444,84 352,116 224,116 C96,116 4,84 22,34Z", m) + shine(110, 86, 48, 7, 9, .5),

  crown: (m, t) =>
    puffy("M124,70 L104,-34 Q104,-42 112,-36 L160,10 L217,-58 Q224,-66 231,-58 L288,10 L336,-36 Q344,-42 344,-34 L324,70 C268,88 180,88 124,70Z", m) +
    shine(144, 22, 9, 26, -10, .8) + dot(106, -38, 12, "#d9472f", 7) + dot(224, -62, 14, t, 7) + dot(342, -38, 12, "#d9472f", 7) +
    dot(224, 44, 15, "#d9472f", 7) + dot(168, 38, 10, t, 6) + dot(280, 38, 10, t, 6) + [[219, 38, 5], [164, 34, 3.5], [276, 34, 3.5], [219, -67, 5], [102, -42, 4], [338, -42, 4]].map(([x, y, r]) => dot(x, y, r, "#fff", 0, .75)).join(""),

  /* ----- outfits ----- */
  tunic: (m, t) =>
    puffy(V_NECK, m) + pen("M80,297 C105,317 145,325 181,330 M250,331 C300,329 345,313 373,296", "#2e2a08", 4, .5) +
    shine(82, 330, 17, 30, 32, .4) + `<path d="M180,328 C184,340 190,349 199,353 C186,351 180,342 180,328Z" fill="${INK}"/>` +
    pen("M212,349 C204,364 203,380 208,388 Q213,393 238,391", INK, 5.5) + button(239, 343, t) + button(229, 371, t),

  tropical: (m, t) =>
    puffy(V_NECK, m, { inside: leaf(112, 372, 10) + leaf(66, 338, 200) + leaf(360, 330, -30) + leaf(318, 378, 170) + leaf(160, 396, -10) + leaf(268, 398, 5) + leaf(120, 316, -20) + leaf(290, 334, 190) + flower(84, 362, 1.15, t) + flower(350, 362, 1.25, t) + flower(166, 352, .7, "#f8cd6b") + flower(276, 366, .75, "#f8cd6b") }) +
    pen("M213,349 V410", INK, 5.5) + button(226, 374, "#f8cd6b") + button(226, 398, "#f8cd6b") +
    puffy("M176,311 Q194,313 197,322 L213,349 L186,358 L158,328 L164,310Z", m, { edge: 7 }) + puffy("M250,315 Q233,316 230,321 L213,349 L242,358 L270,328 L264,313Z", m, { edge: 7 }),

  overalls: (m, t) =>
    puffy(ROUND_NECK, "#fff1d0", { inside: [306, 334, 362, 390].map(y => pen(`M0,${y - 14} Q224,${y + 26} 448,${y - 14}`, t, 13)).join("") }) +
    puffy("M106,298 L134,308 L160,352 L136,360Z", m, { edge: 8 }) + puffy("M342,299 L314,309 L288,352 L312,360Z", m, { edge: 8 }) +
    puffy("M142,342 Q224,356 306,342 L316,374 Q370,374 416,364 Q424,376 418,386 C410,398 390,402 362,402 C305,401 285,413 221,413 C160,413 140,402 95,402 C50,403 24,398 20,380 Q20,370 26,364 Q80,374 132,374Z", m) +
    puffy("M190,362 Q224,368 258,362 L254,388 Q224,402 194,388Z", m, { edge: 6 }) + shine(88, 384, 34, 6, 3, .5) + button(151, 352, "#f8cd6b") + button(297, 352, "#f8cd6b"),

  /* ----- accessories ----- */
  glasses: (m, t) => {
    const ring = x => `<circle cx="${x}" cy="191" r="49" fill="${t}" fill-opacity=".07"/>` + pen(`M${x - 28},178 Q${x - 22},162 ${x - 8},158`, "#fff", 7, .8) +
      ["#1a1209", m].map((c, i) => `<circle cx="${x}" cy="191" r="49" fill="none" stroke="${c}" stroke-width="${i ? 11 : 21}"/>`).join("") + `<path d="M${x - 46},176 A49,49 0 0 1 ${x - 8},143" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`;
    const bar = "M112,184 L92,178 M325,184 L346,178";
    return pen(bar, INK, 20) + pen(bar, m, 10) + ring(161) + ring(276) + pen("M208,184 Q218,174 229,184", INK, 20) + pen("M206,185 Q218,174 231,185", m, 10);
  },
  bowtie: (m, t) => {
    const dots = pts => pts.map(([x, y]) => dot(x, y, 6, t, 0)).join("");
    return puffy("M214,322 C190,294 160,290 154,300 C148,314 148,336 156,348 C166,354 194,346 214,330Z", m, { edge: 9, inside: dots([[168, 308], [188, 316], [170, 334], [194, 334]]) }) +
      puffy("M226,322 C250,294 280,290 286,300 C292,314 292,336 284,348 C274,354 246,346 226,330Z", m, { edge: 9, inside: dots([[272, 308], [252, 316], [270, 334], [246, 334]]) }) +
      shine(170, 304, 11, 5, 15, .8) + shine(262, 304, 11, 5, -15, .8) + puffy("M208,312 Q220,306 232,312 Q238,326 232,340 Q220,346 208,340 Q202,326 208,312Z", m, { edge: 9 }) + shine(215, 318, 5, 6, 0, .8);
  },
};

/* These hats hide the hair above this height, so it doesn't poke through */
const TUCKS_HAIR = { beanie: 66, cowboy: 80 };

/* The part of the drawing area each button zooms in on */
const CLOSE_UP = { beanie: "66 -112 316 240", cowboy: "4 -80 440 210", crown: "82 -88 284 180", glasses: "72 122 294 138", bowtie: "136 276 168 96" };
const OUTFIT_CLOSE_UP = "8 266 426 156";
