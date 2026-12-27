/* ============================================================
   OUTER SPACE. What is drawn just for the space level.
   ============================================================ */
{
  const SUIT = "#eef0ec", GLASS = "#8fc0d2", RINGED = "#d99a6b";

  /* ---------- An astronaut who is drifting away ---------- */
  addScene("astronaut", {
    half: 56, tall: true,
    art: () => `<g class="kid"><g class="drifter" transform="translate(4,-62) rotate(24)"><g class="hover">
      ${box(-26, -30, 52, 46, STEELY, 8)}${tube("M-12,22 L-20,46 M12,22 L22,44", SUIT, 15, 6)}${ellipse(-24, 50, 13, 8, BLUE)}${ellipse(26, 48, 13, 8, BLUE)}
      <g class="arms">${tube("M-22,-10 L-46,-26 M22,-10 L46,-24", SUIT, 13, 6)}${circle(-49, -28, 8, BLUE)}${circle(49, -26, 8, BLUE)}</g>
      ${shape("M-26,-20 H26 L24,24 Q0,32 -24,24Z", SUIT)}${box(-13, -8, 26, 17, BLUE, 3, 'stroke-width="3"')}${circle(-6, 0, 3, RED, FLAT)}${circle(5, 0, 3, BUTTER, FLAT)}
      ${circle(0, -46, 33, SUIT)}${ellipse(0, -46, 25, 21, GLASS)}${moodFace(0, -50, 10, 4.2, 14)}${line("M-17,-54 Q-14,-62 -6,-64", WHITE, 4)}</g></g>
    </g>`,
    async solve(prop) {
      await prop.move({ x: blob.x + 10, y: -110, size: .7 }, .5);
      Sound.play("whee");
      await prop.move({ x: OBSTACLE_X - 8, y: -66, turn: 360, size: .75 }, .6, 50);
      Sound.play("bop");
      $("obstacle").querySelector(".drifter").append(prop.el);           // it is tied around the middle now
      prop.el.setAttribute("transform", "translate(0,14) scale(.5,.36)");
      for (let i = 0; i < 3; i++) {
        Sound.play("drip");
        animate(.4, t => { blob.tilt = -8 * arc(t); blob.draw(); });
        await animate(.42, t => { const down = (i + smooth(t)) / 3; part$("drifter").setAttribute("transform", `translate(${4 - 4 * down},${mix(-62, -60, down)}) rotate(${24 * (1 - down)})`); posePart("kid", 0, -12 * Math.sin(t * Math.PI) * (1 - down)); });
      }
      for (const it of $("obstacle").querySelectorAll(".hover")) it.classList.remove("hover");
      cheerUp();
      Sound.play("magic");
      await jumpForJoy(2, 44, 6, 1.4);                                    // there is not much gravity
      await stepAside();
    },
  });

  /* ---------- A little star who fell down ---------- */
  addScene("fallenstar", {
    half: 58, tall: true,
    art: () => `<g class="kid">
      ${shape("M0,-122 L17,-82 L60,-78 L28,-50 L38,-6 L0,-29 L-38,-6 L-28,-50 L-60,-78 L-17,-82Z", BUTTER)}${shape("M-32,-26 L-27,-50 L-46,-68 Q-30,-46 -12,-34Z", ORANGE, 'stroke="none" opacity=".5"')}
      <g class="sad"><g transform="translate(0,-96) rotate(-24)">${box(-11, -4.5, 22, 9, "#eebd97", 5, 'stroke-width="2.5"')}</g></g>${moodFace(0, -66, 13, 5, 18)}${bigTear(20, -56, .5)}
    </g>
    <g transform="translate(14,-6)">${thought(shape("M0,-15 L0,8 M-8,-7 L0,-15 L8,-7", "none") + [[-15, 6], [14, 7], [-13, -9]].map(([x, y]) => star(x, y, 4.5, BUTTER, FLAT)).join(""))}</g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X, y: -168, size: .95 }, .8, 20);
      Sound.play("pop");
      hideEvery("sad"); hideEvery("tear"); showEvery("glad");
      await jumpForJoy(1, 10, 6, .5);
      Sound.play("magic");
      const up = -view.top + 60;
      await animate(1.9, t => { const x = 16 * Math.sin(t * 9), y = -up * t * t; posePart("kid", x, y, 7 * Math.sin(t * 9)); prop.x = OBSTACLE_X + x; prop.y = -168 + y; prop.draw(); });
      prop.el.remove();
      showPart("kid", false);
      Sound.play("twinkle");                                              // home again
      burst(OBSTACLE_X + 10, view.top + 50, 14, [BUTTER, WHITE], { fast: 100, fall: 30, seconds: 1.1, size: 8, draw: (size, color) => star(0, 0, size, color) });
      await wait(.5);
    },
  });

  /* ---------- A planet who has lost a ring ---------- */
  addScene("planet", {
    half: 56, tall: true,
    art: () => `<g class="kid">
      <g class="ringback"></g>${circle(0, -56, 52, RINGED)}${shape("M-47,-78 Q0,-62 47,-78 L51,-66 Q0,-50 -51,-66Z M-50,-42 Q0,-26 50,-42 L46,-30 Q0,-14 -45,-30Z", "#c07f52", FLAT)}${circle(-26, -88, 7, "#eab98f", FLAT)}${circle(22, -20, 5, "#eab98f", FLAT)}${circle(0, -56, 52, "none")}
      ${moodFace(0, -62, 16, 6, 20)}<g class="ringfront"></g>
    </g>
    <g transform="translate(16,0)">${thought(`<ellipse cx="0" cy="0" rx="21" ry="6" transform="rotate(-14)" fill="none" stroke="${INK}" stroke-width="5"/>${circle(0, 0, 10, RINGED, 'stroke-width="2.5"')}<path d="M-21,4 A21,6 0 0 0 20,-5" fill="none" stroke="${RED}" stroke-width="4"/>`)}</g>`,
    async solve(prop) {
      Sound.play("whee");
      await prop.move({ x: OBSTACLE_X, y: Math.max(view.top + 50, -190), size: 1, turn: 360 }, .7, 20);
      await prop.move({ y: -110 }, .25);
      prop.el.remove();
      const half = sweep => { const d = `M-76,-56 A76,20 0 0 ${sweep} 76,-56`; return tube(d, WHITE, 15, 7) + `<path d="${d}" fill="none" stroke="${RED}" stroke-width="15" stroke-dasharray="26 26" stroke-dashoffset="-13"/>`; };
      part$("ringback").innerHTML = `<g transform="rotate(-10 0 -56)">${half(1)}</g>`;
      part$("ringfront").innerHTML = `<g transform="translate(0,8) rotate(-10 0 -56)">${half(0)}</g>`;
      Sound.play("boing");
      hideEvery("sad"); showEvery("glad");
      await animate(.6, t => posePart("kid", 0, 0, 14 * Math.sin(t * Math.PI * 4) * (1 - t)));
      Sound.play("magic");
      burst(OBSTACLE_X, -60, 16, [BUTTER, WHITE, CORAL], { fast: 140, fall: 0, seconds: 1.2, size: 8, draw: (size, color) => star(0, 0, size, color) });
      const up = -view.top + 130;
      await animate(1.6, t => posePart("kid", 30 * Math.sin(t * 7) * t, 14 * arc(Math.min(1, t * 4)) - up * t * t, 10 * Math.sin(t * 9), 1 - .35 * t));
      showPart("kid", false);
    },
  });
}
