/* ============================================================
   MUSIC FOR EACH LEVEL, and what each place sounds like.
   Two things play at the same time, softly, under everything else:
     - the level's song, which keeps going from room to room
     - the place itself: dripping water, waves, creaky wood
   The files are in the "music" folder. The tunes are all our own, made by tools/make_music.py.

   To give another level a song: add it to SONGS, and put its name in that level's "music" in levels.js.
   ============================================================ */

/* Every file, and how many seconds it takes before it goes around again */
const LOOPS = {
  "pirates-tune": 70.56, "pirates-drums": 10.08,
  "place-cave": 18, "place-ship": 18, "place-town": 18, "place-market": 18, "place-jail": 18,
};
const loopFile = name => `music/${name}.mp3`;

/* How loud each part is. 0 is silent. The voices are always a lot louder than this. */
const SONGS = {
  pirates: { tune: ["pirates-tune", .4], drums: ["pirates-drums", .5] },
};
const PLACE_LOUDNESS = .6;

/* In each place: what you hear there, how much of the tune and the drums (1 is all of it),
   and "behind", if the song sounds like it comes from behind a wall. Smaller is a thicker wall. */
const PLACE_SOUNDS = {
  bonecave:      { hear: "place-cave",   tune: 1,   drums: 0,  behind: 4500 },
  seabattle:     { hear: "place-ship",   tune: 1,   drums: 1 },
  harbortown:    { hear: "place-town",   tune: 1,   drums: .55 },
  chickenmarket: { hear: "place-market", tune: 1,   drums: .85 },
  oldjail:       { hear: "place-jail",   tune: .9,  drums: .3, behind: 3500 },
};

/* Everything that should be playing for this song in this place */
function musicFor(song, place) {
  const parts = {}, here = PLACE_SOUNDS[place] || {};
  if (here.hear) parts[here.hear] = { loud: PLACE_LOUDNESS };
  for (const part in SONGS[song] || {}) {
    const [file, loud] = SONGS[song][part];
    parts[file] = { loud: loud * (here[part] ?? 1), behind: here.behind, song: true };
  }
  return parts;
}
