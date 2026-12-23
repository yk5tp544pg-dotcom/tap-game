/* ============================================================
   THE BLOB, built from separate layers. Back to front:
     body, outfit, face, hair, hat, accessory
   The body is shared, so every item fits every character.
   ============================================================ */

const INK = "#1a1209";

/* A character = colors + hair. (The other three can be added here later.) */
const CHARACTER_LAYERS = {
  shaggy: { skin: "#bddc9d", eyes: "#0a86bd", hairColor: "#9b602c", hair: shaggyHair },
};

/* ---------- Vinyl-toy drawing tools ---------- */

let clipCount = 0;

/* Make a color darker (.5) or brighter (1.3) while keeping it the same color */
const tint = (color, amount) => "#" + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(color.slice(i, i + 2), 16) * amount + (amount > 1 ? 14 : 0))).toString(16).padStart(2, "0")).join("");

/* A puffy shape: flat color, soft shadow inside the lower right edge,
   soft light inside the upper left edge, then a thick black outline. */
function puffy(d, color, { inside = "", edge = 11, depth = 1 } = {}) {
  const id = "clip" + ++clipCount;
  const glow = (paint, widths, opacity, dx, dy) => `<g transform="translate(${dx},${dy})" fill="none" stroke="${paint}" stroke-opacity="${opacity}" stroke-linejoin="round">${widths.map(w => `<path d="${d}" stroke-width="${w * depth}"/>`).join("")}</g>`;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${color}"/>
    <g clip-path="url(#${id})">${inside}
      ${glow(tint(color, .5), [66, 61, 56, 51, 46, 41, 36, 32, 28, 24, 20, 16], .08, -5 * depth, -8 * depth)}
      ${glow(tint(color, 1.3), [40, 36, 32, 28, 24, 20, 17, 14], .1, 4 * depth, 6 * depth)}</g>
    <path d="${d}" fill="none" stroke="${INK}" stroke-width="${edge}" stroke-linejoin="round"/>`;
}
/* Hair light: warm, so brown stays brown */
const gloss = (x, y, rx, ry, turn, strength) => shine(x, y, rx, ry, turn, strength).replace("#shine", "#gloss");
/* A soft glossy highlight */
const shine = (x, y, rx, ry, turn = 0, strength = .6) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${turn} ${x} ${y})" fill="url(#shine)" opacity="${strength}"/>`;
const pen = (d, color, width, opacity = 1) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;
const dot = (x, y, r, color, edge = 0, opacity = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${opacity}" ${edge ? `stroke="${INK}" stroke-width="${edge}"` : ""}/>`;
const button = (x, y, color) => dot(x, y, 7, color, 5) + dot(x - 2, y - 2, 2, "#fff", 0, .7);
function star(x, y, r, color) {
  const points = [...Array(10)].map((_, i) => { const a = Math.PI * (i / 5 - .5), q = i % 2 ? r * .5 : r; return `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`; });
  return `<polygon points="${points.join(" ")}" fill="${color}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
}

/* ---------- Layer: body (shared by everyone) ---------- */

const BODY = "M224,48 C135,48 104,120 97,200 C90,222 79,240 76,274 C62,300 50,325 45,352 C38,385 70,399 120,399 C165,406 283,406 328,399 C378,399 410,385 403,352 C398,325 386,300 372,274 C369,240 358,222 351,200 C344,120 313,48 224,48Z";
const FEET = ["M108,396 C110,428 124,440 143,440 C161,440 174,430 179,404Z", "M266,404 C271,430 285,441 303,441 C322,441 335,428 339,396Z"];

const bodyArt = c => FEET.map(d => puffy(d, c.skin, { depth: .55 })).join("") + puffy(BODY, c.skin, { depth: 1.25 }) +
  shine(112, 262, 24, 30, 20, .5) + `<ellipse cx="128" cy="256" rx="26" ry="15" fill="url(#blush)"/><ellipse cx="322" cy="250" rx="26" ry="15" fill="url(#blush)"/>`;

/* ---------- Layer: face ---------- */

const EYE_L = "M124,180 C124,206 140,221 163,221 C186,221 201,207 201,182 C180,172 145,172 124,180Z";
const EYE_R = "M233,182 C234,207 249,220 272,220 C297,219 314,206 312,172 C290,166 255,170 233,182Z";
const LIDS = "M123,177 C142,165 178,165 197,179 M232,177 C255,161 294,158 313,167";
const TEETH = `<path d="M191,256 L213,257 V267 Q212,273 204,272 C195,272 191,268 191,256Z M222,257 L245,254 C247,267 243,273 235,273 C226,273 223,268 222,257Z" fill="#fdefd1"/><path d="M194,258 L200,258 V266 Q195,266 194,258Z M225,259 L231,258 V267 Q226,267 225,259Z" fill="#fff"/>`;
const DIMPLES = pen("M143,245 C142,239 146,236 150,238 M291,232 C297,229 302,232 303,238", INK, 5.5);

function eyeball(d, x, y, c, size = 1) {
  const id = "clip" + ++clipCount;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#fdefd1"/><g clip-path="url(#${id})">
    ${dot(x, y, 15.5 * size, c.eyes)}<circle cx="${x}" cy="${y + 4}" r="${10 * size}" fill="#fff" opacity=".22"/>${dot(x + 2, y - 3, 9.5 * size, INK)}${dot(x - 4 * size, y - 6 * size, 3.6 * size, "#fff")}
    <path d="${d}" fill="none" stroke="#7a4a1c" stroke-opacity=".13" stroke-width="16" transform="translate(0,-3)"/></g><path d="${d}" fill="none" stroke="${INK}" stroke-width="6"/>`;
}
const openEyes = c => eyeball(EYE_L, 184, 190, c) + eyeball(EYE_R, 295, 183, c) + pen(LIDS, INK, 14.5);
/* Eyelids that flash down over the open eyes now and then */
const blink = c => `<g class="blink"><path d="${EYE_L} ${EYE_R}" fill="${c.skin}" stroke="${c.skin}" stroke-width="7"/>${pen("M126,196 C145,212 182,212 199,197 M235,195 C254,211 293,208 311,190", INK, 6.5)}${pen(LIDS, INK, 14.5)}</g>`;
const smileEyes = pen("M128,204 C140,172 182,172 196,204 M238,202 C252,170 296,168 310,200", INK, 11);

const FACES = {
  /* the original smirk */
  smirk: c => openEyes(c) + blink(c) +
    `<path d="M150,238 C180,250 240,256 292,231 L297,236 C281,268 252,290 217,290 C186,289 172,262 156,251 L146,244Z" fill="${INK}"/>${TEETH}
     <path d="M203,280 C211,279 213,274 218,274 C223,274 226,279 234,279 C226,283 212,283 203,280Z" fill="#c94a30"/><path d="M250,265 L266,261 L248,273Z" fill="#8a3a22"/>${DIMPLES}`,

  happy: c => smileEyes +
    `<path d="M146,238 C180,250 246,250 296,232 C294,276 262,304 220,304 C178,304 150,280 146,238Z" fill="${INK}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
     <path d="M178,284 C190,268 206,274 220,276 C236,270 252,268 262,280 C250,296 236,299 220,299 C202,299 188,295 178,284Z" fill="#d2553c"/>${shine(214, 284, 16, 5, 0, .5)}<g transform="translate(0,-5)">${TEETH}</g>${DIMPLES}`,

  surprised: c => pen("M126,152 C142,138 176,138 194,150 M236,148 C254,134 290,134 308,146", INK, 11) +
    eyeball("M162,166 C188,166 200,180 200,198 C200,216 186,228 162,228 C138,228 124,216 124,198 C124,180 136,166 162,166Z", 164, 198, c, .85) +
    eyeball("M273,164 C299,164 312,178 312,196 C312,214 298,226 273,226 C249,226 235,214 235,196 C235,178 247,164 273,164Z", 273, 196, c, .85) +
    `<path d="M219,240 C240,240 250,252 250,269 C250,287 238,298 219,298 C200,298 188,287 188,269 C188,252 198,240 219,240Z" fill="${INK}" stroke="${INK}" stroke-width="5"/>
     <path d="M199,284 C206,274 232,274 239,284 C234,294 204,294 199,284Z" fill="#d2553c"/><g transform="translate(74,99) scale(.665 .6)">${TEETH}</g>`,

  /* two mouths that swap back and forth */
  chewing: c => smileEyes + shine(140, 252, 30, 22, 0, .6) + shine(300, 248, 30, 22, 0, .6) +
    `<g class="munchA">${pen("M172,262 C188,274 204,252 220,262 C236,272 250,252 266,260", INK, 9)}${pen("M128,240 C120,254 124,268 134,274 M312,236 C320,250 316,264 306,270", INK, 5.5)}</g>
     <g class="munchB"><path d="M190,262 C200,250 238,250 250,262 C242,280 200,280 190,262Z" fill="${INK}" stroke="${INK}" stroke-width="6"/><path d="M205,259 h12 v8 q-6,5 -12,0Z M222,259 h12 v8 q-6,5 -12,0Z" fill="#fdefd1"/>${pen("M134,244 C128,254 130,264 138,268 M306,240 C312,250 310,260 302,264", INK, 5.5)}</g>`,
};

/* ---------- Layer: hair (this one is the shaggy mop) ---------- */

function shaggyHair(color) {
  const mop = "M76,246 C57,239 46,226 42,208 C27,204 22,192 24,178 C25,158 32,143 39,128 C41,108 62,84 88,72 C105,56 140,45 168,40 C188,25 232,24 261,40 C275,22 295,15 308,18 C312,28 300,38 295,48 C335,46 378,78 390,101 C412,130 423,160 422,185 C421,195 418,203 412,207 C411,228 402,246 378,257 L368,232 C352,232 346,222 349,210 C354,190 347,170 341,154 C330,156 323,150 317,144 C308,151 296,149 285,141 C272,131 265,118 261,108 C259,135 250,149 234,149 C228,149 223,147 219,143 C210,150 193,150 182,139 C168,125 167,108 172,88 C158,98 150,118 152,130 C153,137 156,141 159,146 C145,153 130,156 122,154 C115,152 111,149 109,147 C105,165 104,180 108,196 C110,212 100,220 90,218 L84,219 C80,230 78,238 76,246Z";
  /* tapered black gaps between the locks */
  const gaps = "M165,40 L176,36 L211,46 C185,45 150,48 132,53Z M96,70 L123,68 C110,73 95,78 80,88 L85,72Z M44,123 C55,116 68,111 75,110 C62,118 50,130 41,141 L38,128Z M83,129 C70,150 66,175 70,196 C73,210 80,218 88,222 L95,215 C78,212 71,190 73,170 C74,155 78,140 83,129Z M56,163 C46,178 47,205 56,230 L44,216 L40,202 C41,188 47,174 56,163Z M148,70 C122,84 105,105 103,130 C103,140 104,146 106,150 L116,152 C109,135 110,110 122,95 C130,85 139,78 148,70Z M187,67 C160,84 145,108 147,126 L153,132 C153,115 160,102 168,95 L168,118 L176,127 C171,100 178,82 187,67Z M216,67 C206,80 204,105 207,125 C210,137 214,142 219,147 L225,147 C212,135 210,115 212,95 C213,85 214,76 216,67Z M247,73 C254,95 256,115 253,132 C251,140 249,143 247,147 L259,138 L262,115 C270,130 278,140 288,146 L290,142 C270,128 262,108 256,92 C253,84 250,78 247,73Z M281,69 C300,80 315,100 314,125 C313,138 310,142 306,148 L317,147 L320,140 C322,115 312,95 300,83 C294,77 288,72 281,69Z M327,102 C338,118 342,135 338,152 L344,156 L347,150 C349,132 340,115 327,102Z M372,136 C384,160 386,185 376,207 C372,216 364,222 356,226 L368,234 C380,222 388,205 389,185 C389,165 382,150 372,136Z M398,165 C404,185 405,205 398,225 C395,235 390,243 380,255 C395,248 405,232 408,215 L413,202 C410,190 405,177 398,165Z M355,86 C365,92 375,97 384,100 L392,107 C375,104 362,96 355,86Z";
  const id = "clip" + ++clipCount;
  return puffy(mop, color, { depth: 1.15 }) + `<clipPath id="${id}"><path d="${mop}"/></clipPath><g clip-path="url(#${id})">
      ${pen("M140,103 C130,115 128,135 138,148 M196,95 C191,110 192,125 199,138 M225,88 C226,105 228,122 233,135 M274,83 C282,98 290,115 298,130 M345,82 C360,100 370,115 374,130 M388,218 C388,232 383,243 379,250", "#4a2708", 3.5, .55)}
      ${/* light on each rounded lock */""}${gloss(132, 118, 7, 20, 16, .5) + gloss(187, 108, 7, 22, 4, .6) + gloss(232, 108, 7, 22, -4, .6) + gloss(290, 110, 7, 22, -24, .55) + gloss(84, 168, 6, 26, 8, .5) + gloss(37, 172, 5, 18, 14, .5) + gloss(365, 178, 6, 24, -4, .45)}
      ${/* big glossy sweep across the top */""}${gloss(168, 62, 66, 10, -8, .95) + gloss(275, 61, 32, 7, 8, .6) + gloss(82, 98, 26, 7, -40, .7) + gloss(288, 30, 13, 5, -38, .8) + shine(158, 61, 30, 5, -9, .7)}
    </g><path d="${gaps}" fill="${INK}"/>`;
}

/* ---------- Put the layers together ---------- */

const findItem = (slot, name) => WARDROBE[slot].find(item => item.name === name);
const drawItem = item => item ? SHAPES[item.shape](item.main, item.trim) : "";

function blobArt(character, look, face = "smirk") {
  const c = CHARACTER_LAYERS[character], hat = findItem("hat", look.hat);
  const hair = c.hair(c.hairColor);
  const tuck = "clip" + ++clipCount;
  return `<ellipse cx="222" cy="441" rx="168" ry="13" fill="url(#ground)"/>
    <g class="layer-body">${bodyArt(c)}</g>
    <g class="layer-outfit">${drawItem(findItem("outfit", look.outfit))}</g>
    <g class="layer-face">${FACES[face](c)}</g>
    <g class="layer-hair">${hat && TUCKS_HAIR[hat.shape] ? `<clipPath id="${tuck}"><rect x="-20" y="${TUCKS_HAIR[hat.shape]}" width="490" height="400"/></clipPath><g clip-path="url(#${tuck})">${hair}</g>` : hair}</g>
    <g class="layer-hat">${drawItem(hat)}</g>
    <g class="layer-accessory">${drawItem(findItem("accessory", look.accessory))}</g>`;
}
const blobPicture = (character, look, face) => `<svg viewBox="-12 -116 472 576" aria-hidden="true">${blobArt(character, look, face)}</svg>`;
const itemPicture = item => `<svg viewBox="${CLOSE_UP[item.shape] || OUTFIT_CLOSE_UP}" aria-hidden="true">${drawItem(item)}</svg>`;
