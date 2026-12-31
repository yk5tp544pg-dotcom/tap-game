/* ============================================================
   TREATS AND DANCES. What happens after a puzzle is solved:
   a way to eat the treat, then a dance with its own song.
   They are shuffled like cards, so each list plays all the way
   through before anything repeats.
   To add one, copy a { ... } block and change the numbers.
   ============================================================ */

/* Pick from a list without repeating */
const decks = {};
function deal(name, list) {
  const deck = decks[name] ||= { left: [], last: null };
  if (!deck.left.length) deck.left = [...list];
  const choices = deck.left.filter(x => x !== deck.last || deck.left.length === 1);
  deck.last = pick(choices);
  deck.left.splice(deck.left.indexOf(deck.last), 1);
  return deck.last;
}

/* ---------- How each treat sounds when it is eaten ---------- */

const BITES = {
  crunch: ["cookie", "apple", "carrot", "pretzel", "taco", "corn"],
  slurp:  ["strawberry", "watermelon", "orange", "grapes"],
  lick:   ["popsicle", "icecream", "lollipop"],
};
const biteSound = snack => Object.keys(BITES).find(kind => BITES[kind].includes(snack)) || "munch";   // everything else is soft

/* ---------- Ways to eat ----------
   treat.place(x, y, size, turn) moves the treat. It starts on the
   ground at SNACK_X, with the blob just to the left. */

const crumbs = (x, y = -25) => burst(x, y, 8, [TAN, CREAM, CORAL], { fast: 70, seconds: .6, size: 3 });

async function chewUp(bite) {
  blob.mood("chew");
  Sound.play(bite);
  voice(character, "eat", { delay: .3 });
  crumbs(blob.x);
  await blob.squish(.75);
}

const EATS = {
  /* Straight into the mouth */
  async gulp(treat, bite) {
    blob.mood("eat");
    await animate(.35, t => treat.place(mix(SNACK_X, blob.x, smooth(t)), -8 - 30 * arc(t), 1 - .75 * t));
    treat.gone();
    await chewUp(bite);
  },

  /* Tossed way up high, then caught */
  async toss(treat, bite) {
    blob.mood("wow");
    Sound.play("whee");
    await animate(1.05, t => treat.place(mix(SNACK_X, blob.x, smooth(t)), mix(0, blob.mouth - 30, t) - 105 * arc(t), 1 - .6 * t * t * t, 540 * t));
    treat.gone();
    Sound.play("pop");
    await chewUp(bite);
  },

  /* Three little bites */
  async nibble(treat, bite) {
    const x = blob.x;
    blob.mood("happy");
    await animate(.35, t => treat.place(mix(SNACK_X, x + 52, smooth(t)), -14 * smooth(t), 1));
    for (let i = 0; i < 3; i++) {
      blob.mood("eat");
      await animate(.16, t => { blob.x = x + 14 * smooth(t); blob.draw(); });
      treat.place(x + 52, -14, .72 - i * .26);
      blob.mood("chew");
      Sound.play("bite");
      crumbs(x + 45);
      await animate(.3, t => { blob.x = x + 14 * (1 - smooth(t)); blob.draw(); });
    }
    treat.gone();
    Sound.play(bite);
    voice(character, "eat", { delay: .1 });
    await blob.squish(.4);
  },

  /* Boing, boing on the head, and in */
  async bounce(treat, bite) {
    const top = -88 - blob.hatRoom;
    blob.mood("silly");
    await animate(.4, t => treat.place(mix(SNACK_X, blob.x, t), top * t - 45 * arc(t), 1 - .3 * t, 180 * t));
    for (let i = 0; i < 2; i++) {
      Sound.play("boing");
      await animate(.45, t => { treat.place(blob.x, top - 42 * arc(t), .7, 180 + 180 * (i + t)); blob.tall = 1 - .12 * (1 - t) * Math.cos(t * 9); blob.draw(); });
    }
    blob.tall = 1;
    blob.mood("eat");
    await animate(.3, t => treat.place(blob.x + 40 * arc(t), mix(top, blob.mouth, t), .7 - .5 * t));
    treat.gone();
    await chewUp(bite);
  },

  /* Around and around, then in */
  async orbit(treat, bite) {
    blob.mood("wow");
    Sound.play("twinkle");
    await animate(1.4, t => {
      const a = -t * Math.PI * 4, wide = mix(SNACK_X - blob.x, 0, t * t);
      treat.place(blob.x + wide * Math.cos(a), blob.mouth * smooth(Math.min(1, t * 3)) + 24 * Math.sin(a) * (1 - t), 1 - .8 * t * t, 360 * t);
    });
    treat.gone();
    await chewUp(bite);
  },

  /* One giant leap, right on top of it */
  async pounce(treat, bite) {
    const home = blob.x;
    blob.mood("wow");
    await animate(.35, t => { blob.tall = 1 - .2 * smooth(t); blob.wide = 1 + .15 * smooth(t); blob.draw(); });
    Sound.play("whee");
    await blob.hopTo(SNACK_X - 6, true);
    treat.gone();
    await chewUp(bite);
    await blob.hopTo(home);
  },

  /* So big he burps */
  async burp(treat, bite) {
    blob.mood("eat");
    await animate(.35, t => treat.place(mix(SNACK_X, blob.x, smooth(t)), -8 - 30 * arc(t), 1 - .75 * t));
    treat.gone();
    blob.mood("chew");
    Sound.play(bite);
    voice(character, "eat", { delay: .1 });
    await animate(1.1, t => { blob.wide = 1 + .3 * smooth(t); blob.tall = 1 + .08 * smooth(t); blob.draw(); });
    blob.mood("wow");
    Sound.play("burp");
    burst(blob.x + 30, -48, 6, [MINT, WHITE], { fast: 60, fall: -90, seconds: 1, size: 8 });
    await animate(.45, t => { blob.wide = 1.3 - .3 * smooth(t); blob.tall = 1.08 - .08 * smooth(t) + .1 * arc(t); blob.draw(); });
    blob.wide = blob.tall = 1;
    blob.mood("giggle");
    Sound.play("giggle");
    await wait(.5);
  },
};

async function eatTreat(name) {
  const art = $("snack").firstChild;
  await deal("eat", Object.values(EATS))({
    place: (x, y, size = 1, turn = 0) => art.setAttribute("transform", `translate(${x},${y}) rotate(${turn} 0 ${-26 * size}) scale(${Math.max(.01, size)})`),
    gone: () => { $("snack").innerHTML = ""; },
  }, biteSound(name));
}

/* A rescued friend gets some too, and so does somebody who helped */
const shareTreat = name => Promise.all(pals().map((pal, i) => passBite(name, pal, i * .45)));
async function passBite(name, pal, later) {
  await wait(later);
  const bite = addEffect(snackArt(name)), from = blob.x;
  pal.mood("eat");
  Sound.play("bop");
  await animate(.55, t => bite.setAttribute("transform", `translate(${mix(from, pal.x, smooth(t))},${pal.mouth + 12 - 60 * arc(t)}) scale(${.65 - .35 * t})`));
  bite.remove();
  pal.mood("chew");
  Sound.play(biteSound(name));
  const said = crew.includes(pal) ? null : voice(pal.who, "eat", { delay: .3 });      // with four of them there, only whoever is playing says "mmmm"
  crumbs(pal.x);
  await Promise.all([pal.squish(.7), wait(said?.seconds || 0)]);      // everybody gets a turn to say "mmmm"
}

/* ---------- Dances ----------
   song  a tune in sounds.js
   step  where the blob is at each moment. t goes from 0 to 1, and x is home. */

const beat = (t, beats) => Math.abs(Math.sin(t * beats * Math.PI));       // up and down, that many times

const DANCES = [
  /* Hop, sway, and one big flip */
  { song: "dance", step(t, x) {
    const b = t * 8, up = Math.abs(Math.sin(b * Math.PI)), end = Math.max(0, (b - 6) / 2);   // end: the last two beats
    blob.y = end ? -80 * arc(end) : -24 * up;
    blob.flip = 360 * smooth(end);
    blob.wide = end ? 1 : 1.14 - .22 * up; blob.tall = end ? 1 : .86 + .24 * up;
    blob.tilt = end ? 0 : Math.sin(b * Math.PI) * 14;
    blob.x = x + (end ? 0 : Math.sin(b * Math.PI / 2) * 12);
  } },
  /* Spin like a top */
  { song: "waltz", step(t, x) {
    const turn = Math.cos(smooth(t) * Math.PI * 10);
    blob.wide = Math.abs(turn) < .15 ? .15 : turn;
    blob.y = -34 * arc(t) - 8 * beat(t, 6);
    blob.x = x + 22 * Math.sin(t * Math.PI * 2);
  } },
  /* Cartwheel over, cartwheel back */
  { song: "gallop", step(t, x) {
    const out = t < .5 ? smooth(t * 2) : 1 - smooth(t * 2 - 1);
    blob.x = x - 130 * out;
    blob.flip = -720 * out;
    blob.y = -16 * beat(t, 8);
  } },
  /* Shake, shake, shake */
  { song: "funky", step(t, x) {
    const down = Math.floor(t * 4) % 2;
    blob.x = x + 16 * Math.sin(t * Math.PI * 16);
    blob.tilt = 11 * Math.sin(t * Math.PI * 16 + 1);
    blob.tall = down ? .82 : 1.04; blob.wide = down ? 1.14 : .98;
  } },
  /* Higher, higher, HIGHER */
  { song: "climb", step(t) {
    const n = Math.min(3, Math.floor(t * 4)), h = t * 4 - n;
    blob.y = -(18 + 24 * n) * arc(h);
    blob.wide = 1.12 - .2 * arc(h); blob.tall = .88 + .2 * arc(h);
    blob.flip = n === 3 ? 360 * smooth(h) : 0;
  } },
  /* Leaning slides, like ice skating */
  { song: "smooth", step(t, x) {
    const s = Math.sin(t * Math.PI * 4);
    blob.x = x - 45 + 45 * Math.cos(t * Math.PI * 4);
    blob.tilt = 16 * s;
    blob.y = -5 * beat(t, 8);
  } },
];

/* What flies through the air */
const heart = (size, color) => shape(`M0,${size} C${-size * 2},${-size * .3} ${-size},${-size * 1.5} 0,${-size * .5} C${size},${-size * 1.5} ${size * 2},${-size * .3} 0,${size}Z`, color);
const SHOWERS = [
  () => burst(blob.x, -120, 40, CONFETTI, { fast: 170, fall: 190, seconds: 2.6, paper: true }),
  () => burst(blob.x, -110, 22, [BUTTER, ORANGE, CREAM], { fast: 160, fall: 150, seconds: 2.4, size: 9, draw: (size, color) => star(0, 0, size, color) }),
  () => burst(blob.x, -70, 20, [CORAL, RED, "#f7a8a0"], { fast: 110, fall: -40, seconds: 2.4, size: 7, draw: heart }),
  () => burst(blob.x, -50, 26, [WHITE, TEAL, MINT, BLUE], { fast: 90, fall: -90, seconds: 2.4, size: 8 }),
];

async function dance(seconds = 2.7) {
  const liked = PERSONALITIES[character].dances, x = blob.x, { song, step } = Math.random() < PACING.favorite ? deal("dance-" + character, DANCES.filter(d => liked.includes(d.song))) : deal("dance", DANCES), rest = { x, y: 0, wide: 1, tall: 1, tilt: 0, flip: 0 };
  blob.mood("giggle");
  Sound.play(song);
  deal("shower", SHOWERS)();
  const others = pals().map(pal => ({ pal, gap: pal.x - x }));
  for (const { pal } of others) pal.mood("giggle");
  const together = () => { for (const { pal, gap } of others) { for (const k in rest) pal[k] = blob[k]; pal.x += gap; pal.draw(); } };   // friends dance along
  await animate(seconds, t => { Object.assign(blob, rest); step(t, x); if (others.length > 1) blob.x = mix(x, blob.x, .4); blob.draw(); together(); });        // three in a row need the room
  Object.assign(blob, rest);
  together();
  await blob.squish();
}
