/* ============================================================
   THE SHY GHOST, who is afraid of the dark (the theme park has one),
   and the candle. The rest of the old mansion is in mansionplay.js.
   ============================================================ */
{
  const SHEET = "#f6f3ea";
  ITEMS.candle = shape("M0,-50 C16,-34 14,-20 0,-18 C-14,-20 -14,-32 0,-50Z", ORANGE) + shape("M0,-36 C7,-28 6,-21 0,-20 C-6,-21 -6,-28 0,-36Z", BUTTER, FLAT) + line("M0,-20 V-8", INK, 4) + shape("M-15,-10 H15 V34 H-15Z", CREAM) + shape("M-15,-10 H15 V8 Q10,14 7,6 Q3,0 0,10 Q-4,18 -8,8 Q-12,2 -15,8Z", WHITE) + ellipse(0, 38, 36, 9, BLUE) + `<path d="M34,36 q18,-4 14,-14 q-6,-8 -16,4" fill="none" stroke="${INK}" stroke-width="5"/>`;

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
}
