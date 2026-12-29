/* ============================================================
   THE LOST TEMPLE'S SCENERY. Ten painted scenes that follow one
   expedition, from the jungle outside to the treasure at the bottom.

   PAINTED holds the scenes. A place in theme.js uses one with paint: "its name".
   Each scene is made from the kit just below: stone walls, carved faces,
   columns, torches, gears, vines, mist, gold, and the expedition's gear.
   They are lined up by hand: 0 is the ground, up is negative, a phone
   shows about 0 to 360 across, and what is in the way stands at 192.
   ============================================================ */

const PAINTED = {};
const TEMPLE = { sand: "#CFA96B", ochre: "#B58645", stone: "#9C8058", old: "#7C6446", dark: "#4E3B2A", choc: "#33251C", night: "#1F2C2B", teal: "#2B4745", jungle: "#33503A", deep: "#22382C", olive: "#6D7444", moss: "#7C8848",
                 gold: "#E3B341", bright: "#F6D77B", bronze: "#94703A", amber: "#F2A53C", paper: "#EEDCB0", red: "#A44A32", wood: "#80573A" };

/* ---------- The kit ---------- */

const rim = (color, dark = .32) => `stroke="${deeper(color, dark)}"`;
const cut = (d, color, more = "") => shape(d, color, rim(color) + " " + more);
const slab = (x, y, w, h, color, round = 2, more = "") => box(x, y, w, h, color, round, rim(color) + " " + more);
const wash = (d, color, see = 1, more = "") => shape(d, color, `${FLAT} opacity="${see}" ${more}`);
const set = (x, y, size, art, turn = 0) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${size})">${art}</g>`;
const scratch = (d, color, width = 3) => line(d, color, width);
const paler = (color, amount = .16) => "#" + [1, 3, 5].map(i => Math.round(parseInt(color.slice(i, i + 2), 16) + (255 - parseInt(color.slice(i, i + 2), 16)) * amount).toString(16).padStart(2, "0")).join("");

/* A wall of old blocks. Some are lighter, some darker, and a few are cracked */
function stones(x0, x1, y0, y1, color, w = 56, h = 32) {
  let seams = "", light = "", dark = "", cracks = "";
  for (let r = 0, y = y0; y < y1; r++, y += h) {
    const tall = Math.min(h, y1 - y);
    seams += `M${x0},${y} H${x1}`;
    for (let k = 0, x = x0 - (r % 2) * w / 2; x < x1; k++, x += w) {
      const a = Math.max(x, x0), b = Math.min(x + w, x1), odd = (r * 7 + k * 13 + r * k * 3) % 11;
      if (b <= a) continue;
      if (a > x0) seams += `M${a},${y} v${tall}`;
      if (odd === 2 || odd === 7) light += `M${a},${y} H${b} v${tall} H${a}Z`;
      if (odd === 4 || odd === 9) dark += `M${a},${y} H${b} v${tall} H${a}Z`;
      if (odd === 5 && tall === h) cracks += `M${a + w * .3},${y} l6,${h * .35} l-5,${h * .2} l8,${h * .3}`;
    }
  }
  return box(x0, y0, x1 - x0, y1 - y0, color, 0, FLAT) + wash(light, paler(color, .1)) + wash(dark, deeper(color, .1)) + scratch(seams, deeper(color, .2), 2.6) + scratch(cracks, deeper(color, .34), 2.4);
}

/* The temple's own writing. None of it is a real language */
const GLYPHS = ["M8,8 V-9 H-9 V7 H3 V-3 H-3", "M-5,0 a5,5 0 1 0 10,0 a5,5 0 1 0 -10,0 M0,-11 V-8 M0,8 V11 M-11,0 H-8 M8,0 H11", "M0,-11 L12,9 H-12Z M0,-1 L4,5 H-4Z", "M-11,0 Q0,-11 11,0 Q0,11 -11,0Z M-2,0 a2,2 0 1 0 4,0 a2,2 0 1 0 -4,0",
                "M-10,8 V2 H-4 V-4 H2 V-9 H10", "M-10,-3 l5,-5 l5,5 l5,-5 l5,5 M-10,6 l5,-5 l5,5 l5,-5 l5,5", "M0,-10 L9,0 L0,10 L-9,0Z M0,-4 L4,0 L0,4 L-4,0Z", "M-9,7 L-3,-8 L2,0 H10 L4,8Z"];
const glyph = (i, x, y, size, color, width = 3) => set(x, y, size, scratch(GLYPHS[i % GLYPHS.length], color, width));
function frieze(x0, x1, y, color, { size = 1, ink = deeper(color, .42), from = 0, gap = 34 } = {}) {
  let art = slab(x0, y, x1 - x0, 32 * size, color, 0);
  for (let i = from, x = x0 + gap * size * .6; x < x1 - 8; i++, x += gap * size) art += glyph(i, x, y + 16 * size, size * .92, ink);
  return art;
}
const carved = (d, color) => scratch(d, deeper(color, .4), 6) + `<g transform="translate(1.5,2)">${scratch(d, paler(color, .18), 1.8)}</g>`;

/* A huge stone face, 170 wide, with its chin at 0,0. door: the mouth is a way in. glow: the eyes are lit from inside */
function greatFace(color, { door = false, glow = null, moss = null } = {}) {
  const lid = deeper(color, .14), hollow = deeper(color, .62);
  const eye = s => `<g transform="translate(${s * 35},-112) scale(${s},1)">${cut("M-22,-9 H21 L22,8 Q0,17 -22,8Z", hollow)}${glow ? ellipse(0, 1, 13, 7, glow, FLAT) + ellipse(0, 1, 6, 4, "#fff0bd", FLAT) : ""}${cut("M-24,-17 Q0,-23 23,-17 L24,-3 Q0,-1 -25,-3Z", lid)}</g>`;
  return cut("M-94,-150 L-82,-232 L-46,-216 L-30,-248 L0,-226 L30,-248 L46,-216 L82,-232 L94,-150Z", color) + cut("M-14,-190 L0,-212 L14,-190 L0,-168Z", TEMPLE.gold) + carved("M-72,-160 L-64,-204 M-46,-160 L-40,-198 M72,-160 L64,-204 M46,-160 L40,-198 M-26,-160 V-190 M26,-160 V-190", color) +
    slab(-98, -162, 196, 18, paler(color, .08), 3) + [-1, 1].map(s => circle(s * 91, -92, 21, lid, rim(color)) + circle(s * 91, -92, 9, TEMPLE.bronze, rim(TEMPLE.bronze))).join("") +
    cut("M-78,-146 H78 L84,-46 L66,0 H-66 L-84,-46Z", color) + cut("M-66,-128 Q-40,-146 -13,-133 L0,-124 L13,-133 Q40,-146 66,-128 L58,-119 H13 L0,-112 L-13,-119 H-58Z", lid) + eye(-1) + eye(1) + cut("M-11,-118 L-22,-76 Q0,-66 22,-76 L11,-118Z", paler(color, .1)) +
    scratch("M-70,-92 L-52,-84 M70,-92 L52,-84 M-72,-76 L-54,-72 M72,-76 L54,-72", deeper(color, .34), 4) +
    (door ? cut("M-46,2 V-46 Q-46,-66 -26,-66 H26 Q46,-66 46,-46 V2Z", TEMPLE.choc) + wash("M-33,2 V-40 Q-33,-54 -20,-54 H20 Q33,-54 33,-40 V2Z", "#140e0b", .8) + downstairs(0, 1, 78, 5, color) + [-34, -20, -6, 8, 22].map(x => cut(`M${x},-65 h12 l-2,11 h-8Z`, paler(color, .22))).join("")
      : cut("M-46,-50 Q0,-30 46,-50 Q32,-22 0,-21 Q-32,-22 -46,-50Z", hollow) + scratch("M-52,-54 L-42,-48 M52,-54 L42,-48", deeper(color, .4), 4)) +
    scratch("M-60,-140 l8,18 l-7,10 M52,-28 l10,-14 l-4,-12 M20,-216 l-6,14 l9,10", deeper(color, .46), 3) + (moss ? growth([[-80, -146, 40], [30, -146, 52], [-98, -162, 26], [58, -162, 34]], moss) : "");
}

/* Moss that spills over a ledge: x, y, and how wide */
const growth = (spots, color = TEMPLE.moss) => spots.map(([x, y, w]) => cut(`M${x},${y - 5} Q${x + w / 2},${y - 13} ${x + w},${y - 5} q3,14 -${w * .12},13 q-${w * .1},-2 -${w * .13},-7 q-${w * .05},24 -${w * .17},22 q-${w * .1},-2 -${w * .1},-19 q-${w * .08},14 -${w * .18},11 q-${w * .08},-4 -${w * .1},-14 q-${w * .12},8 -${w * .2},-6Z`, color, 'stroke-width="2.5"')).join("");

/* A column standing on 0,0. "stump" breaks it off at the top */
function pillar(tall, color, { wide = 40, stump = false, band = TEMPLE.bronze } = {}) {
  const w = wide / 2, top = -tall;
  return (stump ? cut(`M${-w},-14 V${top + 16} l${w * .5},-14 l${w * .4},12 l${w * .5},-22 l${w * .6},16 V-14Z`, color) : slab(-w, top, wide, tall, color, 0)) + wash(`M${w * .45},-14 V${top + 24} H${w} V-14Z`, deeper(color, .2), .8) +
    scratch(`M${-w * .5},-20 V${top + 40} M0,-20 V${top + 40}`, deeper(color, .2), 3) + slab(-w - 3, -tall * .62, wide + 6, 26, band, 2) + glyph(Math.round(tall), 0, -tall * .62 + 13, .8, deeper(band, .5)) +
    slab(-w - 8, -16, wide + 16, 17, paler(color, .06), 2) + (stump ? "" : slab(-w - 7, top - 4, wide + 14, 16, paler(color, .1), 2) + slab(-w - 12, top - 16, wide + 24, 14, paler(color, .06), 2)) + scratch(`M${-w + 6},${-tall * .3} l9,12 l-5,9 l8,13`, deeper(color, .42), 2.6);
}

/* Fire, with a warm glow around it */
const glowAt = (x, y, size = 1, color = TEMPLE.amber) => `<g class="glimmer">${[[88, .1], [58, .13], [32, .2]].map(([r, see]) => circle(x, y, r * size, color, `${FLAT} opacity="${see}"`)).join("")}</g>`;
const flame = `<g class="flicker">${shape("M0,2 C-15,-2 -14,-19 -5,-26 C-6,-19 -1,-18 0,-23 C2,-31 -2,-36 1,-42 C9,-34 16,-20 13,-9 C11,-1 6,2 0,2Z", "#EE8A35", rim("#EE8A35"))}${shape("M0,1 C-7,-2 -6,-11 0,-18 C6,-11 7,-3 0,1Z", "#FBDD86", FLAT)}</g>`;
const torch = (x, y, size = 1) => glowAt(x, y - 20, size) + set(x, y, size, cut("M-5,4 L-2,36 H3 L6,4Z", TEMPLE.wood) + scratch("M0,38 V48 M-12,44 H12", "#4a3622", 6) + cut("M-13,-7 H13 L9,9 H-9Z", TEMPLE.bronze) + `<g transform="translate(0,-6)">${flame}</g>`);
const firebowl = (x, y, size = 1) => glowAt(x, y - 24, size * 1.2) + set(x, y, size, `<g transform="translate(-9,-12) scale(.9)">${flame}</g><g transform="translate(9,-12) scale(.9)">${flame}</g><g transform="translate(0,-13) scale(1.2)">${flame}</g>` + cut("M-27,-14 H27 Q24,6 8,8 L12,18 H-12 L-8,8 Q-24,6 -27,-14Z", TEMPLE.bronze) + scratch("M-20,-6 H20", TEMPLE.gold, 3));

/* A bronze wheel from the old machines */
function cogwheel(r, teeth, color) {
  let d = "";
  for (let i = 0; i < teeth * 4; i++) { const a = (i + .5) / (teeth * 4) * Math.PI * 2, q = i % 4 < 2 ? r : r * .82; d += `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)},${(Math.sin(a) * q).toFixed(1)}`; }
  return cut(d + "Z", color) + circle(0, 0, r * .62, deeper(color, .3), rim(color)) + [0, 60, 120].map(a => `<g transform="rotate(${a})">${slab(-r * .09, -r * .66, r * .18, r * 1.32, color)}</g>`).join("") + circle(0, 0, r * .24, paler(color, .14), rim(color)) + circle(0, 0, r * .08, deeper(color, .5), FLAT);
}
const cog = (x, y, r, teeth, color, way = 1) => `<g transform="translate(${x},${y})"><g class="cog" data-way="${way * 60 / r}">${cogwheel(r, teeth, color)}</g></g>`;
const chain = (x, y0, y1) => `<path d="M${x},${y0} V${y1}" fill="none" stroke="${deeper(TEMPLE.bronze, .45)}" stroke-width="9" stroke-dasharray="10 5" stroke-linecap="round"/><path d="M${x},${y0} V${y1}" fill="none" stroke="${TEMPLE.bronze}" stroke-width="4" stroke-dasharray="10 5" stroke-linecap="round"/>`;

/* Plants */
const bigLeaf = (x, y, turn, size, color) => set(x, y, size, cut("M0,0 C22,-34 84,-40 128,-6 C92,30 30,30 0,0Z", color) + scratch("M6,-1 Q62,-8 116,-5 M34,-4 L48,-22 M58,-6 L74,-24 M40,-3 L56,16 M66,-6 L82,14", deeper(color, .24), 3), turn);
const spray = (x, y, size, color, turns) => turns.map((turn, i) => bigLeaf(x, y, turn, size * (i % 2 ? .86 : 1), i % 2 ? deeper(color, .1) : color)).join("");
const fern = (x, y, size, color) => set(x, y, size, [-74, -46, -18, 14, 42, 70].map((a, i) => { let d = "M0,0 Q4,-34 0,-66"; for (let k = 1; k < 6; k++) d += `M${1.5},${-k * 11} l-13,-9 M${1.5},${-k * 11} l13,-9`; return `<g transform="rotate(${a})">${scratch(d, i % 2 ? color : deeper(color, .15), 6.5)}</g>`; }).join(""));
function creeper(x, y, long, color, sway = 8) {
  let d = `M${x},${y}`, leaves = "";
  for (let k = 0; k < long; k += 24) { const side = (k / 24) % 2 ? -1 : 1; d += ` q${side * sway},12 0,24`; leaves += `M${x},${y + k + 12} q${side * 8},-9 ${side * 19},-3 q${-side * 4},11 ${-side * 19},3Z`; }
  return scratch(d, deeper(color, .3), 4.5) + cut(leaves, color, 'stroke-width="2.2"');
}
const root = (d, color, width) => scratch(d, deeper(color, .36), width + 6) + scratch(d, color, width);
const cobweb = (x, y, size, flip = 1) => `<g transform="translate(${x},${y}) scale(${size * flip},${size})" opacity=".55">${scratch("M0,0 L74,4 M0,0 L62,30 M0,0 L38,54 M0,0 L6,70 M26,2 Q26,12 22,11 Q20,20 14,20 Q10,26 2,25 M50,3 Q50,22 42,20 Q38,36 26,37 Q18,48 4,47", "#D9CBA8", 2)}</g>`;

/* Light, dust, and mist */
const sunbeam = (x, y, wide, long, lean, see = .17, color = "#FFE9A8") => wash(`M${x},${y} h${wide} l${lean + wide * .9},${long} h${-wide * 1.9}Z`, color, see);
const motes = (n, y0, y1, color = "#FBE3A0", from = -40, to = 560) => [...Array(n)].map((_, i) => `<circle class="mote" cx="${from + (i * 137) % (to - from)}" cy="${y0 + (i * 71) % (y1 - y0)}" r="${1.6 + i % 3 * .8}" fill="${color}" ${FLAT} style="animation-delay:-${(i * 1.3 % 7).toFixed(1)}s"/>`).join("");
const mist = (y, see, color = "#E9E3C4", tall = 26) => `<g class="mist" style="animation-delay:-${Math.abs(y) % 9}s">${[-220, -40, 130, 330, 520, 700].map((x, i) => [1, .8, .58].map(k => ellipse(x, y + (i % 3) * 9, 165 * k, (tall + i % 2 * 8) * k, color, `${FLAT} opacity="${(see * .42).toFixed(2)}"`)).join("")).join("")}</g>`;

/* A floor of worn slabs that get bigger as they come closer */
function paving(color, seam = .24) {
  const rows = [0, 14, 34, 62, 102, 156, 230, 330, 470, 660], at = (k, y) => 180 + k * 54 * (y + 130) / 130;
  let joints = "", light = "", dark = "", cracks = "";
  for (let r = 0; r < rows.length - 1; r++) {
    joints += `M-1500,${rows[r]} H1900`;
    for (let k = -14; k < 15; k++) {
      const s = k + (r % 2) * .5, x = at(s, rows[r]), x2 = at(s, rows[r + 1]), odd = (r * 5 + (k + 20) * 7 + r * k) % 9;
      if (x2 < -500 || x > 1000) continue;
      joints += `M${x.toFixed(0)},${rows[r]} L${x2.toFixed(0)},${rows[r + 1]}`;
      const tile = `M${x.toFixed(0)},${rows[r]} L${at(s + 1, rows[r]).toFixed(0)},${rows[r]} L${at(s + 1, rows[r + 1]).toFixed(0)},${rows[r + 1]} L${x2.toFixed(0)},${rows[r + 1]}Z`;
      if (odd === 1 || odd === 6) light += tile;
      if (odd === 3) dark += tile;
      if (odd === 4 && r > 1) cracks += `M${(x + 14).toFixed(0)},${rows[r] + 2} l10,${(rows[r + 1] - rows[r]) * .4} l-6,${(rows[r + 1] - rows[r]) * .2} l12,${(rows[r + 1] - rows[r]) * .3}`;
    }
  }
  return box(-1500, 0, 3400, 2000, color, 0, FLAT) + wash(light, paler(color, .08)) + wash(dark, deeper(color, .1)) + scratch(joints, deeper(color, seam), 3) + scratch(cracks, deeper(color, seam + .12), 2.6);
}
/* The floor gets darker toward us */
const dusk = (from, see = .1, color = "#1B1410") => [0, 22, 46, 72, 100, 130, 164].map(d => wash(`M-1500,${from + d} H1900 V2000 H-1500Z`, color, see)).join("");
/* Steps going down into the dark */
const downstairs = (x, y, wide, count, color) => rows(count, 1, i => box(x - wide / 2 + i * 3, y - (count - i) * 7, wide - i * 6, 7, deeper(color, .22 + .11 * (count - 1 - i)), 0, `stroke="#140e0b" stroke-width="2"`));
const rows = (count, step, draw, from = 0) => [...Array(count)].map((_, i) => draw(from + i * step, i)).join("");

/* What the expedition carried, and what the temple left lying around. Each stands on 0,0 */
const KIT = {
  crate: cut("M-30,0 V-44 H30 V0Z", "#A97B4A") + slab(-34, -50, 68, 10, "#B98A56") + slab(-34, -8, 68, 9, "#B98A56") + scratch("M-27,-10 L27,-40", deeper("#A97B4A", .3), 8) + scratch("M-27,-10 L27,-40", "#B98A56", 4) + circle(0, -25, 9, TEMPLE.paper, rim("#A97B4A")) + scratch("M0,-31 L3,-25 L0,-19 L-3,-25Z", TEMPLE.red, 2.5),
  lantern: glowAt(0, -22, .5) + scratch("M-9,-38 Q0,-58 9,-38", "#4a3622", 4) + slab(-13, -42, 26, 8, TEMPLE.bronze) + slab(-11, -34, 22, 26, "#FBE3A0") + `<g transform="translate(0,-10) scale(.42)">${flame}</g>` + scratch("M-11,-34 V-8 M11,-34 V-8", "#4a3622", 3.5) + slab(-15, -9, 30, 9, TEMPLE.bronze),
  map: cut("M-46,0 L-34,-34 Q-6,-24 14,-36 Q28,-42 44,-34 L52,-2 Q30,-12 10,-2 Q-16,10 -46,0Z", TEMPLE.paper) + scratch("M-34,-8 Q-20,-26 -4,-16 Q10,-8 22,-22", TEMPLE.red, 3).replace("<path ", '<path stroke-dasharray="5 6" ') + scratch("M26,-30 l9,9 M35,-30 l-9,9", TEMPLE.red, 4) + scratch("M-30,-22 l5,-7 l5,7 M-6,-2 h12", "#A98B55", 2.5) + cut("M44,-34 q10,-3 12,5 q1,18 4,27 q-3,7 -9,1Z", deeper(TEMPLE.paper, .1)),
  compass: circle(0, -16, 19, TEMPLE.gold, rim(TEMPLE.gold)) + circle(0, -16, 13, TEMPLE.paper, rim(TEMPLE.gold)) + slab(-4, -42, 8, 8, TEMPLE.gold) + cut("M0,-27 L4,-16 H-4Z", TEMPLE.red, 'stroke-width="1.5"') + cut("M0,-5 L4,-16 H-4Z", TEMPLE.dark, 'stroke-width="1.5"'),
  pot: cut("M-13,-52 H13 L10,-44 C30,-36 28,-6 12,0 H-12 C-28,-6 -30,-36 -10,-44Z", TEMPLE.red) + scratch("M-21,-28 l6,-6 l7,6 l7,-6 l7,6 l7,-6 l7,6", TEMPLE.paper, 3) + scratch("M-20,-16 H20", deeper(TEMPLE.red, .3), 3),
  shards: cut("M-32,0 C-40,-18 -28,-32 -16,-34 L-10,-22 L-2,-30 L2,-12 L-6,0Z", TEMPLE.ochre) + cut("M10,0 L16,-14 L30,-9 L34,0Z", TEMPLE.ochre) + cut("M-52,2 l7,-10 l9,10Z", TEMPLE.ochre) + scratch("M-28,-16 L-8,-14", TEMPLE.paper, 3),
  barrel: cut("M-19,0 Q-28,-24 -19,-48 H19 Q28,-24 19,0Z", TEMPLE.wood) + scratch("M-7,-46 V-2 M7,-46 V-2", deeper(TEMPLE.wood, .25), 3) + scratch("M-23,-36 H23 M-23,-12 H23", "#4a3622", 6),
  pick: root("M-22,0 L16,-52", "#A97B4A", 6) + cut("M-10,-62 Q14,-66 38,-32 Q14,-50 -6,-52Z", "#8E9490"),
  fallen: cut("M-54,0 V-32 Q-54,-38 -48,-38 H40 V0Z", TEMPLE.stone) + scratch("M-50,-26 H38 M-50,-14 H38", deeper(TEMPLE.stone, .22), 3) + `<ellipse cx="42" cy="-19" rx="11" ry="20" fill="${paler(TEMPLE.stone)}" ${rim(TEMPLE.stone)}/>` + growth([[-46, -34, 40]]),
  head: cut("M-26,0 L-30,-34 Q-28,-58 0,-60 Q28,-58 30,-34 L26,0Z", TEMPLE.stone) + scratch("M-17,-36 H-6 M6,-36 H17 M-3,-34 L-6,-20 H6 M-11,-11 H11", deeper(TEMPLE.stone, .5), 5) + growth([[-24, -56, 48]]),
  coins: cut("M-46,0 Q-34,-22 -8,-26 Q18,-32 30,-14 Q46,-12 50,0Z", TEMPLE.gold) + [[-26, -8], [-8, -18], [12, -8], [26, -10], [-12, -6], [6, -22]].map(([x, y]) => ellipse(x, y, 8, 5, TEMPLE.bright, rim(TEMPLE.gold, .3) + ' stroke-width="2"')).join(""),
  goblet: cut("M-13,-44 H13 Q13,-22 3,-18 V-8 L12,0 H-12 L-3,-8 V-18 Q-13,-22 -13,-44Z", TEMPLE.gold) + ellipse(0, -44, 13, 4, TEMPLE.bright, rim(TEMPLE.gold)) + circle(0, -32, 4, TEMPLE.red, rim(TEMPLE.red)),
  chest: cut("M-40,0 V-32 H40 V0Z", TEMPLE.wood) + cut("M-44,-30 Q-44,-62 0,-64 Q44,-62 44,-30Z", deeper(TEMPLE.wood, .2)) + cut("M-38,-30 Q-22,-46 0,-42 Q24,-48 38,-30Z", TEMPLE.gold) + slab(-44, -33, 88, 8, TEMPLE.gold) + slab(-30, -26, 9, 26, TEMPLE.gold) + slab(21, -26, 9, 26, TEMPLE.gold) + slab(-8, -28, 16, 16, TEMPLE.bright),
};
const lying = list => list.map(([name, x, y, size = 1, turn = 0]) => set(x, y, size, KIT[name], turn)).join("");

/* Someone important, carved long ago, sitting very straight. 80 wide, on 0,0 */
const seated = (color, moss) => slab(-44, -26, 88, 27, deeper(color, .08)) + glyph(1, -24, -13, .7, deeper(color, .42)) + glyph(6, 0, -13, .7, deeper(color, .42)) + glyph(3, 24, -13, .7, deeper(color, .42)) + cut("M-34,-26 V-70 Q-30,-104 0,-106 Q30,-104 34,-70 V-26Z", color) + cut("M-30,-26 V-56 H-8 V-26Z M8,-26 V-56 H30 V-26Z", paler(color, .08)) + cut("M-24,-104 L-28,-146 H28 L24,-104Z", color) +
  cut("M-34,-144 L-28,-172 L-12,-162 L0,-182 L12,-162 L28,-172 L34,-144Z", paler(color, .08)) + circle(0, -154, 5, TEMPLE.gold, rim(TEMPLE.gold)) + scratch("M-17,-130 H-6 M6,-130 H17 M-2,-128 L-5,-117 H5 M-9,-110 H9", deeper(color, .5), 4) + cut("M-14,-96 H14 L8,-80 H-8Z", TEMPLE.bronze) + (moss ? growth([[-36, -142, 34], [-34, -70, 26], [6, -56, 26]]) : "");

/* ============================================================
   PUZZLE 1: THE TEMPLE ENTRANCE
   ============================================================ */
PAINTED.templegate = () => {
  const haze = "#D8B878", hill = "#A9A268", T = TEMPLE;
  const tier = (x0, x1, y0, y1, c, i) => stones(x0, x1, y0, y1, c, 48, 27) + frieze(x0, x1, y0, deeper(c, .06), { size: .72, from: i }) + slab(x0 - 8, y0 - 9, x1 - x0 + 16, 11, paler(c, .12)) + scratch(`M${x0},${y0} V${y1} M${x1},${y0} V${y1}`, deeper(c, .34), 4);
  return box(-1500, -2000, 3400, 2100, "#EBD49B", 0, FLAT) + circle(196, -352, 96, "#F7E7B6", FLAT) + circle(196, -352, 62, "#FCF3D2", FLAT) +
    rows(14, 90, (x, i) => ellipse(x, -70 - (i % 3) * 26, 78, 110, haze, FLAT), -400) + rows(16, 74, (x, i) => ellipse(x, -30 - (i % 4) * 22, 62, 86, hill, rim(hill, .14)), -400) +
    /* the pyramid, step by step */
    slab(146, -398, 92, 30, deeper(T.sand, .04)) + cut("M138,-398 L156,-424 L172,-410 L192,-438 L212,-410 L228,-424 L246,-398Z", T.sand) + tier(110, 274, -368, -304, T.sand, 2) + tier(66, 318, -304, -232, T.sand, 5) + tier(18, 366, -232, -140, T.sand, 1) + tier(-34, 418, -140, 0, T.sand, 4) +
    rows(6, 11, (y, i) => slab(168 - i * 1.5, y, 48 + i * 3, 12, i % 2 ? paler(T.sand, .14) : T.sand), -304) + growth([[112, -304, 44], [230, -304, 50], [30, -232, 60], [290, -232, 62], [-20, -140, 54], [350, -140, 52], [252, -368, 26]]) +
    sunbeam(300, -520, 40, 560, -170, .2) + sunbeam(360, -520, 26, 560, -190, .16) + sunbeam(220, -520, 22, 540, -130, .14) +
    /* the way in is through its mouth */
    set(192, 0, 1.02, greatFace(paler(T.stone, .16), { door: true, moss: T.moss })) +
    set(28, 0, .84, seated(T.stone, true)) + set(356, 0, .84, seated(T.stone, true)) + set(92, 0, 1, pillar(128, paler(T.stone, .06), { wide: 26, stump: true })) + set(296, 0, 1, pillar(150, paler(T.stone, .06), { wide: 26 })) + growth([[282, -166, 34]]) +
    set(452, 0, 1, pillar(170, T.stone, { wide: 40, stump: true })) + set(520, 0, .84, seated(T.stone, true)) +
    /* the jungle has been growing over it for a thousand years */
    root("M430,-300 C380,-250 392,-190 352,-150 C330,-120 344,-60 322,2 M392,-200 C360,-190 340,-206 322,-180", "#8A6A48", 11) + root("M-50,-250 C-10,-220 -20,-150 8,-118 C24,-96 10,-40 22,2", "#8A6A48", 12) +
    cut("M-1500,-900 H-28 C-46,-560 -40,-300 -26,-140 Q-18,-50 14,2 H-1500Z", "#4A3A2A") + cut("M1900,-900 H414 C436,-560 424,-300 410,-140 Q404,-50 372,2 H1900Z", "#4A3A2A").replace("M1900", "M560").replace("H1900Z", "H424 C446,-60 460,-160 462,-300 C464,-560 470,-700 560,-900Z") +
    [[36, -470, 214], [70, -470, 168], [322, -470, 226], [292, -470, 150], [8, -300, 150], [352, -330, 200], [404, -300, 210]].map(([x, y, long], i) => creeper(x, y, long, i % 2 ? T.jungle : T.olive)).join("") +
    spray(-20, -430, 1.15, T.jungle, [58, 30, 4, 82]) + spray(390, -440, 1.15, T.jungle, [122, 150, 176, 98]) + spray(-30, -250, .8, T.deep, [-24, 14, 46]) + spray(400, -250, .8, T.deep, [204, 166, 134]) + spray(560, -220, 1, T.deep, [204, 166, 134]) +
    /* the old road up to it */
    paving("#B2925C") + rows(3, 12, (y, i) => slab(118 - i * 12, y, 148 + i * 24, 13, i % 2 ? T.stone : paler(T.stone, .1)), 0) +
    cut("M-1500,8 H-6 C40,40 -8,80 30,128 C60,190 -20,260 10,420 V2000 H-1500Z M1900,8 H376 C330,44 372,86 336,134 C306,196 384,262 356,420 V2000 H1900Z", "#4F6240") + fern(8, 44, .8, T.jungle) + fern(352, 40, .8, T.jungle) + fern(-10, 128, 1.1, T.deep) + fern(372, 190, 1.2, T.deep) + fern(440, 40, .9, T.jungle) +
    lying([["crate", 62, 116, .95], ["lantern", 26, 136, .95], ["map", 118, 150, .9, -4], ["compass", 176, 138, .8, 8], ["fallen", 300, 112, .95], ["head", 338, 170, .9, 6]]) + motes(12, -300, 60);
};

/* ============================================================
   PUZZLE 2: INTO THE JUNGLE. A bridge over nothing at all, and the old mine
   ============================================================ */
PAINTED.ravine = () => {
  const T = TEMPLE, far = "#B7AE7C", mid = "#8E8F62", rock = "#8B6A45", cave = "#5E4A36";
  const cliff = side => `<g transform="translate(${side < 0 ? 0 : 372},0) scale(${side < 0 ? 1 : -1},1)">${cut("M-900,2 H34 L44,34 L30,70 L46,120 L26,180 L40,250 L18,330 L30,460 L0,700 H-900Z", rock)}${wash("M34,2 L44,34 L30,70 L46,120 L26,180 L40,250 L18,330 L30,460 L0,700 H-30 L4,440 L-6,330 L14,250 L2,180 L20,120 L6,70 L18,34 L10,2Z", deeper(rock, .24), .9)}${scratch("M-300,44 H22 M-300,96 L14,90 M-300,160 L10,152 M-300,232 L12,224", deeper(rock, .24), 4)}${slab(-900, -8, 936, 14, paler(rock, .1), 3)}${growth([[-60, 2, 60], [-6, 2, 44]])}${root("M-20,4 C10,40 -6,70 14,110 M10,4 C40,30 26,60 36,86", "#A37D54", 6)}</g>`;
  const bridgeY = x => 0;
  return box(-1500, -2000, 3400, 4100, "#EAD09A", 0, FLAT) + circle(250, -330, 78, "#F9EBBE", FLAT) + sunbeam(250, -520, 60, 800, -260, .2) + sunbeam(330, -520, 30, 800, -260, .14) +
    /* another temple, across the valley */
    cut("M-1500,-40 L-60,-96 L40,-150 L96,-132 L128,-190 L262,-190 L296,-126 L360,-160 L470,-90 L1900,-50 V400 H-1500Z", far) + set(196, -186, .62, stones(-84, 84, -66, 6, "#C3AD74", 34, 20) + stones(-58, 58, -118, -66, "#C3AD74", 34, 20) + cut("M-40,-118 L-26,-150 L0,-168 L26,-150 L40,-118Z", "#C3AD74") + cut("M-17,6 V-34 Q0,-54 17,-34 V6Z", "#7D6B48") + scratch("M-84,-66 H84 M-58,-118 H58", "#94814F", 5)) +
    wash("M212,-172 C222,-120 210,-60 220,40 H244 C236,-60 240,-120 228,-174Z", "#F3EBCB", .85) +
    cut("M-1500,60 L-80,0 L20,-84 L74,-60 L110,10 L150,60 L150,420 H-1500Z M1900,60 L460,-10 L352,-96 L300,-40 L282,30 L236,70 V420 H1900Z", mid) + growth([[14, -82, 58], [318, -90, 50]], "#6F7A4A") + mist(-26, .38) +
    /* down, and down, and down */
    wash("M-1500,40 H1900 V2000 H-1500Z", "#55685A", .62) + cut("M-1500,130 L40,96 L120,150 L160,230 L170,420 H-1500Z M1900,120 L330,90 L262,160 L228,240 L222,420 H1900Z", "#4C5E50") + set(92, 176, .56, greatFace("#5D7060", { moss: "#5F7350" })) + set(300, 196, .56, greatFace("#5D7060", { moss: "#5F7350" })) + wash("M-1500,190 H1900 V2000 H-1500Z", "#2B4745", .6) + wash("M164,420 C176,330 186,280 196,236 C206,290 214,340 228,420Z", "#8FB0A4", .7) + mist(70, .3) + mist(150, .26, "#C9D2B8", 30) + mist(236, .3, "#9FB5A5", 34) +
    cliff(-1) + cliff(1) +
    /* an arch at each end, and what is left of the ropes */
    set(-2, -8, .9, pillar(190, T.stone, { wide: 38 })) + set(372, -8, .9, pillar(150, T.stone, { wide: 38, stump: true })) + set(-66, -8, .9, pillar(190, T.stone, { wide: 38 })) + slab(-104, -204, 136, 26, paler(T.stone, .08)) + frieze(-96, 24, -202, T.stone, { size: .66 }) + growth([[-90, -204, 60], [-6, -204, 34]]) + set(470, -8, .9, seated(T.stone, true)) +
    [[34, 338]].map(([a, b]) => root(`M${a},-64 Q${(a + b) / 2},-30 ${b},-64`, "#B08B58", 4) + root(`M${a},-36 Q${(a + b) / 2},-8 ${b},-36`, "#B08B58", 3) + rows(8, 38, x => scratch(`M${x},${-60 + 32 * (1 - ((x - 186) / 152) ** 2) * .55} V6`, "#8A6A42", 3), 50) + root(`M${a},14 Q${(a + b) / 2},20 ${b},14`, "#8A6A42", 4)).join("") +
    rows(8, 16, (x, i) => cut(`M${x},${-1 + i % 2} h13 l1,13 h-14Z`, i % 3 ? "#A97B4A" : "#96693D"), 34) + rows(7, 16, (x, i) => cut(`M${x},${-1 + i % 2} h13 l1,13 h-14Z`, i % 3 ? "#A97B4A" : "#96693D"), 230) +
    [[32, 1], [340, 1]].map(([x]) => root(`M${x},8 V-74`, T.wood, 9) + scratch(`M${x - 7},-60 h14 M${x - 7},-54 h14`, "#D2B07A", 4)).join("") +
    creeper(300, -470, 170, T.olive) + creeper(338, -470, 260, T.jungle) + creeper(52, -470, 190, T.jungle) + creeper(20, -200, 120, T.olive) + spray(-30, -440, 1.15, T.jungle, [64, 30, 6]) + spray(400, -440, 1.15, T.jungle, [118, 148, 176]) + spray(400, -210, .7, T.deep, [200, 170]) + lying([["crate", -40, -8, .8], ["lantern", 10, -8, .7]]) + motes(10, -260, 200);
};

/* Timber holding up the roof */
const timbers = (x0, x1, top, wide, color) => { const w = wide; return slab(x0, top, w, -top, color, 1) + slab(x1 - w, top, w, -top, color, 1) + slab(x0 - w * .6, top - w, x1 - x0 + w * 1.2, w, paler(color, .06), 2) + scratch(`M${x0 + w},${top + w * 1.6} L${x0 + w * 2.6},${top} M${x1 - w},${top + w * 1.6} L${x1 - w * 2.6},${top}`, deeper(color, .1), w * .55) + scratch(`M${x0 + w * .35},${top + 14} V-14 M${x1 - w * .6},${top + 14} V-14`, deeper(color, .22), 2.5); };
PAINTED.oldmine = () => {
  const T = TEMPLE, rock = "#76573A", wood = "#9A6D42";
  const crag = (d, c) => cut(d, c), ore = [[24, -236], [330, -214], [96, -300], [282, -330], [-30, -120], [404, -160]];
  return box(-1500, -2000, 3400, 2100, rock, 0, FLAT) + crag("M-1500,-900 H1900 V-420 L300,-396 L240,-352 L196,-388 L140,-350 L70,-398 L-1500,-430Z", "#4A3728") + scratch("M-60,-330 L10,-300 L-6,-250 M380,-360 L330,-310 L352,-262 M150,-330 l-20,30 l14,26 M250,-300 l24,20 l-8,28 M-120,-160 l30,30 l-14,40 M450,-250 l-30,40 l20,30", deeper(rock, .24), 5) +
    /* they were digging right beside something much older */
    set(192, -186, .78, greatFace(paler(rock, .16), { glow: T.amber })) + stones(-10, 62, -300, -206, paler(rock, .1), 40, 24) + stones(322, 400, -290, -206, paler(rock, .1), 40, 24) + frieze(-10, 62, -300, paler(rock, .06), { size: .7 }) + frieze(322, 400, -290, paler(rock, .06), { size: .7, from: 4 }) +
    ore.map(([x, y], i) => cut(`M${x},${y} l12,-10 l14,6 l4,14 l-14,10 l-14,-6Z`, T.gold) + cut(`M${x + 24},${y + 18} l8,-6 l8,6 l-6,9Z`, T.gold) + (i % 2 ? "" : `<g class="mote" style="animation-delay:-${i}s">${star(x + 8, y - 6, 7, "#FFF3C4", FLAT)}</g>`)).join("") +
    /* the tunnel, one frame inside another */
    cut("M34,2 V-150 H350 V2Z", "#4C3728") + timbers(34, 350, -150, 20, wood) + cut("M82,2 V-124 H302 V2Z", "#35271E") + timbers(82, 302, -124, 13, deeper(wood, .18)) + cut("M124,2 V-104 H260 V2Z", "#231A15") + timbers(124, 260, -104, 9, deeper(wood, .36)) + glowAt(192, -60, .9) + cut("M184,-30 L172,2 H212 L200,-30Z", "#4a3728") + scratch("M186,-30 L170,2 M198,-30 L214,2", "#8E8272", 4) +
    [[96, -134], [288, -134]].map(([x, y]) => scratch(`M${x},${y - 20} V${y}`, "#4a3622", 3) + set(x, y + 48, .9, KIT.lantern)).join("") + timbers(-90, 34, -196, 22, wood) + timbers(350, 500, -196, 22, wood) + rows(5, 34, (x, i) => cut(`M${x},-236 h30 v${20 + i % 2 * 5} h-30Z`, i % 2 ? wood : deeper(wood, .1)), 6).replace(/-236/g, "-172") .replace(/h30 v/g, "h30 v") +
    root("M-40,-470 C20,-400 -10,-330 40,-280 M330,-470 C300,-420 350,-370 322,-300 M120,-470 C130,-420 100,-390 116,-350", "#8A6A48", 8) + cobweb(56, -148, .7) + cobweb(328, -148, .7, -1) + sunbeam(60, -520, 34, 540, 60, .16) + sunbeam(110, -520, 18, 540, 60, .12) +
    /* the track, and one that turns off toward us */
    paving("#7A5E40") + wash("M-1500,0 H1900 V20 H-1500Z", "#5D4630", .9) + rows(34, 26, x => slab(x, 1, 13, 17, deeper(wood, .14), 1), -300) + scratch("M-400,4 H800 M-400,15 H800", "#3F3A35", 7) + scratch("M-400,3 H800 M-400,14 H800", "#A39A88", 3) +
    [[206, 40, 32], [202, 62, 42], [194, 90, 54], [180, 126, 70], [160, 172, 92], [132, 232, 122], [96, 310, 160]].map(([x, y, w], i) => `<g transform="rotate(${8 + i * 2} ${x} ${y})">${slab(x - w / 2, y, w, 8 + i * 2.4, deeper(wood, .14), 2)}</g>`).join("") + [[-1, 7], [0, 3]].map(([k, w]) => scratch("M196,20 C200,90 150,180 40,360 M222,20 C232,100 210,220 150,380", k ? "#3F3A35" : "#A39A88", w + 2)).join("") +
    lying([["barrel", 34, 62, .95], ["barrel", 70, 78, .95], ["pick", 88, 82, 1, 14], ["crate", 326, 72, 1], ["crate", 312, 128, 1.1], ["map", 306, 166, .85, 6], ["lantern", 262, 104, .95], ["compass", 60, 132, .8, -8]]) + motes(12, -300, 40);
};

/* ============================================================
   PUZZLE 3: THE QUICKSAND SWAMP
   ============================================================ */
const drowned = (x, y, wide, color) => ellipse(x, y, wide, 7, "#C9CDA6", `${FLAT} opacity=".4"`) + scratch(`M${x - wide * .8},${y + 5} q${wide * .4},7 ${wide * .8},1 t${wide * .8},0`, color, 3);      // ripples where something goes under
function boggy(water, back) {
  const T = TEMPLE, trunk = (x, w, c) => cut(`M${x - w},-900 C${x - w * .7},-300 ${x - w * .6},-120 ${x - w * 1.5},4 H${x + w * 1.5} C${x + w * .6},-120 ${x + w * .7},-300 ${x + w},-900Z`, c);
  return box(-1500, -2000, 3400, 2100, "#B8B988", 0, FLAT) + circle(120, -330, 104, "#DAD59E", FLAT) + circle(120, -330, 58, "#EFE7B8", FLAT) + rows(14, 86, (x, i) => trunk(x, 9 + i % 3 * 5, "#A0A57C"), -420) + mist(-150, .4, "#D8D8AC", 40) + rows(9, 131, (x, i) => trunk(x, 13 + i % 2 * 8, "#7D8763"), -390) + sunbeam(90, -520, 46, 560, 90, .18) + sunbeam(160, -520, 24, 560, 100, .15) + back +
    box(-1500, -34, 3400, 40, water, 0, FLAT) + scratch("M-300,-24 H10 M60,-20 H150 M230,-26 H330 M350,-18 H700", paler(water, .2), 3) + mist(-46, .36, "#DADBB4", 20);
}
const lilypad = (x, y, size, bloom) => set(x, y, size, cut("M0,0 L26,-7 C34,8 14,16 -4,15 C-32,14 -34,-8 -8,-12 C6,-14 18,-12 24,-9Z", TEMPLE.olive) + (bloom ? cut("M-2,-2 L-10,-14 L-2,-11 L2,-20 L6,-11 L14,-14 L8,-2Z", TEMPLE.paper) + circle(3, -7, 3.5, TEMPLE.gold, FLAT) : ""));
PAINTED.sunkenruins = () => {
  const T = TEMPLE, water = "#5E7058", stone = "#8E8159";
  return boggy(water, set(302, 16, 1.02, greatFace(stone, { moss: T.moss }), 9) + set(28, 6, 1, pillar(210, stone, { wide: 40, stump: true }), -8) + set(100, 6, .9, pillar(150, stone, { wide: 38 }), 11) + set(464, 6, 1, pillar(230, stone, { wide: 42 }), 6) + growth([[80, -166, 50]])) + drowned(302, -10, 92, "#46553F") + drowned(20, -10, 34, "#46553F") + drowned(104, -10, 30, "#46553F") +
    root("M-60,-260 C-10,-220 -30,-110 10,-60 C30,-34 20,-14 34,2 M-50,-180 C-20,-150 -10,-60 -12,2 M430,-300 C380,-240 410,-140 372,-70 C358,-44 366,-18 352,2", "#5F4A34", 15) + cut("M-1500,-900 H-34 C-60,-500 -44,-200 -60,2 H-1500Z M560,-900 H412 C444,-500 420,-200 430,2 H560Z", "#4C3C2B") +
    /* a sunken road, one slab at a time, with dark water all around */
    box(-1500, 4, 3400, 2000, water, 0, FLAT) + wash("M-1500,70 H1900 V2000 H-1500Z", "#4B5C4A", .8) + wash("M-1500,170 H1900 V2000 H-1500Z", "#3B4D44", .8) + rows(14, 70, (x, i) => cut(`M${x},${-2 + i % 2 * 2} h64 l5,13 l-4,9 h-66 l-4,-10Z`, i % 3 ? stone : deeper(stone, .08)) + (i % 2 ? glyph(i, x + 32, 9, .6, deeper(stone, .4)) : "") + growth([[x + 4, 14, 26]]), -340) +
    [[90, 52, 58], [280, 66, 70], [150, 108, 84], [330, 130, 60], [40, 150, 66], [220, 180, 90]].map(([x, y, w]) => scratch(`M${x - w / 2},${y} q${w / 4},7 ${w / 2},0 t${w / 2},0`, paler(water, .16), 3.4)).join("") +
    set(60, 118, 1, cut("M-34,0 L-26,-44 L-8,-54 L22,-46 L34,0Z", deeper(stone, .1)) + glyph(3, 0, -24, 1.2, deeper(stone, .46)) + growth([[-24, -46, 44]]), -8) + drowned(60, 116, 42, "#33433A") + set(322, 92, .9, pillar(60, deeper(stone, .1), { wide: 40, stump: true }), 14) + drowned(326, 90, 32, "#33433A") +
    lilypad(150, 74, 1, true) + lilypad(242, 120, 1.15) + lilypad(118, 158, 1.1) + lilypad(272, 164, 1, true) + lilypad(196, 52, .7) + lilypad(370, 60, .9, true) +
    creeper(66, -470, 230, T.jungle) + creeper(132, -470, 160, T.olive) + creeper(252, -470, 150, T.jungle) + creeper(344, -470, 170, T.olive) + spray(-30, -430, 1.1, T.jungle, [66, 34, 8]) + spray(400, -430, 1.1, T.jungle, [116, 148, 176]) + mist(40, .16, "#DADBB4", 18) + mist(140, .16, "#DADBB4", 24) + motes(10, -240, 120, "#EEF0B0");
};
PAINTED.rootgate = () => {
  const T = TEMPLE, water = "#5A664C", stone = "#867750", bark = "#6A5138", mud = "#8A7148";
  const back = stones(66, 318, -258, 6, stone, 50, 28) + frieze(66, 318, -258, paler(stone, .06), { size: .9 }) + cut("M52,-266 L96,-318 H288 L332,-266Z", paler(stone, .08)) + carved("M120,-280 H264 M150,-296 H234", stone) + set(192, -122, .74, greatFace(paler(stone, .1), { glow: "#D8E08A", moss: T.moss })) + cut("M134,6 V-96 Q134,-118 156,-118 H228 Q250,-118 250,-96 V6Z", "#1D231B") + downstairs(192, 4, 112, 7, stone) + set(100, 6, .8, pillar(200, stone, { wide: 34 }), -3) + set(286, 6, .8, pillar(170, stone, { wide: 34, stump: true }), 5) + growth([[60, -262, 70], [250, -262, 74], [130, -118, 40]]);
  return boggy(water, back) + drowned(192, -12, 150, "#46503B") +
    /* one enormous tree, holding the whole gate in its roots */
    root("M-40,-420 C60,-400 110,-350 192,-352 C280,-354 330,-400 430,-420", bark, 40) + root("M30,-390 C10,-290 64,-220 40,-130 C28,-80 60,-40 44,4 M350,-392 C372,-300 322,-220 348,-130 C360,-80 326,-40 342,4", bark, 24) + root("M96,-364 C84,-300 116,-260 96,-196 C86,-160 104,-120 92,-86 M296,-364 C306,-310 276,-270 300,-206 C308,-170 292,-140 300,-100 M168,-352 C160,-320 176,-300 166,-270 M232,-352 C242,-310 224,-300 232,-262 M-60,-330 C-20,-240 -40,-120 -20,4 M440,-330 C400,-240 424,-120 402,4", bark, 12) + root("M40,-60 C10,-40 0,-20 -20,4 M44,-40 C64,-24 70,-12 84,4 M346,-60 C376,-40 380,-20 398,4 M342,-40 C322,-24 316,-12 304,4", bark, 10) +
    /* soft ground. Too soft */
    box(-1500, 0, 3400, 2000, mud, 0, FLAT) + wash("M-1500,60 H1900 V2000 H-1500Z", deeper(mud, .1), .9) + wash("M-1500,150 H1900 V2000 H-1500Z", deeper(mud, .24), .9) + [[30, 90, 66], [330, 104, 74], [110, 176, 60], [270, 186, 80]].map(([x, y, w]) => ellipse(x, y, w, w * .26, deeper(mud, .16), rim(mud, .3)) + ellipse(x + 4, y + 3, w * .66, w * .15, deeper(mud, .27), FLAT)).join("") + [[34, 60], [84, 50], [300, 52], [352, 60], [-20, 40], [420, 40]].map(([x, y], i) => set(x, y, 1, cut("M-22,4 Q-20,-12 0,-13 Q22,-12 22,4 Q0,10 -22,4Z", stone) + (i % 2 ? growth([[-12, -8, 24]]) : ""))).join("") +
    fern(6, 58, .8, T.jungle) + fern(364, 40, .8, T.jungle) + fern(-8, 170, 1.1, T.deep) + fern(370, 176, 1.1, T.deep) + lying([["head", 74, 134, .95, -12], ["shards", 306, 140, .9], ["pot", 270, 128, .7, 24]]) + creeper(140, -350, 90, T.olive) + creeper(262, -350, 110, T.jungle) + creeper(6, -400, 210, T.jungle) + creeper(384, -400, 240, T.olive) + spray(-40, -440, 1.1, T.jungle, [60, 28, 2]) + spray(410, -440, 1.1, T.jungle, [122, 152, 178]) + mist(20, .2, "#E3E0B4", 18) + mist(110, .14, "#E3E0B4", 24) + motes(12, -300, 100, "#EEF0B0");
};

/* ============================================================
   PUZZLE 4: THE TEMPLE OF CHAOS, deep underground
   ============================================================ */
const shadowTop = (from, color = "#17120F") => [0, 40, 84, 130].map((d, i) => box(-1500, -2000, 3400, 2000 + from - d, color, 0, `${FLAT} opacity=".34"`)).join("");
PAINTED.torchhall = () => {
  const T = TEMPLE, wall = "#7C5C3B", pale = "#94714A";
  return stones(-400, 800, -520, 0, wall, 60, 34) + set(192, -198, 1, greatFace(deeper(wall, .04), { glow: T.amber })) + shadowTop(-330) + frieze(-400, 800, -204, pale, { size: 1.05 }) + slab(-400, -212, 1200, 10, paler(pale, .1)) + slab(-400, -172, 1200, 8, paler(pale, .04)) +
    /* a wall story: the sun, the mountain, and a very big treasure */
    glyph(1, 14, -124, 2, deeper(wall, .34), 2.4) + glyph(4, 20, -64, 2, deeper(wall, .34), 2.4) + glyph(7, 350, -64, 2, deeper(wall, .34), 2.4) + glyph(3, 356, -124, 2, deeper(wall, .34), 2.4) +
    [-46, 104, 280, 430, 580].map((x, i) => set(x, 0, 1, pillar(164, i % 2 ? pale : deeper(pale, .06), { wide: 32 }))).join("") + torch(60, -106, 1) + torch(324, -106, 1) + torch(505, -106, 1) + torch(60, -300, .8) + torch(324, -300, .8) + cobweb(-30, -168, 1) + cobweb(414, -168, .9, -1) + cobweb(122, -170, .6) + cobweb(262, -170, .6, -1) +
    root("M20,-520 C40,-440 0,-400 30,-340 M350,-520 C330,-450 372,-420 344,-350 M190,-520 C200,-490 180,-470 194,-450", "#6B4F36", 9) + paving("#6E5238") + dusk(90) + ellipse(60, 26, 92, 20, T.amber, `${FLAT} opacity=".16"`) + ellipse(324, 26, 92, 20, T.amber, `${FLAT} opacity=".16"`) +
    lying([["pot", 32, 58, .9], ["pot", 66, 74, 1.1], ["shards", 112, 104, 1], ["head", 336, 92, 1, 8], ["shards", 296, 124, .9], ["lantern", 262, 86, .95], ["map", 200, 146, .9, -5], ["pot", 470, 30, 1]]) + motes(16, -260, 140);
};
PAINTED.machinehall = () => {
  const T = TEMPLE, wall = "#6E5338", pale = "#8D6D48";
  return stones(-400, 800, -520, 0, wall, 64, 36) + wash("M-60,-520 H440 V-186 H-60Z", "#2B4745", .6) + slab(-400, -188, 1200, 14, pale) + shadowTop(-430) +
    /* nobody remembers what it was for */
    scratch("M-20,-300 L70,-262 L292,-262 L400,-300", deeper(T.bronze, .5), 12) + cog(74, -262, 66, 12, T.bronze, 1) + cog(178, -316, 48, 10, deeper(T.gold, .18), -1) + cog(292, -266, 70, 13, T.bronze, 1) + cog(216, -226, 30, 8, deeper(T.gold, .1), -1) + cog(-52, -330, 50, 10, deeper(T.bronze, .15), -1) + cog(430, -330, 56, 11, deeper(T.gold, .2), -1) + cog(130, -386, 34, 8, T.bronze, 1) + cog(256, -388, 40, 9, T.bronze, -1) +
    chain(12, -520, -210) + chain(352, -520, -190) + chain(146, -520, -350) + set(12, -160, .9, cut("M-20,-48 H20 L26,0 H-26Z", T.stone) + glyph(6, 0, -23, 1.1, deeper(T.stone, .45))) + set(352, -146, .9, cut("M-20,-48 H20 L26,0 H-26Z", T.stone) + glyph(2, 0, -23, 1.1, deeper(T.stone, .45))) +
    [40, 344, 500].map(x => set(x, 0, 1, pillar(174, pale, { wide: 38 }))).join("") + set(-62, 0, 1, pillar(174, pale, { wide: 38 })) + frieze(74, 310, -166, deeper(pale, .06), { size: .9, from: 3 }) + set(110, -44, 1, circle(0, -38, 34, deeper(wall, .1), rim(wall)) + circle(0, -38, 24, wall, rim(wall)) + glyph(1, 0, -38, 1.5, deeper(wall, .5))) + set(276, -44, 1, circle(0, -38, 34, deeper(wall, .1), rim(wall)) + circle(0, -38, 24, wall, rim(wall)) + glyph(3, 0, -38, 1.5, deeper(wall, .5))) +
    torch(78, -122, .8) + torch(308, -122, .8) + torch(424, -122, .9) + cobweb(62, -172, .8) + cobweb(324, -172, .8, -1) + paving("#6A5037") + scratch("M-400,22 H800 M-400,44 H800", "#3F2F22", 6) + rows(18, 60, (x, i) => cut(`M${x},22 l14,-6 h18 l14,6 v22 h-46Z`, deeper(T.bronze, .2)), -300).replace(/v22/g, "v0") + dusk(90) + ellipse(192, 30, 170, 22, T.amber, `${FLAT} opacity=".13"`) +
    set(64, 150, 1, cogwheel(40, 9, T.bronze)) + lying([["shards", 126, 118, .9], ["crate", 322, 112, 1], ["pot", 276, 132, .9], ["shards", 330, 164, .9]]) + motes(14, -260, 140);
};
PAINTED.sealedhall = () => {
  const T = TEMPLE, wall = "#80603D", pale = "#A07C4E";
  const rings = [118, 96, 72].map((r, i) => circle(192, -286, r, i % 2 ? wall : pale, rim(wall))).join("") + [...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; return glyph(i, 192 + Math.cos(a) * 107, -286 + Math.sin(a) * 107, .86, deeper(pale, .48)); }).join("") + [...Array(8)].map((_, i) => `<g transform="rotate(${i * 45} 192 -286)">${cut("M183,-356 L192,-380 L201,-356Z", T.gold)}</g>`).join("") + circle(192, -286, 46, T.gold, rim(T.gold)) + scratch("M178,-292 h8 M198,-292 h8 M180,-274 Q192,-266 204,-274", deeper(T.gold, .5), 4);
  return stones(-400, 800, -520, 0, wall, 58, 33) + wash("M-1500,-900 H1900 V-190 H-1500Z", "#2B4745", .34) + rings + shadowTop(-420) + frieze(-400, 800, -168, pale, { size: 1 }) + sunbeam(168, -520, 48, 620, -24, .24) + sunbeam(182, -520, 18, 620, -10, .2) +
    [-90, 480, 600].map(x => set(x, 0, 1, pillar(190, pale, { wide: 40 }))).join("") + set(36, 0, 1, seated(paler(T.stone, .06))) + set(348, 0, 1, seated(paler(T.stone, .06))) + firebowl(96, -72, .72) + slab(84, -60, 24, 62, T.stone) + firebowl(288, -72, .72) + slab(276, -60, 24, 62, T.stone) + torch(430, -110, .9) + cobweb(-12, -136, .8) + cobweb(396, -136, .8, -1) +
    paving("#7A5C3C") + rows(2, 11, (y, i) => slab(108 - i * 16, y, 168 + i * 32, 12, i ? pale : paler(pale, .08)), 0) + dusk(100) + ellipse(186, 74, 96, 26, "#FFE9A8", `${FLAT} opacity=".2"`) + set(188, 92, 1, `<g transform="scale(1,.42)">${circle(0, 0, 56, pale, rim(wall)) + circle(0, 0, 42, wall, rim(wall)) + glyph(2, 0, 2, 2.4, deeper(wall, .5))}</g>`) +
    lying([["pot", 38, 84, 1], ["shards", 80, 118, .9], ["lantern", 306, 96, .95], ["compass", 268, 134, .8, 10], ["map", 326, 146, .9, 5]]) + motes(20, -340, 120);
};

/* ============================================================
   PUZZLE 5: THE LOST TREASURE
   ============================================================ */
const banner = (x, y, long) => cut(`M${x - 15},${y} H${x + 15} V${y + long} L${x},${y + long - 14} L${x - 15},${y + long}Z`, TEMPLE.red) + glyph(1, x, y + long * .4, 1, TEMPLE.gold) + slab(x - 20, y - 6, 40, 8, TEMPLE.gold);
PAINTED.goldgate = () => {
  const T = TEMPLE, wall = "#8A6438", pale = "#B38C50";
  return stones(-400, 800, -520, 0, wall, 60, 34) + shadowTop(-440) + cut("M84,2 V-226 Q84,-308 192,-312 Q300,-308 300,-226 V2Z", pale) + cut("M102,2 V-220 Q102,-292 192,-296 Q282,-292 282,-220 V2Z", "#F0C45A") +
    /* something in there is shining */
    `<g class="glimmer">${ellipse(192, -120, 74, 120, "#F9DD85", FLAT)}${ellipse(192, -110, 46, 86, "#FFF0B8", FLAT)}</g>` + wash("M102,2 V-60 Q120,-84 140,-66 Q150,-92 172,-76 Q196,-104 216,-74 Q236,-90 250,-64 Q268,-76 282,-56 V2Z", "#D79F32", .9) + [...Array(9)].map((_, i) => { const a = Math.PI * (1 - i / 8); return glyph(i, 192 + Math.cos(a) * 99, -218 - Math.sin(a) * 86, .72, deeper(pale, .5)); }).join("") + set(192, -306, .5, greatFace(T.gold, { glow: "#FFF0B8" })) +
    [[-30, 330], [56, 330], [328, 330], [414, 330], [520, 330]].map(([x, tall], i) => set(x, 0, 1, pillar(tall, i % 2 ? pale : deeper(pale, .06), { wide: 46, band: T.gold }))).join("") + banner(13, -300, 120) + banner(371, -300, 120) + torch(56, -118, .9) + torch(328, -118, .9) + torch(468, -118, .9) +
    [-1, 0, 1].map(k => wash(`M${192 + k * 40 - 14},-40 h28 l${k * 70 + 40},240 h-${108}Z`, "#FFE9A8", .15)).join("") + paving("#8C693F") + rows(3, 11, (y, i) => slab(96 - i * 18, y, 192 + i * 36, 12, i % 2 ? pale : paler(pale, .12)), 0) + ellipse(192, 84, 130, 34, "#FFE9A8", `${FLAT} opacity=".24"`) + dusk(140, .07) +
    lying([["pot", 40, 66, 1], ["goblet", 78, 88, .9], ["coins", 58, 132, .8], ["coins", 326, 84, .8], ["head", 334, 142, .9], ["goblet", 284, 122, .8, 18]]) + motes(18, -300, 140);
};
const heap = (x, y, wide, tall, color = TEMPLE.gold) => cut(`M${x - wide},${y} Q${x - wide * .7},${y - tall * .5} ${x - wide * .34},${y - tall * .7} Q${x - wide * .1},${y - tall * 1.08} ${x + wide * .16},${y - tall * .86} Q${x + wide * .5},${y - tall * .74} ${x + wide * .66},${y - tall * .36} Q${x + wide * .9},${y - tall * .24} ${x + wide},${y}Z`, color) +
  [...Array(Math.round(wide / 7))].map((_, i) => { const u = ((i * 37) % 100) / 50 - 1, v = ((i * 53) % 100) / 100; return ellipse(x + u * wide * .8, y - 4 - v * tall * .78 * (1 - Math.abs(u)), 8, 4.6, i % 3 ? TEMPLE.bright : paler(color, .1), rim(color, .26) + ' stroke-width="2"'); }).join("");
const gem = (x, y, size, color) => set(x, y, size, cut("M-11,-6 L-6,-13 H6 L11,-6 L0,8Z", color) + scratch("M-11,-6 H11 M-4,-6 L0,7 L4,-6", paler(color, .4), 2));
PAINTED.treasury = () => {
  const T = TEMPLE, wall = "#A97B3E", pale = "#C99A50";
  return stones(-400, 800, -520, 0, wall, 60, 34) + `<g class="glimmer">${circle(192, -200, 230, "#F6D77B", `${FLAT} opacity=".22"`)}${circle(192, -200, 160, "#FBE7A2", `${FLAT} opacity=".26"`)}</g>` +
    /* the biggest face of all, and this one is pure gold */
    [...Array(16)].map((_, i) => `<g transform="rotate(${i * 22.5} 192 -236)">${cut("M180,-392 L192,-430 L204,-392Z", i % 2 ? T.bright : T.gold)}</g>`).join("") + circle(192, -236, 146, deeper(T.gold, .14), rim(T.gold)) + circle(192, -236, 130, T.gold, rim(T.gold)) + set(192, -130, 1, greatFace(paler(T.gold, .14), { glow: "#FFF3C4" })) +
    [[-34, 400], [34, 400], [350, 400], [420, 400], [520, 400]].map(([x, tall], i) => set(x, 0, 1, pillar(tall, i % 2 ? pale : deeper(pale, .05), { wide: 44, band: T.gold }))).join("") + banner(66, -330, 110) + banner(318, -330, 110) + sunbeam(120, -520, 44, 620, -60, .24) + sunbeam(214, -520, 60, 620, 30, .22) + sunbeam(300, -520, 30, 620, 70, .18) +
    heap(20, 2, 120, 92, deeper(T.gold, .1)) + heap(370, 2, 130, 104, deeper(T.gold, .1)) + heap(192, 2, 150, 58, deeper(T.gold, .14)) + heap(540, 2, 120, 100, deeper(T.gold, .1)) + lying([["chest", 40, -34, .84, -6], ["goblet", 88, -44, .8, -10], ["goblet", 300, -58, .9, 8], ["pot", 350, -66, .8]]) + gem(8, -62, 1.2, T.red) + gem(326, -40, 1.3, "#3F7F78") + gem(120, -30, 1, "#3F7F78") + firebowl(84, -128, .7) + scratch("M84,-116 V-60", T.bronze, 8) + firebowl(306, -128, .7) + scratch("M306,-116 V-70", T.bronze, 8) +
    paving("#B78943") + ellipse(192, 52, 240, 40, "#FFE9A8", `${FLAT} opacity=".28"`) + wash("M150,0 L110,230 H280 L234,0Z", "#FFF0B8", .2) + [[60, 26], [104, 44], [292, 30], [260, 58], [150, 84], [216, 104], [120, 128], [286, 146], [180, 158]].map(([x, y]) => ellipse(x, y, 10, 5.5, T.bright, rim(T.gold))).join("") +
    heap(10, 128, 74, 62) + heap(366, 132, 80, 70) + lying([["chest", 40, 172, 1.05, 4], ["goblet", 92, 136, 1, 14], ["goblet", 300, 118, .9, -12], ["chest", 336, 184, 1]]) + gem(72, 104, 1.3, T.red) + gem(318, 104, 1.4, "#3F7F78") + gem(150, 134, 1.1, T.red) +
    [[60, -90], [140, -60], [260, -80], [330, -110], [20, 90], [350, 84], [190, 120], [110, -190], [284, -200]].map(([x, y], i) => `<g class="mote" style="animation-delay:-${i * .8}s">${star(x, y, 8, "#FFF8D8", FLAT)}</g>`).join("") + motes(16, -340, 150);
};
