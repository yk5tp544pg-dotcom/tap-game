/* ============================================================
   THE LEVELS. This is the file to edit to change the puzzles.

   Every level has the same five puzzles, laid out in LEVEL_PLAN.
   What is in them comes from THEMES: one theme for each level.
   ANSWERS says which object fixes each obstacle.

   A theme:
     name      only for us, it never shows
     places    the backgrounds, taking turns through the level (they are in theme.js):
               camp  campnight  farm  farmdusk  island  jungle  bigtop  fair  snowwoods  snownight
               bedroom  playroom  haunted  pumpkins  moon  mars  oddroom  oddhall
               and the plain ones: meadow  canyon  garden  dusk  night  snow  beach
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

   The last thing in the last puzzle is always a rescue: tree  mud  ice  cage  balloons  ocean  ufo  couch  web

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
  cave:     { answer: "flashlight", maybe: "teddy sun rocket battery remote digger candle" },
  bear:     { answer: "clock",      maybe: "trumpet banana carrot bottle bucket teddy digger rocket balloon candle toothbrush" },
  snowman:  { answer: "sun",        maybe: "bucket digger rocket carrot umbrella flashlight broom candle" },
  rain:     { answer: "umbrella",   maybe: "sun boat bucket lifering saucer rocket" },
  dog:      { answer: "bone",       maybe: "bucket saucer banana carrot teddy pizzabox bottle duck sock rope digger ball shell" },
  river:    { answer: "boat",       maybe: "bridge rope lifering rocket balloon saucer ladder duck digger bucket" },
  wall:     { answer: "ladder",     maybe: "digger rocket balloon rope saucer bridge chest" },
  baby:     { answer: "bottle",     maybe: "teddy pillow duck banana carrot nose tissue balloon pizzabox sock flower ball" },
  bee:      { answer: "flower",     maybe: "broom bucket umbrella nest sun carrot" },
  leaves:   { answer: "broom",      maybe: "digger bucket scissors rocket nest tissue comb" },
  pig:      { answer: "soap",       maybe: "bucket broom tissue duck bottle umbrella carrot banana pizzabox toothbrush comb" },
  rock:     { answer: "digger",     maybe: "rocket rope ladder wheel bridge balloon saucer" },
  robot:    { answer: "battery",    maybe: "flashlight sun key remote wheel rocket candle" },
  vines:    { answer: "scissors",   maybe: "digger ladder rocket rope balloon saucer" },
  car:      { answer: "wheel",      maybe: "battery key rope digger rocket lifering ladder saucer remote ball" },
  elephant: { answer: "tissue",     maybe: "sun nose flower pillow sock banana bottle umbrella soap bucket" },
  mountain: { answer: "rocket",     maybe: "ladder rope balloon digger saucer bridge sun" },
  monkey:   { answer: "banana",     maybe: "carrot bottle teddy pizzabox rope nose ball shell" },
  bunny:    { answer: "carrot",     maybe: "banana flower teddy bottle pizzabox tissue nest" },
  mamaduck: { answer: "duck",       maybe: "boat nest teddy tissue lifering bottle flower ball" },
  lion:     { answer: "pillow",     maybe: "teddy clock bone nest bottle banana trumpet comb" },
  penguin:  { answer: "sock",       maybe: "sun pillow umbrella teddy tissue nest shell" },
  clown:    { answer: "nose",       maybe: "balloon tissue flower teddy trumpet soap umbrella ball" },
  alien:    { answer: "saucer",     maybe: "rocket remote key balloon boat wheel flashlight" },
  pirate:   { answer: "chest",      maybe: "boat key digger flashlight lifering bottle shell" },
  monster:  { answer: "teddy",      maybe: "nest pillow bottle flashlight sock soap tissue flower bone clock pizzabox balloon bandage ball candle" },
  toilet:   { answer: "plunger",    maybe: "broom bucket rope duck soap tissue boat umbrella nest lifering toothbrush" },
  hen:      { answer: "nest",       maybe: "pillow bucket teddy sock carrot pizzabox tissue chest" },
  sink:     { answer: "pizzabox",   maybe: "plunger umbrella broom bucket soap duck tissue boat nest banana carrot flashlight" },
  foot:     { answer: "sock",       maybe: "soap bucket pillow scissors bottle umbrella boat bandage" },
  door:     { answer: "key",        maybe: "bridge ladder rocket scissors digger rope balloon saucer remote" },
  plant:    { answer: "bucket",     maybe: "bottle umbrella sun scissors digger bone pizzabox banana carrot teddy" },
  skeleton: { answer: "bone",       maybe: "sock pillow broom teddy nose bandage" },
  tv:       { answer: "remote",     maybe: "battery key pillow flashlight bucket clock scissors rocket saucer" },
  raccoon:   { answer: "pizzabox",    maybe: "banana carrot bone nest duck teddy bucket sock soap bottle flower shell nose" },
  crab:      { answer: "shell",       maybe: "bucket nest umbrella pillow chest sock pizzabox lifering boat flower duck" },
  whale:     { answer: "bucket",      maybe: "umbrella bottle boat sun lifering rocket duck soap balloon rope digger" },
  volcano:   { answer: "plunger",     maybe: "bucket umbrella digger nose pillow ball flower soap boat rope rocket nest" },
  sheep:     { answer: "scissors",    maybe: "comb broom sock soap flower umbrella" },
  scarecrow: { answer: "trumpet",     maybe: "broom clock umbrella pillow bone rocket balloon nest teddy scissors flower" },
  cow:       { answer: "rocket",      maybe: "balloon ladder saucer flower bottle rope bucket umbrella" },
  seal:      { answer: "ball",        maybe: "balloon duck bone nose clock teddy bucket umbrella plunger" },
  popcorn:   { answer: "broom",       maybe: "digger bucket umbrella tissue pizzabox pillow scissors rocket nest bottle" },
  hoop:      { answer: "bucket",      maybe: "umbrella soap bottle digger broom pillow sun candle boat" },
  walrus:    { answer: "toothbrush",  maybe: "soap bucket broom comb tissue bottle scissors carrot" },
  moose:     { answer: "battery",     maybe: "remote key flashlight sun candle scissors carrot flower" },
  yeti:      { answer: "comb",        maybe: "scissors broom soap toothbrush sock teddy umbrella flashlight" },
  snowdrift: { answer: "digger",      maybe: "broom bucket sun rocket flashlight umbrella candle sock carrot" },
  windup:    { answer: "key",         maybe: "battery wheel remote clock scissors trumpet" },
  bigteddy:  { answer: "bandage",     maybe: "scissors tissue pillow teddy sock flower rope" },
  rocker:    { answer: "carrot",      maybe: "banana rope wheel flower bucket bone bottle" },
  jigsaw:    { answer: "piece",       maybe: "scissors key ball teddy" },
  pumpkin:   { answer: "candle",      maybe: "flashlight sun battery nose key bucket teddy" },
  ghost:     { answer: "flashlight",  maybe: "sun candle teddy battery pillow sock remote tissue" },
  mummy:     { answer: "tissue",      maybe: "sock bandage pillow rope scissors broom bone" },
  witch:     { answer: "broom",       maybe: "rocket balloon saucer wheel bandage umbrella boat" },
  astronaut: { answer: "rope",        maybe: "rocket saucer lifering balloon ladder bridge umbrella remote battery scissors digger" },
  fallenstar: { answer: "balloon",    maybe: "rocket ladder saucer bandage rope sun battery umbrella bridge flashlight candle remote" },
  planet:    { answer: "lifering",    maybe: "ball wheel rope saucer sun balloon rocket bandage bridge umbrella" },
  /* rescues */
  tree:     { answer: "ladder",     maybe: "rope balloon rocket umbrella saucer bridge digger scissors pillow broom" },
  mud:      { answer: "rope",       maybe: "ladder lifering bridge digger soap bucket boat broom balloon umbrella rocket plunger" },
  ice:      { answer: "sun",        maybe: "flashlight digger rocket bucket umbrella broom candle", place: "snowwoods" },
  cage:     { answer: "key",        maybe: "scissors digger ladder rocket remote saucer" },
  balloons: { answer: "scissors",   maybe: "pillow ladder rope digger umbrella rocket" },
  ocean:    { answer: "lifering",   maybe: "boat rope bridge duck balloon ladder saucer rocket bucket umbrella ball", place: "island" },
  ufo:      { answer: "remote",     maybe: "ladder rope rocket saucer balloon battery scissors umbrella key" },
  couch:    { answer: "pizzabox",   maybe: "banana carrot bone teddy pillow bottle broom rope scissors trumpet clock balloon flashlight flower soap plunger" },
  web:      { answer: "scissors",   maybe: "broom ladder rope digger umbrella rocket balloon comb bucket pillow" },
};

const THEMES = [
  /* The Camping Trip: tents, pine trees, and hungry raccoons (camping.js) */
  { name: "camping", places: ["camp", "campnight", "camp"], outfits: {},
    puzzles: [
      { snack: "strawberry",   path: [["campfire", "clock", "key"]] },
      { snack: "apple",        path: [["raccoon", "ladder", "clock"], ["bee", "sock", "key"]] },
      { snack: "hotdog",       path: [["leaves", "bottle", "balloon"], ["river", "trumpet", "battery"]] },
      { snack: "watermelon",   path: [["rain", "soap", "wheel"], ["cave", "rope", "banana"], ["vines", "pillow", "duck", "teddy"]] },
      { snack: "cookie",       path: [["bear", "scissors", "soap", "pillow"], ["tree", "bucket", "sock"]] },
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

  /* The Island: pirates, palm trees, and a volcano with the hiccups (island.js) */
  { name: "island", places: ["island", "jungle"], outfits: {},
    puzzles: [
      { snack: "popsicle",     path: [["crab", "battery", "ladder"]] },
      { snack: "orange",       path: [["monkey", "rocket", "umbrella"], ["vines", "boat", "clock"]] },
      { snack: "grapes",       path: [["mamaduck", "battery", "ladder"], ["river", "scissors", "bone"]] },
      { snack: "taco",         path: [["pirate", "duck", "flower"], ["volcano", "teddy", "key"], ["rain", "chest", "bone", "banana"]] },
      { snack: "icecream",     path: [["whale", "ladder", "flower", "key"], ["ocean", "banana", "clock"]] },
    ] },

  /* The Farm: animals with big dreams (camping.js) */
  { name: "farm", places: ["farm", "farm", "farmdusk"], outfits: {},
    puzzles: [
      { snack: "corn",         path: [["hen", "remote", "wheel"]] },
      { snack: "carrot",       path: [["pig", "nose", "nest"], ["gate", "bucket", "pillow"]] },
      { snack: "strawberry",   path: [["sheep", "key", "boat"], ["bunny", "umbrella", "battery"]] },
      { snack: "apple",        path: [["dog", "balloon", "lifering"], ["scarecrow", "sock", "boat"], ["cow", "clock", "key", "sock"]] },
      { snack: "cheese",       path: [["mamaduck", "scissors", "bucket", "carrot"], ["mud", "sock", "clock"]] },
    ] },

  /* The Circus: clowns, popcorn, and a seal with no ball (circus.js) */
  { name: "circus", places: ["bigtop", "fair", "bigtop"], outfits: {},
    puzzles: [
      { snack: "lollipop",     path: [["clown", "ladder", "broom"]] },
      { snack: "pretzel",      path: [["lion", "digger", "bridge"], ["monkey", "sun", "saucer"]] },
      { snack: "hotdog",       path: [["elephant", "battery", "rocket"], ["popcorn", "clock", "key"]] },
      { snack: "donut",        path: [["car", "banana", "umbrella"], ["seal", "scissors", "sock"], ["hoop", "teddy", "clock", "banana"]] },
      { snack: "cupcake",      path: [["dog", "wheel", "key", "trumpet"], ["cage", "tissue", "broom"]] },
    ] },

  /* The Snow Day: igloos, cold noses, and somebody's lost hat (snowday.js) */
  { name: "snow", places: ["snowwoods", "snowwoods", "snownight"], outfits: {},
    puzzles: [
      { snack: "popsicle",     path: [["snowman", "bone", "nest"]] },
      { snack: "cookie",       path: [["penguin", "broom", "boat"], ["snowdrift", "duck", "clock"]] },
      { snack: "pancakes",     path: [["walrus", "ladder", "boat"], ["moose", "bucket", "duck"]] },
      { snack: "donut",        path: [["bear", "rope", "sock"], ["yeti", "key", "wheel"], ["mountain", "bucket", "teddy", "clock"]] },
      { snack: "icecream",     path: [["elephant", "lifering", "pizzabox", "boat"], ["ice", "pillow", "flower"]] },
    ] },

  /* The Toy Bedroom: blocks, wind-up toys, and a teddy with a rip (toybox.js) */
  { name: "toys", places: ["bedroom", "playroom"], outfits: {},
    puzzles: [
      { snack: "grapes",       path: [["wall", "trumpet", "duck"]] },
      { snack: "cupcake",      path: [["robot", "duck", "bone"], ["windup", "banana", "sock"]] },
      { snack: "pancakes",     path: [["rocker", "key", "broom"], ["bigteddy", "boat", "key"]] },
      { snack: "pizza",        path: [["car", "nose", "flower"], ["jigsaw", "sock", "banana"], ["baby", "ladder", "bridge", "saucer"]] },
      { snack: "cake",         path: [["bunny", "clock", "chest", "umbrella"], ["balloons", "plunger", "clock"]] },
    ] },

  /* The Spooky Night: friendly things that go bump (spooky.js) */
  { name: "spooky", places: ["haunted", "pumpkins"], outfits: {},
    puzzles: [
      { snack: "pretzel",      path: [["pumpkin", "sock", "duck"]] },
      { snack: "lollipop",     path: [["ghost", "boat", "carrot"], ["gate", "duck", "nose"]] },
      { snack: "cupcake",      path: [["mummy", "key", "boat"], ["campfire", "banana", "plunger"]] },
      { snack: "corn",         path: [["witch", "banana", "clock"], ["monster", "trumpet", "carrot"], ["rain", "battery", "pillow", "duck"]] },
      { snack: "donut",        path: [["skeleton", "flower", "bucket", "clock"], ["web", "duck", "banana"]] },
    ] },

  /* Outer Space: aliens, astronauts, and a planet with no ring (space.js) */
  { name: "space", places: ["moon", "mars"], outfits: {},
    puzzles: [
      { snack: "cheese",       path: [["alien", "carrot", "bucket"]] },
      { snack: "icecream",     path: [["fallenstar", "key", "sock"], ["robot", "duck", "bone"]] },
      { snack: "cookie",       path: [["rock", "pizzabox", "sock"], ["planet", "carrot", "banana"]] },
      { snack: "taco",         path: [["astronaut", "banana", "duck"], ["gap", "flower", "plunger"], ["mountain", "bone", "sock", "teddy"]] },
      { snack: "cake",         path: [["toilet", "trumpet", "scissors", "bone"], ["ufo", "nest", "banana"]] },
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
