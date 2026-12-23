/* ============================================================
   THE LEVELS. This is the file to edit to add more puzzles.

   Levels are played from top to bottom. To add one, copy a whole
   { ... }, line, paste it below the last one, and change the words.

     obstacle  what blocks the path
     answer    the one object that fixes it
     wrong     two silly objects that don't
     snack     what the blob eats at the end
     place     the background

   Names you can use:
     obstacle  campfire  gap  gate  cave  bear
     answer / wrong
               bucket  bridge  key  flashlight  clock
               sock  banana  duck  trumpet  balloon  pillow
     snack     cookie  strawberry  cupcake  watermelon  donut
     place     meadow  canyon  garden  dusk  night

   You can also use ANY EMOJI as an obstacle, object, or snack, so
   you can invent new puzzles without drawing. For example, a
   snowman melted by the sun (remove the two slashes to try it):

   // { obstacle: "⛄", answer: "☀️", wrong: ["🧦", "duck"], snack: "🍎", place: "meadow" },

   The buttons are shuffled each time, so order doesn't matter.
   ============================================================ */

const LEVELS = [
  { obstacle: "campfire", answer: "bucket",     wrong: ["sock", "banana"],    snack: "cookie",     place: "meadow" },
  { obstacle: "gap",      answer: "bridge",     wrong: ["duck", "trumpet"],   snack: "strawberry", place: "canyon" },
  { obstacle: "gate",     answer: "key",        wrong: ["bucket", "banana"],  snack: "cupcake",    place: "garden" },
  { obstacle: "cave",     answer: "flashlight", wrong: ["balloon", "key"],    snack: "watermelon", place: "dusk"   },
  { obstacle: "bear",     answer: "clock",      wrong: ["pillow", "sock"],    snack: "donut",      place: "night"  },
];
