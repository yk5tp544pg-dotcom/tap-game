/* ============================================================
   THE ISLAND. What is drawn just for the island level.
   ============================================================ */
{
  const PEARL = "#f4d9c0", SHELL = "#d98a7a", LAVA = "#ee8440", STONE = "#8d6f63";
  const shellArt = shape("M-30,24 C-44,-10 -14,-40 14,-28 C40,-16 40,20 16,26Z", SHELL) + line("M14,-8 C2,-18 -14,-8 -10,6 C-6,18 14,16 16,4 C16,-2 8,-4 6,2", INK, 4) + line("M-20,-18 L-30,-28 M0,-30 L-2,-41 M22,-23 L30,-32", INK, 4) + shape("M-30,24 C-34,8 -22,2 -14,12 C-10,18 -10,24 -12,26Z", PEARL);
  ITEMS.shell = `<g transform="scale(1.2) translate(-2,4)">${shellArt}</g>`;

  /* ---------- A hermit crab with nothing on ---------- */
  const claw = (side, name) => `<g class="${name}">${tube(`M${side * 24},-20 Q${side * 46},-22 ${side * 46},-40`, CORAL, 7, 6)}<g transform="translate(${side * 47},-54) scale(${side},1)">${shape("M-13,14 C-24,-6 -12,-22 2,-22 L0,-6 L14,-18 C24,-4 14,16 -13,14Z", CORAL)}</g></g>`;
  addScene("crab", {
    half: 62, tall: true,
    art: () => `<g class="kid">
      ${tube("M-22,-12 L-38,-2 M-14,-8 L-22,0 M22,-12 L38,-2 M14,-8 L22,0", CORAL, 5, 6)}
      <g class="bare">${shape("M10,-34 C34,-56 58,-36 46,-18 C40,-8 28,-14 32,-22 C18,-8 4,-14 10,-34Z", PEARL)}${line("M24,-40 q8,6 6,14 M36,-40 q6,5 4,12", "#d3a88c", 3)}</g>
      <g class="home" visibility="hidden" transform="translate(28,-52) scale(1.5)">${shellArt}</g>
      ${tube("M-10,-40 L-14,-64 M10,-40 L14,-64", CORAL, 4, 5)}${ellipse(0, -26, 32, 21, CORAL)}${ellipse(-20, -22, 5, 3.5, PINK, FLAT)}${ellipse(20, -22, 5, 3.5, PINK, FLAT)}
      ${circle(-15, -70, 11, WHITE)}${circle(15, -70, 11, WHITE)}
      <g class="sad">${circle(-12, -68, 4.6, INK, FLAT)}${circle(18, -68, 4.6, INK, FLAT)}${line("M-8,-18 Q0,-26 8,-18", INK, 3.5)}</g>
      <g class="glad" visibility="hidden">${line("M-21,-68 Q-15,-78 -9,-68 M9,-68 Q15,-78 21,-68", INK, 4)}${shape("M-10,-26 Q0,-22 10,-26 Q8,-13 0,-13 Q-8,-13 -10,-26Z", RED, 'stroke-width="3"')}</g>
      ${claw(-1, "clawL")}${claw(1, "clawR")}
    </g>
    ${thought(`<g transform="scale(.42)">${shellArt}</g>`)}`,
    async solve(prop) {
      await handOver(prop, { x: OBSTACLE_X + 28, y: -58, size: 1.1 }, .7, 60);
      showPart("bare", false); showPart("home");
      Sound.play("pop");
      await animate(.3, t => posePart("kid", 0, 0, 0, 1 - .1 * arc(t)));
      hideEvery("sad"); showEvery("glad");
      for (let i = 0; i < 3; i++) {                                       // click, clack
        Sound.play("tap");
        await animate(.26, t => { part$("clawL").setAttribute("transform", `translate(0,${-14 * arc(t)})`); part$("clawR").setAttribute("transform", `translate(0,${-14 * arc(1 - Math.abs(1 - t))})`); posePart("kid", 0, -9 * arc(t), (i % 2 ? 6 : -6) * arc(t)); });
      }
      await waddleOff("kid", 1.2);                                        // sideways, naturally
    },
  });

  /* ---------- A whale who took a wrong turn ---------- */
  addScene("whale", {
    half: 84, tall: true,
    art: () => `<g class="kid">
      ${shape("M56,-26 C74,-30 76,-54 70,-66 C84,-72 92,-62 88,-52 C98,-56 106,-46 98,-38 C88,-30 86,-12 60,-8Z", BLUE)}
      ${shape("M-82,-30 C-82,-84 -20,-98 24,-76 C54,-60 66,-40 72,-22 C74,-4 40,0 -10,0 C-60,0 -82,-6 -82,-30Z", BLUE)}${shape("M-81,-26 C-50,-14 20,-10 60,-20 C62,-4 40,0 -10,0 C-56,0 -80,-4 -81,-26Z", CREAM)}${line("M-50,-13 V-3 M-28,-9 V-2 M-6,-8 V-2 M16,-9 V-2", "#cfc3a8", 3)}
      ${shape("M4,-24 C22,-22 34,-10 30,4 C14,6 0,-6 4,-24Z", BLUE)}${ellipse(-26, -86, 8, 3, NAVY, FLAT)}
      ${ellipse(-66, -34, 6, 4, "#93bfd3", FLAT)}${moodFace(-44, -46, 15, 5.5, 18)}
      <g class="dry sad">${line("M10,-64 l6,8 l-4,7 l7,7 M34,-52 l4,8 l-5,6 M-8,-74 l3,8", "#4d7f99", 3)}</g>
      <g class="spout" visibility="hidden">${shape("M-32,-88 C-34,-112 -62,-116 -66,-98 C-76,-130 -34,-142 -26,-122 C-18,-142 24,-130 14,-98 C10,-116 -18,-112 -20,-88Z", WATER)}</g>
    </g>
    <g transform="translate(6,0)">${thought(shape("M0,-13 Q12,3 0,11 Q-12,3 0,-13Z", WATER, 'stroke-width="2.5"'))}</g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 40, y: -140, size: .8 }, .6);
      await prop.move({ turn: 115 }, .35);
      Sound.play("splash");
      burst(OBSTACLE_X - 6, -118, 24, [WATER, WHITE], { fast: 55, fall: 420, seconds: .8 });
      await wait(.4);
      prop.vanish();
      hideEvery("sad"); showEvery("glad");
      Sound.play("gurgle");
      await animate(.8, t => posePart("kid", 2 * Math.sin(t * 50), 0, 0, 1 + .06 * t));
      showPart("spout");
      Sound.play("splash");
      burst(OBSTACLE_X - 26, -120, 18, [WATER, WHITE], { fast: 120, fall: 300, seconds: 1 });
      await animate(.5, t => posePart("kid", 0, -16 * arc(t), 0, 1.06));
      Sound.play("whee");
      await animate(1.1, t => posePart("kid", (view.right - OBSTACLE_X + 160) * t, -190 * Math.sin(t * Math.PI), -30 + 90 * t));        // and back to sea
      Sound.play("splash");
      showPart("kid", false);
    },
  });

  /* ---------- A volcano with the hiccups ---------- */
  addScene("volcano", {
    half: 78, tall: true,
    art: () => `<g class="kid">
      <g class="fire"><g class="flicker">${[[-16, -120, 9], [4, -138, 11], [22, -122, 8], [-4, -114, 9]].map(([x, y, r]) => circle(x, y, r, LAVA)).join("")}</g></g>
      ${shape("M-78,2 C-58,-20 -46,-70 -32,-108 H32 C46,-70 58,-20 78,2Z", STONE)}${line("M-54,-24 q10,-4 16,2 M44,-34 q-9,-3 -14,3 M-34,-82 q7,-3 11,2", "#6d5349", 4)}
      <g class="lava">${shape("M-35,-104 Q-34,-114 -20,-112 H20 Q34,-114 35,-104 C40,-88 28,-76 24,-88 C22,-96 14,-94 14,-82 C14,-66 0,-66 0,-84 C-2,-96 -12,-94 -13,-86 C-16,-72 -34,-76 -35,-104Z", LAVA)}${line("M-24,-105 H18", BUTTER, 4)}</g>
      <g class="calm" visibility="hidden">${ellipse(0, -108, 33, 7, "#5b443c")}</g>
      ${ellipse(-30, -36, 7, 4.5, CORAL, FLAT)}${ellipse(30, -36, 7, 4.5, CORAL, FLAT)}${moodFace(0, -48, 17, 6, 20)}
    </g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X, y: -178, size: .95, turn: -14 }, .7, 20);
      Sound.play("squelch");
      await prop.move({ y: -140 }, .22);                                  // plug!
      showPart("fire", false); showPart("lava", false); showPart("calm");
      hideEvery("sad");
      showPart("glad");
      const together = (x, y, turn, size = 1) => { posePart("kid", x, y, 0, size); prop.x = OBSTACLE_X + x; prop.y = -140 * size + y; prop.turn = -14 + turn; prop.draw(); };
      Sound.play("rumble");
      await animate(1, t => together(3 * Math.sin(t * 60) * t, 0, 4 * Math.sin(t * 50) * t, 1 + .06 * t));          // uh oh...
      Sound.play("pop");
      prop.move({ y: view.top - 90, turn: 300 }, .5).then(() => prop.el.remove());
      burst(OBSTACLE_X, -118, 22, [CORAL, BUTTER, PINK, TEAL], { fast: 160, fall: 160, seconds: 1.4, size: 8, draw: (size, color) => [0, 72, 144, 216, 288].map(a => ellipse(0, -size * .8, size * .5, size * .8, color, `transform="rotate(${a})"`)).join("") + circle(0, 0, size * .45, BUTTER) });
      Sound.play("magic");                                                // ...flowers!
      await wait(.9);
      await stepAside();
    },
  });
}
