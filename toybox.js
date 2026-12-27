/* ============================================================
   THE TOY BEDROOM. What is drawn just for the toy level.
   ============================================================ */
{
  const TIN = "#b9c6cc", PLUSH = "#c98f5e";
  /* One jigsaw piece, 60 wide, with its middle at 0,0 */
  const jig = "M-30,-30 H-8 C-14,-46 14,-46 8,-30 H30 V-8 C46,-14 46,14 30,8 V30 H-30 V8 C-18,14 -18,-14 -30,-8Z";
  ITEMS.piece = `<g transform="translate(-3,4) scale(1.15)">${shape(jig, BLUE)}${line("M-20,-20 H-12", "#a9cadb", 5)}</g>`;
  ITEMS.bandage = `<g transform="rotate(-35)">${box(-48, -18, 96, 36, "#eebd97", 18)}${box(-17, -18, 34, 36, CREAM, 2)}${[[-34, -6], [-26, 6], [34, -6], [26, 6]].map(([x, y]) => circle(x, y, 2.6, "#c48a62", FLAT)).join("")}</g>`;

  /* ---------- A wind-up mouse who ran out of wind ---------- */
  addScene("windup", {
    half: 64, tall: true,
    art: () => `<g class="kid">
      ${tube("M54,-18 C74,-14 78,-34 66,-44", CORAL, 4, 5)}
      ${shape("M-58,-14 C-56,-34 -30,-74 10,-74 C44,-74 58,-44 56,-10 H-54Z", TIN)}${shape("M-54,-22 C-20,-10 30,-12 57,-22 L56,-10 H-54Z", TEAL)}${line("M28,-70 V-20", INK, 2.5)}${[[38, -58], [38, -34], [18, -66], [18, -30]].map(([x, y]) => circle(x, y, 2.4, INK, FLAT)).join("")}
      ${circle(-10, -76, 18, TIN)}${circle(-10, -76, 9, PINK, FLAT)}${circle(-58, -18, 6, CORAL)}${line("M-46,-22 L-66,-32 M-46,-18 L-68,-14", INK, 2.5)}
      <g class="sleepy">${line("M-42,-42 q7,6 13,1", INK, 4)}</g><g class="awake" visibility="hidden">${circle(-35, -42, 7.5, WHITE)}${circle(-37, -42, 3.6, INK, FLAT)}</g>
      ${circle(12, -46, 9, ODDINK)}${shape("M9,-46 h6 l2,14 h-10Z", ODDINK, FLAT)}
      ${circle(-26, -8, 10, CORAL)}${circle(30, -8, 10, CORAL)}${circle(-26, -8, 3, INK, FLAT)}${circle(30, -8, 3, INK, FLAT)}
      <g class="zzz">${line("M-50,-92 h12 l-12,13 h12 M-34,-118 h15 l-15,16 h15", INK, 4)}</g>
    </g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X + 10, y: -62, size: .72, turn: 125 }, .7, 60);
      for (let i = 0; i < 3; i++) { Sound.play("creak"); await prop.move({ turn: prop.turn + 180 }, .38); await wait(.07); }      // crrk, crrk, crrk
      hideEvery("zzz"); showPart("sleepy", false); showPart("awake");
      Sound.play("squeak");
      await animate(.5, t => { posePart("kid", 2 * Math.sin(t * 70), 0); prop.x = OBSTACLE_X + 10 + 2 * Math.sin(t * 70); prop.draw(); });
      const far = view.right - OBSTACLE_X + 100;
      let clicks = 0;
      await animate(1.7, t => {                                           // around once, and away
        if (t * 9 > clicks) { clicks++; Sound.play("tap"); }
        const x = -34 * Math.sin(Math.min(1, t * 2) * Math.PI) + far * Math.max(0, t * 2 - 1) ** 1.6, y = -5 * Math.abs(Math.sin(t * 34));
        posePart("kid", x, y);
        prop.x = OBSTACLE_X + 10 + x; prop.y = -62 + y; prop.turn -= 9; prop.draw();
      });
      prop.el.remove();
    },
  });

  /* ---------- A very big teddy with a very small rip ---------- */
  addScene("bigteddy", {
    half: 72, tall: true,
    art: () => `<g class="kid">
      ${circle(-32, -126, 15, PLUSH)}${circle(32, -126, 15, PLUSH)}${circle(-32, -126, 7, BUTTER, FLAT)}${circle(32, -126, 7, BUTTER, FLAT)}
      ${ellipse(0, -40, 46, 42, PLUSH)}${ellipse(0, -36, 31, 30, "#ecca96", FLAT)}
      ${ellipse(-52, -56, 14, 25, PLUSH, 'transform="rotate(28 -52 -56)"')}${ellipse(52, -56, 14, 25, PLUSH, 'transform="rotate(-28 52 -56)"')}
      ${ellipse(-42, -12, 26, 19, PLUSH)}${ellipse(42, -12, 26, 19, PLUSH)}${ellipse(-46, -11, 13, 12, "#ecca96", FLAT)}${ellipse(46, -11, 13, 12, "#ecca96", FLAT)}
      <g class="rip">${shape("M-4,-56 L6,-48 L0,-42 L10,-34 L2,-22 L-6,-32 L-12,-38 L-6,-46Z", "#7d5335")}<g class="hover">${circle(-2, -44, 8, WHITE)}${circle(5, -36, 7, WHITE)}${circle(-6, -34, 7, WHITE)}</g></g>
      ${ellipse(0, -100, 42, 36, PLUSH)}${ellipse(0, -88, 20, 14, "#ecca96", FLAT)}${ellipse(0, -96, 7, 5, INK, FLAT)}${moodFace(0, -108, 16, 5, 23)}${bigTear(-24, -96, .4)}
      ${shape("M0,-68 L-20,-78 V-58Z M0,-68 L20,-78 V-58Z", RED)}${circle(0, -68, 6, RED)}
    </g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X, y: -72, size: .6, turn: 0 }, .7, 50);
      await prop.move({ y: -39 }, .2);
      Sound.play("bop");
      $("obstacle").querySelector(".kid").append(prop.el);                // it stays on
      prop.el.setAttribute("transform", "translate(0,-39) scale(.6)");
      showPart("rip", false);
      hideEvery("sad"); hideEvery("tear"); showEvery("glad");
      Sound.play("magic");
      burst(OBSTACLE_X, -70, 14, [CORAL, RED, PINK], { fast: 100, fall: -40, seconds: 1.3, size: 8, draw: heart });
      await jumpForJoy(2, 26, 9);
      await stepAside();
    },
  });

  /* ---------- A rocking horse who won't rock without a snack ---------- */
  addScene("rocker", {
    half: 68, tall: true,
    art: () => `<g class="kid">
      <path d="M-62,-14 Q0,14 62,-14" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M-62,-14 Q0,14 62,-14" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>
      ${tube("M-26,-42 L-34,-8 M28,-42 L36,-8", CREAM, 9, 6)}${shape("M42,-64 C66,-70 70,-46 62,-26 C54,-32 52,-44 40,-50Z", ORANGE)}
      ${shape("M-36,-46 C-34,-60 -46,-74 -40,-96 L-28,-104 C-6,-104 -4,-78 2,-70 C20,-66 46,-74 48,-52 C48,-34 24,-32 4,-34 C-16,-34 -34,-34 -36,-46Z", CREAM)}
      ${shape("M-28,-104 C-10,-120 8,-96 6,-68 C-6,-72 -14,-84 -20,-92Z", ORANGE)}${shape("M-34,-100 L-34,-120 L-20,-106Z", CREAM)}
      ${shape("M-40,-98 C-56,-92 -70,-80 -68,-70 C-60,-62 -44,-68 -34,-74Z", CREAM)}${circle(-62, -75, 2.4, INK, FLAT)}
      ${shape("M-6,-70 Q10,-60 26,-68 L24,-42 Q10,-36 -4,-42Z", TEAL)}${star(10, -54, 8, BUTTER, 'stroke-width="2.5"')}
      <g class="sad">${circle(-40, -88, 4.4, INK, FLAT)}${line("M-49,-96 L-36,-99 M-60,-66 q6,-5 11,-1", INK, 3)}</g><g class="glad" visibility="hidden">${line("M-46,-86 Q-40,-95 -34,-86 M-64,-70 q7,7 14,1", INK, 3.5)}</g>
    </g>
    <g transform="translate(-14,4)">${thought(`<g transform="scale(.3)">${ITEMS.carrot}</g>`)}</g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 74, y: -58, size: .6, turn: 60 }, .7, 40);
      for (let i = 2; i >= 0; i--) { Sound.play("crunch"); await prop.move({ size: .2 * i + .01, x: prop.x + 4 }, .22); burst(OBSTACLE_X - 66, -66, 4, [ORANGE], { fast: 60, seconds: .5, size: 3 }); }
      prop.el.remove();
      hideEvery("sad"); showEvery("glad");
      const far = view.right - OBSTACLE_X + 100;
      let clops = 0;
      await animate(2.2, t => {                                           // giddy up!
        if (t * 9 > clops) { clops++; Sound.play("bop"); }
        const go = Math.max(0, t * 1.8 - .8);
        posePart("kid", far * go * go, -8 * Math.abs(Math.sin(t * 26)) * Math.min(1, go * 4), 13 * Math.sin(t * 26));
      });
    },
  });

  /* ---------- A jigsaw puzzle with a piece missing ---------- */
  addScene("jigsaw", {
    half: 62, tall: true,
    art: () => { const at = (x, y) => `translate(${x},${y}) scale(.667)`, colors = ["#bfe0e6", "#bfe0e6", BUTTER, "#bfe0e6", null, "#bfe0e6", OLIVE, OLIVE, OLIVE]; return `<g class="kid">
      ${shape("M-60,-122 H60 V-2 H-60Z", ODDINK)}
      ${colors.map((color, i) => color ? box(-60 + i % 3 * 40, -122 + Math.floor(i / 3) * 40, 40, 40, color, 0, 'stroke-width="3"') : "").join("")}
      ${circle(40, -104, 12, ORANGE, 'stroke-width="3"')}${shape("M-60,-30 Q-30,-52 0,-36 Q30,-52 60,-30 V-2 H-60Z", OLIVE, FLAT)}${line("M-20,-42 V-2 M20,-42 V-2 M-60,-42 H-22 M22,-42 H60", INK, 3)}
      <g transform="${at(0, -62)}">${shape(jig, ODDINK)}${`<path d="${jig}" fill="none" stroke="${CREAM}" stroke-width="4" stroke-dasharray="7 9"/>`}</g>
      <g class="fits" visibility="hidden"><g transform="${at(0, -62)}">${shape(jig, BLUE)}</g></g>
      <g class="face" visibility="hidden">${line("M-24,-72 Q-16,-82 -8,-72 M8,-72 Q16,-82 24,-72", INK, 4.5)}${shape("M-16,-58 Q0,-52 16,-58 Q13,-42 0,-42 Q-13,-42 -16,-58Z", RED)}</g>
      ${line("M-34,-2 L-42,6 M34,-2 L42,6", INK, 6)}
    </g>`; },
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X, y: -62, size: .8, turn: 360 }, .8, 60);
      await prop.move({ size: .58 }, .15);
      prop.el.remove();
      showPart("fits");
      Sound.play("unlock");
      await animate(.4, t => posePart("kid", 0, 0, 0, 1 + .06 * arc(t)));
      showPart("face");
      Sound.play("magic");
      burst(OBSTACLE_X, -70, 16, [BLUE, BUTTER, CORAL], { fast: 130, fall: 40, seconds: 1.1, size: 8, draw: (size, color) => star(0, 0, size, color) });
      await jumpForJoy(2, 24, 8);
      await waddleOff("kid", 1.2);
    },
  });
}
