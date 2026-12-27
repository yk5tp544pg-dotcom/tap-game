/* ============================================================
   THE LEVELS. This is the file to edit to change the puzzles.

   Every level has the same five puzzles, laid out in LEVEL_PLAN.
   What is in them comes from THEMES: one theme for each level.
   ANSWERS says which object fixes each obstacle.

   A theme:
     name      only for us, it never shows
     places    the backgrounds, taking turns through the level (they are in theme.js):
               meadow  canyon  garden  dusk  night  snow  beach  oddroom  oddhall
     outfits   leave it empty for now, and each level wins the next outfit in wardrobe.js.
               To pick one to match the theme, write who and its name: { shaggy: "space" }
     puzzles   five of them, in order. Each one has:
       snack   what they eat at the end:
               cookie  strawberry  cupcake  watermelon  donut  popsicle  apple
               pizza  icecream  grapes  pancakes  cheese  lollipop  hotdog
               corn  taco  cake  orange  carrot  pretzel
       path    what is in the way, in order. Each has its name first, and then the silly
               objects that don't work: ["campfire", "sock", "banana"]
       places  only if this puzzle needs its own backgrounds, one for each thing in the way

   The last thing in the last puzzle is always a rescue: tree  mud  ice  cage  balloons  ocean  ufo  couch

   The game decides where each button goes, so the order of the objects doesn't matter.
   Too many objects? The extra ones are left out. Too few? It adds safe ones by itself.
   ============================================================ */

/* The five puzzles in every level. Each { } is one thing in the way.
     objects  how many objects to choose from. One is right
     helper   a character is there too, as one more choice (helpers.js)
     rescue   a friend is stuck there, so nobody can be called over */
const LEVEL_PLAN = [
  [{ objects: 3 }],
  [{ objects: 3 }, { objects: 3, helper: true }],
  [{ objects: 3 }, { objects: 3 }],
  [{ objects: 3 }, { objects: 3, helper: true }, { objects: 4 }],
  [{ objects: 4 }, { objects: 3, rescue: true }],
];
const PUZZLES_PER_LEVEL = LEVEL_PLAN.length;

/* What fixes each obstacle. Each one has its own ending made for its own answer, so keep those together.
     maybe  objects that sound like they could work too. They are never used as a wrong choice here, because that wouldn't be fair
     place  only if it always needs the same background
   ANY EMOJI works as an obstacle or an object, so you can invent puzzles without drawing.
   For example, a monkey who wants a coconut: "🐵": { answer: "🥥", maybe: "banana" }, */
const ANSWERS = {
  campfire: { answer: "bucket",     maybe: "umbrella soap bottle digger broom pillow" },
  gap:      { answer: "bridge",     maybe: "ladder rope rocket boat balloon saucer umbrella digger lifering" },
  gate:     { answer: "key",        maybe: "bridge ladder rocket scissors digger rope balloon saucer remote" },
  cave:     { answer: "flashlight", maybe: "teddy sun rocket battery remote digger" },
  bear:     { answer: "clock",      maybe: "trumpet banana carrot bottle bucket teddy digger rocket balloon" },
  snowman:  { answer: "sun",        maybe: "bucket digger rocket carrot umbrella flashlight broom" },
  rain:     { answer: "umbrella",   maybe: "sun boat bucket lifering saucer rocket" },
  dog:      { answer: "bone",       maybe: "bucket saucer banana carrot teddy pizzabox bottle duck sock rope digger" },
  river:    { answer: "boat",       maybe: "bridge rope lifering rocket balloon saucer ladder duck digger bucket" },
  wall:     { answer: "ladder",     maybe: "digger rocket balloon rope saucer bridge chest" },
  baby:     { answer: "bottle",     maybe: "teddy pillow duck banana carrot nose tissue balloon pizzabox sock flower" },
  bee:      { answer: "flower",     maybe: "broom bucket umbrella nest sun carrot" },
  leaves:   { answer: "broom",      maybe: "digger bucket scissors rocket nest tissue" },
  pig:      { answer: "soap",       maybe: "bucket broom tissue duck bottle umbrella carrot banana pizzabox" },
  rock:     { answer: "digger",     maybe: "rocket rope ladder wheel bridge balloon saucer" },
  robot:    { answer: "battery",    maybe: "flashlight sun key remote wheel rocket" },
  vines:    { answer: "scissors",   maybe: "digger ladder rocket rope balloon saucer" },
  car:      { answer: "wheel",      maybe: "battery key rope digger rocket lifering ladder saucer remote" },
  elephant: { answer: "tissue",     maybe: "sun nose flower pillow sock banana bottle umbrella soap bucket" },
  mountain: { answer: "rocket",     maybe: "ladder rope balloon digger saucer bridge sun" },
  monkey:   { answer: "banana",     maybe: "carrot bottle teddy pizzabox rope nose" },
  bunny:    { answer: "carrot",     maybe: "banana flower teddy bottle pizzabox tissue nest" },
  mamaduck: { answer: "duck",       maybe: "boat nest teddy tissue lifering bottle flower" },
  lion:     { answer: "pillow",     maybe: "teddy clock bone nest bottle banana trumpet" },
  penguin:  { answer: "sock",       maybe: "sun pillow umbrella teddy tissue nest" },
  clown:    { answer: "nose",       maybe: "balloon tissue flower teddy trumpet soap umbrella" },
  alien:    { answer: "saucer",     maybe: "rocket remote key balloon boat wheel flashlight" },
  pirate:   { answer: "chest",      maybe: "boat key digger flashlight lifering bottle" },
  monster:  { answer: "teddy",      maybe: "nest pillow bottle flashlight sock soap tissue flower bone clock pizzabox balloon" },
  toilet:   { answer: "plunger",    maybe: "broom bucket rope duck soap tissue boat umbrella nest lifering" },
  hen:      { answer: "nest",       maybe: "pillow bucket teddy sock carrot pizzabox tissue chest" },
  sink:     { answer: "pizzabox",   maybe: "plunger umbrella broom bucket soap duck tissue boat nest banana carrot flashlight" },
  foot:     { answer: "sock",       maybe: "soap bucket pillow scissors bottle umbrella boat" },
  door:     { answer: "key",        maybe: "bridge ladder rocket scissors digger rope balloon saucer remote" },
  plant:    { answer: "bucket",     maybe: "bottle umbrella sun scissors digger bone pizzabox banana carrot teddy" },
  skeleton: { answer: "bone",       maybe: "sock pillow broom teddy nose" },
  tv:       { answer: "remote",     maybe: "battery key pillow flashlight bucket clock scissors rocket saucer" },
  /* rescues */
  tree:     { answer: "ladder",     maybe: "rope balloon rocket umbrella saucer bridge digger scissors pillow broom" },
  mud:      { answer: "rope",       maybe: "ladder lifering bridge digger soap bucket boat broom balloon umbrella rocket plunger" },
  ice:      { answer: "sun",        maybe: "flashlight digger rocket bucket umbrella broom", place: "snow" },
  cage:     { answer: "key",        maybe: "scissors digger ladder rocket remote saucer" },
  balloons: { answer: "scissors",   maybe: "pillow ladder rope digger umbrella rocket" },
  ocean:    { answer: "lifering",   maybe: "boat rope bridge duck balloon ladder saucer rocket bucket umbrella", place: "beach" },
  ufo:      { answer: "remote",     maybe: "ladder rope rocket saucer balloon battery scissors umbrella key" },
  couch:    { answer: "pizzabox",   maybe: "banana carrot bone teddy pillow bottle broom rope scissors trumpet clock balloon flashlight flower soap plunger" },
};

const THEMES = [
  /* The Great Outdoors: woods, gardens, and camping */
  { name: "outdoors", places: ["meadow", "garden", "canyon"], outfits: {},
    puzzles: [
      { snack: "strawberry", path: [["campfire", "clock", "key"]] },
      { snack: "apple",      path: [["bee", "sock", "ladder"], ["leaves", "bottle", "balloon"]] },
      { snack: "hotdog",     path: [["rain", "soap", "wheel"], ["gap", "duck", "banana"]] },
      { snack: "watermelon", path: [["vines", "pillow", "duck"], ["river", "trumpet", "battery"], ["cave", "rope", "banana", "balloon"]] },
      { snack: "grapes",     path: [["bear", "scissors", "soap", "pillow"], ["tree", "bucket", "sock"]] },
    ] },

  /* The Strange House: stripes, slime, and crooked doors (oddhouse.js) */
  { name: "oddhouse", places: ["oddroom", "oddhall"], outfits: {},
    puzzles: [
      { snack: "donut",      path: [["foot", "duck", "wheel"]] },
      { snack: "grapes",     path: [["door", "banana", "tissue"], ["sink", "clock", "bone"]] },
      { snack: "cheese",     path: [["skeleton", "flower", "bucket"], ["toilet", "teddy", "trumpet"]] },
      { snack: "lollipop",   path: [["clown", "ladder", "battery"], ["plant", "clock", "wheel"], ["tv", "duck", "boat", "nest"]] },
      { snack: "cake",       path: [["monster", "plunger", "key", "carrot"], ["couch", "wheel", "umbrella"]] },
    ] },

  /* Beach Day: sand, water, and seaside visitors */
  { name: "beach", places: ["beach", "beach", "canyon"], outfits: {},
    puzzles: [
      { snack: "popsicle",   path: [["mamaduck", "battery", "ladder"]] },
      { snack: "watermelon", path: [["elephant", "nest", "clock"], ["river", "scissors", "bottle"]] },
      { snack: "orange",     path: [["vines", "boat", "carrot"], ["rain", "chest", "bone"]] },
      { snack: "taco",       path: [["monkey", "rocket", "umbrella"], ["rock", "tissue", "bone"], ["gap", "pizzabox", "trumpet", "soap"]] },
      { snack: "icecream",   path: [["pirate", "duck", "teddy", "flower"], ["ocean", "banana", "clock"]] },
    ] },

  /* Funny Farm: animals, mud, and fields */
  { name: "farm", places: ["meadow", "canyon", "garden"], outfits: {},
    puzzles: [
      { snack: "corn",       path: [["hen", "remote", "wheel"]] },
      { snack: "carrot",     path: [["pig", "nose", "nest"], ["gate", "bucket", "pillow"]] },
      { snack: "strawberry", path: [["bunny", "umbrella", "battery"], ["bee", "rope", "boat"]] },
      { snack: "apple",      path: [["dog", "balloon", "lifering"], ["car", "tissue", "chest"], ["leaves", "flashlight", "key", "pizzabox"]] },
      { snack: "cheese",     path: [["mamaduck", "scissors", "bucket", "carrot"], ["mud", "sock", "clock"]] },
    ] },

  /* Carnival Chaos: clowns, animals, and silly rides */
  { name: "carnival", places: ["garden", "dusk", "canyon"], outfits: {},
    puzzles: [
      { snack: "lollipop",   path: [["clown", "ladder", "broom"]] },
      { snack: "hotdog",     path: [["lion", "digger", "bridge"], ["monkey", "sun", "saucer"]] },
      { snack: "pretzel",    path: [["elephant", "battery", "rocket"], ["car", "banana", "umbrella"]] },
      { snack: "donut",      path: [["dog", "wheel", "key"], ["wall", "trumpet", "duck"], ["robot", "tissue", "soap", "sock"]] },
      { snack: "cupcake",    path: [["baby", "ladder", "bridge", "saucer"], ["balloons", "plunger", "clock"]] },
    ] },

  /* Snow Day: ice, cold noses, and warm socks */
  { name: "snow", places: ["snow", "snow", "night"], outfits: {},
    puzzles: [
      { snack: "icecream",   path: [["snowman", "bone", "nest"]] },
      { snack: "cookie",     path: [["penguin", "broom", "boat"], ["rock", "bottle", "flower"]] },
      { snack: "pancakes",   path: [["bear", "rope", "sock"], ["cave", "carrot", "nose"]] },
      { snack: "donut",      path: [["bunny", "clock", "chest"], ["mountain", "bucket", "teddy"], ["elephant", "lifering", "pizzabox", "boat"]] },
      { snack: "popsicle",   path: [["gap", "bottle", "remote", "sock"], ["ice", "pillow", "flower"]] },
    ] },

  /* Lost Treasure: pirates, islands, and caves */
  { name: "treasure", places: ["beach", "canyon", "dusk"], outfits: {},
    puzzles: [
      { snack: "orange",     path: [["pirate", "sun", "saucer"]] },
      { snack: "grapes",     path: [["river", "soap", "key"], ["monkey", "scissors", "digger"]] },
      { snack: "taco",       path: [["vines", "clock", "bottle"], ["campfire", "banana", "plunger"]] },
      { snack: "watermelon", path: [["cave", "nest", "lifering"], ["rock", "umbrella", "sun"], ["gate", "duck", "nose", "pizzabox"]] },
      { snack: "pizza",      path: [["lion", "wheel", "bucket", "remote"], ["cage", "tissue", "broom"]] },
    ] },

  /* Spooky Business: friendly things that go bump in the night */
  { name: "spooky", places: ["dusk", "night"], outfits: {},
    puzzles: [
      { snack: "lollipop",   path: [["monster", "trumpet", "carrot"]] },
      { snack: "pretzel",    path: [["leaves", "teddy", "chest"], ["sink", "rope", "bridge"]] },
      { snack: "cupcake",    path: [["rain", "battery", "pillow"], ["bear", "flower", "wheel"]] },
      { snack: "corn",       path: [["cave", "key", "boat"], ["toilet", "trumpet", "scissors"], ["wall", "banana", "pillow", "soap"]] },
      { snack: "cake",       path: [["clown", "flashlight", "sun", "lifering"], ["tree", "chest", "teddy"]] },
    ] },

  /* Outer Space: aliens, robots, and craters */
  { name: "space", places: ["night", "canyon"], outfits: {},
    puzzles: [
      { snack: "cheese",     path: [["alien", "carrot", "bucket"]] },
      { snack: "icecream",   path: [["robot", "duck", "bone"], ["rock", "pizzabox", "sock"]] },
      { snack: "cookie",     path: [["car", "nose", "flashlight"], ["gap", "flower", "plunger"]] },
      { snack: "taco",       path: [["baby", "scissors", "rope"], ["mountain", "bone", "battery"], ["hen", "umbrella", "saucer", "balloon"]] },
      { snack: "donut",      path: [["penguin", "ladder", "bridge", "digger"], ["ufo", "nest", "banana"]] },
    ] },
];

/* ---------- Putting it all together ----------
   This turns the plan and the themes into one long list of puzzles. There is nothing to edit below here. */

const couldWork = obstacle => [ANSWERS[obstacle].answer, ...ANSWERS[obstacle].maybe.split(" ")];
const ALL_OBJECTS = [...new Set(Object.values(ANSWERS).map(a => a.answer))];

/* The right number of wrong objects, and none that could work */
function wrongObjects(obstacle, chosen, count) {
  const fair = [...new Set(chosen)].filter(object => !couldWork(obstacle).includes(object));
  const spare = ALL_OBJECTS.filter(object => !couldWork(obstacle).includes(object) && !fair.includes(object));
  return [...fair, ...spare].slice(0, count);
}

const LEVELS = THEMES.flatMap(theme => LEVEL_PLAN.map((plan, p) => {
  const { snack, path, places } = theme.puzzles[p];
  const [first, ...then] = plan.map(({ objects, helper = false }, i) => {
    const [obstacle, ...chosen] = path[i], { answer, place } = ANSWERS[obstacle];
    return { obstacle, answer, wrong: wrongObjects(obstacle, chosen, objects - 1), canCall: helper, place: places?.[i] || place || theme.places[(p + i) % theme.places.length] };
  });
  return { ...first, snack, then };
}));
