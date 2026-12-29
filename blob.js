/* ============================================================
   THE BLOB, built from separate layers. Back to front:
     shoes, body, outfit, head, face, hair, hat, glasses, mustache
   The body is shared, so every item fits every character.
   (INK and tube come from art.js.)
   ============================================================ */

/* A character = colors + hair. The others are added in mustache.js, sunglasses.js,
   curly.js, chihuahua.js, goatee.js, catglasses.js, heads.js, specs.js, and aussie.js.
   drawn   = the drawing before it is sized: the top of the first look, the chin, and the left and right edges of the body.
             The real size comes from SIZES in theme.js
   hatRoom = extra space above the head in the puzzles */
const CHARACTER_LAYERS = {
  shaggy: { ...skinOf("shaggy"), eyes: "#0a86bd", hairColor: "#9b602c", hair: shaggyHair, head: c => solid(LEAFY_HEAD, c.skin), drawn: [-2, 318, 14, 432], hatRoom: look => look.hat ? 18 : 0 },
};

/* ---------- Flat cartoon drawing tools ---------- */

let clipCount = 0;

/* A flat shape with a thick black outline. "inside" is a pattern that stays within its edges. */
function solid(d, color, { inside = "", edge = 11 } = {}) {
  const id = "clip" + ++clipCount;
  return `<path d="${d}" fill="${color}"/>${inside ? `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inside}</g>` : ""}
    <path d="${d}" fill="none" stroke="${INK}" stroke-width="${edge}" stroke-linejoin="round"/>`;
}
const pen = (d, color, width, more = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const paint = (d, color, more = "") => `<path d="${d}" fill="${color}" ${more}/>`;                 // color with no outline
const dot = (x, y, r, color, edge = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${edge ? `stroke="${INK}" stroke-width="${edge}"` : ""}/>`;
const move = (art, x, y, turn = 0, size = 1) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${size})">${art}</g>`;
const both = art => art + `<g transform="translate(448,0) scale(-1,1)">${art}</g>`;                // the same thing on the left and right
function badgeStar(x, y, r, color, edge = 5) {
  const points = [...Array(10)].map((_, i) => { const a = Math.PI * (i / 5 - .5), q = i % 2 ? r * .5 : r; return `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`; });
  return `<polygon points="${points.join(" ")}" fill="${color}" stroke="${INK}" stroke-width="${edge}" stroke-linejoin="round"/>`;
}

/* ---------- Layer: body (shared by everyone) ---------- */

const BODY = "M224,48 C135,48 104,120 97,200 C90,222 79,240 76,274 C60,305 46,350 40,390 Q34,424 64,429 C150,438 300,438 384,429 Q414,424 408,390 C402,350 388,305 372,274 C369,240 358,222 351,200 C344,120 313,48 224,48Z";
/* Some characters have a round head with a jaw, sitting in front of their clothes. This is what is under the clothes. */
const TORSO = "M132,250 H316 L352,292 L376,296 C390,320 402,350 408,390 Q414,424 384,429 C300,438 150,438 64,429 Q34,424 40,390 C46,350 58,320 72,296 L96,292Z";
const LEAFY_HEAD = "M224,48 C135,48 104,120 97,200 C93,222 80,236 78,258 C78,302 150,326 222,326 C296,326 370,302 370,258 C368,236 355,222 351,200 C344,120 313,48 224,48Z";
const FOOT = "M106,420 C108,456 124,470 145,470 C166,470 180,456 182,420Z";

const feetArt = c => both(solid(FOOT, c.skin));
const bodyArt = c => solid(BODY, c.skin);

/* ---------- Layer: face ---------- */

/* A small, simple nose in a darker shade of the skin. Only the men have one, and the dogs have their own. */
const smallNose = (x, y, size, color) => move(pen("M-1,-10 C-10,0 -9,10 2,10 Q9,10 13,4", color, 6), x, y, 0, size);

const EYE_L = "M124,180 C124,206 140,221 163,221 C186,221 201,207 201,182 C180,172 145,172 124,180Z";
const EYE_R = "M233,182 C234,207 249,220 272,220 C297,219 314,206 312,172 C290,166 255,170 233,182Z";
const LIDS = "M123,177 C142,165 178,165 197,179 M232,177 C255,161 294,158 313,167";
const TEETH = `<path d="M191,256 L213,257 V267 Q212,273 204,272 C195,272 191,268 191,256Z M222,257 L245,254 C247,267 243,273 235,273 C226,273 223,268 222,257Z" fill="#fffdf6"/>`;
const DIMPLES = pen("M143,245 C142,239 146,236 150,238 M291,232 C297,229 302,232 303,238", INK, 5.5);

function eyeball(d, x, y, c, size = 1) {
  const id = "clip" + ++clipCount;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#fffdf6"/><g clip-path="url(#${id})">
    ${dot(x, y, 15.5 * size, c.eyes)}${dot(x + 2, y - 3, 9.5 * size, INK)}</g><path d="${d}" fill="none" stroke="${INK}" stroke-width="6"/>`;
}
const openEyes = c => eyeball(EYE_L, 184, 190, c) + eyeball(EYE_R, 295, 183, c) + pen(LIDS, INK, 14.5);
/* Eyelids that flash down over the open eyes now and then */
const blink = c => `<g class="blink"><path d="${EYE_L} ${EYE_R}" fill="${c.lids || c.skin}" stroke="${c.lids || c.skin}" stroke-width="7"/>${pen("M126,196 C145,212 182,212 199,197 M235,195 C254,211 293,208 311,190", INK, 6.5)}${pen(LIDS, INK, 14.5)}</g>`;
const smileEyes = pen("M128,204 C140,172 182,172 196,204 M238,202 C252,170 296,168 310,200", INK, 11);

const FACES = {
  /* the original smirk */
  smirk: c => openEyes(c) + blink(c) +
    `<path d="M150,238 C180,250 240,256 292,231 L297,236 C281,268 252,290 217,290 C186,289 172,262 156,251 L146,244Z" fill="${INK}"/>${TEETH}
     <path d="M203,280 C211,279 213,274 218,274 C223,274 226,279 234,279 C226,283 212,283 203,280Z" fill="#c94a30"/><path d="M250,265 L266,261 L248,273Z" fill="#8a3a22"/>${DIMPLES}`,

  happy: c => smileEyes +
    `<path d="M146,238 C180,250 246,250 296,232 C294,276 262,304 220,304 C178,304 150,280 146,238Z" fill="${INK}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
     <path d="M178,284 C190,268 206,274 220,276 C236,270 252,268 262,280 C250,296 236,299 220,299 C202,299 188,295 178,284Z" fill="#d2553c"/><g transform="translate(0,-5)">${TEETH}</g>${DIMPLES}`,


  sleepy: c => pen("M128,190 C140,212 182,212 196,190 M238,188 C252,210 296,208 310,186", INK, 11) + `<ellipse cx="219" cy="264" rx="15" ry="17" fill="${INK}"/>`,

  /* two mouths that swap back and forth */
  chewing: c => smileEyes +
    `<g class="munchA">${pen("M172,262 C188,274 204,252 220,262 C236,272 250,252 266,260", INK, 9)}${pen("M128,240 C120,254 124,268 134,274 M312,236 C320,250 316,264 306,270", INK, 5.5)}</g>
     <g class="munchB"><path d="M190,262 C200,250 238,250 250,262 C242,280 200,280 190,262Z" fill="${INK}" stroke="${INK}" stroke-width="6"/><path d="M205,259 h12 v8 q-6,5 -12,0Z M222,259 h12 v8 q-6,5 -12,0Z" fill="#fffdf6"/>${pen("M134,244 C128,254 130,264 138,268 M306,240 C312,250 310,260 302,264", INK, 5.5)}</g>`,
};

/* Three faces with the eyes closed, for a head with this kind of eyes and mouth.
   l, r = the middle and half the width of each eye.  mouth = the middle and half the width.  tilt = how much higher the right end of the smile is */
function closedFaces({ l, r, mouth: [mx, my, mw], tilt, brows, under = () => "", over = "", teeth, line = 11 }) {
  const arc = ([x, y, half], up) => `M${x - half},${y + up * half * .32} C${x - half * .7},${y - up * half * .62} ${x + half * .7},${y - up * half * .62} ${x + half},${y + up * half * .32}`;
  const closed = up => pen(arc(l, up) + " " + arc(r, up), INK, line) + over;
  const top = `M${mx - mw},${my} C${mx - mw * .4},${my + mw * .16} ${mx + mw * .4},${my + mw * .02 - tilt * .4} ${mx + mw},${my - tilt}`;
  return {
    happy: c => closed(1) + brows(5) + under(c) +
      solid(`${top} C${mx + mw * .96},${my + mw * .5} ${mx + mw * .5},${my + mw * .92} ${mx},${my + mw * .92} C${mx - mw * .56},${my + mw * .92} ${mx - mw * .92},${my + mw * .5} ${mx - mw},${my}Z`, INK, { edge: line, inside:
        `<ellipse cx="${mx + mw * .06}" cy="${my + mw * .86}" rx="${mw * .5}" ry="${mw * .36}" fill="#d2553c"/>` + pen(top, teeth, mw * .52) + pen(top, INK, 2) }) + dot(mx - mw, my, line / 2, INK) + dot(mx + mw, my - tilt, line / 2, INK),
    sleepy: c => closed(-1) + brows(-2) + under(c) + `<ellipse cx="${mx}" cy="${my + mw * .3}" rx="${mw * .22}" ry="${mw * .24}" fill="${INK}"/>`,
    chewing: c => closed(1) + brows(3) + under(c) +
      `<g class="munchA">${pen(`M${mx - mw * .6},${my + mw * .3} q${mw * .3},${mw * .24} ${mw * .6},0 t${mw * .6},${-mw * .06}`, INK, line)}</g>
       <g class="munchB">${solid(`M${mx - mw * .52},${my + mw * .3} C${mx - mw * .2},${my + mw * .06} ${mx + mw * .3},${my + mw * .06} ${mx + mw * .54},${my + mw * .22} C${mx + mw * .4},${my + mw * .72} ${mx - mw * .4},${my + mw * .74} ${mx - mw * .52},${my + mw * .3}Z`, INK, { edge: line * .8, inside: paint(`M${mx - mw},${my - mw * .2} H${mx + mw} V${my + mw * .34} H${mx - mw}Z`, teeth) })}</g>`,
  };
}

/* ---------- Layer: hair (this one is the shaggy mop) ---------- */

function shaggyHair(color) {
  const mop = "M76,246 C57,239 46,226 42,208 C27,204 22,192 24,178 C25,158 32,143 39,128 C41,108 62,84 88,72 C105,56 140,45 168,40 C188,25 232,24 261,40 C275,22 295,15 308,18 C312,28 300,38 295,48 C335,46 378,78 390,101 C412,130 423,160 422,185 C421,195 418,203 412,207 C411,228 402,246 378,257 L368,232 C352,232 346,222 349,210 C354,190 347,170 341,154 C330,156 323,150 317,144 C308,151 296,149 285,141 C272,131 265,118 261,108 C259,135 250,149 234,149 C228,149 223,147 219,143 C210,150 193,150 182,139 C168,125 167,108 172,88 C158,98 150,118 152,130 C153,137 156,141 159,146 C145,153 130,156 122,154 C115,152 111,149 109,147 C105,165 104,180 108,196 C110,212 100,220 90,218 L84,219 C80,230 78,238 76,246Z";
  /* tapered black gaps between the locks */
  const gaps = "M165,40 L176,36 L211,46 C185,45 150,48 132,53Z M96,70 L123,68 C110,73 95,78 80,88 L85,72Z M44,123 C55,116 68,111 75,110 C62,118 50,130 41,141 L38,128Z M83,129 C70,150 66,175 70,196 C73,210 80,218 88,222 L95,215 C78,212 71,190 73,170 C74,155 78,140 83,129Z M56,163 C46,178 47,205 56,230 L44,216 L40,202 C41,188 47,174 56,163Z M148,70 C122,84 105,105 103,130 C103,140 104,146 106,150 L116,152 C109,135 110,110 122,95 C130,85 139,78 148,70Z M187,67 C160,84 145,108 147,126 L153,132 C153,115 160,102 168,95 L168,118 L176,127 C171,100 178,82 187,67Z M216,67 C206,80 204,105 207,125 C210,137 214,142 219,147 L225,147 C212,135 210,115 212,95 C213,85 214,76 216,67Z M247,73 C254,95 256,115 253,132 C251,140 249,143 247,147 L259,138 L262,115 C270,130 278,140 288,146 L290,142 C270,128 262,108 256,92 C253,84 250,78 247,73Z M281,69 C300,80 315,100 314,125 C313,138 310,142 306,148 L317,147 L320,140 C322,115 312,95 300,83 C294,77 288,72 281,69Z M327,102 C338,118 342,135 338,152 L344,156 L347,150 C349,132 340,115 327,102Z M372,136 C384,160 386,185 376,207 C372,216 364,222 356,226 L368,234 C380,222 388,205 389,185 C389,165 382,150 372,136Z M398,165 C404,185 405,205 398,225 C395,235 390,243 380,255 C395,248 405,232 408,215 L413,202 C410,190 405,177 398,165Z M355,86 C365,92 375,97 384,100 L392,107 C375,104 362,96 355,86Z";
  const id = "clip" + ++clipCount;
  return solid(mop, color) + `<clipPath id="${id}"><path d="${mop}"/></clipPath><g clip-path="url(#${id})">
      ${pen("M140,103 C130,115 128,135 138,148 M196,95 C191,110 192,125 199,138 M225,88 C226,105 228,122 233,135 M274,83 C282,98 290,115 298,130 M345,82 C360,100 370,115 374,130 M388,218 C388,232 383,243 379,250", "#6e3f17", 4)}
    </g><path d="${gaps}" fill="${INK}"/>`;
}

/* ---------- Put the layers together ---------- */

/* Some costumes trim the wheelchair to match: { behind, front }. The chair itself never changes. (troupe.js) */
const CHAIR_TRIM = {};
/* A costume can bring its own shoes, for somebody without a shoe drawer */
const COSTUME_FEET = {};
/* What a costume has on its back, like a tail or a shell. It is drawn first, so everything else is in front of it. (troupe.js) */
const BEHIND_BODY = {};
/* And what goes in front of somebody's long hair, like puffed sleeves */
const FRONT_OF_HAIR = {};
const chairTrim = (outfit, side) => CHAIR_TRIM[outfit.shape] ? onRoller(CHAIR_TRIM[outfit.shape][side]) : "";

const findItem = (character, slot, name) => (WARDROBE[character][slot] || []).find(item => item.name === name);
const drawItem = (item, skin) => item ? SHAPES[item.shape](item, skin) : "";

/* Just the face (and any face paint), so it can change without redrawing the rest */
function faceLayer(character, look, face) {
  const outfit = findItem(character, "outfit", look.outfit) || PLAIN_OUTFIT[character], mask = FACE_PAINT[outfit.shape];
  const c = { ...CHARACTER_LAYERS[character] };
  if (mask) c.lids = outfit.shape === "skeleton" ? "#fffaf0" : "#8a7a96";
  const art = (mask ? mask(face) : "") + (c.faces || FACES)[face](c);
  return evenLines(c.fitFace ? c.fitFace(art) : art, buildOf(character).head);
}

/* ---------- Sizes: the head, the body, and the wheelchair each get their own ----------
   The feet are always on the same ground line. The chin is where the head and the body meet. */
const GROUND = 505, MIDDLE = 224;
const DRAWN_GROUND = 481, BARE_GROUND = 476;                // where the feet end in the drawings, with shoes on and without
function buildOf(who, look = {}) {
  const c = CHARACTER_LAYERS[who], { tall, wide, head } = SIZES[who], [top, chin, left, right] = c.drawn;
  const ground = c.ground || (c.feet || (c.bareFeet && !look.shoes) ? DRAWN_GROUND : look.shoes ? GROUND : BARE_GROUND), height = tall / 100 * STANDARD_TALL;
  const place = (x, y, across, up, toY) => art => `<g transform="translate(${(MIDDLE - x * across).toFixed(2)},${(toY - y * up).toFixed(2)}) scale(${across.toFixed(4)},${up.toFixed(4)})">${evenLines(art, Math.sqrt(across * up))}</g>`;
  if (!wide) {                                              // a dog: all of it, evenly
    const size = height / (ground - top), all = place(MIDDLE, ground, size, size, GROUND);
    return { head: size, stretch: [size, size], onHead: all, onBody: all };
  }
  const size = height * head / (chin - top), up = height * (1 - head) / (ground - chin), across = wide / 100 * STANDARD_WIDE / (right - left), x = (left + right) / 2;
  const neck = GROUND - height * (1 - head), headAt = place(x, chin, size, size, neck);
  return { head: size, neck, stretch: [across, up], onHead: art => `<g class="tip">${headAt(art)}</g>`, onBody: place(x, ground, across, up, GROUND), onChair: place(x, ground, (across + up) / 2, up, GROUND) };
}
/* Tilts just the head, with the hair, hat, and glasses, from the neck. The dogs tilt all over instead. */
function tipHead(el, who, degrees) {
  const { neck } = buildOf(who);
  for (const part of el.querySelectorAll(".tip")) if (part.closest(".underneath")) continue; else if (degrees) part.setAttribute("transform", `rotate(${degrees.toFixed(2)} ${MIDDLE} ${neck})`); else part.removeAttribute("transform");
}
/* Keeps every black outline the same thickness, however big the drawing under it gets */
const inkLine = new RegExp(`stroke="${INK}" stroke-width="([\\d.]+)"`, "g");
const evenLines = (art, size) => art.replace(inkLine, (_, width) => `stroke="${INK}" stroke-width="${+(width / size).toFixed(2)}"`);

const HEAD_LIFT = 14;
const BIG_COLLARS = new Set(["shearling", "swirlhoodie", "pinkgown", "petalgown"]);
const OVER_HAIR = new Set(["pinkgown", "petalgown"]);          // big puffed sleeves go in front of long hair

/* look = { outfit, hat, shoes, ... }, each the name of an item or null for none */
function blobArt(character, look, face = "smirk") {
  const c = CHARACTER_LAYERS[character], item = slot => findItem(character, slot, look[slot]);
  const outfit = item("outfit") || PLAIN_OUTFIT[character], hat = item("hat"), shoes = item("shoes");
  const tuck = hair => {
    if (!hat || !TUCKS_HAIR[hat.shape]) return hair;
    const id = "clip" + ++clipCount;
    return `<clipPath id="${id}"><path d="${TUCKS_HAIR[hat.shape]}"/></clipPath><g clip-path="url(#${id})">${hair}</g>`;
  };
  /* "shoulders" rounds off the top corners of the clothes, so they slope out from under a narrow jaw. Big collars and hoods stay whole. */
  const sloped = art => {
    if (!c.shoulders || BIG_COLLARS.has(outfit.shape)) return art;
    const id = "clip" + ++clipCount, { x, y, side, low, bend } = c.shoulders, line = (sign, from = "M") => `${from}${MIDDLE + sign * x},${y - 14} C${MIDDLE + sign * (x + 22)},${y} ${MIDDLE + sign * (side - bend)},${low - 24} ${MIDDLE + sign * side},${low}`;
    return `<clipPath id="${id}"><path d="${line(-1)} L-300,${low} V700 H750 V${low} H${MIDDLE + side} C${MIDDLE + side - bend},${low - 24} ${MIDDLE + x + 22},${y} ${MIDDLE + x},${y - 14}Z"/></clipPath><g clip-path="url(#${id})">${art}</g>` + pen(line(-1) + " " + line(1), INK, 11);
  };
  const hair = tuck(c.hair(c.hairColor, hat, item("hair")));
  const layer = (name, art) => `<g class="layer-${name}">${art}</g>`;
  const hairdo = item("hair"), tuckedBehind = hairdo && DRAWN_BEHIND.has(hairdo.shape);
  const build = buildOf(character, look), { onBody, onChair } = build;
  const back = (hat && BEHIND_HAIR[hat.shape] ? BEHIND_HAIR[hat.shape](hat) : "") + (tuckedBehind ? drawItem(hairdo) : "");
  /* "head" is a round head with a jaw. It sits a little higher than the body, with everything on it. */
  /* "headSize" makes a head wider or taller in the drawing itself, with everything on it. It grows from the chin. */
  const grown = art => c.headSize ? `<g transform="translate(${224 * (1 - c.headSize[0])},${290 * (1 - c.headSize[1])}) scale(${c.headSize})">${art}</g>` : art;
  const up = art => build.onHead(c.headSize ? grown(art) : c.head ? `<g transform="translate(0,${-(c.headLift ?? HEAD_LIFT)})">${art}</g>` : art);
  /* The face changes on its own later, so faceLayer has already evened out its lines. It goes in last. */
  const FACE = "<!--face-->", faceArt = layer("face", FACE), clothes = onBody(layer("outfit", sloped(drawItem(outfit, c.skin)))), hairArt = layer("hair", hair);
  /* "bangs" is hair in front of the face. Then c.hair is all behind the head: behind the clothes too, unless "hairOverClothes" is on */
  const bangs = c.bangs && layer("hair", tuck(c.bangs(c.hairColor, hat, item("hair")))), backHair = c.bangs ? up(hairArt) : "";
  const slippers = shoes && DRAWN_IN_FRONT.has(shoes.shape);
  const onBack = BEHIND_BODY[outfit.shape] ? onBody(layer("back", BEHIND_BODY[outfit.shape]())) : "";
  const art = onBack + onBody(layer("shoes", !shoes ? (COSTUME_FEET[outfit.shape] || c.feet || c.bareFeet || feetArt)(c) : slippers ? "" : drawItem(shoes, c.skin))) +
    `<g class="layer-body">${up(back)}${c.behind ? onChair(chairTrim(outfit, "behind") + c.behind()) : ""}${c.head ? onBody(sloped(solid(TORSO, c.skin))) : (c.bodyIsHead ? up : onBody)((c.body || bodyArt)(c))}</g>${c.rolls ? `<g class="underneath"></g>` : ""}` +
    (c.head ? (c.hairOverClothes && !OVER_HAIR.has(outfit.shape) ? clothes + backHair : backHair + clothes) + up(layer("head", c.head(outfit.shape === "skeleton" ? { ...c, skin: INK } : c)) + faceArt + (bangs || hairArt)) :
     c.hairBehindClothes ? up(hairArt + faceArt) + clothes : clothes + up(faceArt + hairArt)) + (FRONT_OF_HAIR[outfit.shape] ? onBody(layer("sleeves", FRONT_OF_HAIR[outfit.shape]())) : "") +
    up(layer("hairdo", tuckedBehind ? "" : drawItem(hairdo)) +
    layer("hat", drawItem(hat)) + layer("glasses", drawItem(item("glasses"))) + layer("mustache", drawItem(item("mustache")))) + (c.front ? onChair(layer("front", c.front() + chairTrim(outfit, "front"))) : "") + (slippers ? onBody(layer("shoes", drawItem(shoes))) : "");
  return `<g>${art.replace(FACE, () => faceLayer(character, look, face))}</g>`;
}

/* The whole blob. Everyone uses the same zoom, so their sizes match when they are together. */
function blobPicture(character, look, face, zoom = 1) {
  const w = 520 * zoom, h = 548 * zoom;
  return `<svg viewBox="${(MIDDLE - w / 2).toFixed(1)} ${(510 - h).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" aria-hidden="true">${blobArt(character, look, face)}</svg>`;
}
/* A very tall hat needs a bigger frame around the picture */
const frameFor = (character, look) => (SIZES[character].tall + CHARACTER_LAYERS[character].hatRoom(look)) / 104;
const tallHat = (character, look) => !!findItem(character, "hat", look.hat)?.fitted;
const snugPicture = (character, look) => blobPicture(character, look, "smirk", tallHat(character, look) ? Math.max(1, frameFor(character, look)) : 1);
/* On their own, the small ones come closer, so their clothes are easy to see. A hat needs a little more room. */
const closerPicture = (character, look) => blobPicture(character, look, "smirk", Math.min(tallHat(character, look) ? 2 : 1, frameFor(character, look)));
const dollZoom = character => tallHat(character, looks[character]) ? Math.max(1, frameFor(character, looks[character]) * 1.05) : Math.min(1, (SIZES[character].tall + 8) / 100);      // the same with or without an ordinary hat, so trying one on doesn't make the doll jump
const wearPicture = (character, item) => `<svg viewBox="${CLOSE_UP[item.shape]}" aria-hidden="true">${BEHIND_HAIR[item.shape] ? BEHIND_HAIR[item.shape](item) : ""}${drawItem(item, CHARACTER_LAYERS[character].skin)}</svg>`;
