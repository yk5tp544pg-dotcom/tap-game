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
               monkey  mamaduck  lion  bunny  penguin
               clown  alien  pirate  monster  toilet  hen  sink
     rescues   tree  mud  ice  cage  balloons  ocean  ufo
               (a friend is stuck there)
     answer / wrong
               bucket  bridge  key  flashlight  clock
               sock  banana  duck  trumpet  balloon  pillow
               sun  umbrella  bone  boat  ladder
               bottle  flower  broom  soap  digger
               battery  scissors  wheel  tissue  rocket  rope  carrot
               nose  saucer  chest  teddy  plunger  nest
               pizzabox  lifering  remote
     snack     cookie  strawberry  cupcake  watermelon  donut
               popsicle  apple  pizza  icecream  grapes
               pancakes  cheese  lollipop  hotdog  corn
               taco  cake  orange  carrot  pretzel
     place     meadow  canyon  garden  dusk  night  snow  beach

   To make a puzzle with two parts, add a "then" with its own
   obstacle, answer, wrong, and place. The treat comes at the end:

     then: { obstacle: "bear", answer: "clock", wrong: ["pillow", "sock"], place: "night" } },

   For three parts or more, put a list in square brackets. (Level 6
   has some to copy.) Keep a rescue for the last part, so the friend
   is there to share the treat:

     then: [
       { obstacle: ... },
       { obstacle: ... },
     ] },

   Each level wins one outfit for whoever is playing. Everyone has 9
   outfits to win, so after that the presents hold outfits for the
   other characters.

   Each obstacle above has its own ending made for its own answer
   (the river needs the boat), so keep those pairs together.

   You can also use ANY EMOJI as an obstacle, object, or snack, so
   you can invent new puzzles without drawing. For example, a
   monkey who wants a coconut (remove the two slashes to try it):

   // { obstacle: "🐵", answer: "🥥", wrong: ["🧦", "duck"], snack: "🍎", place: "meadow" },

   The game decides where each button goes, so order doesn't matter.
   Now and then a character joins them as a fourth choice (helpers.js).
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

  /* ---------- Level 5 ---------- */
  { obstacle: "monkey", answer: "banana", wrong: ["sock", "umbrella"], snack: "watermelon", place: "meadow",
    then: { obstacle: "river", answer: "boat", wrong: ["clock", "broom"], place: "canyon" } },
  { obstacle: "bunny", answer: "carrot", wrong: ["wheel", "trumpet"], snack: "cupcake", place: "garden",
    then: { obstacle: "gate", answer: "key", wrong: ["duck", "pillow"], place: "dusk" } },
  { obstacle: "penguin", answer: "sock", wrong: ["banana", "key"], snack: "popsicle", place: "snow",
    then: { obstacle: "snowman", answer: "sun", wrong: ["bone", "trumpet"], place: "snow" } },
  { obstacle: "mamaduck", answer: "duck", wrong: ["battery", "scissors"], snack: "grapes", place: "canyon",
    then: { obstacle: "rain", answer: "umbrella", wrong: ["soap", "wheel"], place: "garden" } },
  { obstacle: "lion", answer: "pillow", wrong: ["wheel", "bucket"], snack: "cookie", place: "dusk",
    then: { obstacle: "tree", answer: "ladder", wrong: ["sock", "soap"], place: "meadow" } },

  /* ---------- Level 6 ---------- */
  { obstacle: "dog", answer: "bone", wrong: ["umbrella", "key"], snack: "hotdog", place: "garden",
    then: [
      { obstacle: "wall", answer: "ladder", wrong: ["balloon", "banana"], place: "dusk" },
      { obstacle: "campfire", answer: "bucket", wrong: ["sock", "clock"], place: "night" },
    ] },
  { obstacle: "bee", answer: "flower", wrong: ["digger", "boat"], snack: "lollipop", place: "meadow",
    then: { obstacle: "pig", answer: "soap", wrong: ["trumpet", "battery"], place: "canyon" } },
  { obstacle: "cave", answer: "flashlight", wrong: ["banana", "rope"], snack: "strawberry", place: "dusk",
    then: [
      { obstacle: "lion", answer: "pillow", wrong: ["key", "ladder"], place: "night" },
      { obstacle: "gate", answer: "key", wrong: ["soap", "bone"], place: "garden" },
    ] },
  { obstacle: "car", answer: "wheel", wrong: ["duck", "flower"], snack: "pizza", place: "canyon",
    then: { obstacle: "monkey", answer: "banana", wrong: ["scissors", "pillow"], place: "garden" } },
  { obstacle: "rock", answer: "digger", wrong: ["tissue", "sock"], snack: "donut", place: "dusk",
    then: [
      { obstacle: "river", answer: "boat", wrong: ["key", "trumpet"], place: "canyon" },
      { obstacle: "mud", answer: "rope", wrong: ["clock", "balloon"], place: "meadow" },
    ] },

  /* ---------- Level 7 ---------- */
  { obstacle: "leaves", answer: "broom", wrong: ["bottle", "key"], snack: "pancakes", place: "canyon",
    then: [
      { obstacle: "baby", answer: "bottle", wrong: ["wheel", "trumpet"], place: "garden" },
      { obstacle: "gap", answer: "bridge", wrong: ["sock", "flower"], place: "dusk" },
    ] },
  { obstacle: "robot", answer: "battery", wrong: ["banana", "broom"], snack: "orange", place: "dusk",
    then: [
      { obstacle: "car", answer: "wheel", wrong: ["soap", "umbrella"], place: "canyon" },
      { obstacle: "mountain", answer: "rocket", wrong: ["duck", "key"], place: "night" },
    ] },
  { obstacle: "bunny", answer: "carrot", wrong: ["battery", "sock"], snack: "donut", place: "garden",
    then: [
      { obstacle: "rain", answer: "umbrella", wrong: ["bone", "clock"], place: "meadow" },
      { obstacle: "mamaduck", answer: "duck", wrong: ["ladder", "bucket"], place: "canyon" },
    ] },
  { obstacle: "vines", answer: "scissors", wrong: ["pillow", "bottle"], snack: "icecream", place: "garden",
    then: [
      { obstacle: "monkey", answer: "banana", wrong: ["key", "digger"], place: "meadow" },
      { obstacle: "elephant", answer: "tissue", wrong: ["boat", "clock"], place: "dusk" },
    ] },
  { obstacle: "penguin", answer: "sock", wrong: ["trumpet", "ladder"], snack: "cake", place: "snow",
    then: [
      { obstacle: "gap", answer: "bridge", wrong: ["balloon", "soap"], place: "canyon" },
      { obstacle: "ice", answer: "sun", wrong: ["wheel", "duck"], place: "snow" },
    ] },

  /* ---------- Level 8 ---------- */
  { obstacle: "bear", answer: "clock", wrong: ["scissors", "soap"], snack: "corn", place: "night",
    then: [
      { obstacle: "campfire", answer: "bucket", wrong: ["key", "broom"], place: "dusk" },
      { obstacle: "wall", answer: "ladder", wrong: ["duck", "tissue"], place: "canyon" },
    ] },
  { obstacle: "pig", answer: "soap", wrong: ["banana", "wheel"], snack: "apple", place: "meadow",
    then: [
      { obstacle: "mamaduck", answer: "duck", wrong: ["key", "trumpet"], place: "garden" },
      { obstacle: "river", answer: "boat", wrong: ["pillow", "scissors"], place: "canyon" },
    ] },
  { obstacle: "elephant", answer: "tissue", wrong: ["ladder", "battery"], snack: "taco", place: "canyon",
    then: [
      { obstacle: "bee", answer: "flower", wrong: ["sock", "rope"], place: "garden" },
      { obstacle: "rock", answer: "digger", wrong: ["umbrella", "bottle"], place: "dusk" },
    ] },
  { obstacle: "lion", answer: "pillow", wrong: ["bone", "scissors"], snack: "cheese", place: "dusk",
    then: [
      { obstacle: "cave", answer: "flashlight", wrong: ["soap", "boat"], place: "night" },
      { obstacle: "robot", answer: "battery", wrong: ["flower", "tissue"], place: "canyon" },
    ] },
  { obstacle: "bunny", answer: "carrot", wrong: ["clock", "umbrella"], snack: "pretzel", place: "meadow",
    then: [
      { obstacle: "dog", answer: "bone", wrong: ["bucket", "wheel"], place: "garden" },
      { obstacle: "cage", answer: "key", wrong: ["banana", "broom"], place: "dusk" },
    ] },

  /* ---------- Level 9 ---------- */
  { obstacle: "river", answer: "boat", wrong: ["bottle", "battery"], snack: "watermelon", place: "canyon",
    then: [
      { obstacle: "monkey", answer: "banana", wrong: ["rocket", "soap"], place: "meadow" },
      { obstacle: "vines", answer: "scissors", wrong: ["duck", "clock"], place: "garden" },
    ] },
  { obstacle: "car", answer: "wheel", wrong: ["trumpet", "tissue"], snack: "hotdog", place: "dusk",
    then: [
      { obstacle: "gap", answer: "bridge", wrong: ["umbrella", "banana"], place: "canyon" },
      { obstacle: "mountain", answer: "rocket", wrong: ["bone", "flower"], place: "night" },
    ] },
  { obstacle: "baby", answer: "bottle", wrong: ["ladder", "scissors"], snack: "cookie", place: "garden",
    then: [
      { obstacle: "lion", answer: "pillow", wrong: ["digger", "key"], place: "dusk" },
      { obstacle: "bear", answer: "clock", wrong: ["duck", "bucket"], place: "night" },
    ] },
  { obstacle: "snowman", answer: "sun", wrong: ["key", "wheel"], snack: "popsicle", place: "snow",
    then: [
      { obstacle: "penguin", answer: "sock", wrong: ["broom", "boat"], place: "snow" },
      { obstacle: "campfire", answer: "bucket", wrong: ["trumpet", "flower"], place: "night" },
    ] },
  { obstacle: "gate", answer: "key", wrong: ["balloon", "duck"], snack: "cake", place: "garden",
    then: [
      { obstacle: "rock", answer: "digger", wrong: ["bone", "sock"], place: "canyon" },
      { obstacle: "wall", answer: "ladder", wrong: ["soap", "pillow"], place: "dusk" },
      { obstacle: "mud", answer: "rope", wrong: ["banana", "trumpet"], place: "meadow" },
    ] },

  /* ---------- Level 10 ---------- */
  { obstacle: "clown", answer: "nose", wrong: ["banana", "ladder"], snack: "lollipop", place: "meadow" },
  { obstacle: "toilet", answer: "plunger", wrong: ["trumpet", "teddy"], snack: "donut", place: "garden",
    then: { obstacle: "penguin", answer: "sock", wrong: ["nest", "banana"], place: "snow" } },
  { obstacle: "hen", answer: "nest", wrong: ["remote", "umbrella"], snack: "corn", place: "canyon" },
  { obstacle: "monster", answer: "teddy", wrong: ["trumpet", "plunger"], snack: "cookie", place: "night" },
  { obstacle: "clown", answer: "nose", wrong: ["boat", "broom"], snack: "cake", place: "dusk",
    then: { obstacle: "balloons", answer: "scissors", wrong: ["banana", "pillow"], place: "meadow" } },

  /* ---------- Level 11 ---------- */
  { obstacle: "alien", answer: "saucer", wrong: ["banana", "soap"], snack: "popsicle", place: "night" },
  { obstacle: "pirate", answer: "chest", wrong: ["duck", "flower"], snack: "pretzel", place: "beach" },
  { obstacle: "hen", answer: "nest", wrong: ["wheel", "trumpet"], snack: "hotdog", place: "garden",
    then: { obstacle: "ocean", answer: "lifering", wrong: ["clock", "banana"], place: "beach" } },
  { obstacle: "sink", answer: "pizzabox", wrong: ["sock", "key"], snack: "pizza", place: "dusk" },
  { obstacle: "alien", answer: "saucer", wrong: ["carrot", "bucket"], snack: "icecream", place: "canyon",
    then: [
      { obstacle: "monster", answer: "teddy", wrong: ["digger", "soap"], place: "dusk" },
      { obstacle: "ufo", answer: "remote", wrong: ["banana", "umbrella"], place: "night" },
    ] },
];
