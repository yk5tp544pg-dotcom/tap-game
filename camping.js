/* ============================================================
   THE CAMPING TRIP AND THE FARM. What is drawn just for those two levels.
   They work like the ones in scenes.js, where addScene is explained.
   (The { at the start keeps the names in this file to itself.)
   ============================================================ */
{
  const FUR = "#a7a49d", MASK = "#4a4640", WOOL = "#fbf4e4";

  /* ---------- A raccoon who smells leftovers ---------- */
  addScene("raccoon", {
    half: 50, tall: true,
    art: () => `<g class="kid">
      <g class="tail">${shape("M24,-14 C50,-8 66,-30 56,-62 C50,-76 34,-70 36,-54 C38,-38 34,-32 20,-32Z", FUR)}${line("M36,-46 L57,-54 M36,-32 L56,-34", MASK, 9)}</g>
      ${ellipse(0, -28, 30, 28, FUR)}${ellipse(0, -24, 18, 19, CREAM, FLAT)}${ellipse(-15, -3, 13, 6, MASK)}${ellipse(15, -3, 13, 6, MASK)}
      ${shape("M-34,-88 L-32,-114 L-12,-102Z M34,-88 L32,-114 L12,-102Z", FUR)}
      ${shape("M-42,-72 C-40,-104 40,-104 42,-72 C34,-52 16,-46 0,-46 C-16,-46 -34,-52 -42,-72Z", FUR)}${shape("M-37,-72 C-32,-88 -10,-86 0,-76 C10,-86 32,-88 37,-72 C28,-60 12,-62 0,-68 C-12,-62 -28,-60 -37,-72Z", MASK, FLAT)}
      ${circle(-16, -74, 8, WHITE, FLAT)}${circle(16, -74, 8, WHITE, FLAT)}${ellipse(0, -60, 6, 4, INK, FLAT)}
      ${moodFace(0, -74, 16, 4.5, 23)}
      <g class="hands">${ellipse(-12, -34, 8, 7, MASK)}${ellipse(12, -34, 8, 7, MASK)}</g>
    </g>
    ${thought(shape("M-14,-9 Q0,-16 14,-9 L0,14Z", BUTTER, 'stroke-width="2.5"') + line("M-14,-9 Q0,-16 14,-9", BROWN, 5) + circle(-3, -4, 2.8, RED, FLAT) + circle(4, 2, 2.6, RED, FLAT))}`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X, y: -32, size: .62 }, .7, 60);
      hideEvery("sad"); showEvery("glad");
      Sound.play("munch");
      await animate(1, t => { prop.y = -32 - 3 * Math.abs(Math.sin(t * 20)); prop.draw(); posePart("kid", 0, 0, 3 * Math.sin(t * Math.PI * 6)); });
      burst(OBSTACLE_X, -50, 9, [BUTTER, TAN, RED], { fast: 80, seconds: .6, size: 3.5 });
      prop.el.remove();
      Sound.play("burp");
      await wait(.5);
      Sound.play("whee");
      await waddleOff("kid", 1.4);
    },
  });

  /* ---------- A sheep nobody has given a haircut in years ---------- */
  const curls = [[0, -62, 44], [-46, -46, 26], [46, -46, 26], [-34, -84, 26], [34, -84, 26], [0, -104, 26], [-28, -24, 24], [28, -24, 24], [0, -20, 22]];
  addScene("sheep", {
    half: 72, tall: true,
    art: () => `<g class="kid">
      ${tube("M-16,-14 V-2 M16,-14 V-2", MASK, 7, 6)}
      <g class="bald" visibility="hidden">${ellipse(4, -34, 32, 23, PINK)}${shape("M8,-56 H38 L34,-18 Q22,-10 10,-16Z", WHITE)}${[[18, -44], [28, -32], [18, -26]].map(([x, y]) => `<g transform="translate(${x},${y})">${shape("M0,4 C-8,-1 -4,-7 0,-2 C4,-7 8,-1 0,4Z", RED, FLAT)}</g>`).join("")}</g>
      <g class="wool">${curls.map(([x, y, r]) => circle(x, y, r, WOOL)).join("")}${curls.map(([x, y, r]) => circle(x, y, r - 3, WOOL, FLAT)).join("")}${line("M-40,-50 q8,-10 14,0 M26,-46 q8,-10 14,0 M-26,-90 q8,-10 14,0 M20,-92 q8,-10 14,0 M-8,-22 q8,-10 14,0 M40,-70 q6,-8 11,0", "#d8ccb4", 3.5)}</g>
      <g class="head" transform="translate(-22,-60)">${ellipse(-24, -8, 10, 6, MASK, 'transform="rotate(-20 -24 -8)"')}${ellipse(24, -8, 10, 6, MASK, 'transform="rotate(20 24 -8)"')}${ellipse(0, 0, 20, 25, MASK)}${circle(-8, -5, 7, WHITE, FLAT)}${circle(8, -5, 7, WHITE, FLAT)}${ellipse(0, 12, 12, 9, "#6b655c", FLAT)}${moodFace(0, -5, 8, 3.8, 18)}${[[-10, -24, 9], [2, -28, 10], [13, -23, 8]].map(([x, y, r]) => circle(x, y, r, WOOL)).join("")}</g>
    </g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 50, y: -110, size: .8, turn: 60 }, .6, 30);
      for (const [x, y, size] of [[40, -100, .8], [52, -36, .55], [-46, -24, .01]]) {
        Sound.play("snip");
        burst(prop.x, prop.y, 9, [WOOL, WHITE], { fast: 100, fall: 130, seconds: 1, size: 10 });
        const from = size === .8 ? 1 : size === .55 ? .8 : .55;
        await Promise.all([prop.move({ x: OBSTACLE_X + x, y, turn: prop.turn + 80 }, .45), animate(.45, t => part$("wool").setAttribute("transform", `translate(0,${-40 * (1 - mix(from, size, t))}) scale(${mix(from, size, t)})`))]);
      }
      prop.vanish();
      showPart("wool", false); showPart("bald");
      Sound.play("pop");
      await wait(.45);                                                    // brr. Who is that?
      hideEvery("sad"); showEvery("glad");
      Sound.play("giggle");
      await jumpForJoy(3, 30, 9);
      await stepAside();
    },
  });

  /* ---------- A scarecrow the crows are not scared of ---------- */
  const crow = (name, x, y, s) => `<g class="${name}"><g transform="translate(${x},${y}) scale(${s},1)"><g class="hover" style="animation-delay:-${Math.abs(x) / 50}s">${shape("M-16,-10 C-14,-26 6,-28 14,-14 L30,-8 L12,0 Q-10,4 -16,-10Z", MASK)}${circle(-12, -20, 10, MASK)}${shape("M-20,-23 L-34,-17 L-20,-15Z", ORANGE, 'stroke-width="2.5"')}${circle(-14, -22, 3.6, WHITE, FLAT)}${circle(-15, -22, 1.8, INK, FLAT)}${line("M-4,1 V8 M4,1 V8", INK, 3)}</g></g></g>`;
  addScene("scarecrow", {
    half: 64, tall: true,
    art: () => `<g class="kid">
      ${tube("M0,-60 V0", BROWN, 8, 6)}${tube("M-52,-72 H52", BROWN, 8, 6)}
      ${shape("M-50,-82 H50 L52,-60 L24,-58 L26,-22 H-26 L-24,-58 L-52,-60Z", RED)}${line("M-12,-80 V-24 M12,-80 V-24 M-48,-70 H48 M-24,-44 H25", "#a83c2a", 3)}${box(-13, -54, 15, 14, BUTTER, 2, 'stroke-width="3"')}
      ${line("M-52,-62 l-10,8 M-52,-68 h-13 M-51,-74 l-10,-7 M52,-62 l10,8 M52,-68 h13 M51,-74 l10,-7 M-20,-22 v11 M-8,-22 v13 M8,-22 v13 M20,-22 v11", STRAW, 5)}
      ${ellipse(0, -104, 27, 25, "#e6c78e")}${shape("M-4,-99 L0,-106 L4,-99Z", ORANGE, FLAT)}${moodFace(0, -106, 11, 4.5, 16)}
      ${line("M-24,-120 l-8,12 M-18,-124 l-5,14 M24,-120 l8,12 M18,-124 l5,14", STRAW, 4.5)}${shape("M-42,-120 Q0,-132 42,-120 Q34,-110 0,-114 Q-34,-110 -42,-120Z", TAN)}${shape("M-24,-122 L-14,-152 Q0,-160 14,-150 L24,-122 Q0,-130 -24,-122Z", TAN)}
    </g>
    ${crow("crowA", -46, -84, 1)}${crow("crowB", 48, -84, -1)}${crow("crowC", 2, -160, 1)}`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 78, y: -112, size: .8, turn: -8 }, .7, 40);
      Sound.play("toot");
      burst(OBSTACLE_X - 40, -122, 6, [CORAL, BUTTER, TEAL], { fast: 80, fall: -30, seconds: 1, size: 6 });
      await animate(.5, t => { prop.size = .8 + .12 * Math.abs(Math.sin(t * Math.PI * 3)); prop.draw(); posePart("kid", 1.5 * Math.sin(t * 60)); });
      burst(OBSTACLE_X, -120, 12, [MASK], { fast: 120, fall: 60, seconds: 1.2, size: 4 });
      await animate(1, t => ["crowA", "crowB", "crowC"].forEach((name, i) => posePart(name, [-150, 230, 60][i] * t, -260 * t * t - 40 * t - 14 * Math.abs(Math.sin(t * 20)), [-20, 20, 8][i] * t)));
      for (const name of ["crowA", "crowB", "crowC"]) showPart(name, false);
      prop.vanish();
      cheerUp();
      Sound.play("magic");
      await jumpForJoy(2, 22, 12);
      await stepAside();
    },
  });

  /* ---------- A cow with a dream ---------- */
  const moonFace = shape("M4,-14 A14,14 0 1 0 13,6 A11,11 0 1 1 4,-14Z", BUTTER, 'stroke-width="2.5"');
  addScene("cow", {
    half: 66, tall: true,
    art: () => `<g class="kid">
      <g class="tail">${tube("M50,-62 Q68,-56 60,-28", WHITE, 4, 5)}${ellipse(60, -24, 6, 9, MASK)}</g>
      ${tube("M-22,-24 V-3 M34,-24 V-3", WHITE, 12, 6)}${line("M-28,-2 H-16 M28,-2 H40", INK, 8)}${ellipse(20, -24, 13, 9, PINK)}
      ${shape("M-36,-60 C-36,-78 48,-82 54,-54 C58,-24 40,-16 8,-16 C-24,-16 -36,-26 -36,-60Z", WHITE)}${shape("M6,-74 C24,-78 32,-66 22,-54 C10,-46 -6,-58 6,-74Z M46,-40 C50,-24 38,-20 32,-28 C28,-40 40,-48 46,-40Z", MASK, FLAT)}
      ${ellipse(-62, -92, 13, 7, MASK, 'transform="rotate(20 -62 -92)"')}${ellipse(-6, -92, 13, 7, WHITE, 'transform="rotate(-20 -6 -92)"')}${tube("M-46,-108 Q-52,-116 -48,-122 M-22,-108 Q-16,-116 -20,-122", CREAM, 5, 5)}
      ${shape("M-58,-88 C-58,-114 -10,-114 -10,-88 C-10,-66 -16,-54 -34,-54 C-52,-54 -58,-66 -58,-88Z", WHITE)}${shape("M-57,-84 C-60,-106 -44,-110 -38,-106 C-32,-94 -42,-80 -57,-84Z", MASK, FLAT)}${circle(-45, -89, 7, WHITE, FLAT)}
      ${ellipse(-34, -61, 24, 15, PINK)}${circle(-42, -65, 2.6, INK, FLAT)}${circle(-26, -65, 2.6, INK, FLAT)}${moodFace(-34, -88, 11, 4.2, 32)}
      ${shape("M-42,-48 h16 l4,16 h-24Z", BUTTER, 'stroke-width="3"')}${circle(-34, -30, 3.5, ORANGE, 'stroke-width="2.5"')}
    </g>
    <g transform="translate(-22,4)">${thought(moonFace)}</g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X + 6, y: -46, size: 1.15, turn: 62 }, .8, 40);
      $("obstacle").prepend(prop.el);                                      // the rocket goes behind her
      hideEvery("sad"); showEvery("glad");
      Sound.play("moo");
      await wait(.6);
      Sound.play("rumble");
      const from = { x: prop.x, y: prop.y }, ride = (dx, dy, turn) => { posePart("kid", dx, dy, turn); prop.x = from.x + dx; prop.y = from.y + dy; prop.turn = 62 + turn; prop.draw(); };
      await animate(.7, t => ride(3 * Math.sin(t * 60), 0, 0));
      const moon = addEffect(inked(`<g transform="scale(3.4)">${moonFace}</g>`, 3));
      Sound.play("whee");
      burst(OBSTACLE_X - 40, -14, 16, [WHITE, CREAM, ORANGE], { fast: 110, fall: 0, seconds: 1, size: 9 });
      const high = Math.max(210, -view.top * .82), across = view.right - OBSTACLE_X + 150;
      await animate(2.1, t => {                                           // hey diddle diddle
        moon.setAttribute("transform", `translate(${OBSTACLE_X + 36},${mix(view.top - 70, -high * .52, smooth(Math.min(1, t * 2.4)))})`);
        moon.setAttribute("opacity", Math.min(1, (1 - t) * 6));
        ride(-50 * Math.sin(t * Math.PI) * (1 - t) + across * t * t, -high * Math.sin(Math.PI * Math.min(1, t * .92)), -30 + 95 * t);
      });
      moon.remove(); prop.el.remove();
      showPart("kid", false);
    },
  });
}
