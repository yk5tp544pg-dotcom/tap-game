/* ============================================================
   PLAYING IN THE THEME PARK. The snacks from the carts, how the
   things in the way look there, the prize box, and the night of
   fireworks after the last rescue. The backgrounds are in park.js.

   As in kingdomplay.js, PROPS only changes how something looks. Each
   drawing keeps the class names its ending moves around ("kid",
   "pile", "dark", and so on).
   ============================================================ */

{                                         // everything in here is only for this file
const thin = 'stroke-width="2.5"', IVORY = "#FFF3DA", BRASS = "#F2BE45", BRIGHT = "#D9473C", SEA = "#2F9C9C";
const usual = name => OBSTACLES[name].art();
const recolored = (name, swaps) => swaps.reduce((art, [from, to]) => art.replaceAll(from, to), usual(name));

/* ---------- The treats ---------- */
const kernel = (x, y, s = 1, turn = 0) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${s})">${shape("M-10,4 C-18,-2 -12,-12 -5,-9 C-4,-17 8,-17 8,-8 C17,-9 17,4 9,5 C8,12 -6,13 -10,4Z", "#fff3cd", thin)}${circle(-1, -1, 3, "#F6C54E", FLAT)}</g>`;
SNACKS.popcorn = [[-15, -44], [0, -46], [15, -44], [-8, -54], [8, -55], [0, -63]].map(([x, y], i) => kernel(x, y, .86, i * 50)).join("") + shape("M-25,-42 L-18,-1 H18 L25,-42 Q19,-36 12.5,-42 Q6,-36 0,-42 Q-6,-36 -12.5,-42 Q-19,-36 -25,-42Z", IVORY) + shape("M-25,-42 L-18,-1 H-10.5 L-13.5,-41 Q-19,-36 -25,-42Z M-5,-39 L-4,-1 H4 L5,-39 Q2,-39 0,-42 Q-2,-39 -5,-39Z M13.5,-41 L10.5,-1 H18 L25,-42 Q19,-36 13.5,-41Z", BRIGHT, FLAT) + line("M-25,-42 L-18,-1 H18 L25,-42", INK, 3) + star(0, -20, 9, BRASS, thin);
const churroStick = turn => `<g transform="translate(0,-20) rotate(${turn})">${shape("M-7,24 V-34 Q-7,-42 0,-42 Q7,-42 7,-34 V24Z", "#C9803A")}${line("M-2.6,20 V-35 M2.6,20 V-35", "#9A5A24", 2)}${[[-4.5, -30], [0, -22], [4.5, -33], [-4, -12], [4, -8], [0, -36], [4.6, -20], [-1, -2]].map(([x, y]) => circle(x, y, 1.3, "#FFF6E2", FLAT)).join("")}</g>`;
SNACKS.churro = churroStick(-22) + churroStick(20) + churroStick(0) + shape("M-22,-30 L-10,-1 H10 L22,-30 Q0,-20 -22,-30Z", "#F7E3C0") + line("M-14,-22 L-4,-3 M0,-24 L-9,-6 M14,-22 L4,-3 M0,-24 L9,-6", BRIGHT, 2.4);
SNACKS.pineapple = shape("M12,-50 L26,-66 L30,-44Z", "#F6C54E", thin) + shape("M24,-65 L20,-76 L27,-71 L31,-79 L33,-70 L40,-72 L30,-61Z", "#4F9558", thin) + shape("M-22,-30 C-28,-42 -14,-46 -15,-46 C-18,-56 -5,-57 -4,-58 C-4,-66 6,-70 8,-74 C12,-66 10,-60 7,-57 C18,-55 17,-47 14,-45 C27,-43 26,-34 22,-30Z", "#FFDB63") + line("M-15,-37 Q0,-29 16,-38 M-9,-49 Q1,-43 10,-50", "#E2A92E", 3) + shape("M-25,-31 H25 L18,-1 H-18Z", SEA) + shape("M-26,-34 H26 V-25 H-26Z", IVORY, 'stroke-width="3"') + line("M-8,-20 L-6,-5 M8,-20 L6,-5", "#A9E4E4", 3);
BITES.crunch.push("popcorn", "churro");
BITES.lick.push("pineapple");

/* ---------- What the prize comes in: a round box with a castle on the lid ---------- */
ITEMS.castlebox = shape("M-40,-6 H40 V36 Q40,46 30,46 H-30 Q-40,46 -40,36Z", "#F3B4BC") + shape("M-24,-6 H-8 V46 H-24Z M8,-6 H24 V46 H8Z", "#FFF0DE", FLAT) + line("M-40,-6 V36 Q-40,46 -30,46 H30 Q40,46 40,36 V-6", INK, 4) + star(0, 21, 12, BRASS, 'stroke-width="3"') +
  shape("M-9,-20 V-42 L0,-62 L9,-42 V-20Z", "#FFF0DE", thin) + shape("M-13,-41 L0,-66 L13,-41Z", "#3F6FB8", thin) + [-22, 22].map(x => shape(`M${x - 7},-20 V-34 H${x + 7} V-20Z`, "#F6CFC4", thin) + shape(`M${x - 10},-33 L${x},-51 L${x + 10},-33Z`, "#3F6FB8", thin)).join("") + shape("M-4,-20 V-28 a4,4 0 0 1 8,0 V-20Z", BRASS, thin) + box(-46, -22, 92, 18, "#5B9FC0", 7) + line("M-36,-13 H36", IVORY, 3);

/* ---------- Morning: a brass popcorn wagon ---------- */
const spoked = (x, r) => circle(x, -r, r, BRIGHT) + circle(x, -r, r * .7, IVORY, thin) + line([0, 45, 90, 135].map(a => `M${x - r * .7 * Math.cos(a * Math.PI / 180)},${-r - r * .7 * Math.sin(a * Math.PI / 180)} L${x + r * .7 * Math.cos(a * Math.PI / 180)},${-r + r * .7 * Math.sin(a * Math.PI / 180)}`).join(" "), INK, 2.6) + circle(x, -r, r * .22, BRASS, thin);
const wagon = `<g class="kid">${line("M42,-54 Q64,-56 66,-74", INK, 9) + line("M42,-54 Q64,-56 66,-74", BRASS, 4.4)}${box(-40, -64, 80, 40, BRIGHT, 5)}${box(-34, -58, 68, 14, IVORY, 3, thin)}${star(0, -51, 6.5, BRASS, thin)}${line("M-24,-51 H-11 M11,-51 H24", BRASS, 3)}
      ${box(-35, -122, 70, 60, "#dcecef", 3)}${[[-22, -70], [-4, -70], [16, -70], [-14, -82], [6, -83], [24, -78]].map(([x, y], i) => kernel(x, y, .84, i * 40)).join("")}${shape("M-12,-119 H12 L9,-103 H-9Z", BRASS, thin)}${line("M-28,-114 V-72", WHITE, 4)}${[-38, 33].map(x => box(x, -124, 5, 62, BRASS, 1, thin)).join("")}
      ${shape("M-50,-122 Q-40,-148 0,-150 Q40,-148 50,-122Z", BRIGHT)}${shape("M-32,-122 Q-26,-144 -12,-149 L-6,-122Z M6,-122 L12,-149 Q26,-144 32,-122Z", IVORY, FLAT)}${shape("M-50,-124 H50 V-118 " + "a8.33,8 0 0 1 -16.67,0 ".repeat(6) + "Z", IVORY, 'stroke-width="3"')}${circle(0, -153, 5, BRASS, thin)}${spoked(-22, 17) + spoked(24, 17)}</g>`;
PROPS.popcorn = { art: () => usual("popcorn").replace(/<g class="kid">[\s\S]*?<\/g>(?=\s*<g class="pile">)/, () => wagon) };

/* ---------- Midday: a sheep with flowers in its wool, and a horse that left the carousel ---------- */
const posy = (x, y, color) => [0, 72, 144, 216, 288].map(a => circle(x + 4.6 * Math.cos(a * Math.PI / 180), y + 4.6 * Math.sin(a * Math.PI / 180), 4, color, 'stroke-width="2"')).join("") + circle(x, y, 3, BRASS, FLAT);
PROPS.sheep = { art: () => usual("sheep").replace('<g class="wool">', '<g class="wool">').replace(/(M40,-70 q6,-8 11,0"[^>]*>)/, (_, end) => end + posy(16, -112, "#F08FA6") + posy(38, -88, "#8FC7E0") + posy(50, -48, "#F6C54E") + posy(20, -30, "#F08FA6") + posy(-52, -34, "#8FC7E0") + posy(-8, -120, "#F6C54E")) };
PROPS.rocker = { art: () => usual("rocker").replace(/<path d="M-62,-14 Q0,14 62,-14"[\s\S]*?stroke="#[0-9a-fA-F]+" stroke-width="8" stroke-linecap="round"\/>/, () => ellipse(0, -5, 58, 7, BRIGHT) + ellipse(0, -9, 58, 7, IVORY) + [-40, -20, 0, 20, 40].map(x => circle(x, -8.5 + Math.abs(x) * -.01, 2.6, BRASS, FLAT)).join("") + line("M12,-150 V-10", INK, 12) + line("M12,-150 V-10", BRASS, 6.4) + line("M9.6,-140 l5,-5 M9.6,-124 l5,-5 M9.6,-108 l5,-5 M9.6,-92 l5,-5 M9.6,-26 l5,-5", IVORY, 2.4) + circle(12, -153, 6, BRASS, thin)).replace(/^[\s\S]*(?=<g transform="translate\(-14,4\)">)/, horse => horse.replaceAll(ORANGE, "#D9576C").replace(TEAL, "#4B86C4")) };

/* ---------- Afternoon: a ghost dressed for an evening out, and a gap in the boardwalk ---------- */
PROPS.ghost = { art: () => usual("ghost").replace('<g class="sad">', () => `<g transform="translate(0,-117) rotate(-8)">${ellipse(0, 0, 27, 6, "#3A3546")}${shape("M-17,-2 L-19,-27 Q0,-33 19,-27 L17,-2 Q0,4 -17,-2Z", "#3A3546")}${shape("M-17.5,-8 L-17,-2 Q0,4 17,-2 L17.5,-8 Q0,-2 -17.5,-8Z", "#B0567E", FLAT)}</g>${shape("M-2,-36 L-15,-44 V-26Z M2,-36 L15,-44 V-26Z", "#B0567E", 'stroke-width="3"')}${circle(0, -35, 4, "#B0567E", thin)}<g class="sad">`) };
PROPS.river = { art: () => usual("river").replace("<path", '<g class="water"><path') .replaceAll(WATER, "#4FA6A6") + "</g>" + [-1, 1].map(k => `<g transform="scale(${k},1)">${shape("M61,-7 H88 V6 H61Z", "#D3A878")}${box(63, -40, 13, 46, "#A8764E", 3)}${box(60, -46, 19, 9, "#C98E5C", 3)}${line("M66,-26 H74 M66,-20 H74", IVORY, 3.4)}</g>`).join("") };

/* ---------- Evening: a car and a robot that were the very latest thing ---------- */
const tyre = `<g class="tire">${circle(0, 0, 15, "#3A4652") + circle(0, 0, 8.5, IVORY, thin) + line("M0,-8 V8 M-8,0 H8", SEA, 2.4) + circle(0, 0, 3, BRASS, FLAT)}</g>`;
PROPS.car = { art: () => `
    <g class="auto" transform="rotate(-9 38 -14)">
      ${shape("M-24,-48 C-22,-86 34,-90 42,-48Z", "#CDEFF2")}${line("M-12,-54 Q-8,-72 6,-76", WHITE, 5)}${box(-12, -60, 16, 16, BRASS, 5, thin)}${line("M22,-50 L16,-62", INK, 4)}
      ${shape("M-72,-20 L-78,-66 Q-58,-58 -46,-48 H48 Q76,-46 84,-28 L76,-14 H-66 Q-72,-14 -72,-20Z", SEA)}${shape("M-68,-31 Q0,-38 80,-31 L82,-26 H-69Z", IVORY, FLAT)}${line("M-68,-31 Q0,-38 78,-31", INK, 2.6)}
      ${shape("M-78,-66 L-62,-58 L-64,-44 L-75,-42Z", "#E8734A", thin)}${shape("M-74,-36 L-92,-32 L-74,-26Z", BRASS)}${circle(72, -32, 6, "#FFE79A")}${star(8, -24, 6.5, BRASS, thin)}
      ${shape("M-57,-13 A19,19 0 0 1 -19,-13Z", CREAM)}${line("M-38,-15 V-22", INK, 5)}
      <g transform="translate(38,-15)">${tyre}</g><g class="fixed" visibility="hidden" transform="translate(-38,-15)">${tyre}</g>
    </g>` };
PROPS.robot = { art: () => recolored("robot", [[CORAL, "#E3ECEC"], [BLUE, "#9FC9CE"], [NAVY, "#2F5C68"], [RED, "#E8734A"]]).replace(/(<g class="sad">)/, (_, sad) => box(-33, -60, 66, 48, "#E3ECEC", 8) + box(-33, -26, 66, 7, SEA, 0, FLAT) + line("M-33,-26 H33 M-33,-19 H33", INK, 2.4) + star(0, -42, 10, BRASS, thin) + circle(-22, -44, 4.5, "#E8734A", thin) + circle(22, -44, 4.5, SEA, thin) + [-1, 1].map(k => shape(`M${37 * k},-98 l${13 * k},-9 v26Z`, BRASS, 'stroke-width="3"')).join("") + sad) };

/* ---------- Dusk: a moose dressed for the light parade, and balloons with stars on ---------- */
PROPS.moose = { art: () => usual("moose").replace('<g class="dark">', () => shape("M-24,-40 L-3,-31 L-24,-20Z M24,-40 L3,-31 L24,-20Z", "#B0567E", 'stroke-width="3"') + circle(0, -31, 5.5, BRASS, thin) + '<g class="dark">') };
PROPS.balloons = { art: () => BALLOONS.reduce((art, [x, y], i) => art.replace(new RegExp(`(<g class="b${i}">[\\s\\S]*?<ellipse[^>]*>)`), (_, start) => start + star(x + 1, y + 2, 10, [BRASS, "#F7B9C0", IVORY, BRASS][i], FLAT)), usual("balloons")) };

/* ============================================================
   NIGHT FALLS, AND THE SKY LIGHTS UP
   ============================================================ */
const SHOW = [["#F2BE45", "#FFF3DA"], ["#F08FA6", "#FFE08A"], ["#8FD0E8", "#FFFFFF"], ["#B99AE0", "#FFE08A"], ["#8FE0B0", "#FFF3DA"], ["#FF9A62", "#FFE9B0"]];
/* One firework, up over the castle: a spark climbs, and then it opens like a flower */
async function skyrocket(x, y, r, [a, b], shapeOf = "flower") {
  const sky = $("background").querySelector(".sky");
  if (!sky) return;
  const el = document.createElementNS("http://www.w3.org/2000/svg", "g"), from = -60;
  sky.append(el);
  await animate(.5, t => { const up = mix(from, y, 1 - (1 - t) * (1 - t)); el.innerHTML = `<path d="M${x},${up} V${Math.min(from, up + 46 * (1 - t * .6))}" stroke="${b}" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>` + circle(x, up, 4, "#FFFFFF", FLAT); });
  if (!el.isConnected) return;
  Sound.play(r > 60 ? "pop" : "twinkle");
  /* A soft glow, one ring of long bright petals, a second ring between them, and white tips */
  const star5 = shapeOf === "star", rays = star5 ? 10 : 16, far = i => star5 ? (i % 2 ? .5 : 1) : i % 2 ? .8 : 1;
  el.innerHTML = `<circle r="${r * 1.15}" fill="${a}" ${FLAT} opacity=".2"/><circle r="${r * .6}" fill="${b}" ${FLAT} opacity=".22"/>` + [...Array(rays)].map((_, i) => `<g transform="rotate(${360 / rays * i})"><path d="M0,${-r * .2} V${-r * far(i)}" stroke="${i % 2 ? b : a}" stroke-width="${r / 11}" stroke-linecap="round"/>${circle(0, -r * far(i) * 1.13, r / 15, i % 2 ? a : "#FFFFFF", FLAT)}${circle(0, -r * .42, r / 22, "#FFFFFF", FLAT)}</g>`).join("") + star(0, 0, r * .17, "#FFFFFF", FLAT);
  await animate(1.5, t => { const open = 1 - Math.pow(1 - Math.min(1, t * 1.7), 3); el.setAttribute("transform", `translate(${x},${y + 16 * t * t}) scale(${.1 + .9 * open})`); el.setAttribute("opacity", t < .55 ? 1 : (1 - t) / .45); });
  el.remove();
}
ENDINGS.castlecourt = { async treat() {
  /* Nobody helped with this one? Then somebody from earlier today comes by to watch the show too */
  if (!helper.here && friend.here) {
    const today = puzzlesIn(levelOf(levelNumber)).map(i => (packs.called || {})[i]);
    const guest = [...today, ...EVERYONE.slice().sort(() => Math.random() - .5)].find(who => who && who !== character && who !== friend.who);
    helper.who = guest; helper.start(view.left - 60); helper.mood("happy"); helper.here = true;
    await helper.hopTo(SNACK_X - 242);
  }
  const others = pals(), places = others.map(pal => pal.x), home = blob.x, cast = [blob, ...others], scene = $("background"), here = scene.firstElementChild;
  const layers = name => scene.querySelector("." + name), top = Math.max(view.top + 44, -286), gone = () => scene.firstElementChild !== here;
  for (const who of cast) who.mood("happy");
  Sound.play("sparkle");
  await animate(1.9, t => { const s = smooth(t).toFixed(3); layers("nightsky").setAttribute("opacity", s); layers("nightshade").setAttribute("opacity", s); layers("duskclouds").setAttribute("opacity", 1 - s); });
  Sound.play("fanfare");
  /* Where in the sky (0 is the left edge, 1 is the right), how far down, how big */
  const show = [[.24, 40, 58], [.78, 22, 64], [.5, 6, 74, 1], [.1, 66, 50], [.9, 62, 54], [.36, 20, 62], [.66, 34, 60, 1], [.18, 10, 60], [.84, 6, 66], [.5, 24, 88, 1], [.3, 54, 56], [.7, 8, 64]];
  const across = x => mix(Math.max(view.left, -130) + 10, Math.min(view.right, 520) - 10, x);
  let lit = 0, rained = 0;
  await animate(7, t => {
    if (gone()) return;
    if (t * 12.6 > lit && lit < show.length) { const [x, y, r, star5] = show[lit]; skyrocket(across(x), top + y, r, SHOW[lit % SHOW.length], star5 ? "star" : "flower"); lit++; }
    if (t * 6 > rained + 1) { rained++; burst(across([.3, .75, .5, .15, .9][rained % 5]), Math.max(view.top + 20, -190), 9, SHOW[rained % SHOW.length], { fast: 90, fall: 60, seconds: 1.5, size: 6, draw: (size, color) => star(0, 0, size, color, FLAT) }); }
    /* First a slow waltz from side to side, then a hop that goes down the line, then everyone at once */
    const beat = t * 14;
    cast.forEach((who, i) => {
      const x = i ? places[i - 1] : home, soft = who.rolls ? .5 : 1, side = i % 2 ? -1 : 1;
      let up, lean;
      if (beat < 5) { up = .3 * Math.abs(Math.sin(beat * Math.PI / 2)); lean = Math.sin(beat * Math.PI / 2); who.x = x + 13 * lean; }
      else if (beat < 10) { up = Math.max(0, Math.sin((beat - 5) * Math.PI * .8 - i * .9)); lean = side * .5 * up; who.x = x; }
      else { up = Math.abs(Math.sin((beat - 10) * Math.PI / 2)); lean = side * Math.cos((beat - 10) * Math.PI / 2) * .7; who.x = x; }
      const calm = Math.min(1, (1 - t) * 14);
      who.y = -46 * up * soft * calm; who.tilt = 11 * lean * calm; who.wide = 1 + (.05 - .1 * up) * calm; who.tall = 1 - (.04 - .1 * up) * calm;
      who.draw();
    });
  });
  if (gone()) return;
  cast.forEach((who, i) => { Object.assign(who, { x: i ? places[i - 1] : home, y: 0, tilt: 0, wide: 1, tall: 1 }); who.draw(); });
  for (const [x, y, r, color] of [[60, 30, 44], [128, 4, 50], [256, 4, 50], [324, 30, 44]]) skyrocket(x, top + y, r, SHOW[(x + 2) % SHOW.length]);
  Sound.play("whee");
  burst(192, -70, 40, CONFETTI, { fast: 240, fall: 170, seconds: 2, paper: true });
  await Promise.all(cast.map(who => who.squish(.5)));
  if (!gone()) layers("sky").insertAdjacentHTML("afterbegin", SCENERY.skyflowers([[across(.16), top + 30, 46, SHOW[0]], [across(.84), top + 20, 52, SHOW[1]], [across(.5), top, 50, SHOW[2]]]));      // and it goes on, quietly
} };
}
