/* ============================================================
   THE SPECS BLOB. A mostly bald head with white hair around the
   edge and clear glasses, and the clothes only he has.
   Uses the clothes kit in bells.js and the moods in heads.js.
   ============================================================ */

const COTTON = "#fbf5e8", SPECS_L = "M116,169 C116,161 124,159 132,159 H152 C159,160 160,166 158,171 C156,176 152,176 148,176 H122 C117,176 116,173 116,169Z";
const SPECS_R = "M181,169 C181,161 189,159 197,159 H217 C226,160 227,166 225,171 C223,176 219,176 215,176 H187 C182,176 181,173 181,169Z";
const FRINGE_L = "M95,152 C85,148 83,139 88,132 C81,126 81,117 87,111 C84,104 87,99 92,98 C89,88 96,83 104,84 C104,75 111,71 118,72 C119,62 129,57 138,59 C142,50 150,46 157,46";
const FRINGE_R = "M237,50 C244,41 263,43 270,59 C285,57 295,69 294,82 C305,88 309,100 304,111 C315,119 315,133 307,139 C313,147 311,156 305,160";

/* His hair is open at the edges, so there is no line across the top of his head */
const specsHair = () => onBell(
  paint("M152,60 Q200,24 246,56 Q200,38 152,60Z", COTTON) + pen("M163,48 Q166,40 174,37 M180,44 Q186,34 194,31 M198,42 Q206,33 215,33 M219,44 Q230,33 243,40", INK, 6.5) +
  paint(FRINGE_L + " L150,58 C124,74 101,108 98,152Z", COTTON) + pen(FRINGE_L, INK, 8.5) +
  paint(FRINGE_R + " C296,156 290,162 287,170 L282,160 C274,154 273,146 280,138 C277,132 278,126 281,122 C284,112 281,104 279,98 C274,82 260,66 240,54Z", COTTON) + pen(FRINGE_R, INK, 8.5) +
  pen("M279,100 C284,108 284,114 283,119 M281,123 C277,130 279,134 281,137 M281,138 C273,144 274,154 279,160", INK, 5) + pen("M285,94 L296,104 M291,118 L297,125 M294,130 L297,135 M291,142 L296,147 M270,72 L282,78", "#b9b4ae", 3));

addBell("specs", {
  drawn: [5, 292, 28, 423], hatRoom: 4, hair: specsHair,
  faces: {
    left: [138, 167, 22], right: [204, 167, 22], mouthAt: [184, 214, 36], nose: smallNose(172, 199, .72, skinOf("specs").skinLine), lids: SPECS_L + SPECS_R, browColor: COTTON,
    head: c => piece("M100,154 C84,148 69,158 68,175 C68,193 82,204 98,199Z", c.skin, "", 8) + pen("M133,70 C112,92 102,120 101,150 C100,165 96,180 95,195 C94,236 130,267 196,267 C268,267 298,232 295,192", INK, 17) +
      paint("M101,150 C96,72 150,43 200,43 C250,43 284,84 285,124 L290,180 C298,230 268,267 196,267 C130,267 94,236 95,195 C96,180 100,165 101,150Z", c.skin) +
      pen("M286,170 C290,154 306,149 318,158 C333,171 326,205 296,203", INK, 16) + paint("M284,172 C290,154 306,149 318,158 C333,171 326,205 294,203 L280,190Z", c.skin) + pen("M297,186 Q298,174 309,175", INK, 5),
    eyes: () => eyeWhite(SPECS_L, 151, 168, 11) + eyeWhite(SPECS_R, 217, 168, 11),
    brows: lift => lifted(piece("M118,134 C122,123 140,121 156,122 C160,124 160,130 157,132 C144,131 130,132 118,134Z M186,124 C200,119 224,120 230,134 C216,131 200,131 187,132 C183,130 183,126 186,124Z", COTTON, "", 5.5), lift),
    mouth: () => piece("M154,216 C172,219 196,214 214,207 C208,226 192,233 180,233 C168,233 158,226 154,216Z", OFFWHITE, "", 6) + pen("M145,212 C165,219 195,212 219,202 L223,204", INK, 6),
    over: () => pen("M247,186 Q256,184 262,192 M244,193 Q251,194 256,200", INK, 4),
  },
});

/* ---------- Patterns ---------- */

const palmTop = [-100, -66, -34, 0, 34, 66, 100].map(a => `<path d="M0,0 C-11,-18 -9,-40 0,-56 C9,-40 9,-18 0,0Z" transform="rotate(${a})"/>`).join("");
Object.assign(PATTERNS, {
  plain: () => "",
  palms: ({ trim }) => `<g fill="${trim}">${sprinkle([[92, 318, 0, 1], [306, 316, 0, 1.05], [142, 376, 12, .72], [248, 384, -8, .75], [46, 386, 20, .7], [352, 390, -14, .7], [150, 268, 30, .6], [250, 266, -24, .6]], palmTop)}</g>` + pen("M92,320 Q98,360 88,406 M306,318 Q296,360 304,406 M142,378 Q148,392 144,408", trim, 6),
  crossthread: ({ trim }) => downs(every(34, 42, 370), trim, 3) + downs(every(43, 42, 370), trim, 2, .6) + arounds(every(250, 34, 410), trim, 3) + arounds(every(258, 34, 410), trim, 2, .6),
  tweed: ({ trim }) => every(0, 1, 389).map(i => { const x = 14 + (i % 26) * 14.6, y = 230 + Math.floor(i / 26) * 12.4; return `<path d="M-4,-3 L3,-4 L5,2 L-2,4Z" transform="translate(${(x + 5 * chance(i)).toFixed(1)},${(y + 4 * chance(i + 400)).toFixed(1)}) rotate(${Math.round(chance(i + 800) * 180)})" fill="${trim}"/>`; }).join(""),
});

/* ---------- Clothes, caps, glasses, and socks ---------- */

const palmPatch = pupOval(194, 41, 26, 18, "#f8cd24") + pen("M193,38 Q192,48 188,57", "#28453a", 5) + pen("M194,36 Q184,28 177,36 M194,36 Q182,34 180,45 M194,36 Q204,28 212,38 M194,36 Q206,36 205,47", "#3f8a4c", 5);
const treePatch = sprinkle([[174, 48, 0, .85], [194, 42, 0, 1], [214, 46, 0, .85]], paint("M0,-20 L8,-8 H4 L11,4 H5 L13,15 H-13 L-5,4 H-11 L-4,-8 H-8Z M-2,14 H2 V20 H-2Z", "#cfd98a"));

Object.assign(SHAPES, {
  /* Any other top, worn with jeans that show at the bottom */
  overjeans: (item, skin) => SHAPES[item.over](item, skin) + onBell(atNeck(piece("M0,366 Q197,402 394,366 V430 H0Z", "#3560a0", "", 7))),

  bellvneck: ({ main, trim }, skin) => onBell(
    piece(BELL, main, downs(every(30, 13, 370), "#182a4c", 2.5, .8) + [318, 338].map(y => pen(girth(y), trim, 8)).join("") + pen(girth(390), "#182a4c", 5), 8) + neckGap(skin) +
    pen("M120,262 L197,322 L274,262", INK, 24) + pen("M120,262 L197,322 L274,262", main, 13) + collarOf("pointed", OFFWHITE) +
    piece("M250,296 Q264,288 277,297 Q290,288 304,296 V324 Q290,317 277,325 Q264,317 250,324Z", main, "", 3) + pen("M250,296 Q264,288 277,297 Q290,288 304,296 V324 Q290,317 277,325 Q264,317 250,324Z M277,297 V325", trim, 4)),

  bellfishing: ({ main, trim, under }, skin) => {
    const plaid = checks("#5e2c14", 17, .45) + PATTERNS.crossthread({ trim });
    return onBell(piece(BELL, under, plaid, 8) + neckGap(skin) + pen("M182,310 V404 M214,310 V404", INK, 5) + buttonsDown([336, 372], OFFWHITE, 198) +
      twoSided(piece("M112,232 C98,262 88,292 82,320 C76,350 76,376 82,398 C112,404 140,406 168,406 L168,326 C152,300 134,268 122,240Z", main, "", 7) + piece("M94,308 H146 V332 H94Z", main, "", 6) + dot(120, 320, 5, OFFWHITE, 4) + chestPocket(88, 346, main, { stud: OFFWHITE, tall: 44 })) +
      collarOf("pointed", under, null, plaid));
  },

  picturecap: ({ main, trim, picture }) => onBell(ballCap(main, trim, picture === "palm" ? palmPatch : picture === "trees" ? treePatch : "")),
  clearframes: ({ main }) => onBell(seeThrough(["M112,150 H152 Q161,150 161,159 V175 Q161,184 151,184 H112 Q102,184 102,174 V160 Q102,150 112,150Z", "M184,150 H224 Q235,150 235,160 V174 Q235,184 224,184 H184 Q174,184 174,174 V159 Q174,150 184,150Z"], main, "M161,162 H174 M235,157 L282,165")),
  toesocks: ({ main, trim }) => onBell(twoSided(piece("M86,404 C76,410 76,430 100,433 C122,436 148,432 150,416 L148,398 H88Z", main, paint("M70,404 H104 Q112,420 100,440 H70Z", trim) + pen("M112,396 V410 M122,396 V412 M132,396 V410 M142,396 V408", "#a89f90", 3), 8))),
});
Object.assign(CLOSE_UP, { overjeans: CLOSE_UP.bellshirt, picturecap: CLOSE_UP.linedcap, clearframes: bellView(84, 132, 212, 68), toesocks: CLOSE_UP.workshoes });
TUCKS_HAIR.picturecap = underCap;
