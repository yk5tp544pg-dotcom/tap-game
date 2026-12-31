/* ============================================================
   THE SOUNDS. The phone's built-in synthesizer plays beeps,
   slides, and hiss in different shapes. The voices (voices.js)
   and the music in the levels (music.js) are files.
   ============================================================ */

const Sound = (() => {
  let audio = null, volume = null, music = null, hiss = null, inSong = false;

  /* iPhones stay silent until a finger tap turns sound on. */
  async function unlock() {
    try {
      if (audio && isStuck()) startOver();
      if (!audio) build();
      if (audio.state !== "running") await Promise.race([audio.resume(), new Promise(done => setTimeout(done, 700))]);      // never wait forever
      startLoops();
    } catch (e) { /* no sound available: the game still works */ }
  }

  function build() {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    volume = audio.createGain();
    volume.gain.value = .35;                         // overall loudness, 0 to 1
    const limiter = audio.createDynamicsCompressor();  // keeps anything from being too loud
    volume.connect(limiter);
    music = audio.createGain();                      // the songs go through here, so they can get quieter while somebody talks
    music.connect(volume);
    songs = audio.createGain();                      // and the level's own song, so it can wait while there is another tune
    songs.connect(music);
    limiter.connect(audio.destination);
    hiss = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
    const data = hiss.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    Object.values(clips).forEach(clip => { if (!clip.sound) prepare(clip); });
    lastCheck = null;
  }

  /* After a call, or after the game was put away, a phone can say that sound is on when nothing comes out.
     Its clock has stopped then. The cure is to throw the whole thing out and start a new one on the next tap. */
  let lastCheck = null, wasAway = false;
  function isStuck() {
    const now = performance.now(), clock = audio.currentTime, before = lastCheck;
    if (wasAway || audio.state === "closed" || audio.state === "interrupted") return true;
    if (before && now - before.now < 300) return false;                              // too soon to tell
    lastCheck = audio.state === "running" ? { now, clock } : null;
    return !!(before && lastCheck && clock - before.clock < .05);
  }
  function startOver() {
    stopTheme();
    speaking.clear();
    playing = {};
    const old = audio;
    audio = null;
    wasAway = false;
    old.close().catch(() => { /* it was closed already */ });
  }

  function fade(node, start, length, loud) {
    const g = audio.createGain();
    g.gain.setValueAtTime(.0001, start);
    g.gain.exponentialRampToValueAtTime(loud, start + .015);
    g.gain.exponentialRampToValueAtTime(.0001, start + length);
    node.connect(g);
    g.connect(theme && themeOn ? theme : inSong ? music : volume);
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
    hush(tune.length * step);
    inSong = true;
    tune.forEach((f, i) => {
      if (f) note(f, f, i * step, step * 1.2, type, loud);
      if (i % every === 0) { const low = bass[i / every % bass.length]; note(low, low * .62, i * step, .14, "sine", .7); }
      if (clap && i % 4 === 2) puff(2000, i * step, .06, .5);
    });
    inSong = false;
  }

  /* ---------- Recorded voices ----------
     The files load right away, and get ready to play after the first tap. */
  const clips = {}, speaking = new Set();
  function record(name, file) {
    clips[name] = { file: fetch(file).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null) };
  }
  function prepare(clip) {
    clip.ready = clip.file.then(data => audio.decodeAudioData(data.slice(0))).then(sound => { clip.sound = sound; }).catch(() => { /* missing file: stay quiet */ });
  }
  const voicesReady = () => Promise.all(Object.values(clips).map(clip => clip.ready));

  /* Say something. Only one voice at a time, so anyone who is already talking stops first.
     Returns how long it takes, or 0 if there is nothing to hear. */
  function talk(who, name, speed = 1, delay = 0) {
    const sound = clips[name] && clips[name].sound;
    if (!sound || audio.state !== "running") return 0;
    const start = audio.currentTime + delay, end = start + sound.duration / speed;
    for (const one of speaking) one.stop(one.until = Math.min(one.until, start));       // one at a time, but whoever is talking can go on until this one starts
    const player = audio.createBufferSource(), loud = audio.createGain();
    player.until = end;
    player.onended = () => speaking.delete(player);
    speaking.add(player);
    player.buffer = sound;
    player.playbackRate.value = speed;
    loud.gain.value = 1.3;
    player.connect(loud);
    loud.connect(volume);
    player.start(start);
    music.gain.cancelScheduledValues(audio.currentTime);
    music.gain.setTargetAtTime(.45, start, .04);                     // the music steps back...
    music.gain.setTargetAtTime(1, end, .15);                         // ...and comes back
    return sound.duration / speed;
  }

  /* ---------- Music in the levels ----------
     Loops that go around and around (music.js). "parts" says which ones should be playing now, and how loud.
     Loops that were already playing just get louder or softer, so a song goes on from room to room. */
  const loaded = {};
  let wanted = {}, playing = {}, songs = null, songStart = 0;

  function background(parts) {
    wanted = parts;
    for (const name in playing) {
      const { loud, wall, player } = playing[name], now = player.context.currentTime, part = wanted[name];
      loud.gain.cancelScheduledValues(now);
      loud.gain.setTargetAtTime(part ? part.loud : 0, now, part ? .5 : .3);
      if (part) wall.frequency.setTargetAtTime(part.behind || 18000, now, .5);
      else { player.stop(now + 2); delete playing[name]; }
    }
    for (const name in loaded) if (!Object.keys(wanted).length) delete loaded[name];      // out of the level: make room
    startLoops();
  }

  /* Starts whatever should be playing and isn't yet */
  async function startLoops() {
    if (!audio || audio.state !== "running") return;                 // the next tap tries again
    const here = audio;
    await Promise.all(Object.keys(wanted).map(async name => {
      if (playing[name]) return;
      const sound = await (loaded[name] ||= fetch(loopFile(name)).then(r => r.arrayBuffer()).then(data => here.decodeAudioData(data)).catch(() => { delete loaded[name]; }));
      if (!sound || !wanted[name] || playing[name] || audio !== here) return;             // something changed while it was loading
      const { loud, behind, song } = wanted[name], now = audio.currentTime + .05, long = LOOPS[name];
      if (song && !Object.keys(playing).some(other => wanted[other]?.song)) songStart = now;
      const player = audio.createBufferSource(), wall = audio.createBiquadFilter(), gain = audio.createGain();
      player.buffer = sound; player.loop = true;
      player.loopStart = .1; player.loopEnd = .1 + long;             // the files have a little extra at both ends
      wall.type = "lowpass"; wall.frequency.value = behind || 18000; wall.Q.value = .3;
      gain.gain.setValueAtTime(0, now); gain.gain.setTargetAtTime(loud, now, .7);
      player.connect(wall); wall.connect(gain); gain.connect(song ? songs : music);
      player.start(now, .1 + (song ? (now - songStart) % long : 0));                       // the drums join in at the right spot
      playing[name] = { player, wall, loud: gain };
    }));
  }

  /* The level's song waits while another tune plays */
  function hush(seconds) {
    const now = audio.currentTime;
    songs.gain.cancelScheduledValues(now);
    songs.gain.setTargetAtTime(0, now, .06);
    songs.gain.setTargetAtTime(1, now + seconds, .5);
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
    theme.connect(music);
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
    old.gain.setTargetAtTime(0, old.context.currentTime, .08);   // a quick fade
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
    squeak: () => [0, .3].forEach(d => { note(420, 980, d, .11, "square", .12); note(980, 520, d + .11, .13, "square", .12); }),      // a clown's nose
    saucer: () => [0, 1, 2, 3, 4, 5].forEach(i => note(i % 2 ? 900 : 520, i % 2 ? 520 : 900, i * .14, .15, "sine", .28)),
    squelch: () => { note(130, 420, 0, .16, "sine", .7); puff(600, 0, .14, .6); note(460, 90, .18, .16, "triangle", .6); },
    gurgle: () => { for (let i = 0; i < 11; i++) note(150 + i % 3 * 70 + i * 14, 320 + i % 4 * 60, i * .11, .1, "sine", .5); note(700, 90, 1.15, .3, "sawtooth", .16); },
    moo:    () => { note(150, 210, 0, .3, "sawtooth", .16); note(210, 130, .28, .7, "sawtooth", .16); },
    cluck:  () => [[0, 480], [.13, 440], [.26, 470], [.42, 760]].forEach(([d, f]) => note(f, f * .72, d, d > .4 ? .22 : .07, "sawtooth", .17)),
    peep:   () => [0, .16].forEach(d => note(1700, 2300, d, .09, "sine", .28)),
    snore:  () => { note(62, 92, 0, .5, "sawtooth", .34); puff(260, 0, .5, .5); note(900, 1300, .6, .38, "sine", .14); puff(3200, .6, .36, .12); },
    phone:  () => [0, .13, .3, .4, .55].forEach((d, i) => note([310, 260, 340, 280, 230][i], [250, 330, 270, 220, 260][i], d, .11, "square", .06)),      // someone is chatting on the other end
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
    /* The Lost Temple. The first four are far away and quiet */
    birds:  () => { const f = 1500 + Math.random() * 900; [0, .16, .32, .9, 1.06].forEach((d, i) => note(f * (i > 2 ? .8 : 1), f * (i % 2 ? .72 : 1.3), d, .13, "sine", .055)); },
    drips:  () => [0, .34, .62].forEach((d, i) => note(1250, 700, d, .1, "sine", [.1, .045, .02][i])),
    wind:   () => { puff(420, 0, 1.6, .07); puff(620, .7, 1.7, .06); note(170, 215, .4, .7, "sawtooth", .018); },
    owl:    () => { note(420, 380, 0, .22, "sine", .05); note(420, 340, .34, .5, "sine", .055); },
    sparkle: () => [1568, 2093, 2637].forEach((f, i) => note(f, f, i * .09, .4, "sine", .07)),
    waves:  () => { puff(380, 0, 1.8, .06); puff(620, .8, 1.5, .045); },
    farbattle: () => { note(120, 48, 0, .5, "sine", .16); puff(260, 0, .5, .07); puff(1500, .75, .5, .045); },
    /* The bay */
    ferryhorn: () => [0, .5].forEach((d, i) => { note(98, 98, d, i ? .8 : .3, "sawtooth", .16); note(147, 147, d, i ? .8 : .3, "sawtooth", .1); }),
    putt:   () => { note(900, 500, 0, .06, "triangle", .7); puff(2600, 0, .04, .5); },
    engine: () => { for (let i = 0; i < 14; i++) { note(70 + i * 5, 58 + i * 5, i * .09, .07, "sawtooth", .16); puff(300, i * .09, .04, .16); } },
    shake:  () => [0, .09].forEach(d => puff(4200, d, .06, .45)),
    gulp:   () => { note(300, 120, 0, .14, "sine", .7); note(160, 260, .14, .1, "sine", .5); },
    reel:   () => { for (let i = 0; i < 22; i++) puff(i % 2 ? 3000 : 2300, i * .062, .02, .16); [523, 659, 587, 698, 659, 784].forEach((f, i) => note(f, f, i * .2, .13, "square", .05)); },
    softboom: () => { note(150, 60, 0, .3, "sine", .5); puff(420, 0, .3, .22); note(500, 900, .05, .14, "triangle", .16); },
    jingle: () => [2100, 2650, 1900, 2400].forEach((f, i) => note(f, f * .97, i * .07, .22, "triangle", .13)),
    echo:   () => [0, .15, .3].forEach((d, i) => { note(170, 105, d, .1, "sine", [.42, .14, .05][i]); puff(900, d, .05, [.22, .07, .03][i]); }),
    plank:  () => { note(240, 130, 0, .09, "triangle", .5); puff(700, 0, .05, .3); note(300, 360, .08, .16, "sawtooth", .03); },
    bridge: () => [0, .34, .7].forEach((d, i) => { note(190 + i * 25, 300 - i * 20, d, .32, "sawtooth", .07); puff(500, d, .12, .2); }),
    clunk:  () => { note(210, 70, 0, .16, "triangle", .9); puff(1500, 0, .05, .6); note(420, 400, .02, .2, "square", .05); },
    rattle: () => { for (let i = 0; i < 15; i++) { const d = i * i * -.0028 + i * .15; puff(i % 2 ? 1700 : 1150, d, .05, .55); note(i % 2 ? 230 : 180, 120, d, .05, "square", .1); } puff(300, 0, 1.6, .3); },
    stone:  () => { puff(170, 0, 1.7, .9); puff(420, .1, 1.5, .35); note(52, 66, 0, 1.6, "sawtooth", .22); [.2, .55, .85, 1.2].forEach(d => puff(260, d, .12, .5)); },
    sign1:  () => { note(392, 392, 0, .6, "sine", .35); note(784, 784, 0, .5, "triangle", .12); },
    sign2:  () => { note(494, 494, 0, .6, "sine", .35); note(988, 988, 0, .5, "triangle", .12); },
    sign3:  () => { note(587, 587, 0, .6, "sine", .35); note(1175, 1175, 0, .5, "triangle", .12); },
    sign4:  () => { note(784, 784, 0, .9, "sine", .4); note(1568, 1568, 0, .8, "triangle", .12); },
    /* Our own little treasure tune: brass, with strings and a big drum under it */
    fanfare: () => {
      hush(2);
      [[294, 0, .13], [294, .15, .13], [440, .3, .42], [392, .75, .14], [466, .9, .14], [587, 1.06, .9]].forEach(([f, d, l]) => { note(f, f, d, l, "sawtooth", .17); note(f * 1.004, f * 1.004, d, l, "square", .06); note(f / 2, f / 2, d, l, "triangle", .3); });
      [[349, .3], [466, 1.06], [698, 1.06]].forEach(([f, d]) => note(f, f, d, .85, "triangle", .16));
      [0, .3, .75, 1.06].forEach(d => { note(92, 48, d, .26, "sine", .8); puff(240, d, .12, .4); });
      puff(6000, 1.06, .9, .16);
    },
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
    if (audio && audio.state === "running") list[name]?.();      // a sound that isn't there is just quiet. It never stops the game
  }

  /* Wake sound again after a phone call or switching apps */
  ["touchend", "pointerup", "click"].forEach(e => addEventListener(e, () => { if (audio) unlock(); }, true));
  document.addEventListener("visibilitychange", () => { if (audio && document.hidden) { wasAway = true; audio.suspend(); } });

  return { unlock, play, background, talk, record, voicesReady, startTheme, stopTheme, state: () => audio ? audio.state : "off", names: Object.keys(list) };
})();
