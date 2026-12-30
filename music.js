/* ============================================================
   MUSIC FOR EACH LEVEL, and what each place sounds like.
   Two things play at the same time, softly, under everything else:
     - the level's song, which keeps going from room to room
     - the place itself: dripping water, waves, creaky wood
   The files are in the "music" folder. The tunes are all our own, made by tools/make_music.py and make_songs.py.

   To give another level a song: add it to SONGS, and put its name in that level's "music" in levels.js.
   ============================================================ */

/* Every file, and how many seconds it takes before it goes around again */
const LOOPS = {
  "pirates-tune": 70.56,    "pirates-drums": 10.08,
  "bay-tune": 69.12,        "bay-drums": 15.36,
  "oddhouse-tune": 69.12,   "oddhouse-drums": 11.52,
  "jumpgame-tune": 68.64,   "jumpgame-drums": 10.56,
  "themepark-tune": 72,     "themepark-drums": 9.6,
  "losttemple-tune": 76.8,  "losttemple-drums": 12.8,
};
for (const place of ["cave", "ship", "town", "market", "jail", "garden", "shore", "deep", "wind", "hall", "jungle", "oddhouse", "theater", "night", "lane", "plaza"]) LOOPS["place-" + place] = 18;
const loopFile = name => `music/${name}.mp3`;

/* How loud each part is. 0 is silent. The voices are always a lot louder than this. */
const SONGS = {};
for (const song of ["pirates", "bay", "oddhouse", "jumpgame", "themepark", "losttemple"]) SONGS[song] = { tune: [song + "-tune", .4], drums: [song + "-drums", .5] };
const PLACE_LOUDNESS = .6;

/* In each place: what you hear there, how much of the tune and the drums (1 is all of it),
   and "behind", if the song sounds like it comes from behind a wall. Smaller is a thicker wall. */
const PLACE_SOUNDS = {
  /* The pirates */
  bonecave:      { hear: "place-cave",   tune: 1,   drums: 0,  behind: 4500 },
  seabattle:     { hear: "place-ship",   tune: 1,   drums: 1 },
  harbortown:    { hear: "place-town",   tune: 1,   drums: .55 },
  chickenmarket: { hear: "place-market", tune: 1,   drums: .85 },
  oldjail:       { hear: "place-jail",   tune: .9,  drums: .3, behind: 3500 },
  /* The bay */
  ferrydock:     { hear: "place-shore",   tune: 1,  drums: .7 },
  crossing:      { hear: "place-shore",   tune: 1,  drums: 1 },
  golfgarden:    { hear: "place-garden",  tune: 1,  drums: .8 },
  hillroad:      { hear: "place-garden",  tune: 1,  drums: .9 },
  downhill:      { hear: "place-shore",   tune: 1,  drums: 1 },
  submarine:     { hear: "place-deep",    tune: .9, drums: .2, behind: 2600 },
  moviepalace:   { hear: "place-theater", tune: .9, drums: .5, behind: 4500 },
  ballroom:      { hear: "place-night",   tune: 1,  drums: 1 },
  seafront:      { hear: "place-shore",   tune: 1,  drums: 1 },
  /* The odd house */
  oddroom:       { hear: "place-oddhouse", tune: 1, drums: .7 },
  oddhall:       { hear: "place-oddhouse", tune: 1, drums: 1 },
  meadow:        { hear: "place-garden",   tune: 1, drums: 1 },          // where its present is opened
  /* The jumping kingdom */
  kingdomhills:    { hear: "place-garden", tune: 1,  drums: 1 },
  mushroompaths:   { hear: "place-garden", tune: 1,  drums: .9 },
  mushroomvillage: { hear: "place-garden", tune: 1,  drums: .8 },
  crystalcave:     { hear: "place-cave",   tune: .9, drums: .4, behind: 3000 },
  underworks:      { hear: "place-cave",   tune: .9, drums: .6, behind: 3500 },
  cloudroad:       { hear: "place-wind",   tune: 1,  drums: .7 },
  rainbowroad:     { hear: "place-wind",   tune: 1,  drums: 1 },
  skypeak:         { hear: "place-wind",   tune: 1,  drums: .8 },
  castlegate:      { hear: "place-garden", tune: 1,  drums: 1 },
  throneroom:      { hear: "place-hall",   tune: 1,  drums: 1 },
  /* The storybook park */
  mainstreet:    { hear: "place-plaza",  tune: 1,   drums: 1 },
  storyvillage:  { hear: "place-garden", tune: 1,   drums: .5 },
  storycourt:    { hear: "place-plaza",  tune: 1,   drums: .4 },
  gaslane:       { hear: "place-lane",   tune: .9,  drums: .3, behind: 4000 },
  riverwalk:     { hear: "place-garden", tune: 1,   drums: .6 },
  skyway:        { hear: "place-wind",   tune: 1,   drums: .8 },
  orbitplaza:    { hear: "place-plaza",  tune: 1,   drums: 1 },
  rocketport:    { hear: "place-wind",   tune: 1,   drums: 1 },
  castlegarden:  { hear: "place-night",  tune: 1,   drums: .4 },
  castlecourt:   { hear: "place-night",  tune: 1,   drums: .6 },
  castlenight:   { hear: "place-night",  tune: 1,   drums: 1 },
  /* The lost temple */
  templegate:    { hear: "place-jungle", tune: 1,   drums: .4 },
  ravine:        { hear: "place-wind",   tune: 1,   drums: .8 },
  oldmine:       { hear: "place-cave",   tune: .9,  drums: .8, behind: 4500 },
  sunkenruins:   { hear: "place-jungle", tune: 1,   drums: .6 },
  rootgate:      { hear: "place-jungle", tune: 1,   drums: .6 },
  torchhall:     { hear: "place-hall",   tune: 1,   drums: .6, behind: 5000 },
  machinehall:   { hear: "place-hall",   tune: 1,   drums: 1 },
  sealedhall:    { hear: "place-hall",   tune: 1,   drums: .7, behind: 5000 },
  goldgate:      { hear: "place-hall",   tune: 1,   drums: 1 },
  treasury:      { hear: "place-hall",   tune: 1,   drums: 1 },
};

/* Everything that should be playing for this song in this place */
function musicFor(song, place) {
  if (!SONGS[song]) return {};                        // this level has no music yet
  const parts = {}, here = PLACE_SOUNDS[place] || {};
  if (here.hear) parts[here.hear] = { loud: PLACE_LOUDNESS };
  for (const part in SONGS[song] || {}) {
    const [file, loud] = SONGS[song][part];
    parts[file] = { loud: loud * (here[part] ?? 1), behind: here.behind, song: true };
  }
  return parts;
}
