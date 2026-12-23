/* ============================================================
   THE SOUNDS. Nothing is recorded. The phone's built-in
   synthesizer plays beeps, slides, and hiss in different shapes.
   ============================================================ */

const Sound = (() => {
  let audio = null, volume = null, hiss = null;

  /* iPhones stay silent until a finger tap turns sound on. */
  async function unlock() {
    try {
      if (!audio) {
        audio = new (window.AudioContext || window.webkitAudioContext)();
        volume = audio.createGain();
        volume.gain.value = .35;                     // overall loudness, 0 to 1
        const limiter = audio.createDynamicsCompressor();  // keeps anything from being too loud
        volume.connect(limiter);
        limiter.connect(audio.destination);
        hiss = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
        const data = hiss.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      if (audio.state !== "running") await audio.resume();
    } catch (e) { /* no sound available: the game still works */ }
  }

  function fade(node, start, length, loud) {
    const g = audio.createGain();
    g.gain.setValueAtTime(.0001, start);
    g.gain.exponentialRampToValueAtTime(loud, start + .015);
    g.gain.exponentialRampToValueAtTime(.0001, start + length);
    node.connect(g);
    g.connect(theme && themeOn ? theme : volume);
  }

  /* One note that can slide from one pitch to another */
  function note(from, to, delay, length, type = "sine", loud = .5) {
    const t = audio.currentTime + delay, o = audio.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + length);
    fade(o, t, length, loud);
    o.start(t); o.stop(t + length + .05);
  }

  /* A puff of hiss: splashes, crunches, steam */
  function puff(pitch, delay, length, loud = .4) {
    const t = audio.currentTime + delay, s = audio.createBufferSource(), f = audio.createBiquadFilter();
    s.buffer = hiss; s.loop = true;
    f.type = "bandpass"; f.frequency.value = pitch; f.Q.value = .8;
    s.connect(f);
    fade(f, t, length, loud);
    s.start(t); s.stop(t + length + .05);
  }

  /* A tune: notes one after another (0 is a rest), with a drum-like bass under them */
  function song(tune, step, { type = "triangle", loud = .4, bass, every, clap = false }) {
    tune.forEach((f, i) => {
      if (f) note(f, f, i * step, step * 1.2, type, loud);
      if (i % every === 0) { const low = bass[i / every % bass.length]; note(low, low * .62, i * step, .14, "sine", .7); }
      if (clap && i % 4 === 2) puff(2000, i * step, .06, .5);
    });
  }

  /* ---------- The voice box ----------
     A buzz goes through three filters. Where the filters sit makes it an "ah" or an "ee". */
  const MOUTHS = { ah: [800, 1250, 2600], eh: [580, 1750, 2550], ee: [310, 2250, 3000], oh: [480, 880, 2500], oo: [330, 820, 2300], uh: [620, 1180, 2450], er: [480, 1300, 1700], mm: [260, 950, 2200] };

  function talk({ pitch, mouth, gravel, ruff, loud: boost = 1 }, syllables, delay = 0) {
    if (!audio || audio.state !== "running") return;
    let t = audio.currentTime + delay + .02;
    const mood = .95 + Math.random() * .1;             // never exactly the same twice
    for (const { say, pitch: tune, time, rest = 0, growl = 0, shake = 0 } of syllables) {
      const shapes = say.split(" ").filter(s => s !== "h"), notes = tune.split(" ").map(n => n * pitch * mood), end = t + time;
      if (ruff && shapes[0] !== "mm") shapes.unshift("er");
      const at = (i, list) => t + time * i / Math.max(1, list.length - 1);
      const throat = audio.createOscillator(), out = audio.createGain(), rough = audio.createGain();
      throat.type = "sawtooth";
      notes.forEach((f, i) => i ? throat.frequency.exponentialRampToValueAtTime(f, at(i, notes)) : throat.frequency.setValueAtTime(f, t));

      /* A slow wobble in the pitch, and a fast flutter in the loudness for growls */
      const wobble = audio.createOscillator(), wide = audio.createGain();
      wobble.frequency.value = shake ? 11 : 5.5;
      wide.gain.value = pitch * (shake ? .055 : .012);
      wobble.connect(wide); wide.connect(throat.frequency);
      const flutter = audio.createOscillator(), deep = audio.createGain(), g = Math.min(.9, gravel + growl) / 2;
      flutter.type = "triangle";
      flutter.frequency.value = ruff ? 34 : 27;
      deep.gain.value = g;
      rough.gain.value = 1 - g;
      flutter.connect(deep); deep.connect(rough.gain);
      throat.connect(rough);

      const breath = audio.createBufferSource(), air = audio.createGain();
      breath.buffer = hiss; breath.loop = true;
      air.gain.setValueAtTime(say[0] === "h" ? .5 : .03, t);
      air.gain.exponentialRampToValueAtTime(.03, t + .07);
      breath.connect(air);

      [[1, 6], [.7, 9], [.22, 10]].forEach(([loud, narrow], k) => {
        const filter = audio.createBiquadFilter(), level = audio.createGain();
        filter.type = "bandpass";
        filter.Q.value = narrow;
        shapes.forEach((s, i) => {
          const f = MOUTHS[s][k] * mouth, l = loud * (s === "mm" ? (k ? .1 : .6) : s === "ee" ? .65 : 1), when = ruff && i === 1 ? t + Math.min(.09, time / 3) : at(i, shapes);
          if (i) { filter.frequency.linearRampToValueAtTime(f, when); level.gain.linearRampToValueAtTime(l, when); }
          else { filter.frequency.setValueAtTime(f, t); level.gain.setValueAtTime(l, t); }
        });
        rough.connect(filter); air.connect(filter);
        filter.connect(level); level.connect(out);
      });

      out.gain.setValueAtTime(.0001, t);
      out.gain.exponentialRampToValueAtTime(1.7 * boost, t + Math.min(.05, time / 4));
      out.gain.setValueAtTime(1.7 * boost, t + time * .65);
      out.gain.exponentialRampToValueAtTime(.001, end);
      out.connect(volume);
      for (const o of [throat, wobble, flutter, breath]) { o.start(t); o.stop(end + .02); }
      t = end + rest;
    }
  }

  /* ---------- The theme song: 16 bars, 30 seconds ----------
     Each bar is 8 half-beats. A note is a name and how many half-beats it lasts; "-" is a rest.
     The words fit the tune:
       Here we come, the Legwee'ers!        Here we go, the Legwee'ers!
       If there's trouble on the way,       we will always save the day!
       Key or ladder, boat or broom,        hop and wiggle, zoom zoom zoom!
       (dance!)                             Here we come, the Legwee'ers! The Legwee'ers! Hey! */
  const THEME = [
    "C5 2 E5 2 G5 3 - 1",          "G5 1 A5 2 G5 2 E5 3",         "D5 2 F5 2 A5 3 - 1",          "G5 1 B5 2 A5 2 G5 3",
    "C5 1 C5 1 E5 1 E5 1 G5 1 G5 1 E5 2", "D5 1 D5 1 F5 1 F5 1 A5 1 G5 1 D5 2", "E5 1 E5 1 G5 1 G5 1 C6 1 G5 1 E5 2", "D5 1 D5 1 G5 1 G5 1 B5 1 A5 1 G5 2",
    "A5 1 C6 1 A5 1 E5 1 A5 2 C6 2", "A5 1 C6 1 A5 1 F5 1 A5 2 C6 2", "G5 1 C6 1 G5 1 E5 1 G5 1 C6 1 E6 2", "D6 1 C6 1 B5 1 A5 1 G5 2 - 2",
    "C5 2 E5 2 G5 3 - 1",          "G5 1 A5 2 G5 2 E5 3",         "G5 1 A5 2 B5 2 D6 3",         "C6 4 C6 2 - 2",
  ];
  const CHORDS = "C Am Dm G C Dm C G Am F C G C Am G C".split(" ");
  const CHORD_NOTES = { C: ["C3", "G3", "E4", "G4", "C5"], Am: ["A2", "E3", "E4", "A4", "C5"], Dm: ["D3", "A3", "F4", "A4", "D5"], G: ["G2", "D3", "D4", "G4", "B4"], F: ["F2", "C3", "F4", "A4", "C5"] };
  const hz = name => 440 * 2 ** (("C D EF G A B".indexOf(name[0]) + 12 * (name[1] - 4) - 9) / 12);
  const HALF_BEAT = 60 / 128 / 2;
  let theme = null, themeOn = false, themeTimer = 0;

  function themeBar(bar, begin) {
    const now = begin + bar * 8 * HALF_BEAT - audio.currentTime, at = n => Math.max(0, now + n * HALF_BEAT);
    const [low, fifth, ...chord] = CHORD_NOTES[CHORDS[bar]].map(hz), last = bar === 15;
    themeOn = true;
    const tune = THEME[bar].split(" ");
    for (let i = 0, n = 0; i < tune.length; i += 2) {
      const long = +tune[i + 1];
      if (tune[i] !== "-") {
        const f = hz(tune[i]);
        note(f, f, at(n), long * HALF_BEAT * .95, "triangle", .5);
        note(f / 2, f / 2, at(n), long * HALF_BEAT * .8, "square", .06);
      }
      n += long;
    }
    for (const n of last ? [0, 4] : [0, 3, 4, 7]) { const f = n === 4 ? fifth : low; note(f, f, at(n), HALF_BEAT * 1.6, "triangle", .5); }          // bass
    for (const n of last ? [0, 4] : [2, 6]) chord.forEach((f, i) => note(f, f, at(n) + i * .012, .16, "triangle", .13));                            // strum
    for (const n of last ? [0, 4] : [0, 4]) note(150, 50, at(n), .13, "sine", .8);                                                                  // boom
    for (const n of last ? [4] : [2, 6]) { puff(1700, at(n), .1, .5); puff(2500, at(n) + .012, .07, .3); }                                          // clap
    if (!last) for (let n = 1; n < 8; n += 2) puff(6500, at(n), .04, .16);                                                                         // shaker
    themeOn = false;
  }

  function startTheme() {
    stopTheme();
    if (!audio || audio.state !== "running") return;
    theme = audio.createGain();
    theme.connect(volume);
    const begin = audio.currentTime + .03;
    let bar = 0;
    (function more() {                                 // write the music a little ahead of time
      while (bar < THEME.length && begin + bar * 8 * HALF_BEAT < audio.currentTime + 4) themeBar(bar++, begin);
      if (bar < THEME.length) themeTimer = setTimeout(more, 500);
    })();
  }

  function stopTheme() {
    clearTimeout(themeTimer);
    if (!theme) return;
    const old = theme;
    theme = null;
    old.gain.setTargetAtTime(0, audio.currentTime, .08);   // a quick fade
    setTimeout(() => old.disconnect(), 600);
  }

  const list = {
    tap:    () => note(420, 760, 0, .1),
    bop:    () => note(190, 260, 0, .1, "sine", .3),
    boing:  () => { note(180, 520, 0, .16, "triangle"); note(520, 260, .15, .22, "triangle", .35); },
    uhoh:   () => { note(420, 400, 0, .18, "triangle"); note(310, 280, .24, .3, "triangle"); },
    giggle: () => [0, 1, 2, 3, 4].forEach(i => note(620 - i * 25, 860 - i * 30, i * .1, .08, "triangle", .35)),
    splash: () => { puff(1400, 0, .5, .6); note(700, 200, 0, .25, "sine", .25); },
    sizzle: () => puff(5000, 0, 1, .5),
    thud:   () => { note(150, 60, 0, .22, "sine", .9); puff(300, 0, .12, .5); },
    unlock: () => { puff(3000, 0, .05, .6); puff(2200, .12, .06, .6); note(660, 660, .25, .15, "triangle"); note(990, 990, .38, .3, "triangle"); },
    creak:  () => note(180, 330, 0, .5, "sawtooth", .08),
    magic:  () => [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, f, i * .07, .35, "sine", .3)),
    ring:   () => { for (let i = 0; i < 12; i++) note(i % 2 ? 1180 : 1480, i % 2 ? 1180 : 1480, i * .07, .09, "triangle", .35); },
    yawn:   () => note(260, 130, 0, .8, "triangle", .5),
    hello:  () => { note(170, 240, 0, .2, "triangle", .7); note(240, 200, .22, .3, "triangle", .7); },
    woof:   () => [0, .24].forEach(d => { note(340, 150, d, .14, "sawtooth", .25); puff(700, d, .08, .4); }),
    drip:   () => [0, .13, .3, .42, .6].forEach((d, i) => note(900 + i * 90, 1500 + i * 90, d, .06, "sine", .3)),
    buzz:   () => { note(190, 230, 0, .5, "sawtooth", .12); note(230, 180, .45, .4, "sawtooth", .12); },
    sweep:  () => [0, .3, .6].forEach(d => puff(2600, d, .22, .4)),
    snip:   () => { puff(4200, 0, .05, .6); note(1300, 900, .02, .06, "square", .1); },
    rumble: () => { note(70, 95, 0, 1.1, "sawtooth", .25); puff(220, 0, 1, .4); },
    beep:   () => [660, 880, 1320].forEach((f, i) => note(f, f, i * .12, .1, "square", .1)),
    honk:   () => [0, .22].forEach(d => { note(370, 370, d, .15, "square", .13); note(466, 466, d, .15, "square", .1); }),
    achoo:  () => { note(400, 800, 0, .3, "triangle", .35); puff(1800, .32, .35, .8); },
    launch: () => { puff(500, 0, 1, .7); note(120, 700, 0, 1, "sawtooth", .12); },
    locked: () => { note(300, 280, 0, .09, "triangle", .4); note(240, 220, .11, .14, "triangle", .4); },
    quack:  () => [0, .2].forEach(d => { note(520, 330, d, .14, "sawtooth", .22); }),
    toot:   () => { note(300, 300, 0, .18, "sawtooth", .2); note(400, 390, .22, .5, "sawtooth", .2); },
    whee:   () => note(300, 950, 0, 1, "sine", .3),
    pop:    () => { puff(1800, 0, .07, .9); note(800, 200, 0, .08, "sine", .5); },
    munch:  () => [0, .22, .44].forEach(d => { puff(900, d, .1, .8); note(200, 120, d, .09, "sine", .4); }),
    crunch: () => [0, .2, .4].forEach(d => { puff(3200, d, .06, .9); puff(1500, d + .04, .07, .7); }),
    slurp:  () => { note(260, 1100, 0, .45, "sine", .35); puff(2400, 0, .45, .35); note(500, 300, .52, .12, "sine", .5); },
    lick:   () => [0, .25, .5].forEach(d => note(420, 860, d, .16, "sine", .4)),
    bite:   () => { puff(1900, 0, .08, .9); note(240, 130, 0, .08, "sine", .5); },
    burp:   () => { note(130, 75, 0, .5, "sawtooth", .3); note(98, 62, .03, .5, "square", .12); },
    twinkle: () => [784, 988, 1175, 1568, 1175, 988, 1175, 1568].forEach((f, i) => note(f, f, i * .16, .2, "sine", .25)),

    /* Dance songs: about 2.7 seconds each */
    dance:  () => song([392, 494, 587, 494, 659, 587, 494, 587, 440, 523, 659, 523, 784, 740, 784], .17, { bass: [98], every: 2 }),
    waltz:  () => song([523, 659, 784, 659, 784, 1047, 587, 698, 880, 784, 0, 1047], .22, { type: "sine", bass: [131, 131, 147, 131], every: 3 }),
    gallop: () => song([392, 0, 392, 523, 0, 523, 659, 0, 659, 523, 0, 659, 784, 0, 784, 659, 0, 784, 1047, 0, 1047], .125, { type: "square", loud: .12, bass: [131, 98], every: 3 }),
    funky:  () => song([220, 0, 262, 220, 0, 330, 294, 262, 220, 0, 262, 330, 0, 392, 330, 440], .165, { type: "sawtooth", loud: .13, bass: [55, 82], every: 2, clap: true }),
    climb:  () => song([262, 330, 392, 0, 330, 392, 523, 0, 392, 523, 659, 0, 523, 659, 784, 1047], .165, { bass: [131, 165, 196, 262], every: 4 }),
    smooth: () => song([659, 0, 587, 523, 0, 587, 659, 784, 0, 659, 587, 0, 523, 0, 392, 523], .165, { type: "sine", loud: .45, bass: [131, 110, 87, 98], every: 4 }),
  };

  function play(name) {
    if (audio && audio.state === "running") list[name]();
  }

  /* Wake sound again after a phone call or switching apps */
  ["touchend", "pointerup", "click"].forEach(e => addEventListener(e, () => { if (audio) unlock(); }, true));
  document.addEventListener("visibilitychange", () => { if (audio && document.hidden) audio.suspend(); });

  return { unlock, play, talk, startTheme, stopTheme, state: () => audio ? audio.state : "off", names: Object.keys(list) };
})();
