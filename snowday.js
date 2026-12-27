/* ============================================================
   THE SNOW DAY. What is drawn just for the snow level.
   ============================================================ */
{
  const FROST = "#eef4f4", SHADE = "#c4d6de", HIDE = "#a9785a", ANTLER = "#e0bd86", BUSH = "#f4f7f5", MASKED = "#5b443c";
  ITEMS.toothbrush = `<g transform="rotate(38)">${box(-7, -14, 14, 62, TEAL, 7)}${box(-8, -48, 16, 38, TEAL, 7)}${box(7, -46, 15, 32, WHITE, 3)}${line("M9,-36 H20 M9,-25 H20", SHADE, 3)}${shape("M20,-48 C34,-50 36,-36 30,-30 C36,-24 30,-12 21,-14Z", "#bfe3ea")}</g>`;
  ITEMS.comb = `<g transform="rotate(-24)">${[-38, -25, -12, 1, 14, 27].map(x => box(x, -8, 9, 38, CORAL, 3, 'stroke-width="3.5"')).join("")}${box(-46, -26, 92, 24, CORAL, 9)}${line("M-34,-15 H30", "#f3b09b", 4)}</g>`;

  /* ---------- A walrus who forgot to brush ---------- */
  const tusks = color => shape("M-20,-62 L-16,-26 Q-8,-22 -7,-62Z", color) + shape("M20,-62 L16,-26 Q8,-22 7,-62Z", color);
  addScene("walrus", {
    half: 70, tall: true,
    art: () => `<g class="kid">
      ${shape("M34,-22 C56,-34 74,-36 80,-28 C74,-22 76,-14 80,-6 C62,2 44,2 30,-4Z", HIDE)}
      ${shape("M-46,0 C-58,-30 -46,-114 0,-118 C46,-114 62,-30 48,0Z", HIDE)}${shape("M-46,-4 C-64,-12 -74,2 -64,6 C-52,8 -36,6 -30,0Z", HIDE)}${shape("M46,-4 C60,-14 70,0 60,6 C50,8 34,6 28,0Z", HIDE)}
      <g class="yuck sad">${tusks("#c3c25c")}${circle(-13, -42, 3.4, OLIVE, FLAT)}${circle(12, -50, 3, OLIVE, FLAT)}${circle(14, -36, 2.6, OLIVE, FLAT)}</g><g class="clean" visibility="hidden">${tusks(WHITE)}</g>
      ${ellipse(-15, -68, 20, 16, "#cfa587")}${ellipse(15, -68, 20, 16, "#cfa587")}${ellipse(0, -80, 9, 6, INK, FLAT)}${[[-22, -70], [-14, -64], [-24, -62], [22, -70], [14, -64], [24, -62]].map(([x, y]) => circle(x, y, 1.8, INK, FLAT)).join("")}${line("M-34,-66 L-52,-62 M-33,-60 L-49,-52 M34,-66 L52,-62 M33,-60 L49,-52", INK, 2.5)}
      <g class="sad">${circle(-16, -96, 5, INK, FLAT)}${circle(16, -96, 5, INK, FLAT)}${line("M-24,-106 L-11,-109 M24,-106 L11,-109", INK, 3.5)}</g><g class="glad" visibility="hidden">${line("M-23,-94 Q-16,-104 -9,-94 M9,-94 Q16,-104 23,-94", INK, 4)}</g>
      <g class="sad"><g class="ripple">${line("M-62,-30 q6,-7 0,-14 q-6,-7 0,-14 M64,-40 q6,-7 0,-14 q-6,-7 0,-14", OLIVE, 4.5)}</g></g>
    </g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 24, y: -30, size: .7, turn: -30 }, .7, 60);
      for (let i = 0; i < 3; i++) {                                       // scrub, scrub, scrub
        Sound.play("sweep");
        await animate(.5, t => { prop.x = OBSTACLE_X + 26 * Math.sin(t * Math.PI * 4); prop.y = -36 - 8 * Math.abs(Math.sin(t * Math.PI * 6)); prop.draw(); posePart("kid", 0, 0, 1.5 * Math.sin(t * Math.PI * 4)); });
        burst(OBSTACLE_X, -42, 9, [WHITE, "#d9f0f4"], { fast: 60, fall: 30, seconds: .9, size: 8 });
      }
      prop.vanish();
      hideEvery("sad"); showEvery("glad"); showEvery("clean");
      Sound.play("twinkle");
      burst(OBSTACLE_X, -44, 8, [WHITE, BUTTER], { fast: 90, fall: 0, seconds: .9, size: 8, draw: (size, color) => star(0, 0, size, color) });
      await jumpForJoy(2, 16, 5);
      await stepAside();
    },
  });

  /* ---------- A moose whose lights went out ---------- */
  const bulbs = [[-62, -128], [-46, -108], [-30, -122], [30, -122], [46, -108], [62, -128], [-14, -110], [14, -110]];
  const lights = lit => bulbs.map(([x, y], i) => `<g ${lit ? `class="flicker" style="animation-delay:-${i * .17}s"` : ""}>${ellipse(x, y + 8, 6, 8.5, lit ? [RED, BUTTER, TEAL, ORANGE][i % 4] : "#8d9499", 'stroke-width="2.5"')}</g>`).join("");
  addScene("moose", {
    half: 62, tall: true,
    art: () => `<g class="kid">
      ${[-1, 1].map(s => `<g transform="scale(${s},1)">${shape("M12,-104 C26,-104 30,-112 28,-126 L38,-114 L42,-136 L52,-116 L64,-140 C72,-116 58,-94 36,-92 C26,-90 18,-92 12,-94Z", ANTLER)}</g>`).join("")}
      ${shape("M-34,0 C-40,-40 -28,-60 0,-60 C28,-60 40,-40 34,0Z", HIDE)}${shape("M-20,0 C-24,-30 -14,-44 0,-44 C14,-44 24,-30 20,0Z", "#cfa587", FLAT)}${box(-32, -4, 22, 9, MASKED, 4)}${box(10, -4, 22, 9, MASKED, 4)}
      ${ellipse(-34, -88, 14, 7, HIDE, 'transform="rotate(16 -34 -88)"')}${ellipse(34, -88, 14, 7, HIDE, 'transform="rotate(-16 34 -88)"')}
      ${shape("M-24,-86 C-24,-112 24,-112 24,-86 L30,-60 C34,-38 -34,-38 -30,-60Z", HIDE)}${ellipse(0, -56, 27, 15, "#cfa587")}${circle(-10, -60, 3.4, INK, FLAT)}${circle(10, -60, 3.4, INK, FLAT)}${moodFace(0, -84, 11, 4.4, 33)}
      ${line("M-64,-124 Q-54,-108 -46,-106 Q-36,-116 -30,-120 Q-22,-108 -14,-108 Q0,-116 14,-108 Q22,-108 30,-120 Q36,-116 46,-106 Q54,-108 64,-124", "#4d6b4f", 4)}
      <g class="dark">${lights(false)}</g><g class="lit" visibility="hidden">${lights(true)}</g>
    </g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X, y: -30, size: .62 }, .7, 60);
      Sound.play("beep");
      await wait(.35);
      for (const on of [true, false, true, false]) { showPart("lit", on); showPart("dark", !on); if (on) Sound.play("tap"); await wait(.13); }       // blink... blink...
      showPart("lit"); showPart("dark", false);
      cheerUp();
      Sound.play("twinkle");
      burst(OBSTACLE_X, -124, 16, [RED, BUTTER, TEAL, ORANGE], { fast: 110, fall: 20, seconds: 1.1, size: 7, draw: (size, color) => star(0, 0, size, color) });
      prop.vanish();
      await jumpForJoy(3, 22, 8);
      await stepAside();
    },
  });

  /* ---------- A yeti who can't see through all that hair ---------- */
  const tufts = (x, y, turn, long, wide = 12) => `<g transform="translate(${x},${y}) rotate(${turn})">${shape(`M${-wide},0 Q${-wide * .4},${-long * .6} 0,${-long} Q${wide * .9},${-long * .5} ${wide},0Z`, BUSH)}</g>`;
  addScene("yeti", {
    half: 64, tall: true,
    art: () => `<g class="kid">
      ${ellipse(-20, -4, 21, 9, "#9cc3d3")}${ellipse(20, -4, 21, 9, "#9cc3d3")}
      <g class="wild">${[[-46, -30, -76, 26], [-50, -58, -66, 28], [-46, -88, -52, 32], [-30, -112, -28, 34], [-4, -122, -6, 36], [24, -116, 22, 34], [44, -92, 48, 32], [50, -62, 64, 28], [46, -32, 74, 26]].map(a => tufts(...a)).join("")}</g>
      ${shape("M-48,-14 C-60,-60 -50,-124 0,-126 C50,-124 60,-60 48,-14 L36,-6 L26,-15 L14,-5 L0,-14 L-14,-5 L-26,-15 L-36,-6Z", BUSH)}
      ${shape("M-28,-72 C-32,-104 32,-104 28,-72 C24,-50 -24,-50 -28,-72Z", "#9cc3d3")}${moodFace(0, -80, 12, 5, 17)}
      <g class="wild">${shape("M-34,-96 C-38,-132 38,-132 34,-96 L33,-72 Q26,-60 21,-72 Q14,-58 8,-71 Q1,-57 -6,-71 Q-13,-58 -19,-72 Q-27,-60 -33,-72Z", BUSH)}${line("M-18,-104 Q-21,-90 -19,-80 M-4,-108 Q-7,-92 -5,-80 M12,-106 Q12,-92 9,-80 M24,-100 Q25,-90 22,-82", SHADE, 3)}</g>
      <g class="neat" visibility="hidden">${shape("M-34,-94 C-40,-134 40,-134 34,-94 C26,-108 10,-112 -6,-110 C-20,-108 -30,-104 -34,-94Z", BUSH)}${line("M-6,-110 C-12,-118 -12,-122 -8,-125", SHADE, 3)}<g transform="translate(20,-122)">${shape("M0,0 L-15,-10 V9Z M0,0 L15,-10 V9Z", CORAL)}${circle(0, 0, 5, CORAL)}</g></g>
      ${shape("M-48,-62 C-66,-50 -66,-30 -54,-22 C-44,-26 -40,-40 -40,-54Z", BUSH)}${shape("M48,-62 C66,-50 66,-30 54,-22 C44,-26 40,-40 40,-54Z", BUSH)}
    </g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 30, y: -124, size: .85, turn: 20 }, .7, 50);
      for (let i = 0; i < 3; i++) {
        Sound.play("sweep");
        await prop.move({ x: OBSTACLE_X + (i % 2 ? -30 : 30), y: -110 + i * 12 }, .4, 12);
        burst(prop.x, prop.y, 5, [BUSH, SHADE], { fast: 60, fall: 90, seconds: .7, size: 5 });
      }
      prop.vanish();
      hideEvery("wild"); showPart("neat");
      hideEvery("sad"); showEvery("glad");                                // oh! There you are!
      Sound.play("magic");
      burst(OBSTACLE_X, -96, 10, [CORAL, PINK], { fast: 90, fall: -40, seconds: 1.2, size: 7, draw: heart });
      await jumpForJoy(2, 20, 7);
      await stepAside();
    },
  });

  /* ---------- Far too much snow, and somebody's hat ---------- */
  addScene("snowdrift", {
    half: 78, tall: true,
    art: () => `<g class="kid"><g class="who" visibility="hidden"><g transform="translate(4,0) scale(1.7)">${chickArt}${shape("M-12,-9 Q0,-3 12,-9 L11,-4 Q0,2 -11,-4Z", RED, 'stroke-width="2"')}</g></g></g>
    <g class="pile">${shape("M-78,2 C-84,-20 -64,-32 -52,-40 C-50,-72 -22,-84 -6,-94 C16,-104 42,-86 46,-62 C66,-54 84,-30 78,2Z", FROST)}${shape("M-60,2 C-58,-14 -36,-22 -20,-16 C4,-34 34,-24 40,-10 C54,-14 66,-8 68,2Z", SHADE, FLAT)}${line("M-34,-58 q8,-9 17,-5 M18,-72 q9,-4 14,4", SHADE, 4)}</g>
    <g class="cap">${shape("M-18,-88 C-20,-116 26,-120 26,-92Z", TEAL)}${box(-24, -95, 54, 13, CREAM, 6)}${circle(4, -118, 9, CREAM)}</g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 70, y: -64, size: 1.1, turn: 0 }, .6, 40);
      Sound.play("rumble");
      for (let i = 1; i <= 3; i++) {
        await prop.move({ x: OBSTACLE_X - 20, y: -34, turn: 24 }, .25);
        Sound.play("thud");
        burst(OBSTACLE_X, -50, 10, [FROST, WHITE], { fast: 120, fall: 220, seconds: .9, size: 9 });
        const s = 1 - i / 3;
        await Promise.all([prop.move({ x: OBSTACLE_X - 74, y: -84, turn: -20 }, .3), animate(.3, t => { const now = mix(s + 1 / 3, s, t); part$("pile").setAttribute("transform", `scale(${.4 + .6 * now},${now})`); part$("cap").setAttribute("transform", `translate(0,${52 * (1 - now)})`); if (i === 2) showPart("who"); })]);
      }
      showPart("pile", false);
      prop.vanish();
      Sound.play("peep");                                                 // so that is whose hat it is
      await animate(.8, t => { const up = -20 * Math.abs(Math.sin(t * Math.PI * 2)); posePart("kid", 0, up); part$("cap").setAttribute("transform", `translate(0,${52 + 1.5 * up})`); });
      $("obstacle").querySelector(".kid").append(part$("cap"));
      Sound.play("peep");
      await waddleOff("kid", 1.1);
    },
  });
}
