/* ============================================================
   THE CIRCUS. What is drawn just for the circus level.
   ============================================================ */
{
  const STAGE = "#c9523b", SLEEK = "#6d7c86";
  const ballArt = circle(0, 0, 40, WHITE) + shape("M0,-40 C-26,-24 -26,24 0,40 C-10,16 -10,-16 0,-40Z", RED, FLAT) + shape("M0,-40 C26,-24 26,24 0,40 C40,38 52,-34 0,-40Z", BLUE, FLAT) + shape("M-28,-28 C-48,-8 -48,10 -28,28 C-34,10 -34,-10 -28,-28Z", BUTTER, FLAT) + circle(0, 0, 40, "none") + line("M0,-40 C-26,-24 -26,24 0,40 M0,-40 C26,-24 26,24 0,40", INK, 3.5) + circle(0, -36, 6, BUTTER, 'stroke-width="3"');
  ITEMS.ball = ballArt;
  const podium = (w = 46) => shape(`M${-w},0 L${-w + 8},-30 H${w - 8} L${w},0Z`, STAGE) + [-.6, 0, .6].map(k => `<g transform="translate(${w * k * .9},-14)">${star(0, 0, 8, BUTTER, 'stroke-width="2.5"')}</g>`).join("") + box(-w + 2, -38, w * 2 - 4, 10, BUTTER, 4);

  /* ---------- A seal with nothing to balance ---------- */
  addScene("seal", {
    half: 54, tall: true,
    art: () => `<g class="kid">${podium(46)}
      ${shape("M16,-42 C40,-40 50,-60 62,-56 C58,-46 60,-40 64,-36 C48,-32 30,-32 14,-38Z", SLEEK)}
      <g class="seal">${shape("M-28,-38 C-36,-70 -30,-104 -18,-116 C-4,-130 20,-122 20,-104 C20,-86 34,-66 30,-38Z", SLEEK)}${shape("M-20,-40 C-24,-62 -18,-78 -8,-80 C2,-76 6,-56 4,-40Z", "#aab7bd", FLAT)}
        <g class="flapL">${shape("M-22,-68 C-42,-62 -48,-50 -46,-42 C-34,-44 -24,-50 -18,-58Z", SLEEK)}</g><g class="flapR">${shape("M22,-68 C42,-62 48,-50 46,-42 C34,-44 24,-50 18,-58Z", SLEEK)}</g>
        ${ellipse(-7, -98, 13, 9, "#aab7bd", FLAT)}${ellipse(-8, -104, 6, 4, INK, FLAT)}${line("M-20,-98 L-36,-102 M-20,-95 L-36,-94 M6,-98 L20,-102 M6,-95 L20,-94", INK, 2.5)}${moodFace(-6, -110, 11, 4, 18)}</g>
    </g>
    ${thought(`<g transform="scale(.36)">${ballArt}</g>`)}`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 6, y: -142, size: .55 }, .7, 40);
      Sound.play("woof");
      hideEvery("sad"); showEvery("glad");
      const flap = t => { part$("flapL").setAttribute("transform", `rotate(${-24 * t} -20 -64)`); part$("flapR").setAttribute("transform", `rotate(${24 * t} 20 -64)`); };
      let claps = 0;
      await animate(1.8, t => {                                           // look at that!
        const tip = 9 * Math.sin(t * Math.PI * 4);
        part$("seal").setAttribute("transform", `rotate(${tip} 0 -40)`);
        prop.x = OBSTACLE_X - 6 + 1.9 * tip; prop.y = -142 - 22 * Math.abs(Math.sin(t * Math.PI * 5)); prop.turn = 720 * t; prop.draw();
        if (t * 5 > claps + 1) { claps++; Sound.play("bop"); }
        flap(Math.abs(Math.sin(t * Math.PI * 7)));
      });
      flap(0);
      burst(OBSTACLE_X, -120, 16, CONFETTI, { fast: 130, fall: 160, seconds: 1.1, paper: true });
      Sound.play("magic");
      await prop.move({ x: view.right + 60, y: -40, turn: 1200 }, .7, 60);
      prop.el.remove();
      await stepAside();
    },
  });

  /* ---------- A popcorn machine that would not stop ---------- */
  const kernel = (x, y, s = 1, turn = 0) => `<g transform="translate(${x},${y}) rotate(${turn}) scale(${s})">${shape("M-10,4 C-18,-2 -12,-12 -5,-9 C-4,-17 8,-17 8,-8 C17,-9 17,4 9,5 C8,12 -6,13 -10,4Z", "#fff3cd", 'stroke-width="3"')}${circle(-1, -1, 3, BUTTER, FLAT)}</g>`;
  const heap = [[-60, -8], [-42, -6], [-22, -8], [0, -6], [22, -8], [42, -6], [60, -8], [-50, -22], [-30, -24], [-10, -22], [12, -24], [32, -22], [52, -22], [-38, -38], [-18, -40], [4, -38], [24, -40], [40, -36]];
  addScene("popcorn", {
    half: 74, tall: true,
    art: () => `<g class="kid">
      ${box(-34, -62, 68, 62, STAGE, 4)}${[-22, 0, 22].map(x => box(x - 5, -60, 10, 58, CREAM, 0, FLAT)).join("")}${box(-36, -124, 72, 64, "#dcecef", 3)}
      ${[[-22, -70], [-4, -70], [16, -70], [-14, -84], [6, -86], [24, -80], [-24, -98], [-4, -102], [16, -100]].map(([x, y], i) => kernel(x, y, .9, i * 40)).join("")}
      ${shape("M-42,-122 L-30,-148 H30 L42,-122Z", STAGE)}${shape("M-20,-122 L-14,-148 H-2 V-122Z M16,-122 L12,-148 H24 L34,-122Z", CREAM, FLAT)}${line("M-28,-116 V-70", WHITE, 4)}</g>
    <g class="pile">${heap.map(([x, y], i) => kernel(x, y, 1.12, i * 57)).join("")}</g>
    <g class="hover">${kernel(-40, -132, .9, 20)}${kernel(46, -112, .8, 80)}</g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 76, y: -44, size: 1, turn: 0 }, .6, 20);
      Sound.play("sweep");
      const bits = [...part$("pile").children], homes = bits.map(b => b.getAttribute("transform"));
      for (let i = 0; i < 3; i++) await prop.move({ x: OBSTACLE_X + [-20, -50, 60][i], turn: [24, -12, 30][i] }, .24);
      showPart("hover", false);
      await animate(.8, t => bits.forEach((b, i) => { const u = Math.max(0, Math.min(1, t * 1.6 - (heap[i][0] + 60) / 260)); b.setAttribute("transform", `translate(${260 * u * u},${-(60 + i % 5 * 26) * arc(u)}) ` + homes[i]); if (u > .97) b.setAttribute("visibility", "hidden"); }));
      prop.vanish();
      showPart("pile", false);
      Sound.play("pop");
      burst(OBSTACLE_X, -110, 5, ["#fff3cd"], { fast: 90, fall: 260, seconds: .8, size: 7 });      // one more, for the road
      await stepAside();
    },
  });

  /* ---------- A hoop that is much too hot ---------- */
  const flame = (a, s) => `<g transform="translate(0,-92) rotate(${a}) translate(0,-46)"><g class="flicker" style="animation-delay:-${a / 300}s">${shape("M-13,6 C-18,-12 -6,-18 -2,-36 C10,-22 18,-10 13,6Z", RED).replace("<path", `<path transform="scale(${s})"`)}${shape("M-7,6 C-9,-6 -2,-10 0,-20 C6,-10 9,-4 7,6Z", BUTTER, FLAT)}</g></g>`;
  addScene("hoop", {
    half: 62, tall: true,
    art: () => `<g class="kid">${podium(38)}${tube("M0,-36 V-46", STEELY, 7, 6)}
      <g class="flames">${[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a, i) => flame(a, i % 2 ? .85 : 1)).join("")}</g>
      <circle cx="0" cy="-92" r="43" fill="none" stroke="${INK}" stroke-width="15"/><circle cx="0" cy="-92" r="43" fill="none" stroke="${CREAM}" stroke-width="8"/><circle cx="0" cy="-92" r="43" fill="none" stroke="${RED}" stroke-width="8" stroke-dasharray="22.5 22.5"/>
    </g>`,
    async solve(prop) {
      await prop.move({ x: OBSTACLE_X - 44, y: Math.max(view.top + 40, -196), size: .75 }, .6);
      await prop.move({ turn: 115 }, .35);
      Sound.play("splash");
      burst(OBSTACLE_X, -150, 26, [WATER, WHITE], { fast: 60, fall: 420, seconds: .9 });
      await wait(.35);
      Sound.play("sizzle");
      burst(OBSTACLE_X, -100, 14, [WHITE, CREAM], { fast: 60, fall: -120, seconds: 1.3, size: 11 });
      await animate(.5, t => part$("flames").setAttribute("transform", `translate(0,-92) scale(${1 - .6 * t}) translate(0,92)`));
      showPart("flames", false);
      prop.vanish();
      Sound.play("whee");
      await animate(1.1, t => posePart("kid", (view.right - OBSTACLE_X + 90) * t * t, -12 * Math.abs(Math.sin(t * Math.PI * 4)), 6 * Math.sin(t * Math.PI * 4)));      // the show moves on
    },
  });
}
