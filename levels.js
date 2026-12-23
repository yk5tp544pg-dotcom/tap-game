/* ============================================================
   THE LEVELS. This is the file to edit to add more puzzles.

   Every 5 puzzles in a row make one level on the levels screen.
   To add a puzzle, copy a whole { ... }, line, paste it below the
   last one, and change the words. Add 5 to make a whole new level.

     obstacle  what blocks the path
     answer    the one object that fixes it
     wrong     two silly objects that don't
     snack     what the blob eats at the end
     place     the background

   Names you can use:
     obstacle  campfire  gap  gate  cave  bear
               snowman  rain  dog  river  wall
               baby  bee  leaves  pig  rock
               robot  vines  car  elephant  mountain
     answer / wrong
               bucket  bridge  key  flashlight  clock
               sock  banana  duck  trumpet  balloon  pillow
               sun  umbrella  bone  boat  ladder
               bottle  flower  broom  soap  digger
               battery  scissors  wheel  tissue  rocket
     snack     cookie  strawberry  cupcake  watermelon  donut
               popsicle  apple  pizza  icecream  grapes
               pancakes  cheese  lollipop  hotdog  corn
               taco  cake  orange  carrot  pretzel
     place     meadow  canyon  garden  dusk  night  snow

   Each obstacle above has its own ending made for its own answer
   (the river needs the boat), so keep those pairs together.

   You can also use ANY EMOJI as an obstacle, object, or snack, so
   you can invent new puzzles without drawing. For example, a
   monkey who wants a coconut (remove the two slashes to try it):

   // { obstacle: "🐵", answer: "🥥", wrong: ["🧦", "duck"], snack: "🍎", place: "meadow" },

   The buttons are shuffled each time, so order doesn't matter.
   ============================================================ */

const PUZZLES_PER_LEVEL = 5;

const LEVELS = [
  /* ---------- Level 1 ---------- */
  { obstacle: "campfire", answer: "bucket",     wrong: ["sock", "banana"],    snack: "cookie",     place: "meadow" },
  { obstacle: "gap",      answer: "bridge",     wrong: ["duck", "trumpet"],   snack: "strawberry", place: "canyon" },
  { obstacle: "gate",     answer: "key",        wrong: ["bucket", "banana"],  snack: "cupcake",    place: "garden" },
  { obstacle: "cave",     answer: "flashlight", wrong: ["balloon", "key"],    snack: "watermelon", place: "dusk"   },
  { obstacle: "bear",     answer: "clock",      wrong: ["pillow", "sock"],    snack: "donut",      place: "night"  },

  /* ---------- Level 2 ---------- */
  { obstacle: "snowman",  answer: "sun",        wrong: ["duck", "umbrella"],  snack: "popsicle",   place: "snow"   },
  { obstacle: "rain",     answer: "umbrella",   wrong: ["banana", "pillow"],  snack: "apple",      place: "garden" },
  { obstacle: "dog",      answer: "bone",       wrong: ["balloon", "key"],    snack: "pizza",      place: "meadow" },
  { obstacle: "river",    answer: "boat",       wrong: ["sock", "clock"],     snack: "icecream",   place: "canyon" },
  { obstacle: "wall",     answer: "ladder",     wrong: ["trumpet", "boat"],   snack: "grapes",     place: "dusk"   },

  /* ---------- Level 3 ---------- */
  { obstacle: "baby",     answer: "bottle",     wrong: ["trumpet", "key"],    snack: "pancakes",   place: "garden" },
  { obstacle: "bee",      answer: "flower",     wrong: ["ladder", "sock"],    snack: "lollipop",   place: "meadow" },
  { obstacle: "leaves",   answer: "broom",      wrong: ["balloon", "bottle"], snack: "corn",       place: "canyon" },
  { obstacle: "pig",      answer: "soap",       wrong: ["clock", "bone"],     snack: "carrot",     place: "meadow" },
  { obstacle: "rock",     answer: "digger",     wrong: ["banana", "flower"],  snack: "hotdog",     place: "dusk"   },

  /* ---------- Level 4 ---------- */
  { obstacle: "robot",    answer: "battery",    wrong: ["soap", "duck"],      snack: "cheese",     place: "dusk"   },
  { obstacle: "vines",    answer: "scissors",   wrong: ["pillow", "boat"],    snack: "orange",     place: "garden" },
  { obstacle: "car",      answer: "wheel",      wrong: ["broom", "banana"],   snack: "pretzel",    place: "canyon" },
  { obstacle: "elephant", answer: "tissue",     wrong: ["ladder", "sun"],     snack: "taco",       place: "meadow" },
  { obstacle: "mountain", answer: "rocket",     wrong: ["bucket", "battery"], snack: "cake",       place: "night"  },
];
