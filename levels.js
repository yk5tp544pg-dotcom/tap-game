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
     rescues   tree  mud  ice  cage   (a friend is stuck there)
     answer / wrong
               bucket  bridge  key  flashlight  clock
               sock  banana  duck  trumpet  balloon  pillow
               sun  umbrella  bone  boat  ladder
               bottle  flower  broom  soap  digger
               battery  scissors  wheel  tissue  rocket  rope
     snack     cookie  strawberry  cupcake  watermelon  donut
               popsicle  apple  pizza  icecream  grapes
               pancakes  cheese  lollipop  hotdog  corn
               taco  cake  orange  carrot  pretzel
     place     meadow  canyon  garden  dusk  night  snow

   To make a puzzle with two parts, add a "then" with its own
   obstacle, answer, wrong, and place. The treat comes at the end:

     then: { obstacle: "bear", answer: "clock", wrong: ["pillow", "sock"], place: "night" } },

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
  { obstacle: "cave",     answer: "flashlight", wrong: ["balloon", "key"],    snack: "watermelon", place: "dusk",
    then: { obstacle: "bear", answer: "clock",  wrong: ["pillow", "sock"],    place: "night" } },
  { obstacle: "tree",     answer: "ladder",     wrong: ["duck", "bucket"],    snack: "donut",      place: "meadow" },

  /* ---------- Level 2 ---------- */
  { obstacle: "snowman",  answer: "sun",        wrong: ["duck", "umbrella"],  snack: "popsicle",   place: "snow"   },
  { obstacle: "rain",     answer: "umbrella",   wrong: ["banana", "pillow"],  snack: "apple",      place: "garden",
    then: { obstacle: "dog", answer: "bone",    wrong: ["balloon", "key"],    place: "meadow" } },
  { obstacle: "river",    answer: "boat",       wrong: ["sock", "clock"],     snack: "icecream",   place: "canyon" },
  { obstacle: "gate",     answer: "key",        wrong: ["trumpet", "bone"],   snack: "pizza",      place: "dusk",
    then: { obstacle: "campfire", answer: "bucket", wrong: ["pillow", "umbrella"], place: "night" } },
  { obstacle: "wall",     answer: "ladder",     wrong: ["trumpet", "boat"],   snack: "grapes",     place: "dusk",
    then: { obstacle: "mud", answer: "rope",    wrong: ["sock", "ladder"],    place: "canyon" } },

  /* ---------- Level 3 ---------- */
  { obstacle: "baby",     answer: "bottle",     wrong: ["trumpet", "key"],    snack: "pancakes",   place: "garden" },
  { obstacle: "bee",      answer: "flower",     wrong: ["ladder", "sock"],    snack: "lollipop",   place: "meadow",
    then: { obstacle: "leaves", answer: "broom", wrong: ["balloon", "bottle"], place: "canyon" } },
  { obstacle: "pig",      answer: "soap",       wrong: ["clock", "bone"],     snack: "carrot",     place: "meadow" },
  { obstacle: "rock",     answer: "digger",     wrong: ["banana", "flower"],  snack: "hotdog",     place: "dusk",
    then: { obstacle: "river", answer: "boat",  wrong: ["soap", "broom"],     place: "canyon" } },
  { obstacle: "gap",      answer: "bridge",     wrong: ["bottle", "duck"],    snack: "corn",       place: "canyon",
    then: { obstacle: "ice", answer: "sun",     wrong: ["pillow", "flower"],  place: "snow" } },

  /* ---------- Level 4 ---------- */
  { obstacle: "robot",    answer: "battery",    wrong: ["soap", "duck"],      snack: "cheese",     place: "dusk",
    then: { obstacle: "vines", answer: "scissors", wrong: ["pillow", "boat"], place: "garden" } },
  { obstacle: "car",      answer: "wheel",      wrong: ["broom", "banana"],   snack: "pretzel",    place: "canyon" },
  { obstacle: "elephant", answer: "tissue",     wrong: ["ladder", "sun"],     snack: "taco",       place: "meadow",
    then: { obstacle: "rain", answer: "umbrella", wrong: ["battery", "bone"], place: "garden" } },
  { obstacle: "mountain", answer: "rocket",     wrong: ["bucket", "battery"], snack: "orange",     place: "night"  },
  { obstacle: "bear",     answer: "clock",      wrong: ["scissors", "rope"],  snack: "cake",       place: "night",
    then: { obstacle: "cage", answer: "key",    wrong: ["wheel", "tissue"],   place: "dusk" } },
];
