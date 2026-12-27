/* ============================================================
   THE SCENERY. Barns, tents, palm trees, and planets that stand
   behind the path. Which ones a place has is in theme.js ("behind"):
   each has a name, how far along it stands, and its size.
   They come around again every 360 steps, so wide screens have them too.

   To add one, copy a line. It stands on the ground at 0,0. Its colors
   are quiet and its outlines are soft (tint), so it stays in the back.
   ============================================================ */

const tint = (d, color, more = "") => shape(d, color, softly(color) + " " + more);
const dab = (x, y, rx, ry, color, more = "") => ellipse(x, y, rx, ry, color, softly(color) + " " + more);

const LANDMARKS = {
  pine: p => { const c = p.leaf || "#7f9c74"; return tint("M-6,4 V-20 H6 V4Z", "#a98a6d") + tint("M-34,-14 L0,-62 L34,-14Z", c) + tint("M-28,-42 L0,-88 L28,-42Z", c) + tint("M-20,-70 L0,-112 L20,-70Z", c) + (p.snowy ? tint("M-11,-90 L0,-112 L11,-90 Q0,-98 -11,-90Z", "#f8f6ef") + tint("M-16,-60 L-28,-42 H-10Z M16,-60 L28,-42 H8Z", "#f8f6ef") : ""); },
  tent: () => tint("M-56,4 L0,-74 L56,4Z", "#d9a05f") + tint("M0,-74 L-15,4 H17Z", "#8d6a4c") + tint("M0,-74 L-15,4 L-26,4Z", "#ecc48f") + line("M0,-74 L-6,-84 M0,-74 L6,-84 M56,4 L68,8", "#8d6a4c", 3),
  barn: () => tint("M-54,4 V-66 L-36,-100 L0,-118 L36,-100 L54,-66 V4Z", "#c9705a") + tint("M-62,-60 L-41,-104 L0,-126 L41,-104 L62,-60 L52,-60 L35,-96 L0,-113 L-35,-96 L-52,-60Z", "#efe0c6") + tint("M-24,4 V-46 H24 V4Z", "#efe0c6") + line("M-22,2 L22,-44 M22,2 L-22,-44", "#c9705a", 4) + tint("M-11,-66 V-86 H11 V-66Z", "#8d5043"),
  silo: () => tint("M-20,4 V-104 H20 V4Z", "#cdbfae") + tint("M-20,-104 Q-18,-130 0,-130 Q18,-130 20,-104Z", "#a9988a") + line("M-18,-34 H18 M-18,-68 H18", "#a9988a", 3),
  fence: () => tint("M-60,-32 H60 V-25 H-60Z M-60,-16 H60 V-9 H-60Z", "#e6d4b2") + [-48, -16, 16, 48].map(x => tint(`M${x - 5},4 V-38 L${x},-44 L${x + 5},-38 V4Z`, "#e6d4b2")).join(""),
  hay: () => dab(0, -24, 30, 30, "#e0ba6c") + line("M0,-24 m-16,0 a16,16 0 1 1 8,14 M-6,-24 a6,6 0 1 1 6,6", "#bf974b", 3),
  palm: () => tint("M-8,4 C-10,-40 -4,-80 10,-116 L19,-112 C8,-78 6,-40 9,4Z", "#c39a70") + [[-68, -104, -40, -150], [-44, -76, -30, -124], [92, -100, 64, -152], [74, -72, 54, -122], [34, -160, 6, -158]].map(([x, y, cx, cy]) => tint(`M14,-116 Q${cx},${cy} ${x},${y} Q${cx + (x < 14 ? 14 : -14)},${cy + 24} 14,-108Z`, "#8fae7b")).join("") + dab(6, -108, 7, 7, "#a9764f") + dab(20, -106, 7, 7, "#a9764f"),
  ship: () => tint("M-40,-62 H40 L28,-44 H-28Z", "#b98a68") + tint("M-4,-64 V-116 L-34,-70Z", "#f6ead2") + tint("M4,-64 V-108 L30,-70Z", "#f0dcba"),
  wheel: () => line("M0,-92 L-34,4 M0,-92 L34,4", "#8f7284", 7) + `<circle cx="0" cy="-92" r="58" fill="none" stroke="#a9849a" stroke-width="6"/>` + [0, 45, 90, 135].map(a => `<g transform="rotate(${a} 0 -92)">${line("M0,-150 V-34", "#a9849a", 3.5)}</g>`).join("") + [0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => { const x = 58 * Math.cos(a * Math.PI / 180), y = -92 + 58 * Math.sin(a * Math.PI / 180); return tint(`M${x - 11},${y} h22 l-4,14 h-14Z`, ["#d98e72", "#e3c27b", "#8fb3b0"][i % 3]); }).join(""),
  bigtent: () => tint("M-74,4 L-60,-60 H60 L74,4Z", "#f3e3c6") + tint("M-38,4 L-32,-60 H-10 L-12,4Z M38,4 L32,-60 H10 L12,4Z", "#d98e72") + tint("M-68,-56 Q-20,-72 0,-112 Q20,-72 68,-56 Q34,-46 0,-52 Q-34,-46 -68,-56Z", "#d98e72") + tint("M0,-112 V-130 L20,-122 L0,-116Z", "#e3c27b"),
  stands: () => [0, 1, 2].map(i => tint(`M-190,${-18 - i * 24} H190 V${-4 - i * 24} H-190Z`, i % 2 ? "#e0b089" : "#d39a74")).join("") + [...Array(14)].map((_, i) => dab(-175 + i * 27, -30 - (i % 3) * 24, 10, 11, ["#b9785f", "#c79a62", "#a88a6c", "#bd8a77"][i % 4])).join(""),
  igloo: () => tint("M-54,4 C-54,-70 54,-70 54,4Z", "#f8f6ef") + line("M-50,-20 H50 M-36,-40 H36 M-16,-40 V-52 M16,-40 V-52 M-30,-20 V-40 M30,-20 V-40 M0,-20 V-40", "#c3d3da", 3) + tint("M-20,4 C-20,-32 20,-32 20,4Z", "#9db6c4"),
  blocks: () => [[-24, -34, "#e2a08a"], [12, -34, "#a9c1ae"], [-6, -68, "#e9c98a"]].map(([x, y, c]) => tint(`M${x - 17},${y} h34 v34 h-34Z`, c)).join("") + [[-24, -17], [12, -17], [-6, -51]].map(([x, y], i) => i ? circle(x, y, 8, "#fbf0dc", FLAT) : star(x, y, 10, "#fbf0dc", FLAT)).join(""),
  shelf: () => tint("M-62,-150 H62 V-140 H-62Z", "#c9a27a") + dab(-40, -166, 15, 15, "#dd9a85") + line("M-54,-166 H-26", "#fbf0dc", 4) + tint("M-14,-150 V-178 H-4 V-150Z M-2,-150 V-172 H8 V-150Z M10,-150 V-182 H20 V-150Z", "#8fb3c0") + tint("M32,-150 L38,-172 H50 L56,-150Z", "#a9c1ae") + dab(44, -178, 9, 9, "#e9c98a"),
  toybox: () => tint("M-50,4 V-48 H50 V4Z", "#8fb3c0") + tint("M-55,-48 V-58 H55 V-48Z", "#e9c98a") + star(0, -22, 14, "#fbf0dc", FLAT) + dab(-22, -66, 13, 12, "#dd9a85") + tint("M10,-58 L16,-82 L24,-58Z", "#a9c1ae"),
  haunted: () => tint("M-46,4 L-42,-78 H34 L40,4Z", "#6b5a84") + tint("M-54,-74 L-6,-118 L44,-74Z", "#54466c") + tint("M30,4 L28,-108 H56 L60,4Z", "#6b5a84") + tint("M22,-104 L42,-146 L64,-104Z", "#54466c") + [[-28, -52], [6, -52], [42, -84]].map(([x, y]) => tint(`M${x - 8},${y + 11} V${y - 5} Q${x},${y - 15} ${x + 8},${y - 5} V${y + 11}Z`, "#f0cf80")).join("") + tint("M-14,4 V-20 Q-4,-30 6,-20 V4Z", "#443859"),
  deadtree: () => line("M0,4 C4,-40 -6,-60 2,-96 M-1,-50 C-16,-66 -30,-66 -36,-90 M0,-68 C14,-84 28,-82 34,-108 M-24,-70 L-38,-70 M22,-88 L38,-88", "#4b3f61", 8),
  patch: () => [[-30, 17], [2, 13], [30, 19]].map(([x, r]) => dab(x, -r + 4, r * 1.25, r, "#cf8a55") + dab(x, -r + 4, r * .5, r, "#cf8a55") + line(`M${x},${4 - r * 2} v-6`, "#7f8a5a", 5)).join(""),
  crater: p => dab(0, 2, 60, 24, p.near) + dab(0, -8, 38, 9, deeper(p.near)),
  base: () => tint("M-50,4 C-50,-60 50,-60 50,4Z", "#a9bcc6") + tint("M-14,4 V-24 Q0,-34 14,-24 V4Z", "#6f8696") + line("M30,-34 L48,-72", "#8fa3ae", 4) + tint("M34,-84 Q54,-88 64,-66 Q44,-60 34,-84Z", "#d9e0e0"),
  ringworld: () => dab(0, -178, 27, 27, "#c78f7c") + `<ellipse cx="0" cy="-178" rx="46" ry="11" transform="rotate(-18 0 -178)" fill="none" stroke="#e6c999" stroke-width="6"/>` + tint("M-26,-184 A27,27 0 0 1 26,-184 Q0,-168 -26,-184Z", "#c78f7c"),
};

/* Everything behind one place, from left to right */
function landmarksOf(p, from, to) {
  let art = "";
  for (const [name, along, size = 1] of p.behind || []) for (let x = along - 1080; x < to; x += 360) if (x > from) art += `<g transform="translate(${x},0) scale(${size})">${LANDMARKS[name](p)}</g>`;
  return art;
}
