/* ============================================================
   PLAYING IN THE BAY LEVEL. What is in the way in each round, the six new
   objects, how each round is solved, and the two rides: a ferry and a golf cart.
   The backgrounds are in bay.js.

   It works just like pirateplay.js: "half" is how much room it needs on
   each side, "friend" is where a stuck friend sits, "art" is behind the
   friend and "front" is in front, and "solve" plays the ending.
   ============================================================ */

{                                         // everything in here is only for this file
const B = BAY, thin = 'stroke-width="2.5"';
const at = (x, y, size, art, turn = 0) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${size})">${art}</g>`;
const all$ = name => [...$("obstacle").querySelectorAll("." + name)];
const place = (el, x, y, turn = 0, size = 1) => el.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${turn.toFixed(1)}) scale(${size})`);
const show$ = (name, on = true) => all$(name).forEach(el => el.setAttribute("visibility", on ? "visible" : "hidden"));

/* ---------- New objects to choose from ---------- */
/* A white boot on bright orange wheels, with its toe to the right. 0,0 is under the heel */
const skate = `${shape("M-16,-44 H8 V-28 Q27,-27 30,-14 V-9 H-18Z", WHITE) + line("M0,-35 H8 M1,-28 H9", "#D9C9AC", 3.5) + line("M-14,-39 H6", "#E3934A", 5) + shape("M-18,-10 H31 V-4 H-18Z", "#8A5F3E", thin) + circle(-9, 5, 10.5, "#FF8A2A") + circle(23, 5, 10.5, "#FF8A2A") + circle(-9, 5, 3, WHITE, FLAT) + circle(23, 5, 3, WHITE, FLAT)}`;
const reel = `${circle(0, 0, 44, "#AEB6B8")}${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-25" r="10.5" fill="${B.dark}" transform="rotate(${a})"/>`).join("")}${circle(0, 0, 8, B.brass)}`;
Object.assign(ITEMS, {
  ticket: at(0, 0, 1, shape("M-50,-28 H50 V-10 A10,10 0 0 0 50,10 V28 H-50 V10 A10,10 0 0 0 -50,-10Z", "#F6CF6A") + line("M24,-22 V22", INK, 3).replace("/>", ' stroke-dasharray="3 8"/>') + shape("M-38,6 H14 L6,18 H-30Z", WHITE) + shape("M-26,6 V-6 H2 V6Z", B.ocean) + shape("M-16,-6 V-16 H-6 V-6Z", B.clay) + star(37, 0, 7, B.clay, thin), -14),
  putter: line("M22,-50 L-16,34", INK, 12) + line("M22,-50 L-16,34", "#C9D3D8", 6) + line("M22,-50 L10,-24", INK, 17) + line("M22,-50 L10,-24", B.clay, 11) + shape("M-10,28 L-20,48 H-46 Q-52,34 -40,32Z", "#8E9BA3"),
  cartkey: `<g transform="rotate(-24)">${shape("M-20,-44 H20 Q26,-44 26,-36 V-16 Q26,-8 18,-8 H-18 Q-26,-8 -26,-16 V-36 Q-26,-44 -20,-44Z", B.navy) + circle(0, -34, 5, WHITE, thin) + shape("M-7,-8 H7 V34 L0,42 L-7,34Z", "#D5DBDD") + line("M7,8 h6 M7,18 h8 M7,28 h5", INK, 5)}</g>` + line("M-14,-32 Q-40,-34 -36,-10", INK, 4) + circle(-34, 8, 19, WHITE) + [[-40, 2], [-31, 1], [-36, 11], [-27, 10]].map(([x, y]) => circle(x, y, 2, "#C9BFA8", FLAT)).join(""),
  fishfood: shape("M-28,-24 H28 V36 Q28,44 20,44 H-20 Q-28,44 -28,36Z", "#F2812E") + box(-32, -42, 64, 20, WHITE, 6) + [-12, 0, 12].map(x => circle(x, -32, 2.6, INK, FLAT)).join("") + ellipse(0, 10, 22, 18, "#CDEBEE", thin) + shape("M-15,10 C-8,-1 6,-1 11,10 C6,21 -8,21 -15,10Z M9,10 L18,2 V18Z", "#F6B73C", thin) + circle(-7, 8, 2.2, INK, FLAT) + [[-38, -52], [-22, -55], [36, -50]].map(([x, y]) => ellipse(x, y, 4.5, 3, "#C8714F", thin)).join(""),
  filmreel: reel + line("M34,28 Q52,40 40,52 H-6", INK, 15) + line("M34,28 Q52,40 40,52 H-6", "#6B5A52", 9) + line("M34,28 Q52,40 40,52 H-6", WHITE, 2.5).replace("/>", ' stroke-dasharray="4 7"/>'),
  skates: at(-18, 14, 1.02, skate) + at(8, 34, 1.02, skate),
  suitcase: box(-42, -14, 84, 58, B.clay, 9) + line("M-14,-14 V-26 Q-14,-32 -8,-32 H8 Q14,-32 14,-26 V-14", INK, 10) + line("M-14,-14 V-26 Q-14,-32 -8,-32 H8 Q14,-32 14,-26 V-14", B.brass, 4) + shape("M-28,-14 H-18 V44 H-28Z M18,-14 H28 V44 H18Z", B.cream, thin) + circle(0, 16, 12, B.sky, thin) + shape("M-9,20 H9 L5,25 H-5Z M-1,18 V8 L-7,18Z", WHITE, 'stroke-width="2"'),
});

/* ============================================================
   RIDES. "back" goes behind whoever is riding, and "front" goes in front.
   seat = where their feet are, and how big they are in it
   ============================================================ */
function rideWith(back, front, seat) {
  const behind = back.nodeType ? back : document.createElementNS("http://www.w3.org/2000/svg", "g"), ahead = front.nodeType ? front : addEffect(inked(front, 3));
  if (!back.nodeType) { behind.innerHTML = inked(back, 3); $("obstacle").append(behind); }
  return (x, y, tilt = 0, size = 1) => {
    const a = tilt * Math.PI / 180, sx = seat.x * size, sy = seat.y * size;
    for (const el of [behind, ahead]) place(el, x, y, tilt, size);
    Object.assign(blob, { x: x + sx * Math.cos(a) - sy * Math.sin(a), y: y + sx * Math.sin(a) + sy * Math.cos(a), tilt, wide: seat.size * size, tall: seat.size * size });
    blob.draw();
  };
}

/* ============================================================
   ROUND 1: the ticket taker is a pelican
   ============================================================ */
const PELICAN = "#F4EEDF", BEAK = "#F0A548";
const pelican = `<g class="pelican">${line("M-7,-6 V4 M8,-6 V4", BEAK, 5)}${shape("M-30,-14 C-40,-34 -20,-46 0,-44 C24,-42 32,-26 26,-12 C16,0 -20,2 -30,-14Z", PELICAN)}${shape("M-30,-16 Q-46,-18 -48,-28 Q-34,-32 -22,-28Z", "#B9C3C4", thin)}${shape("M-16,-34 C-4,-38 14,-34 14,-22 C8,-10 -14,-12 -16,-34Z", "#B9C3C4", thin)}
  ${shape("M-4,-38 C-12,-56 -10,-84 8,-86 C24,-86 28,-70 20,-60 C14,-52 16,-44 18,-38Z", PELICAN)}<g class="jaw">${shape("M4,-68 L-52,-60 Q-40,-36 -14,-42 Q2,-48 4,-68Z", BEAK)}</g>${shape("M6,-74 L-56,-64 L-52,-58 L4,-64Z", "#F6BE6B")}
  <g class="sad">${circle(8, -74, 4.4, INK, FLAT)}${line("M2,-83 L13,-81", INK, 3)}</g><g class="glad" visibility="hidden">${line("M3,-73 Q8,-80 13,-73", INK, 3.6)}</g>
  ${shape("M-8,-86 Q-6,-102 10,-102 Q26,-102 26,-86Z", WHITE)}${shape("M-14,-85 Q8,-94 28,-85 L26,-79 Q8,-87 -12,-79Z", B.navy)}${circle(9, -94, 4, B.brass, thin)}</g>`;
addScene("ferrygate", {
  half: 62, tall: true,
  art: () => at(-6, 0, 1, box(-24, -34, 48, 36, B.ocean, 4) + box(-30, -42, 60, 11, B.cream, 3) + circle(0, -15, 9, B.brass, thin)) + at(-6, -45, 1, pelican) + thought(at(0, 0, .42, ITEMS.ticket)) +
    `<g class="post">${box(40, -58, 13, 60, B.navy, 3)}${circle(46.5, -62, 9, RED)}<g class="lamp" visibility="hidden">${circle(46.5, -62, 9, "#7CC06A")}</g></g><g class="arm">${[0, 1, 2, 3].map(i => box(46 - 16 * (i + 1) - 14, -30, 16, 10, i % 2 ? WHITE : RED, 0, thin)).join("")}</g>`,
  async solve(prop) {
    await prop.move({ x: OBSTACLE_X - 48, y: -106, size: .5, turn: 0 }, .7, 40);
    const jaw = part$("jaw"), bird = part$("pelican");
    jaw.setAttribute("transform", "translate(2,7)");
    await wait(.15);
    prop.move({ x: OBSTACLE_X - 26, y: -96, size: .2 }, .2).then(() => prop.el.remove());
    await wait(.2);
    hideEvery("sad"); showEvery("glad");
    for (let i = 0; i < 3; i++) {                                        // chomp, chomp, chomp
      Sound.play(i < 2 ? "bite" : "gulp");
      await animate(.22, t => { jaw.setAttribute("transform", `translate(0,${7 * arc(t)})`); bird.setAttribute("transform", `rotate(${4 * arc(t)})`); });
    }
    /* Every punched hole comes out as confetti */
    Sound.play("pop");
    burst(OBSTACLE_X - 60, -108, 12, ["#F6CF6A", WHITE, B.clay], { fast: 110, fall: 260, seconds: .9, size: 4 });
    await wait(.3);
    show$("lamp");
    Sound.play("unlock");
    await wait(.25);
    Sound.play("creak");
    await animate(.7, t => part$("arm").setAttribute("transform", `rotate(${82 * smooth(t)} 46 -25)`));
    await animate(.5, t => { bird.setAttribute("transform", `translate(0,${-10 * Math.abs(Math.sin(t * Math.PI * 2))})`); });
  },
});

/* ============================================================
   ROUND 2: somebody lives in that hole
   ============================================================ */
const BALL_AT = [-46, 16], HOLE_AT = [48, 18], FUR = "#B98253";
const golfBall = circle(0, -9, 10, WHITE, 'stroke-width="3.5"') + [[-4, -12], [3, -13], [0, -6], [5, -7]].map(([x, y]) => circle(x, y, 1.3, "#C9BFA8", FLAT)).join("");
const gopher = `<g class="digger1">${shape("M-22,14 V-18 C-24,-52 24,-52 22,-18 V14Z", FUR)}${circle(-17, -40, 7, FUR) + circle(17, -40, 7, FUR)}${ellipse(0, -14, 14, 11, "#EBCDA3", thin)}${circle(-9, -28, 6.5, WHITE, thin) + circle(9, -28, 6.5, WHITE, thin)}${circle(-10, -27, 3, INK, FLAT) + circle(8, -27, 3, INK, FLAT)}${ellipse(0, -19, 5, 3.6, INK, FLAT)}${box(-5, -13, 5, 8, WHITE, 1, 'stroke-width="2"') + box(0, -13, 5, 8, WHITE, 1, 'stroke-width="2"')}</g>`;
addScene("minigolf", {
  half: 66,
  art: () => at(26, 0, 1, line("M22,14 V-104", INK, 8) + line("M22,14 V-104", WHITE, 4) + `<g class="golfflag">${shape("M24,-104 L70,-88 L24,-70Z", RED)}</g>`) + ellipse(HOLE_AT[0], HOLE_AT[1], 27, 10, "#2F4A34") +
    `<g class="aim">${line(`M${BALL_AT[0] + 20},${BALL_AT[1] - 2} H${HOLE_AT[0] - 34}`, WHITE, 4).replace("/>", ' stroke-dasharray="1 13"/>') + ellipse(BALL_AT[0], BALL_AT[1] + 1, 12, 4, "#4C8A58", FLAT)}</g>` + `<clipPath id="holeclip"><path d="M-60,-200 H160 V${HOLE_AT[1]} H${HOLE_AT[0] + 27} A27,10 0 0 1 ${HOLE_AT[0] - 27},${HOLE_AT[1]} H-60Z"/></clipPath><g clip-path="url(#holeclip)"><g class="gopher" transform="translate(${HOLE_AT[0]},${HOLE_AT[1] + 62})">${gopher}</g></g><g class="ball" transform="translate(${BALL_AT})">${golfBall}</g>`,
  async solve(prop) {
    const ball = part$("ball"), hidden = part$("gopher"), [bx, by] = BALL_AT, [hx, hy] = HOLE_AT, X = OBSTACLE_X;
    /* The player walks up and takes a swing. One... two... */
    blob.hopTo(X + bx - 60);
    const swing = a => prop.el.setAttribute("transform", `translate(${X + bx - 4},${by - 62}) rotate(${a}) translate(-14,28) scale(.86)`);
    await prop.move({ x: X + bx - 18, y: by - 34, size: .86, turn: 0 }, .8, 40);
    for (const back of [16, 26]) { Sound.play("tap"); await animate(.45, t => { swing(back * arc(t)); blob.tilt = -5 * arc(t); blob.draw(); }); }
    await animate(.4, t => { swing(52 * smooth(t)); blob.tilt = -9 * smooth(t); blob.draw(); });
    await animate(.13, t => { swing(mix(52, -14, t)); blob.tilt = mix(-9, 6, t); blob.draw(); });
    Sound.play("putt");
    part$("aim").remove();
    animate(.4, t => { swing(-14 - 26 * smooth(t)); blob.tilt = 6 * (1 - t); blob.draw(); }).then(() => prop.vanish());
    await animate(.95, t => place(ball, mix(bx, hx - 27, 1 - (1 - t) ** 2), by, 540 * t));
    /* Around the edge, and around, and... */
    Sound.play("drip");
    await animate(1.1, t => { const a = Math.PI + t * Math.PI * 4, r = 1 - .55 * t; place(ball, hx + 27 * r * Math.cos(a), hy + 9 * r * Math.sin(a), 540 + 700 * t); });
    Sound.play("clunk");
    await animate(.18, t => place(ball, hx, hy + 20 * t, 0, 1 - .9 * t));
    ball.setAttribute("visibility", "hidden");
    await wait(.5);
    /* Whose ball is this? */
    Sound.play("squeak");
    hidden.insertAdjacentHTML("beforeend", at(0, -44, 1.05, golfBall));
    const up = high => place(hidden, hx, hy + 62 - high);
    await animate(.3, t => up(70 * smooth(t) + 10 * arc(t)));
    await wait(.55);
    Sound.play("fanfare");
    burst(X + hx, hy - 60, 26, CONFETTI, { fast: 150, fall: 180, seconds: 1.6, size: 5, paper: true });
    blob.mood("giggle");
    await animate(1.6, t => {                          // the happiest gopher on the whole island
      hidden.setAttribute("transform", `translate(${hx},${hy - 8 - 12 * Math.abs(Math.sin(t * Math.PI * 4))}) rotate(${12 * Math.sin(t * Math.PI * 4)}) scale(${t > .5 ? -1 : 1},1)`);
      part$("golfflag").setAttribute("transform", `rotate(${5 * Math.sin(t * Math.PI * 8)} 24 -86)`);
    });
    Sound.play("pop");
    await animate(.2, t => up(70 * (1 - t)));
    hidden.remove();
    await blob.hopTo(X - 80);
  },
});

/* ============================================================
   ROUND 3: the golf cart is fast asleep
   ============================================================ */
/* 0,0 is on the road, in the middle. It points to the right */
const wheelOf = x => `<g transform="translate(${x},-13)"><g class="cartwheel">${circle(0, 0, 14, "#3B3A3C") + circle(0, 0, 6.5, B.cream, thin) + line("M0,-6 V6 M-6,0 H6", "#8E8A84", 2)}</g></g>`;
const CART = {
  back: box(-52, -122, 7, 84, B.white, 2) + box(42, -122, 7, 84, B.white, 2) + shape("M-48,-38 V-74 Q-48,-80 -42,-80 H-36 Q-30,-80 -30,-74 V-38Z", B.clay) + shape("M-66,-120 Q-64,-134 -48,-134 H48 Q64,-134 66,-120Z", B.teal) + line("M-60,-124 H60", B.cream, 4),
  front: shape("M-68,-14 V-34 Q-68,-44 -56,-44 H14 L22,-32 H34 L46,-60 Q50,-66 58,-62 Q74,-52 74,-30 V-14Z", B.white) + shape("M-68,-22 H74 V-13 H-68Z", B.teal, thin) + line("M40,-58 L28,-72 M20,-66 L35,-78", INK, 5) + ellipse(69, -40, 5, 8, "#FFE08A", thin) + `<g class="keyhole">${circle(50, -46, 6, B.brass, thin) + line("M50,-48 V-44", INK, 3)}</g>` + wheelOf(-42) + wheelOf(48),
};
const CART_SEAT = { x: -4, y: -30, size: .7 };
const spin$ = turn => document.querySelectorAll("#scene .cartwheel").forEach(w => w.setAttribute("transform", `rotate(${turn})`));
const snooze = [0, 1, 2].map(i => `<g transform="translate(${-70 - i * 3},-54)"><g class="cannonpuff" style="animation-delay:${-i * 1.1}s">${circle(-6, -6, 9, "#D8DCD8", FLAT) + circle(-17, -12, 7, "#E6E8E2", FLAT)}</g></g>`).join("");
addScene("golfcart", {
  half: 78, tall: true,
  art: () => `<g class="sad">${snooze}</g><g class="cartback">${CART.back}</g><g class="cartfront">${CART.front}</g>` + at(48, 52, 1, thought(circle(0, -4, 9, B.brass, thin) + shape("M-4,-3 h8 l3,14 h-14Z", B.brass, thin) + circle(0, -4, 3, INK, FLAT))),
  async solve(prop) {
    const both = [part$("cartback"), part$("cartfront")], X = OBSTACLE_X;
    await prop.move({ x: X + 50, y: -84, size: .5, turn: 0 }, .7, 50);
    await prop.move({ y: -58, size: .34 }, .25);
    Sound.play("clunk");
    const turnKey = a => prop.el.setAttribute("transform", `translate(${X + 50},-58) rotate(${a}) scale(.34)`);
    for (const shake of [2, 4]) {                      // nearly... nearly...
      await animate(.2, t => turnKey(40 * smooth(t)));
      Sound.play("rattle");
      await animate(.5, t => both.forEach(b => b.setAttribute("transform", `translate(0,${-shake * Math.abs(Math.sin(t * 40)) * (1 - t)})`)));
      turnKey(0);
      await wait(.15);
    }
    await animate(.2, t => turnKey(80 * smooth(t)));
    hideEvery("sad");
    Sound.play("engine");
    prop.vanish();
    burst(X - 74, -24, 12, ["#D8DCD8", "#E6E8E2"], { fast: 70, fall: -40, seconds: .9, size: 9 });
    await animate(1, t => both.forEach(b => b.setAttribute("transform", `translate(0,${-2 * Math.abs(Math.sin(t * 60))}) rotate(${-7 * arc(Math.min(1, t * 1.6))} -42 0)`)));      // up on two wheels!
    both.forEach(b => b.setAttribute("transform", ""));
    Sound.play("honk");
    await wait(.4);
  },
});

/* ============================================================
   ROUND 4: nobody comes to the window without a snack
   ============================================================ */
const fish = (color, goofy) => `${shape("M22,0 L46,-17 Q40,0 46,17Z", color)}${shape("M-4,-19 Q8,-34 18,-14Z M0,18 Q8,30 16,14Z", deeper(color, .1), thin)}${shape("M-34,0 C-24,-26 12,-26 28,0 C12,26 -24,26 -34,0Z", color)}${line("M4,-16 Q12,0 4,16", deeper(color, .2), 3.5)}${goofy ? "" : circle(-15, -5, 6.5, WHITE, thin) + circle(-17, -5, 3, INK, FLAT) + line("M-30,7 q5,5 11,1", INK, 2.8)}`;
/* Face to face, and very, very close */
const goofyFace = `<g class="goofy">${shape("M-46,-10 L-72,-30 Q-66,0 -72,26Z M46,-10 L72,-30 Q66,0 72,26Z", "#E87A2C")}${shape("M-14,-46 Q0,-72 16,-46Z", "#E87A2C")}${ellipse(0, 0, 52, 48, "#F49A3E")}${ellipse(-26, 18, 9, 6, "#F7B77A", FLAT) + ellipse(26, 18, 9, 6, "#F7B77A", FLAT)}${circle(-21, -14, 19, WHITE) + circle(21, -14, 19, WHITE)}<g class="pupils">${circle(-14, -10, 7.5, INK, FLAT) + circle(27, -19, 7.5, INK, FLAT)}</g>${ellipse(0, 25, 16, 11, "#F7B77A")}${ellipse(0, 25, 8, 5, "#8A3B22", thin)}</g>`;
const GLASS = { x: -46, y: -168, w: 112, h: 104 }, SHY = [[-18, -128, .3], [6, -116, .26], [26, -134, .3], [44, -118, .24]];
addScene("fishwindow", {
  half: 62, tall: true,
  art: () => SCENERY.seaWindow(GLASS.x, GLASS.y, GLASS.w, GLASS.h, SCENERY.weed(-30, -62, 80) + SCENERY.weed(54, -62, 64, 2) + `<g class="far">${SHY.map(([x, y, s], i) => `<g class="fishy" transform="translate(${x},${y}) scale(${-s},${s})"><g class="bobber" style="animation-delay:-${i * .5}s">${fish(["#F2812E", "#F6A33C"][i % 2])}</g></g>`).join("")}</g><g class="near"></g>`) +
    at(-24, 0, 1, box(-17, -48, 34, 50, "#2B5F86", 6) + shape("M-26,-66 H26 L13,-44 H-13Z", B.brass) + circle(0, -22, 9, "#7CC4D0", thin)) + at(6, 30, 1, thought([[-9, -3], [2, 4], [8, -5], [-2, -8], [-6, 6]].map(([x, y]) => ellipse(x, y, 4, 2.8, B.clay, 'stroke-width="2"')).join(""))),
  async solve(prop) {
    const X = OBSTACLE_X, near = part$("near");
    await prop.move({ x: X - 24, y: -100, size: .6, turn: 0 }, .6, 40);
    await prop.move({ turn: 150 }, .25);
    for (let i = 0; i < 3; i++) {                                        // shake, shake, shake
      Sound.play("shake");
      burst(X - 24, -80, 5, [B.clay, "#E0A050"], { fast: 14, fall: 260, seconds: .4, size: 3 });
      await animate(.22, t => { prop.y = -100 + 9 * arc(t); prop.draw(); });
    }
    prop.vanish();
    hideEvery("sad");
    Sound.play("gurgle");
    near.innerHTML = `<g class="flakes">${[[-26, 0], [-8, 14], [12, 4], [30, 18], [48, 6], [2, 28], [38, 32]].map(([x, y]) => ellipse(x, -160 + y, 4, 2.8, B.clay, 'stroke-width="2"')).join("")}</g>`;
    const flakes = part$("flakes"), shoal = all$("fishy");
    animate(1.4, t => flakes.setAttribute("transform", `translate(${4 * Math.sin(t * 9)},${46 * t})`));
    await wait(.7);
    /* Did somebody say lunch? */
    Sound.play("whee");
    const to = [[-22, -138, .62], [44, -138, -.62], [-20, -94, .56], [46, -92, -.56]];
    await animate(1, t => shoal.forEach((f, i) => { const s = smooth(Math.min(1, t * (1 + i * .08))), [x, y, z] = SHY[i], [a, b, c] = to[i]; f.setAttribute("transform", `translate(${mix(x, a, s)},${mix(y, b, s) - 10 * Math.sin(t * 12 + i)}) scale(${c < 0 ? mix(-z, .56, s) : mix(-z, -c, s)},${mix(z, Math.abs(c), s)})`); }));
    Sound.play("munch");
    flakes.remove();
    await wait(.55);
    /* And then there is this one */
    near.innerHTML = `<g class="hello" transform="translate(10,-20)">${goofyFace}</g>`;
    const him = part$("hello"), eyes = part$("pupils");
    await animate(.7, t => place(him, 10, mix(0, -112, smooth(t)), 0, mix(.5, .94, smooth(t))));
    Sound.play("squeak");
    await animate(.25, t => him.setAttribute("transform", `translate(10,-112) scale(${.94 + .1 * arc(t)},${.94 - .08 * arc(t)})`));      // bonk
    blob.look(0);
    await wait(.7);
    Sound.play("bop");
    await animate(1.1, t => eyes.setAttribute("transform", `translate(${-6 * Math.sin(t * Math.PI * 2)},${5 * Math.sin(t * Math.PI * 4)})`));
    Sound.play("pop");
    burst(X + 10, -100, 6, ["#D9F2F4", WHITE], { fast: 40, fall: -120, seconds: 1, size: 6 });
    await animate(.6, t => him.setAttribute("transform", `translate(10,-112) scale(${.94 + .06 * Math.sin(t * Math.PI * 4)},${.94 - .06 * Math.sin(t * Math.PI * 4)})`));
  },
});

/* ============================================================
   ROUND 5: the picture show, with nothing to show
   ============================================================ */
/* Somebody from the movies. Not one of the main characters */
const starlet = face => `<g class="hero">${ellipse(-10, 0, 8, 4, "#5C5048") + ellipse(10, 0, 8, 4, "#5C5048")}${shape("M-21,-2 C-27,-28 -18,-46 0,-46 C18,-46 27,-28 21,-2 Q0,4 -21,-2Z", "#B8AD98")}${circle(-6, -30, 6, WHITE, thin) + circle(9, -30, 6, WHITE, thin) + circle(-4, -30, 2.8, INK, FLAT) + circle(11, -30, 2.8, INK, FLAT)}<g class="grin">${line("M-5,-18 Q3,-11 11,-19", INK, 3)}</g><g class="yum" visibility="hidden">${shape("M-7,-19 Q3,-15 13,-20 Q11,-6 3,-6 Q-5,-6 -7,-19Z", "#5C5048", thin)}${ellipse(4, -6, 5, 6, "#D9B9A8", thin)}</g></g>`;
const movieCone = shape("M-11,-20 L0,8 L11,-20Z", "#A08C6C", thin) + line("M-7,-14 L4,-4 M7,-14 L-3,-4", "#7D6A4E", 2) + circle(0, -28, 13, "#F6EFDF", thin) + circle(3, -43, 4, "#8E6A5C", thin);
const projector = `${line("M-4,-36 L-24,2 M4,-36 L26,2 M0,-36 V2", INK, 9) + line("M-4,-36 L-24,2 M4,-36 L26,2 M0,-36 V2", "#8A5F3E", 4)}${box(-24, -66, 48, 32, "#5F6F78", 5)}${box(-40, -58, 17, 15, "#45535B", 3)}${circle(9, -50, 8, B.brass, thin)}${line("M-8,-66 L-14,-80 M14,-66 L20,-78", INK, 6)}`;
addScene("moviereel", {
  half: 58, tall: true,
  art: () => { const { x, y, w, h } = SCENERY.screen, a = x - OBSTACLE_X; return `<clipPath id="moviescreen"><rect x="${a}" y="${y}" width="${w}" height="${h}" rx="4"/></clipPath><g class="beam" visibility="hidden" opacity=".28">${shape(`M-26,-42 L${a + 10},${y + h} L${a + w - 10},${y + h}Z`, "#FFF3CC", FLAT)}</g><g clip-path="url(#moviescreen)"><g class="film" transform="translate(${a + w / 2},${y + h - 14})"></g></g><g class="blank">${at(a + w / 2, y + h / 2, .56, `<g class="glimmer"><circle r="44" fill="none" stroke="#C9B78F" stroke-width="7" stroke-dasharray="11 12"/><circle r="8" fill="#C9B78F" ${FLAT}/></g>`)}</g>` +
    at(6, 0, .8, projector) + `<g class="reel1" transform="translate(-6,-66)">${at(0, 0, .34, reel)}</g><g class="bareaxle">${circle(23, -64, 4, B.brass, thin)}<circle cx="23" cy="-64" r="15" fill="none" stroke="${B.cream}" stroke-width="3.5" stroke-dasharray="6 7"/></g>`; },
  async solve(prop) {
    const X = OBSTACLE_X, film = part$("film"), first = part$("reel1");
    await prop.move({ x: X + 23, y: -110, size: .5, turn: 0 }, .7, 30);
    await prop.move({ y: -64, size: .34 }, .25);
    Sound.play("clunk");
    part$("bareaxle").remove();
    const second = addEffect(inked(at(0, 0, .34, reel), 3));
    prop.el.remove();
    let playing = true;
    const spinReels = t => { place(first, -6, -66, t * 220); place(second, X + 23, -64, t * 220); };
    spinReels(0);
    await wait(.25);
    part$("blank").remove(); show$("beam");
    /* The movie: "The Runaway Cone" */
    const cone = art => film.querySelector(".cone").setAttribute("transform", art);
    film.innerHTML = box(-90, -92, 180, 82, "#DDD2BA", 0, FLAT) + shape("M-90,-10 V-34 Q-50,-54 -10,-34 T90,-36 V-10Z", "#BFB398", FLAT) + box(-90, -10, 180, 30, "#8F836F", 0, FLAT) + circle(56, -68, 9, "#F6EFDF", FLAT) + `<g class="chaser">${starlet()}</g><g class="cone">${movieCone}</g>`;
    const chaser = film.querySelector(".chaser"), reelTime = (seconds, draw) => { const began = performance.now(); return animate(seconds, t => { spinReels((performance.now() - began) / 1000); film.setAttribute("opacity", .94 + .06 * Math.sin(t * 90)); draw(t); }); };
    const hero = (x, y, tilt = 0, way = 1, size = 1) => chaser.setAttribute("transform", `translate(${x},${y}) rotate(${tilt}) scale(${way * size},${size})`);
    Sound.play("reel");
    await reelTime(1.5, t => { const x = mix(-120, 130, t); cone(`translate(${x + 42},${-12 - 12 * Math.abs(Math.sin(t * 15))}) rotate(${14 * Math.sin(t * 20)})`); hero(x, -9 * Math.abs(Math.sin(t * 22)), 9); });
    Sound.play("reel");
    await reelTime(1.3, t => { const x = mix(120, -130, t); cone(`translate(${x + 44},${-12 - 12 * Math.abs(Math.sin(t * 15))}) rotate(${-14 * Math.sin(t * 20)})`); hero(x, -9 * Math.abs(Math.sin(t * 22)), -9, -1); });      // now it is chasing him
    await reelTime(.7, t => { hero(mix(-110, 0, smooth(t)), -7 * Math.abs(Math.sin(t * 14)), 5); cone("translate(0,-200)"); });
    await reelTime(.6, () => hero(0, 0, 5 * Math.sin(performance.now() / 90)));                    // where did it go?
    Sound.play("whee");
    await reelTime(.55, t => cone(`translate(0,${mix(-190, -78, t * t)}) rotate(180)`));
    Sound.play("squelch");
    burst(X + SCENERY.screen.x + SCENERY.screen.w / 2 - X, -150, 9, ["#F6EFDF", WHITE], { fast: 60, fall: 160, seconds: .7, size: 4 });
    film.querySelector(".grin").remove(); film.querySelector(".yum").setAttribute("visibility", "visible");
    blob.mood("giggle");
    Sound.play("giggle");
    await reelTime(1.5, t => { const y = -6 * Math.abs(Math.sin(t * 12)); hero(0, y, 6 * Math.sin(t * 12)); cone(`translate(0,${-78 + y}) rotate(${180 + 6 * Math.sin(t * 12)})`); });
    Sound.play("fanfare");
    await wait(.7);
  },
});

/* ============================================================
   ROUND 6: everybody skates
   ============================================================ */
/* Skates go on the feet, and move with whoever is wearing them. A wheelchair already has the best wheels in the room */
const FEET = { chihuahua: 17, aussie: 17, shaggy: 18 };
function wearSkates(actor) {
  if (actor.rolls) return;
  const apart = FEET[actor.who] || 21, g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", "wheels");
  g.innerHTML = inked(at(-apart - 3, 4, .48, skate) + at(apart - 5, 4, .48, skate), 4);
  $(actor.el).firstChild.append(g);
}
/* Around and around, one on each side of the circle */
const glide = (seconds, laps, middle, wideness, all) => animate(seconds, t => all.forEach((who, i) => {
  const a = t * Math.PI * 2 * laps + (i ? Math.PI * 2 * i / all.length : 0) + Math.PI, grow = smooth(Math.min(1, t * 5)) * smooth(Math.min(1, (1 - t) * 5)), home = who.home;
  who.x = mix(home, middle + wideness * Math.cos(a), grow); who.y = 13 * Math.sin(a) * grow; who.tilt = -8 * Math.sin(a) * grow; who.draw();
}));
const twirl = (seconds, turns, all) => animate(seconds, t => { for (const who of all) { const c = Math.cos(smooth(t) * Math.PI * 2 * turns); who.wide = Math.sign(c || 1) * Math.max(.12, Math.abs(c)); who.y = -14 * arc(t); who.draw(); } }).then(() => { for (const who of all) { who.wide = 1; who.y = 0; who.draw(); } });
const BENCH = -24;
addScene("skatebench", {
  half: 60, friend: [8, BENCH], tall: true,
  art: () => box(-46, BENCH - 4, 112, 12, "#A8683C", 4) + box(-36, BENCH + 7, 9, 22, "#8A5F3E", 2) + box(46, BENCH + 7, 9, 22, "#8A5F3E", 2) + at(24, -14, .8, thought(at(-2, 9, .5, skate))),
  front: () => "",
  async solve(prop) {
    const X = OBSTACLE_X;
    await prop.move({ x: X + 4, y: -8, size: .62, turn: 0 }, .7, 60);
    Sound.play("pop");
    hideEvery("sad");
    prop.el.remove();
    wearSkates(friend);
    friend.mood("happy");
    await friend.squish(.4);
    if (friend.rolls) burst(friend.x, 0, 8, ["#F2812E", WHITE], { fast: 70, fall: 60, seconds: .7, size: 5, draw: (size, color) => star(0, 0, size, color) });
    /* ...and a pair for you */
    const mine = newProp("skates", X + 4, -30, .01);
    await mine.move({ x: blob.x, y: -8, size: .62 }, .7, 90);
    Sound.play("pop");
    mine.el.remove();
    wearSkates(blob);
    blob.mood("happy");
    await blob.squish(.4);
    /* The first few steps are always like this */
    Sound.play("whee");
    await bringFriend({ x: X + 26, y: 0 }, .7, 0, 30);
    await animate(1.1, t => { friend.x = X + 26 + 12 * Math.sin(t * 12) * (1 - t); friend.tilt = 20 * Math.sin(t * 16) * (1 - t); friend.draw(); blob.tilt = -14 * Math.sin(t * 14) * (1 - t); blob.draw(); });
    blob.home = blob.x; friend.home = friend.x;
    Sound.play("waltz");
    blob.mood("giggle"); friend.mood("giggle");
    await glide(3.4, 2, 180, 92, [blob, friend]);
    await hooray();
    /* A treat rolls in, on skates of its own */
    const treat = $("snack");
    treat.innerHTML = `<g transform="translate(${SNACK_X},0)">${at(-9, -2, .5, inked(skate, 5)) + at(0, -22, 1, snackArt("icecream"))}</g>`;
    treat.removeAttribute("visibility");
    Sound.play("whee");
    await animate(.8, t => treat.setAttribute("transform", `translate(${180 * (1 - smooth(t))},0)`));
    treat.removeAttribute("transform");
  },
});
/* After the treat: once more around the floor, with a spin at the end */
ENDINGS.ballroom = { async treat() {
  const all = [blob, ...pals()];
  for (const who of all) { who.home = who.x; who.mood("giggle"); }
  Sound.play("sparkle");
  burst(180, -150, 30, CONFETTI, { fast: 170, fall: 120, seconds: 2.4, size: 5, paper: true });
  await glide(2.4, 1, 180, 96, all);
  Sound.play("whee");
  await twirl(1.1, 2, all);
} };

/* ============================================================
   ON THE WAY. Two of the ways out are a ride (throughDoor in pirateplay.js)
   ============================================================ */
const dolphinArt = shape("M-34,8 L-54,18 Q-50,6 -56,-6 Q-42,-6 -34,2Z M2,-15 Q0,-30 -12,-33 Q14,-33 20,-12Z", "#7FA6BA") + shape("M-40,6 C-26,-18 12,-24 30,-10 Q34,-6 34,-3 L50,0 Q54,4 48,6 L32,9 C12,18 -18,14 -40,6Z", "#7FA6BA") + shape("M-26,9 C-8,5 14,4 33,6 C14,17 -10,15 -26,9Z", "#E4F0F2", FLAT) + shape("M6,11 Q4,24 -8,27 Q-8,16 -4,11Z", "#7FA6BA", thin) + circle(25, -5, 3, INK, FLAT) + line("M33,4 Q38,6 47,3", INK, 2.4);
/* Up the ramp, onto the ferry, and across the water */
DEPARTURES.ferrydock = async ({ openDoor, goInside, darken, lighten }) => {
  await openDoor();
  await blob.hopTo(256);
  await animate(.6, t => { blob.x = mix(256, 316, t); blob.y = -14 * Math.min(1, t * 1.8) - (blob.rolls ? 0 : 5 * Math.abs(Math.sin(t * Math.PI * 2))); blob.draw(); });
  await goInside(-14, .3);
  Sound.play("ferryhorn");
  await darken(316, -50);
  setScene("crossing");
  blob.start(-300);
  blob.mood("happy");
  const move = rideWith(SCENERY.ferry.behind, SCENERY.ferry.rail, { x: 4, y: -106, size: 1.3 }), start = view.left - 40, dolphin = addEffect(inked(dolphinArt, 3));
  place(dolphin, -500, 0);
  const sail = t => move(mix(start, 78, t), -14 + 2.5 * Math.sin(t * 26), 1.2 * Math.sin(t * 20), .42);
  sail(0);
  lighten(120, -60);
  let splashed = 0;
  await animate(5, t => {
    sail(1 - (1 - t) ** 1.7);
    const leap = (t * 3.2) % 1, x = mix(40, 250, t);
    place(dolphin, x + 40 * leap, 62 - 74 * arc(leap), mix(-42, 42, leap), .8);
    dolphin.setAttribute("opacity", leap > .94 || leap < .04 ? 0 : 1);
    if (Math.floor(t * 3.2) > splashed) { splashed++; Sound.play("splash"); burst(x + 40, 60, 7, [B.foam, WHITE], { fast: 80, fall: 260, seconds: .6, size: 4 }); }
  });
  dolphin.remove();
  Sound.play("ferryhorn");
  blob.mood("giggle");
  await animate(.9, t => { sail(1); blob.y -= 7 * Math.abs(Math.sin(t * Math.PI * 3)); blob.draw(); });      // here we are!
  return [230, -70];
};

/* Into the cart, along the road, and down the hill to the water */
const ROAD = x => x < -40 ? -88 : x > 190 ? 11 : (() => { const t = (x + 40) / 230; return mix(-88, 11, t * t * (3 - 2 * t)); })();
DEPARTURES.hillroad = async ({ darken, lighten }) => {
  const X = OBSTACLE_X, front = part$("cartfront"), box1 = addEffect(""), y0 = 0;
  await blob.hopTo(X - 78);
  const from = blob.x;
  Sound.play("boing");
  await animate(.6, t => { const s = smooth(t); blob.x = mix(from, X + CART_SEAT.x, s); blob.y = mix(0, CART_SEAT.y, s) - 34 * arc(t); blob.wide = blob.tall = mix(1, CART_SEAT.size, s); blob.draw(); });
  /* the front of the cart goes in front of them now */
  box1.innerHTML = inked("", 3); box1.firstChild.append(front);
  const back = part$("cartback"), move = rideWith(back, box1, CART_SEAT), draw = (x, tilt) => { move(x, y0, tilt); back.setAttribute("transform", `translate(${x - X},${y0}) rotate(${tilt})`); };
  draw(X, 0);
  Sound.play("honk");
  await animate(.5, t => draw(X, -2 * Math.sin(t * 30) * (1 - t)));
  Sound.play("engine");
  await animate(1.5, t => { const x = mix(X, view.right + 110, t * t); draw(x, -6 * arc(Math.min(1, t * 2))); spin$((x - X) * 4); });
  await darken(view.right - 40, -40);
  setScene("downhill");
  blob.start(-300);
  blob.mood("happy");
  const drive = rideWith(CART.back, CART.front, CART_SEAT), start = view.left - 40, end = 226;
  const along = t => { const x = mix(start, end, t); drive(x, ROAD(x) - 6, Math.atan2(ROAD(x + 6) - ROAD(x - 6), 12) * 57.3, .46); spin$(x * 7); };
  along(0);
  lighten(90, -90);
  Sound.play("engine");
  let whee = false;
  await animate(3.8, t => { along(t < .5 ? t * .9 : mix(.45, 1, 1 - (1 - (t - .5) * 2) ** 1.5)); if (t > .42 && !whee) { whee = true; Sound.play("whee"); blob.mood("giggle"); } });
  Sound.play("honk");
  await wait(.5);
  return [250, -20];
};
}
