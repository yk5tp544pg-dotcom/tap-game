/* ============================================================
   PLAYING IN THE OLD MANSION. What is in the way in each round, the new
   objects, how each round is solved, and the ways from room to room.
   The backgrounds, the ghosts, and the portraits are in mansion.js.

   It works just like scenes.js: "half" is how much room it needs on
   each side, "friend" is where a stuck friend sits, "art" is behind
   the friend and "front" is in front, and "solve" plays the ending.

   Nobody who lives here is scary. They are all very pleased to have company.
   ============================================================ */

{                                         // everything in here is only for this file
const M = MANOR, { spook, tie, highHat, gardenHat } = SCENERY, thin = 'stroke-width="2.5"', X = OBSTACLE_X;
const at = (x, y, size, art, turn = 0) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${size})">${art}</g>`;
const place = (el, x, y, turn = 0, size = 1, tall = size) => el.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${turn.toFixed(1)}) scale(${size.toFixed(3)},${tall.toFixed(3)})`);
const behind$ = name => [...$("background").querySelectorAll("." + name)];
const sparks = (x, y, count = 12, more = {}) => burst(x, y, count, [M.glow, M.gold, WHITE], { fast: 100, fall: 30, seconds: 1.1, size: 6, draw: (size, color) => star(0, 0, size, color, 'stroke-width="2"'), ...more });

/* ---------- New objects to choose from ---------- */
/* Three old keys. Only one has the same shape on top as the lock */
const TOPS3 = {
  moon:  "M13,-29 A29,29 0 1 0 25,14 A23,23 0 1 1 13,-29Z",
  star:  "M0,-31 L8.5,-11 L30,-9.5 L13.5,4.5 L19,26 L0,14 L-19,26 L-13.5,4.5 L-30,-9.5 L-8.5,-11Z",
  heart: "M0,25 C-24,8 -32,-4 -28,-17 C-23,-31 -6,-29 0,-15 C6,-29 23,-31 28,-17 C32,-4 24,8 0,25Z",
};
const oldKey = (top, foot) => tube(`M0,${foot} V44`, M.gold, 8, 7) + shape("M3,24 H20 V33 H3Z M3,37 H16 V46 H3Z", M.gold) + `<g transform="translate(0,-22)">${shape(TOPS3[top], M.gold)}</g>` + shape(`M-9,${foot} H9 V${foot + 7} H-9Z`, "#E9C876");
/* Somebody is missing from the wall */
const missing = shape("M-32,-42 H32 V42 H-32Z", "#5E7C76") + `<clipPath id="missingone"><path d="M-32,-42 H32 V42 H-32Z"/></clipPath><g clip-path="url(#missingone)"><g class="newface">${at(0, 56, .92, spook("open", { arms: false, more: tie(-22, .9) + line("M-13,-44 Q-6,-51 0,-45 Q6,-51 13,-44 M-13,-44 q-7,1 -8,-5 M13,-44 q7,1 8,-5", M.bark, 4.4) + circle(10, -57, 10.5, "none", `stroke="${M.gold}" stroke-width="3.4"`) + line("M20,-54 Q25,-40 20,-28", M.gold, 2.2) }))}</g></g>` + shape("M-32,-42 H32 V42 H-32Z", "none");
const ball = r => circle(0, 0, r, "#BFD3CF") + `<g class="mistinside">${line(`M${-r * .6},${r * .3} q${r * .3},${-r * .4} ${r * .6},0 t${r * .55},${-r * .1} M${-r * .4},${-r * .1} q${r * .3},${-r * .3} ${r * .55},0`, "#EAF3EE", r * .13)}</g>` + line(`M${-r * .66},${-r * .2} Q${-r * .56},${-r * .6} ${-r * .2},${-r * .7}`, WHITE, r * .13) + circle(-r * .02, -r * .74, r * .06, WHITE, FLAT);
const slipper = (way = 1) => `<g transform="scale(${way},1)">${shape("M-22,10 V-10 Q-20,-22 -8,-20 Q2,-4 18,-4 Q34,-2 33,12Z", M.ruby) + shape("M-24,9 H34 Q36,17 28,17 H-6 L-8,23 H-24Z", M.char) + shape("M-12,-14 L-24,-22 V-6Z M-10,-14 L2,-23 L3,-7Z", M.gold, thin) + circle(-11, -14, 4, M.gold, thin) + line("M8,0 q8,-1 14,3", "#D9808A", 3.4)}</g>`;
Object.assign(ITEMS, {
  moonkey: oldKey("moon", 4), starkey: oldKey("star", 2), heartkey: oldKey("heart", 1),
  portrait: at(0, 0, 1.06, missing), crystalball: `<circle r="50" fill="${M.glow}" opacity=".3"/>` + ball(42),
  dancingshoes: at(-22, 12, 1.05, slipper(), -8) + at(20, -4, 1.05, slipper(), 6) + star(-32, -32, 9, M.glow, thin) + star(42, -36, 7, M.glow, thin) + star(6, 42, 6, M.glow, thin),
});

/* ============================================================
   ROUND 1: the front doors, and the lock with a moon on it
   ============================================================ */
const lockArt = tube("M-13,-14 V-26 Q-13,-41 0,-41 Q13,-41 13,-26 V-14", "#8D9294", 5, 6) + shape("M-26,-10 Q-26,-17 -19,-17 H19 Q26,-17 26,-10 V18 Q26,30 14,30 H-14 Q-26,30 -26,18Z", M.gold) + `<g transform="translate(-1,7) scale(.6)">${shape(TOPS3.moon, M.char, FLAT)}</g>`;
addScene("frontdoors", {
  half: 62, tall: true,
  art: () => `<g class="padlock" transform="translate(0,-34)">${lockArt}</g>`,
  async solve(prop) {
    const lock = part$("padlock");
    await prop.move({ x: X - 1, y: -78, size: .62, turn: 0 }, .8, 30);
    await prop.move({ y: -54, size: .5 }, .3);
    Sound.play("unlock");
    await prop.move({ turn: 90 }, .35);
    /* The knockers wake up. Company! */
    for (const eyes of behind$("dozing")) eyes.setAttribute("visibility", "hidden");
    for (const eyes of behind$("cheery")) eyes.setAttribute("visibility", "visible");
    prop.vanish();
    Sound.play("clunk");
    await animate(.55, t => { place(lock, 26 * t, -34 + 62 * t * t - 20 * arc(t), 70 * t); lock.setAttribute("opacity", Math.min(1, 3 - 3 * t)); });
    lock.remove();
    Sound.play("giggle");
    const faces = behind$("knocker");
    await animate(.8, t => faces.forEach((f, i) => f.setAttribute("transform", `rotate(${20 * Math.sin(t * Math.PI * 5 + i * 2) * (1 - t)}) scale(${1 + .12 * arc(t)})`)));
    await openWay(2.1);
    sparks(X, -60, 8);
  },
});

/* ============================================================
   ROUND 2: a hall full of portraits, and one empty frame
   ============================================================ */
const FRAME_Y = -148;
const goldFrame = `<path fill-rule="evenodd" d="M-42,-52 H42 Q48,-52 48,-46 V46 Q48,52 42,52 H-42 Q-48,52 -48,46 V-46 Q-48,-52 -42,-52Z M-32,-42 V42 H32 V-42Z" fill="${M.gold}"/>` + shape("M-16,-51 Q-14,-66 0,-66 Q14,-66 16,-51Z M-14,51 Q-12,62 0,62 Q12,62 14,51Z", M.gold) + [[-45, -49], [45, -49], [-45, 49], [45, 49]].map(([x, y]) => circle(x, y, 7, "#E3BC62", thin)).join("") + circle(0, -57, 4, "#E3BC62", thin);
addScene("emptyframe", {
  half: 58, tall: true,
  /* there is a pale spot in the shape of whoever used to be here */
  art: () => at(0, FRAME_Y, 1, `<g class="wobbly"><g class="nobody">${shape("M-32,-42 H32 V42 H-32Z", "#4B2029") + shape("M-25,42 C-28,-26 -20,-33 0,-33 C20,-33 28,-26 25,42Z", "none", 'stroke="#A9626B" stroke-width="3.4" stroke-dasharray="8 7"') + line("M0,-60 V-50", "#8D9294", 4)}</g><g class="hung"></g>${goldFrame}</g>`),
  async solve(prop) {
    await prop.move({ x: X, y: FRAME_Y, size: .94, turn: 0 }, .9, 24);
    Sound.play("thud");
    part$("nobody").remove();
    prop.el.remove();
    part$("hung").innerHTML = missing;
    const frame = part$("wobbly"), face = part$("newface"), sitters = behind$("sitter"), hats = behind$("hat");
    await animate(.6, t => frame.setAttribute("transform", `rotate(${8 * Math.sin(t * 24) * (1 - t)})`));
    /* Look who's back! Everybody leans out for a better look... */
    Sound.play("hello");
    await animate(.9, t => { const s = smooth(Math.min(1, t * 2)); sitters.forEach((one, i) => place(one, 0, -13 * s, 5 * Math.sin(t * 18 + i) * s, 1 + .06 * s)); });
    /* ...and all of their hats change places */
    Sound.play("whee");
    const [gent, lady] = [hats[0], hats[1]];
    await animate(1.1, t => {
      const s = smooth(t);
      gent.setAttribute("transform", `translate(${mix(0, -8, s)},${-60 * arc(t)}) rotate(${360 * s} 0 -84)`);
      lady.setAttribute("transform", `translate(${mix(0, 5, s)},${-52 * arc(t)}) rotate(${-360 * s} 0 -84)`);
      place(face, 0, -6 * arc(t), 10 * Math.sin(t * 12));
    });
    [gent.innerHTML, lady.innerHTML] = [lady.innerHTML, gent.innerHTML];
    gent.removeAttribute("transform"); lady.removeAttribute("transform");
    Sound.play("pop");
    await wait(.35);
    Sound.play("giggle");
    await animate(1.1, t => [...sitters, face].forEach((one, i) => place(one, 0, (i < sitters.length ? -13 * (1 - t) : 0) - 5 * Math.abs(Math.sin(t * Math.PI * 6 + i)), 7 * Math.sin(t * Math.PI * 6 + i) * (1 - t))));
    /* One of those candles is not really a candle */
    const lever = behind$("lever")[0];
    Sound.play("clunk");
    await animate(.45, t => lever.setAttribute("transform", `rotate(${38 * smooth(t)} 0 -60)`));
    const line1 = behind$("doorline")[0];
    line1.setAttribute("stroke", M.char);
    await openWay(1.5, "stone");
  },
});
/* Now and then, everyone on the wall looks at whoever is playing */
let watching = 0;
setInterval(() => {
  if (placeNow !== "portraithall" || $("game").hidden || document.hidden) return;
  watching = (watching + 1) % 16;
  for (const eye of $("game").querySelectorAll("#background .gaze, #obstacle .gaze")) {
    const r = eye.getBoundingClientRect(), b = $("blob").getBoundingClientRect(), dx = b.x + b.width / 2 - r.x, dy = b.y + b.height * .4 - r.y, far = Math.hypot(dx, dy) || 1, look = watching < 11 ? 3 : 0;
    eye.style.transform = `translate(${(dx / far * look).toFixed(1)}px,${(dy / far * look).toFixed(1)}px)`;
  }
}, 280);

/* ============================================================
   ROUND 3: a round table, and nothing on it
   ============================================================ */
const TABLE_Y = -56, BALL_Y = TABLE_Y - 40;
const insideGhost = `<g class="genie">${spook("open", { arms: false, mouth: "M-10,-44 H10 Q9,-32 0,-32 Q-9,-32 -10,-44Z" })}</g>`;
addScene("crystaltable", {
  half: 56, tall: true,
  art: () => shape("M-9,-30 H9 L13,-8 H-13Z", M.bark) + shape("M-34,2 Q-32,-10 0,-11 Q32,-10 34,2Z", M.bark) +
    shape(`M-54,${TABLE_Y + 4} L-60,-26 ${rows(6, 1, () => "q10,15 20,0 ")} L54,${TABLE_Y + 4}Z`, M.wine) + line(`M-58,-29 ${rows(6, 1, () => "q9.7,14 19.4,0 ")}`, M.gold, 4) + ellipse(0, TABLE_Y + 3, 54, 11, M.ruby) +
    shape(`M-20,${TABLE_Y + 3} Q-24,${TABLE_Y - 6} -14,${TABLE_Y - 7} H14 Q24,${TABLE_Y - 6} 20,${TABLE_Y + 3} Q12,${TABLE_Y - 2} 6,${TABLE_Y + 5} H-6 Q-12,${TABLE_Y - 2} -20,${TABLE_Y + 3}Z`, M.gold) + ellipse(0, TABLE_Y - 9, 20, 5, "#E3BC62") +
    /* where it ought to be */
    `<g class="nothing"><circle cy="${BALL_Y}" r="29" fill="${M.glow}" fill-opacity=".1" stroke="${M.cream}" stroke-width="3" stroke-dasharray="8 8" opacity=".75"/></g><g class="sphere"></g>`,
  async solve(prop) {
    await prop.move({ x: X, y: BALL_Y - 24, size: .74, turn: 0 }, .8, 40);
    await prop.move({ y: BALL_Y }, .25);
    Sound.play("clunk");
    part$("nothing").remove();
    prop.el.remove();
    const sphere = part$("sphere"), R = 31;
    sphere.innerHTML = `<g transform="translate(0,${BALL_Y})">` + circle(0, 0, 66, M.glow, `${FLAT} opacity=".18"`) + `<g class="rolling">${ball(R)}<clipPath id="insideball"><circle r="${R - 2}"/></clipPath><g clip-path="url(#insideball)">${insideGhost}</g>${circle(0, 0, R, "none") + line("M-20,-6 Q-17,-18 -6,-21", WHITE, 4)}</g></g>`;
    const genie = part$("genie"), rolling = part$("rolling"), inside = (x, y, turn = 0, wide = .62, tall = wide) => place(genie, x, y, turn, wide, tall);
    inside(0, 90);
    Sound.play("magic");
    sparks(X, BALL_Y, 12);
    /* Somebody floats up out of the mist... */
    await animate(1, t => { inside(6 * Math.sin(t * 9), mix(86, 34, smooth(t))); part$("mistinside").setAttribute("opacity", 1 - .8 * t); });
    Sound.play("hello");
    await animate(.5, t => inside(0, 34 - 8 * arc(t), 9 * Math.sin(t * 20)));
    /* ...and comes much too close to the glass */
    await animate(.35, t => inside(0, mix(34, 46, t * t), 0, mix(.62, .98, t * t)));
    Sound.play("boing");
    rolling.setAttribute("transform", "scale(1.08)");
    await animate(1, t => inside(3 * Math.sin(t * 40) * (1 - t), 40, 0, 1.02 + .1 * Math.sin(t * 22) * (1 - t), .74 + .05 * Math.cos(t * 22) * (1 - t)));
    Sound.play("squeak");
    await animate(.9, t => inside(0, mix(40, 62, t), 0, 1.02, .74));                    // sliding slowly down...
    await wait(.15);
    /* Around and around like the washing */
    Sound.play("whee");
    await animate(1.3, t => { const s = smooth(t), a = s * Math.PI * 4; genie.setAttribute("transform", `rotate(${720 * s}) translate(0,22) scale(.52)`); place(rolling, 9 * Math.sin(a), -Math.abs(4 * Math.sin(a * 2)), 14 * Math.sin(a), 1.08); });
    place(rolling, 0, 0, 0, 1);
    await animate(.5, t => inside(0, mix(22, 34, t), 14 * Math.sin(t * 18) * (1 - t), mix(.52, .62, t)));
    Sound.play("giggle");
    /* Watch this! A little magic, all the way to the door */
    const door = [316, -56], from = [X + 24, BALL_Y];
    Sound.play("twinkle");
    let last = 0;
    await animate(.9, t => { inside(0, 34, 12 * Math.sin(t * 14)); if (t - last > .13) { last = t; sparks(mix(from[0], door[0], smooth(t)), mix(from[1], door[1], t) - 44 * arc(t), 3, { fast: 34, seconds: .7, size: 5 }); } });
    sparks(...door, 12);
    animate(9, t => inside(0, 34 + 2 * Math.sin(t * 40), 5 * Math.sin(t * 34)));          // and there he stays
    await openWay(1.1);
  },
});

/* ============================================================
   ROUND 4: everybody is dancing but one
   ============================================================ */
const footY = 0, barefoot = k => `<g class="bare" transform="translate(${k * 13},0)">${ellipse(k * 3, footY - 5, 11, 6.5, M.cream) + line(`M${k * 9},-8 v3 M${k * 4},-9 v3`, INK, 2)}</g>`;
const wanting = `<g class="sad">${circle(26, -118, 3.5, WHITE, thin) + circle(35, -127, 5, WHITE, thin) + ellipse(52, -150, 28, 21, WHITE) + at(52, -150, .46, ITEMS.dancingshoes)}</g>`;
addScene("shoelessghost", {
  half: 54, tall: true,
  art: () => `<g class="wallflower"><g class="legs"></g><g class="feet">${barefoot(-1) + barefoot(1)}</g><g class="upper" transform="translate(0,-6) scale(1.12)"><g class="glum">${spook("open", { mouth: "M-6,-38 Q0,-44 6,-38", more: tie(-24, 1.05) }) + line("M-17,-70 L-6,-73 M17,-70 L6,-73", INK, 3)}</g><g class="gladder" visibility="hidden">${spook("happy", { mouth: "M-10,-44 H10 Q9,-30 0,-30 Q-9,-30 -10,-44Z", more: tie(-22, 1.05) })}</g></g></g>` + wanting,
  async solve(prop) {
    const all = part$("wallflower"), upper = part$("upper"), feet = part$("feet"), legs = part$("legs"), crowd = behind$("dancer");
    await prop.move({ x: X, y: -22, size: .7, turn: 0 }, .8, 60);
    Sound.play("pop");
    prop.vanish();
    part$("sad").remove();
    feet.innerHTML = [-1, 1].map(k => `<g class="shod" transform="translate(${k * 14},-8)">${at(0, 0, .62, slipper(k))}</g>`).join("");
    showPart("glum", false); showPart("gladder");
    sparks(X, -14, 10);
    const [left, right] = feet.querySelectorAll(".shod"), step = (el, x, y, turn = 0) => place(el, x, y, turn);
    /* A little test first. Tap. Tap tap */
    for (const [foot, k] of [[left, -1], [right, 1], [right, 1]]) { animate(.2, t => step(foot, k * 14, -8 - 13 * arc(t), -k * 18 * arc(t))); await wait(.2); Sound.play("tap"); }
    await wait(.2);
    /* Up to join the others, who make room */
    Sound.play("whee");
    const spots = crowd.map(one => one.dataset.spot.split(",").map(Number)), Y = -84;
    await animate(1, t => { const s = smooth(t); place(all, 0, Y * s - 24 * arc(t), 360 * s, mix(1, .92, s)); crowd.forEach((one, i) => { const [x, y, z] = spots[i]; place(one, x, y - 10 * arc(t), 0, z); }); });
    /* And now, the most ridiculous dance anybody has ever seen */
    Sound.play("funky");
    let beat = 0;
    await animate(3.4, t => {
      const b = t * 12, k = Math.sin(b * Math.PI), long = 26 + 22 * Math.abs(Math.sin(b * Math.PI / 2)), wide = 16 + 30 * Math.abs(Math.sin(b * Math.PI / 4));
      place(all, 26 * Math.sin(b * Math.PI / 3), Y - 4 * Math.abs(k), 0, .92);
      place(upper, 9 * k, -6 - long * .34, 15 * Math.sin(b * Math.PI / 2), 1.12 + .13 * k, 1.12 - .13 * k);
      const L = [-wide, long - 8 - 20 * Math.max(0, k)], R = [wide, long - 8 - 20 * Math.max(0, -k)];
      step(left, ...L, 40 * Math.max(0, k)); step(right, ...R, -40 * Math.max(0, -k));
      legs.innerHTML = [[L, -1], [R, 1]].map(([[x, y], q]) => tube(`M${9 * k + q * 11},${-20 - long * .2} Q${x * 1.5},${(y - 20) / 2} ${x},${y - 6}`, M.cream, 7, 5)).join("");
      if (b > beat) { beat += 2; Sound.play("tap"); }
      /* The others stop, and look... and then they have to try it too */
      crowd.forEach((one, i) => { const [x, y, z] = spots[i], go = t > .42 ? 1 : 0; place(one, x + 7 * go * Math.sin(b * Math.PI / 2), y - 9 * go * Math.abs(k), 20 * go * Math.sin(b * Math.PI / 2 + i), z * (1 + .14 * k * go), z * (1 - .14 * k * go)); });
    });
    legs.innerHTML = "";
    step(left, -14, -8); step(right, 14, -8); place(upper, 0, -6, 0, 1.12);
    crowd.forEach((one, i) => place(one, spots[i][0], spots[i][1], 0, spots[i][2]));
    Sound.play("giggle");
    animate(60, t => place(all, 6 * Math.sin(t * 90), Y - 5 * Math.abs(Math.sin(t * 150)), 5 * Math.sin(t * 90), .92));       // they will be at this all night
    await openWay(1.2);
  },
});

/* ============================================================
   ROUND 5: a friend in a very big web, and a spider with a very big heart
   ============================================================ */
const IRON = M.char, hub = [0, -80], spokes = [[-78, -148], [-30, -166], [30, -166], [78, -148], [80, -84], [78, -14], [0, -2], [-78, -14], [-80, -84]];
const ringAt = k => spokes.map(([x, y]) => [mix(hub[0], x, k), mix(hub[1], y, k)]), sag = points => points.map(([x, y], i) => { const [nx, ny] = points[(i + 1) % points.length]; return `${i ? "" : `M${x},${y}`} Q${mix((x + nx) / 2, hub[0], .16)},${mix((y + ny) / 2, hub[1], .16)} ${nx},${ny}`; }).join(" ");
const silk = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="5.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FBF5E4" stroke-width="2.8" stroke-linecap="round"/>`;
const gatepost = x => box(x - 11, -150, 22, 152, M.stone, 2) + box(x - 15, -154, 30, 10, M.stone, 3) + box(x - 15, -8, 30, 11, M.stone, 3) + circle(x, -167, 13, M.stone);
const curl = "M0,0 C0,-14 18,-16 18,-4 C18,4 8,4 9,-2";
const ironwork = line("M-80,-152 Q-40,-196 0,-196 Q40,-196 80,-152", IRON, 6) + shape("M0,-218 l6,11 l-6,8 l-6,-8Z", IRON) + [-1, 1].map(k => `<g transform="translate(${k * 10},-176) scale(${k * 1.2},1.2)">${line(curl, IRON, 4)}</g>`).join("");
/* Half of the gate. It is shut behind the web, and swings open at the end */
const halfGate = k => `<g class="irongate" data-side="${k}" transform="translate(${k * 80},0)">${line(`M0,-144 Q${-k * 40},-132 ${-k * 77},-140 M0,-14 H${-k * 77} ${[4, 28, 52, 76].map(x => `M${-k * x},-146 V-4`).join(" ")}`, IRON, 3.6)}</g>`;
/* She knits. This one was meant to be a hammock */
const FUR = "#6A5D6B", leg = k => [0, 1, 2, 3].map(i => `<g class="wiggly" transform="scale(${k},1)">${line(`M12,${-6 + i * 6} Q${28 - i},${-20 + i * 7} ${31 - i * 2},${2 + i * 7}`, INK, 4)}</g>`).join("");
const spider = `<g class="spider"><g class="thread">${line("M0,-400 V-20", "#FBF5E4", 2.4)}</g><g class="spinny"><g class="hover">${leg(1) + leg(-1) + ellipse(0, 2, 22, 20, FUR) + line("M-10,-17 l-3,-7 M0,-18 v-8 M10,-17 l3,-7", INK, 3) + circle(-9, -5, 9.5, WHITE, thin) + circle(10, -4, 7.5, WHITE, thin) + circle(-6, -4, 4, INK, FLAT) + circle(8, -3, 3.4, INK, FLAT) + `<g class="grin">${shape("M-9,8 Q0,11 10,7 Q8,18 0,18 Q-8,17 -9,8Z", M.ruby, thin) + box(-3, 8.5, 6, 5, WHITE, 1, 'stroke-width="1.8"')}</g>` + at(0, 24, .72, shape("M-3,0 L-14,-7 V7Z M3,0 L14,-7 V7Z", M.moss) + circle(0, 0, 4, M.moss))}</g><g class="wig"></g></g></g>`;
const fluff = r => rows(9, 40, a => circle(Math.cos(a / 57.3) * r * .62, Math.sin(a / 57.3) * r * .55, r * .46, "#FBF5E4", thin)) + circle(0, 0, r * .66, "#FBF5E4", FLAT) + line(`M${-r * .4},0 q${r * .4},${-r * .5} ${r * .7},0 M${-r * .3},${r * .3} q${r * .3},${-r * .3} ${r * .6},0`, "#CFC5AE", 2.4);
const SPIDER_AT = [58, -128];
addScene("gateweb", {
  half: 84, tall: true, friend: [0, -34],
  art: () => gatepost(-92) + gatepost(92) + ironwork + halfGate(-1) + halfGate(1) + `<g class="web">${silk(spokes.map(([x, y]) => `M${hub} L${x},${y}`).join(" "))}${[.38, .64, .92].map(k => silk(sag(ringAt(k)))).join("")}</g>`,
  front: () => `<g class="strands">${["M-78,-22 Q0,-52 80,-32", "M-80,-64 Q-10,-32 72,-10", "M-62,-8 Q6,-58 80,-72"].map(d => `<g class="strand">${silk(d)}</g>`).join("")}</g><g transform="translate(${SPIDER_AT})">${spider}</g>`,
  async solve(prop) {
    const strands = [...$("front").querySelectorAll(".strand")], web = part$("web"), spidey = front$("spider"), spin = front$("spinny");
    await prop.move({ x: X - 70, y: -36, size: .84, turn: 24 }, .7, 30);
    /* Slowly and gently. It all winds up on the broom, like cotton candy */
    const candy = document.createElementNS("http://www.w3.org/2000/svg", "g");
    prop.el.append(candy);
    const sweep = async (from, to, y, size, clear) => {
      Sound.play("sweep");
      await animate(.62, t => { const s = smooth(t); prop.x = X + mix(from, to, s); prop.y = y - 14 * arc(t); prop.turn = mix(24, -24, s) * (from < to ? 1 : -1); prop.draw(); clear(t); candy.innerHTML = at(0, 30, 1, fluff(size + 9 * t)); friend.tilt = 3 * Math.sin(t * 20); friend.draw(); });
    };
    const fade = strand => t => { strand.setAttribute("opacity", 1 - t); };
    candy.setAttribute("stroke", INK);
    await sweep(-66, 62, -34, 8, fade(strands[0]));
    await sweep(62, -60, -58, 17, fade(strands[1]));
    await sweep(-60, 58, -46, 26, t => { strands[2].setAttribute("opacity", 1 - t); });
    strands.forEach(strand => strand.remove());
    /* The broom is very tickly */
    prop.move({ x: X + SPIDER_AT[0] + 6, y: SPIDER_AT[1] - 6, size: .7, turn: -20 }, .4, 20);
    await wait(.4);
    Sound.play("giggle");
    await animate(1, t => { place(spin, 3 * Math.sin(t * 50), 0, 13 * Math.sin(t * 44)); prop.turn = -20 + 9 * Math.sin(t * 40); prop.draw(); });
    /* Whoops */
    Sound.play("boing");
    front$("wig").innerHTML = at(0, -21, .86, fluff(22)) + at(-20, -8, .5, fluff(18)) + at(20, -8, .5, fluff(18));
    candy.remove();
    prop.vanish();
    await animate(1.2, t => { place(spidey, 0, 62 * Math.sin(t * Math.PI * 3) * (1 - t)); place(spin, 0, 0, 360 * smooth(Math.min(1, t * 1.6))); });
    await wait(.15);
    Sound.play("twinkle");
    await animate(.8, t => place(spin, 0, 0, 12 * Math.sin(t * Math.PI * 4), 1 + .08 * arc(t)));     // how do I look?
    friend.mood("happy");
    animate(.6, t => web.setAttribute("opacity", 1 - t)).then(() => web.remove());
    Sound.play("creak");
    animate(1.2, t => $("obstacle").querySelectorAll(".irongate").forEach(gate => gate.setAttribute("transform", `translate(${gate.dataset.side * 80},0) skewY(${gate.dataset.side * -12 * smooth(t)}) scale(${1 - .74 * smooth(t)},1)`)));
    await bringFriend({ x: X - 36, y: 0 }, .7, 9, 34);
    Sound.play("bop");
    await friend.squish();
    stepOut();
    animate(3, t => place(spin, 0, -7 * Math.abs(Math.sin(t * Math.PI * 8)), 9 * Math.sin(t * Math.PI * 8)));      // she is celebrating too
    await hooray();
  },
});

/* ============================================================
   FROM ROOM TO ROOM. The doors are already open by now, so in they go
   ============================================================ */
const throughRoom = async ({ goInside }) => { await blob.hopTo(316); await goInside(); return [316, -50]; };
Object.assign(DEPARTURES, {
  portraithall: throughRoom, crystalparlor: throughRoom, ghostball: throughRoom,
  /* Up the steps, and in through the front doors */
  async mansionfront({ goInside }) {
    await blob.hopTo(X + 60);
    const from = blob.x, floor = SCENERY.manorFloor;
    Sound.play("bop");
    await animate(.7, t => { blob.x = mix(from, X, smooth(t)); blob.y = floor * Math.min(1, t * 2) - (blob.rolls ? 0 : 9 * Math.abs(Math.sin(t * Math.PI * 2))); blob.draw(); });
    await goInside(floor);
    Sound.play("creak");
    return [X, -58];
  },
});
}
