/* ============================================================
   THE SPOOKY NIGHT. Friendly things that go bump. What is drawn
   just for the spooky level, and a rescue from a giant web.
   ============================================================ */
{
  const PUMPKIN = "#dd8036", SHEET = "#f6f3ea", CLOTH = "#efe4c6", DARK = "#3a3450", WART = "#a8c47a", SPIDER = "#6f5b93";
  ITEMS.candle = shape("M0,-50 C16,-34 14,-20 0,-18 C-14,-20 -14,-32 0,-50Z", ORANGE) + shape("M0,-36 C7,-28 6,-21 0,-20 C-6,-21 -6,-28 0,-36Z", BUTTER, FLAT) + line("M0,-20 V-8", INK, 4) + shape("M-15,-10 H15 V34 H-15Z", CREAM) + shape("M-15,-10 H15 V8 Q10,14 7,6 Q3,0 0,10 Q-4,18 -8,8 Q-12,2 -15,8Z", WHITE) + ellipse(0, 38, 36, 9, BLUE) + `<path d="M34,36 q18,-4 14,-14 q-6,-8 -16,4" fill="none" stroke="${INK}" stroke-width="5"/>`;

  /* ---------- A pumpkin nobody has lit yet ---------- */
  const carved = color => shape("M-38,-68 L-14,-68 L-26,-92Z M14,-68 L38,-68 L26,-92Z", color) + shape("M-5,-54 L0,-64 L5,-54Z", color, 'stroke-width="3"') + shape("M-42,-46 Q0,-34 42,-46 Q36,-16 0,-14 Q-36,-16 -42,-46Z", color) + shape("M-20,-41 h11 v11 h-11Z M10,-40 h11 v11 h-11Z M-6,-15 h12 v-10 h-12Z", PUMPKIN, 'stroke-width="3"');
  addScene("pumpkin", {
    half: 72, tall: true,
    art: () => `<g class="kid">
      ${ellipse(-42, -54, 32, 50, PUMPKIN)}${ellipse(42, -54, 32, 50, PUMPKIN)}${ellipse(-20, -54, 34, 54, PUMPKIN)}${ellipse(20, -54, 34, 54, PUMPKIN)}${ellipse(0, -54, 28, 55, PUMPKIN)}
      ${shape("M-50,-60 C-48,-96 48,-96 50,-60 C52,-20 30,-6 0,-6 C-30,-6 -52,-20 -50,-60Z", PUMPKIN, FLAT)}${shape("M-8,-104 C-8,-118 -18,-122 -14,-130 L4,-128 C2,-118 8,-114 10,-104Z", OLIVE)}
      <g class="unlit">${carved("#4d3a2c")}</g><g class="glowing" visibility="hidden">${carved(BUTTER)}</g>
    </g>`,
    async solve(prop) {
      await handOver(prop, { x: OBSTACLE_X, y: -36, size: .45 }, .8, 90);
      Sound.play("sizzle");
      for (const on of [true, false, true]) { showPart("glowing", on); showPart("unlit", !on); await wait(.14); }
      Sound.play("giggle");
      burst(OBSTACLE_X, -60, 14, [BUTTER, ORANGE], { fast: 130, fall: 0, seconds: 1.1, size: 8, draw: (size, color) => star(0, 0, size, color) });
      await jumpForJoy(3, 24, 9);
      Sound.play("whee");
      await waddleOff("kid", 1.2);
    },
  });

  /* ---------- A ghost who is afraid of the dark ---------- */
  addScene("ghost", {
    half: 62, tall: true,
    art: () => `<g class="gloom">${ellipse(0, -66, 66, 72, "#2b2740", 'stroke="none" opacity=".72"')}</g>
    <g class="kid"><g class="shaky">${shape("M-34,0 C-38,-30 -40,-118 0,-120 C40,-118 38,-30 34,0 Q26,-14 17,0 Q8,-14 0,0 Q-8,-14 -17,0 Q-26,-14 -34,0Z", SHEET)}
      <g class="sad">${circle(-13, -84, 8.5, INK, FLAT)}${circle(13, -84, 8.5, INK, FLAT)}${circle(-10, -87, 3, WHITE, FLAT)}${circle(16, -87, 3, WHITE, FLAT)}${line("M-26,-98 L-12,-103 M26,-98 L12,-103", INK, 3.5)}${line("M-10,-62 q5,-6 10,0 q5,6 10,0", INK, 3.5)}${ellipse(-15, -50, 9, 7, SHEET)}${ellipse(15, -50, 9, 7, SHEET)}</g>
      <g class="glad" visibility="hidden">${line("M-21,-82 Q-13,-93 -5,-82 M5,-82 Q13,-93 21,-82", INK, 4.5)}${shape("M-14,-68 Q0,-63 14,-68 Q12,-52 0,-52 Q-12,-52 -14,-68Z", RED, 'stroke-width="3"')}${ellipse(-24, -72, 5, 3.5, PINK, FLAT)}${ellipse(24, -72, 5, 3.5, PINK, FLAT)}${tube("M-34,-52 Q-50,-62 -50,-76 M34,-52 Q50,-62 50,-76", SHEET, 8, 6)}</g></g>
    </g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 96, y: -70, size: .8, turn: 30 }, .6, 30);
      Sound.play("tap");
      const glow = addEffect(shape(`M${OBSTACLE_X - 60},-78 L${OBSTACLE_X + 70},-140 V-2 L${OBSTACLE_X - 60},-58Z`, "#ffe9a3", 'stroke="none" opacity=".55"'));
      await animate(.5, t => part$("gloom").setAttribute("opacity", 1 - t));
      showPart("gloom", false);
      cheerUp();                                                          // oh. It was only a hallway
      Sound.play("giggle");
      await wait(.6);
      glow.remove();
      prop.vanish();
      Sound.play("whee");
      await animate(1.5, t => posePart("kid", 24 * Math.sin(t * Math.PI * 4) * (1 - t), -60 * arc(Math.min(1, t * 1.4)) * (t < .72), 360 * smooth(Math.min(1, t * 1.4))));
      await animate(.9, t => { posePart("kid", 30 * Math.sin(t * 9), -330 * t * t, 8 * Math.sin(t * 12)); part$("kid").setAttribute("opacity", 1 - t); });
    },
  });

  /* ---------- A mummy who is running out of mummy ---------- */
  const wraps = (rows, color = CLOTH) => rows.map(([y, w, tip]) => shape(`M${-w},${y + tip} L${w},${y - tip} V${y - tip + 13} L${-w},${y + tip + 13}Z`, color, 'stroke-width="3"')).join("");
  addScene("mummy", {
    half: 50, tall: true,
    art: () => `<g class="kid">
      ${tube("M-14,-26 V-4 M14,-26 V-4", CLOTH, 14, 6)}${ellipse(-17, -3, 13, 6, CLOTH)}${ellipse(17, -3, 13, 6, CLOTH)}
      <g class="bare">${shape("M-28,-70 H28 L26,-22 H-26Z", WART)}${circle(0, -46, 2.6, INK, FLAT)}${shape("M-27,-38 H27 L26,-18 H4 L0,-24 L-4,-18 H-26Z", WHITE)}${[[-16, -29], [0, -32], [16, -29]].map(([x, y]) => circle(x, y, 3.6, RED, FLAT)).join("")}<path d="M27,-68 C52,-58 34,-40 54,-28 C62,-20 50,-6 66,-2" fill="none" stroke="${INK}" stroke-width="12"/><path d="M27,-68 C52,-58 34,-40 54,-28 C62,-20 50,-6 66,-2" fill="none" stroke="${CLOTH}" stroke-width="6"/></g>
      <g class="dressed" visibility="hidden">${shape("M-28,-70 H28 L26,-20 H-26Z", CLOTH)}${wraps([[-68, 28, 3], [-54, 28, -3], [-41, 27, 3], [-30, 27, -2]])}</g>
      ${tube("M-28,-62 L-46,-44 M28,-62 L46,-44", CLOTH, 12, 6)}
      ${shape("M-32,-92 C-34,-128 34,-128 32,-92 C32,-72 20,-66 0,-66 C-20,-66 -32,-72 -32,-92Z", CLOTH)}${line("M-28,-108 L22,-117 M-32,-98 L-20,-100 M32,-100 L18,-104 M-26,-74 L26,-78 M-10,-68 L24,-71", "#c9b98e", 3.5)}${shape("M-25,-102 Q0,-108 25,-102 L24,-86 Q0,-82 -24,-86Z", WART, 'stroke-width="3"')}
      <g class="sad">${circle(-10, -94, 5.5, WHITE, 'stroke-width="2.5"')}${circle(10, -94, 5.5, WHITE, 'stroke-width="2.5"')}${circle(-10, -92, 2.6, INK, FLAT)}${circle(10, -92, 2.6, INK, FLAT)}${ellipse(-23, -80, 6, 4, PINK, FLAT)}${ellipse(23, -80, 6, 4, PINK, FLAT)}</g>
      <g class="glad" visibility="hidden">${line("M-17,-92 Q-10,-102 -3,-92 M3,-92 Q10,-102 17,-92", INK, 4)}</g>
    </g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 60, y: -62, size: .75 }, .6, 40);
      const ribbon = addEffect("");
      Sound.play("whee");
      let laps = 0;
      await animate(1.6, t => {                                           // around and around and around
        const a = t * Math.PI * 8, x = OBSTACLE_X + 60 * Math.cos(Math.PI + a), y = -62 + 30 * t + 10 * Math.sin(a);
        if (t * 4 > laps) { laps++; Sound.play("sweep"); if (laps === 3) { showPart("bare", false); showPart("dressed"); } }
        prop.x = x; prop.y = y; prop.draw();
        ribbon.innerHTML = tube(`M${x},${y - 20} Q${OBSTACLE_X},${y + 18} ${OBSTACLE_X},${y - 4}`, WHITE, 9, 5);
        posePart("kid", 0, 0, 0); part$("kid").setAttribute("transform", `scale(${1 - .12 * Math.abs(Math.sin(a / 2))},1)`);
      });
      ribbon.remove();
      prop.vanish();
      cheerUp();
      Sound.play("magic");
      let taps = 0;
      await animate(1.4, t => { if (t * 6 > taps) { taps++; Sound.play("tap"); } posePart("kid", 14 * Math.sin(t * Math.PI * 4), -12 * Math.abs(Math.sin(t * Math.PI * 6)), 9 * Math.sin(t * Math.PI * 4)); });
      posePart("kid");
      await stepAside();
    },
  });

  /* ---------- A little witch with half a broom ---------- */
  addScene("witch", {
    half: 58, tall: true,
    art: () => `<g class="kid">
      <g class="snapped">${tube("M-54,-6 L-24,-12", TAN, 6, 6)}${tube("M26,-10 L38,-4", TAN, 6, 6)}${shape("M36,-12 L66,-14 L64,4 L38,2Z", BUTTER)}${line("M46,-10 L62,-10 M46,-3 L62,-3", BROWN, 2.5)}</g>
      ${tube("M-14,-14 L-18,-4 M14,-14 L18,-4", ORANGE, 8, 6)}${ellipse(-22, -3, 13, 6, DARK)}${ellipse(22, -3, 13, 6, DARK)}
      ${shape("M-36,-10 C-34,-44 -20,-62 0,-62 C20,-62 34,-44 36,-10 L24,-16 L12,-8 L0,-16 L-12,-8 L-24,-16Z", PLUM)}${tube("M-22,-48 L-32,-30 M22,-48 L32,-30", PLUM, 9, 6)}${circle(-33, -27, 6, WART)}${circle(33, -27, 6, WART)}
      ${shape("M-34,-92 C-42,-74 -40,-60 -30,-56 L-20,-66 V-96Z M34,-92 C42,-74 40,-60 30,-56 L20,-66 V-96Z", ORANGE)}${ellipse(0, -80, 28, 25, WART)}${shape("M-4,-76 Q6,-80 8,-70 Q2,-66 -5,-69Z", "#93b066", 'stroke-width="2.5"')}${circle(17, -68, 2.6, "#7d995a", FLAT)}${moodFace(0, -84, 11, 4.6, 24)}
      ${shape("M-46,-96 Q0,-114 46,-96 Q38,-86 0,-94 Q-38,-86 -46,-96Z", DARK)}${shape("M-25,-100 L-6,-142 Q4,-156 20,-144 Q10,-142 12,-134 L25,-100 Q0,-108 -25,-100Z", DARK)}${shape("M-23,-106 L-18,-117 Q0,-124 17,-117 L22,-106 Q0,-113 -23,-106Z", ORANGE, 'stroke-width="3"')}
    </g>
    <g transform="translate(10,0)">${thought(`<g transform="scale(.34)">${ITEMS.broom}</g>`)}</g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X, y: -16, size: 1, turn: 66 }, .8, 70);
      hideEvery("sad"); showEvery("glad"); showPart("snapped", false);
      $("obstacle").prepend(prop.el);
      Sound.play("magic");
      const fly = (dx, dy, turn) => { posePart("kid", dx, dy, turn); prop.x = OBSTACLE_X + dx; prop.y = -16 + dy; prop.turn = 66 + turn; prop.draw(); };
      await animate(.7, t => fly(0, -34 * smooth(t) + 3 * Math.sin(t * 20), 0));
      Sound.play("whee");
      burst(OBSTACLE_X + 40, -50, 12, [BUTTER, PLUM, ORANGE], { fast: 80, fall: 60, seconds: 1.2, size: 7, draw: (size, color) => star(0, 0, size, color) });
      const wide = 78, tall = Math.min(110, (-view.top - 150) * .5 + 40), far = view.right - OBSTACLE_X + 110;
      await animate(1.5, t => { const a = smooth(t) * Math.PI * 2; fly(wide * Math.sin(-a) * .6, -34 - tall * (1 - Math.cos(a)) / 2, 10 * Math.sin(a)); });
      await animate(.8, t => fly(far * t * t, -34 - 150 * t * t, -16 * t));
      prop.el.remove();
      showPart("kid", false);
    },
  });

  /* ---------- RESCUE: a friend stuck in a very big web ---------- */
  const spokes = [[-88, -160], [-20, -176], [50, -172], [90, -140], [92, -60], [84, -4], [0, 2], [-84, -6], [-92, -80]], hub = [0, -84];
  const ringAt = k => spokes.map(([x, y]) => [mix(hub[0], x, k), mix(hub[1], y, k)]), sag = points => points.map(([x, y], i) => { const [nx, ny] = points[(i + 1) % points.length]; return `${i ? "" : `M${x},${y}`} Q${mix((x + nx) / 2, hub[0], .16)},${mix((y + ny) / 2, hub[1], .16)} ${nx},${ny}`; }).join(" ");
  const silk = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const spider = `<g class="spider"><g class="hover">${line("M0,-200 V-20", WHITE, 2.5)}${line("M-12,-8 q-14,-12 -18,2 M-13,-2 q-14,-4 -17,10 M12,-8 q14,-12 18,2 M13,-2 q14,-4 17,10", INK, 3.5)}${circle(0, -4, 17, SPIDER)}${circle(-6, -7, 5.5, WHITE, 'stroke-width="2.5"')}${circle(6, -7, 5.5, WHITE, 'stroke-width="2.5"')}${circle(-6, -6, 2.4, INK, FLAT)}${circle(6, -6, 2.4, INK, FLAT)}${line("M-5,4 Q0,8 5,4", INK, 2.5)}</g></g>`;
  addScene("web", {
    half: 84, tall: true, friend: [0, -38],
    art: () => `<g class="web">${silk(spokes.map(([x, y]) => `M${hub} L${x},${y}`).join(" "))}${[.36, .62, .9].map(k => silk(sag(ringAt(k)))).join("")}</g>`,
    front: () => `<g class="strands">${["M-86,-20 Q0,-54 88,-34", "M-88,-70 Q-10,-36 74,-12", "M-60,-6 Q6,-60 84,-78"].map(d => `<g class="strand">${silk(d)}</g>`).join("")}</g><g transform="translate(62,-118)">${spider}</g>`,
    async solve(prop) {
      const strands = [...$("front").querySelectorAll(".strand")];
      await prop.move({ x: OBSTACLE_X - 74, y: -40, size: .75, turn: 60 }, .6, 30);
      for (const [i, strand] of strands.entries()) {
        await prop.move({ x: OBSTACLE_X + [-52, 40, -30][i], y: [-34, -34, -52][i], turn: [50, -40, 70][i] }, .32, 14);
        Sound.play("snip");
        burst(prop.x, prop.y, 5, [WHITE], { fast: 60, fall: 120, seconds: .6, size: 3 });
        animate(.5, t => { strand.setAttribute("transform", `translate(0,${70 * t * t})`); strand.setAttribute("opacity", 1 - t); }).then(() => strand.setAttribute("visibility", "hidden"));
        friend.y = -38 + 3 * (i + 1); friend.draw();
      }
      prop.vanish();
      friend.mood("happy");
      Sound.play("boing");
      await bringFriend({ y: -20 }, .22);
      await bringFriend({ x: OBSTACLE_X - 40, y: 0 }, .7, 12, 70);        // boing! The web throws them back
      Sound.play("bop");
      await friend.squish();
      stepOut();
      await animate(.7, t => { part$("web").setAttribute("opacity", 1 - t); part$("spider").setAttribute("transform", `translate(0,${-30 * Math.sin(t * Math.PI * 2) * (1 - t) - 260 * t * t * t})`); });     // the spider will knit another one
      showPart("web", false); showPart("spider", false);
      await hooray();
    },
  });
}
