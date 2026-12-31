/* ============================================================
   THE LEVELS. This is the file to edit to change the puzzles.

   Most levels have the same five puzzles, laid out in LEVEL_PLAN.
   What is in them comes from THEMES: one theme for each level.
   ANSWERS says which object fixes each obstacle.

   A theme:
     name      only for us, it never shows
     places    the backgrounds, taking turns through the level (they are in theme.js):
               camp  campnight  farm  farmdusk  island  jungle  cove  bigtop  fair  parknight  snowwoods
               bonecave  seabattle  harbortown  chickenmarket  oldjail  (the pirates)
               ferrydock  golfgarden  hillroad  submarine  moviepalace  ballroom  seafront  (the bay)
               mansionfront  portraithall  crystalparlor  ghostball  moonyard  (the mansion)
               ranchoaks  ranchfield  ranchswings  ranchlounge  ranchkitchen  ranchden  ranchporch  (the ranch)
               templegate  ravine  oldmine  sunkenruins  rootgate  torchhall  machinehall  sealedhall  goldgate  treasury  (the temple)
               snownight  bedroom  playroom  moon  mars  oddroom  oddhall  blockland  castle
               and the plain ones: meadow  canyon  garden  dusk  night  snow  beach
     music     this level's own song (music.js). Empty means no music yet
     outfits   the outfit each character wins here, by its name in wardrobe.js: { shaggy: "safari", curly: "tulips" }
               Anyone who isn't listed wins the next outfit in their own list
     everyone  true dresses the whole cast in those outfits while they are in this level. It is only for show: nobody's own clothes change
     puzzles   as many as its plan has, in order. Each one has:
       snack   what they eat at the end:
               cookie  strawberry  cupcake  watermelon  donut  popsicle  apple
               pizza  icecream  grapes  pancakes  cheese  lollipop  hotdog
               corn  taco  cake  orange  carrot  pretzel  goldcoins  starcookie
               popcorn  churro  pineapple
       path    what is in the way, in order. Each has its name first, and then the silly
               objects that don't work: ["campfire", "sock", "banana"]
       places  only if this puzzle needs its own backgrounds, one for each thing in the way
       chest   true hides the treat in a treasure chest
       stuck   who needs rescuing. If that is who is playing, somebody else takes a turn
     plan      only if this level is laid out differently from the others
     crew      only if this level is just for a few of them. Everybody on the list is in every round, and only they can play it (ranchplay.js)
     wide      only if it is seen from farther away. The others show 360 across on a phone
     voices    only if there should be less talking: how many voices there can be in one round (voices.js)
     cover     a painted place (ruins.js) for this level's card
     party     where the present is opened (the meadow, if it isn't listed)
     doors     true if every puzzle but the last ends at a door that leads straight into the next one (pirateplay.js). The background needs an "exit"
     treats    true, along with doors, if there is a treat to eat in every round. Then the arrow button opens the door. Without it, the only treat is at the very end
     present   what the new clothes come in (a gift, if it isn't listed)

   The last thing in the last puzzle is always a rescue: tree  mud  ice  cage  balloons  ocean  ufo  couch  vine  quicksand  goldcage  jaildog  skatebench  gateweb

   The game decides where each button goes, so the order of the objects doesn't matter.
   Too many objects? The extra ones are left out. Too few? It adds safe ones by itself.
   ============================================================ */

/* The five puzzles in every level. Each { } is one thing in the way.
     objects  how many objects to choose from. One is right
     helper   a character is there too, as one more choice (helpers.js)
     rescue   a friend is stuck there. In a few of them somebody can be called over too: teamwork.js says which */
const LEVEL_PLAN = [
  [{ objects: 3 }],
  [{ objects: 3 }, { objects: 3, helper: true }],
  [{ objects: 3 }, { objects: 3 }],
  [{ objects: 3 }, { objects: 3, helper: true }, { objects: 4 }],
  [{ objects: 4 }, { objects: 3, rescue: true }],
];

/* A theme can bring its own plan. The Lost Temple has three rescues, so its helpers come when nobody is stuck */
const TEMPLE_PLAN = [
  [{ objects: 3, rescue: true }],
  [{ objects: 3 }, { objects: 3, helper: true }],
  [{ objects: 3 }, { objects: 3, rescue: true }],
  [{ objects: 3 }, { objects: 3, helper: true }, { objects: 4 }],
  [{ objects: 4 }, { objects: 3, rescue: true }],
];

/* In the pirate level there is one thing in the way in every round, and then a door to the next one */
const COVE_PLAN = [
  [{ objects: 3 }],
  [{ objects: 3, helper: true }],
  [{ objects: 3 }],
  [{ objects: 3, helper: true }],
  [{ objects: 3, rescue: true }],
];

/* The bay level has six rounds, with one thing in the way in each */
const BAY_PLAN = [
  [{ objects: 3 }],
  [{ objects: 3, helper: true }],
  [{ objects: 3 }],
  [{ objects: 3, helper: true }],
  [{ objects: 3 }],
  [{ objects: 3, rescue: true }],
];

/* What fixes each obstacle. Each one has its own ending made for its own answer, so keep those together.
     maybe  objects that sound like they could work too. They are never used as a wrong choice here, because that wouldn't be fair
     place  only if it always needs the same background
   ANY EMOJI works as an obstacle or an object, so you can invent puzzles without drawing.
   For example, a monkey who wants a coconut: "🐵": { answer: "🥥", maybe: "banana" }, */
const ANSWERS = {
  campfire: { answer: "bucket",     maybe: "umbrella soap bottle digger broom pillow sponge" },
  gap:      { answer: "bridge",     maybe: "ladder rope rocket boat balloon saucer umbrella digger lifering plank rock" },
  gate:     { answer: "key",        maybe: "bridge ladder rocket scissors digger rope balloon saucer remote goldkey moonkey" },
  cave:     { answer: "flashlight", maybe: "teddy sun rocket battery remote digger candle lantern crystalball" },
  bear:     { answer: "clock",      maybe: "trumpet banana carrot bottle bucket teddy digger rocket balloon candle toothbrush lantern" },
  snowman:  { answer: "sun",        maybe: "bucket digger rocket carrot umbrella flashlight broom candle lantern" },
  rain:     { answer: "umbrella",   maybe: "sun boat bucket lifering saucer rocket" },
  dog:      { answer: "bone",       maybe: "bucket saucer banana carrot teddy pizzabox bottle duck sock rope digger ball shell fish shoe egg feed" },
  river:    { answer: "boat",       maybe: "bridge rope lifering rocket balloon saucer ladder duck digger bucket plank fish rock" },
  wall:     { answer: "ladder",     maybe: "digger rocket balloon rope saucer bridge chest plank rock" },
  baby:     { answer: "bottle",     maybe: "teddy pillow duck banana carrot nose tissue balloon pizzabox sock flower ball spoon" },
  bee:      { answer: "flower",     maybe: "broom bucket umbrella nest sun carrot" },
  leaves:   { answer: "broom",      maybe: "digger bucket scissors rocket nest tissue comb" },
  pig:      { answer: "soap",       maybe: "bucket broom tissue duck bottle umbrella carrot banana pizzabox toothbrush comb sponge feed" },
  rock:     { answer: "digger",     maybe: "rocket rope ladder wheel bridge balloon saucer lever plank spoon" },
  robot:    { answer: "battery",    maybe: "flashlight sun key remote wheel rocket candle lever goldkey lantern moonkey" },
  vines:    { answer: "scissors",   maybe: "digger ladder rocket rope balloon saucer" },
  car:      { answer: "wheel",      maybe: "battery key rope digger rocket lifering ladder saucer remote ball cone moonkey" },
  elephant: { answer: "tissue",     maybe: "sun nose flower pillow sock banana bottle umbrella soap bucket sponge" },
  mountain: { answer: "rocket",     maybe: "ladder rope balloon digger saucer bridge sun" },
  monkey:   { answer: "banana",     maybe: "carrot bottle teddy pizzabox rope nose ball shell egg feed" },
  bunny:    { answer: "carrot",     maybe: "banana flower teddy bottle pizzabox tissue nest egg feed" },
  mamaduck: { answer: "duck",       maybe: "boat nest teddy tissue lifering bottle flower ball egg feed" },
  lion:     { answer: "pillow",     maybe: "teddy clock bone nest bottle banana trumpet comb fish egg" },
  penguin:  { answer: "sock",       maybe: "sun pillow umbrella teddy tissue nest shell fish shoe dancingshoes" },
  clown:    { answer: "nose",       maybe: "balloon tissue flower teddy trumpet soap umbrella ball cone sponge" },
  alien:    { answer: "saucer",     maybe: "rocket remote key balloon boat wheel flashlight lantern moonkey" },
  pirate:   { answer: "chest",      maybe: "boat key digger flashlight lifering bottle shell goldkey goldtriangle fish spoon rock lantern moonkey" },
  monster:  { answer: "teddy",      maybe: "nest pillow bottle flashlight sock soap tissue flower bone clock pizzabox balloon bandage ball candle egg lantern sponge" },
  toilet:   { answer: "plunger",    maybe: "broom bucket rope duck soap tissue boat umbrella nest lifering toothbrush cone sponge" },
  hen:      { answer: "nest",       maybe: "pillow bucket teddy sock carrot pizzabox tissue chest egg feed" },
  sink:     { answer: "pizzabox",   maybe: "plunger umbrella broom bucket soap duck tissue boat nest banana carrot flashlight cone lantern sponge" },
  foot:     { answer: "sock",       maybe: "soap bucket pillow scissors bottle umbrella boat bandage shoe sponge dancingshoes" },
  door:     { answer: "key",        maybe: "bridge ladder rocket scissors digger rope balloon saucer remote goldkey moonkey" },
  plant:    { answer: "bucket",     maybe: "bottle umbrella sun scissors digger bone pizzabox banana carrot teddy" },
  skeleton: { answer: "bone",       maybe: "sock pillow broom teddy nose bandage" },
  tv:       { answer: "remote",     maybe: "battery key pillow flashlight bucket clock scissors rocket saucer lantern moonkey" },
  raccoon:   { answer: "pizzabox",    maybe: "banana carrot bone nest duck teddy bucket sock soap bottle flower shell nose fish egg spoon shoe sponge feed" },
  crab:      { answer: "shell",       maybe: "bucket nest umbrella pillow chest sock pizzabox lifering boat flower duck cone egg" },
  whale:     { answer: "bucket",      maybe: "umbrella bottle boat sun lifering rocket duck soap balloon rope digger fish sponge" },
  volcano:   { answer: "plunger",     maybe: "bucket umbrella digger nose pillow ball flower soap boat rope rocket nest cone rock sponge" },
  sheep:     { answer: "scissors",    maybe: "comb broom sock soap flower umbrella sponge" },
  scarecrow: { answer: "trumpet",     maybe: "broom clock umbrella pillow bone rocket balloon nest teddy scissors flower" },
  cow:       { answer: "rocket",      maybe: "balloon ladder saucer flower bottle rope bucket umbrella feed" },
  seal:      { answer: "ball",        maybe: "balloon duck bone nose clock teddy bucket umbrella plunger fish rock crystalball" },
  popcorn:   { answer: "broom",       maybe: "digger bucket umbrella tissue pizzabox pillow scissors rocket nest bottle spoon" },
  hoop:      { answer: "bucket",      maybe: "umbrella soap bottle digger broom pillow sun candle boat lantern sponge" },
  walrus:    { answer: "toothbrush",  maybe: "soap bucket broom comb tissue bottle scissors carrot fish egg sponge" },
  moose:     { answer: "battery",     maybe: "remote key flashlight sun candle scissors carrot flower lantern moonkey" },
  yeti:      { answer: "comb",        maybe: "scissors broom soap toothbrush sock teddy umbrella flashlight lantern sponge" },
  snowdrift: { answer: "digger",      maybe: "broom bucket sun rocket flashlight umbrella candle sock carrot spoon lantern" },
  windup:    { answer: "key",         maybe: "battery wheel remote clock scissors trumpet goldkey moonkey" },
  bigteddy:  { answer: "bandage",     maybe: "scissors tissue pillow teddy sock flower rope" },
  rocker:    { answer: "carrot",      maybe: "banana rope wheel flower bucket bone bottle feed" },
  jigsaw:    { answer: "piece",       maybe: "scissors key ball teddy goldtriangle rock moonkey portrait" },
  ghost:     { answer: "flashlight",  maybe: "sun candle teddy battery pillow sock remote tissue lantern" },
  astronaut: { answer: "rope",        maybe: "rocket saucer lifering balloon ladder bridge umbrella remote battery scissors digger" },
  fallenstar: { answer: "balloon",    maybe: "rocket ladder saucer bandage rope sun battery umbrella bridge flashlight candle remote lantern crystalball" },
  planet:    { answer: "lifering",    maybe: "ball wheel rope saucer sun balloon rocket bandage bridge umbrella crystalball" },
  darkcave:  { answer: "lantern",     maybe: "flashlight candle sun battery rocket key goldkey digger teddy remote lever fish moonkey crystalball" },
  shipgap:   { answer: "plank",       maybe: "bridge ladder rope rocket boat balloon saucer umbrella digger lifering rock duck fish" },
  muddypigs: { answer: "sponge",      maybe: "soap bucket broom tissue duck bottle umbrella carrot banana pizzabox toothbrush comb feed corn sock" },
  chickenrun: { answer: "feed",       maybe: "nest egg carrot banana pizzabox teddy bucket flower rope broom spoon bottle trumpet pillow" },
  ferrygate: { answer: "ticket",      maybe: "boat lifering rocket balloon saucer key goldkey cartkey rope bridge plank fish ladder moonkey" },
  minigolf:  { answer: "putter",      maybe: "broom umbrella plunger ball digger lever spoon trumpet ladder rock bone toothbrush plank" },
  golfcart:  { answer: "cartkey",     maybe: "key goldkey battery wheel remote rope rocket scissors goldtriangle piece moonkey" },
  fishwindow: { answer: "fishfood",   maybe: "feed bottle shell fish egg pizzabox banana carrot bone duck spoon flashlight lantern bucket" },
  moviereel: { answer: "filmreel",    maybe: "remote battery flashlight wheel candle lantern key ball lifering piece moonkey" },
  skatebench: { answer: "skates",     maybe: "sock shoe wheel rocket ball boat saucer teddy dancingshoes" },
  frontdoors:    { answer: "moonkey",      maybe: "key goldkey cartkey goldtriangle ladder rocket scissors digger rope remote battery lever" },
  emptyframe:    { answer: "portrait",     maybe: "piece goldtriangle clock filmreel" },
  crystaltable:  { answer: "crystalball",  maybe: "candle lantern flashlight sun lifering clock" },
  shoelessghost: { answer: "dancingshoes", maybe: "shoe sock skates boot wheel" },
  /* rescues */
  tree:     { answer: "ladder",     maybe: "rope balloon rocket umbrella saucer bridge digger scissors pillow broom" },
  mud:      { answer: "rope",       maybe: "ladder lifering bridge digger soap bucket boat broom balloon umbrella rocket plunger plank sponge" },
  ice:      { answer: "sun",        maybe: "flashlight digger rocket bucket umbrella broom candle lantern", place: "snowwoods" },
  cage:     { answer: "key",        maybe: "scissors digger ladder rocket remote saucer goldkey moonkey" },
  balloons: { answer: "scissors",   maybe: "pillow ladder rope digger umbrella rocket" },
  ocean:    { answer: "lifering",   maybe: "boat rope bridge duck balloon ladder saucer rocket bucket umbrella ball", place: "island" },
  ufo:      { answer: "remote",     maybe: "ladder rope rocket saucer balloon battery scissors umbrella key moonkey" },
  couch:    { answer: "pizzabox",   maybe: "banana carrot bone teddy pillow bottle broom rope scissors trumpet clock balloon flashlight flower soap plunger egg spoon shoe fish lantern sponge" },
  gateweb:  { answer: "broom",      maybe: "scissors ladder rope digger umbrella rocket balloon comb bucket pillow sponge feed" },
  vine:       { answer: "ladder",       maybe: "scissors rocket balloon rope digger saucer pillow bridge plank goldkey nest lifering moonkey" },
  oldbridge:  { answer: "plank",        maybe: "bridge ladder rope rocket boat balloon saucer umbrella digger lifering rock" },
  minecart:   { answer: "wheel",        maybe: "battery rope digger rocket lifering ladder saucer remote ball goldkey lever plank bandage moonkey" },
  crocodile:  { answer: "fish",         maybe: "banana carrot bone pizzabox teddy pillow toothbrush duck sock bucket broom rope plank ladder boat chest egg shoe feed" },
  quicksand:  { answer: "rope",         maybe: "ladder bridge plank lifering balloon digger bucket umbrella boat broom rocket saucer" },
  darktunnel: { answer: "flashlight",   maybe: "candle sun battery teddy remote rocket goldkey digger fish lantern moonkey crystalball" },
  boulder:    { answer: "lever",        maybe: "digger rocket rope ladder bridge plank wheel balloon saucer remote key goldkey broom rock moonkey" },
  secretdoor: { answer: "goldtriangle", maybe: "key goldkey piece lever digger rocket scissors remote saucer ladder rock moonkey" },
  guardian:   { answer: "clock",        maybe: "trumpet banana carrot bucket teddy digger rocket balloon candle flashlight fish bone toothbrush tissue lantern" },
  jaildog:    { answer: "bone",         maybe: "bucket saucer banana carrot teddy pizzabox bottle duck sock rope digger ball shell fish shoe egg key goldkey lever scissors rocket feed ladder moonkey" },
  hammock:     { answer: "pillow",        maybe: "teddy sock bandage tissue sponge nest ball flower balloon" },
  trampoline:  { answer: "littlesteps",   maybe: "ladder plank bridge rock pillow chest wheel bucket boat pizzabox digger rope balloon rocket umbrella suitcase saucer" },
  swingset:    { answer: "biggentlepush", maybe: "rope digger rocket balloon broom plunger lever wheel saucer" },
  dullmovie:   { answer: "remote",        maybe: "battery key flashlight filmreel lantern saucer moonkey crystalball lever" },
  scratchcard: { answer: "token",         maybe: "goldtriangle key goldkey moonkey cartkey spoon comb shell broom scissors piece rock sponge digger lever" },
  almostdone:  { answer: "piece",         maybe: "scissors key goldkey goldtriangle rock moonkey portrait token remote" },
  goldcage:   { answer: "goldkey",      maybe: "key goldtriangle lever scissors digger rocket rope remote saucer moonkey" },
};

/* Six slow rounds. Everybody is already there, so nobody has to be called over, and nobody needs rescuing */
const RANCH_PLAN = Array(6).fill([{ objects: 3 }]);

const THEMES = [
  /* 1. The Bay: one sunny day out, in six rounds, each with a treat, and then a door or a ride to the next one. A ferry, a little golf course, a golf cart,
        a submarine, an old movie palace, and roller skating in the ballroom. Its backgrounds are in bay.js, and bayplay.js has the rest */
  { name: "bay", plan: BAY_PLAN, places: ["ferrydock"], music: "bay", everyone: true, doors: true, treats: true,
    outfits: { shaggy: "tropical", sunglasses: "sunset", mustache: "flowers", chihuahua: "shorescarf", curly: "shorestripes", beard: "harborjacket", golfer: "shoreargyle", wavy: "denimcrew",
               stubble: "shorezip", redhead: "shoredots", jolly: "shorelinen", catglasses: "shoresquares", specs: "shorevest", goatee: "shorewaves", aussie: "shorecollar" },
    cover: "bayview", party: "seafront", present: "suitcase",
    puzzles: [
      { snack: "orange",       path: [["ferrygate", "banana", "sock"]],       places: ["ferrydock"] },
      { snack: "popsicle",     path: [["minigolf", "pillow", "fish"]],        places: ["golfgarden"] },
      { snack: "grapes",       path: [["golfcart", "trumpet", "pizzabox"]],   places: ["hillroad"] },
      { snack: "watermelon",   path: [["fishwindow", "clock", "lifering"]],    places: ["submarine"] },
      { snack: "popcorn",      path: [["moviereel", "bucket", "soap"]], places: ["moviepalace"] },
      { snack: "icecream",     path: [["skatebench", "umbrella", "remote"]], places: ["ballroom"], stuck: "chihuahua" },
    ] },

  /* 2. The Jungle Cruise: a river, a rope bridge, and big sleepy animals */
  { name: "junglecruise", places: ["jungle"], music: "", outfits: { shaggy: "safari" },
    puzzles: [
      { snack: "strawberry",   path: [["monkey", "rocket", "umbrella"]] },
      { snack: "grapes",       path: [["vines", "boat", "clock"], ["elephant", "battery", "rock"]] },
      { snack: "orange",       path: [["river", "trumpet", "battery"], ["rock", "pizzabox", "sock"]] },
      { snack: "apple",        path: [["bee", "sock", "key"], ["bear", "shoe", "soap"], ["gap", "flower", "plunger", "teddy"]] },
      { snack: "watermelon",   path: [["lion", "digger", "bridge", "wheel"], ["mud", "shoe", "fish"]] },
    ] },

  /* 3. The Old Mansion: a mysterious house where everybody is friendly, in five rounds, each with a treat, and then through a door to the next room.
        Its backgrounds are in mansion.js, and mansionplay.js has the rest. In round 1, the right key has the same shape on it as the lock */
  { name: "spooky", plan: COVE_PLAN, places: ["mansionfront"], music: "", everyone: true, doors: true, treats: true,
    outfits: { shaggy: "skeleton", chihuahua: "batpup", sunglasses: "tealgown", mustache: "undertaker", curly: "mosscape", beard: "tweedcoat", golfer: "groundskeeper", wavy: "bellhop",
               stubble: "sheetghost", redhead: "winegown", jolly: "butler", catglasses: "mothmaid", specs: "clockkeeper", goatee: "pinstripes", aussie: "sheetpup" },
    cover: "mansionfront", party: "ghostball",
    puzzles: [
      { snack: "pretzel",      path: [["frontdoors", "starkey", "heartkey"]],         places: ["mansionfront"] },
      { snack: "lollipop",     path: [["emptyframe", "banana", "plunger"]],           places: ["portraithall"] },
      { snack: "cupcake",      path: [["crystaltable", "teddy", "portrait"]],          places: ["crystalparlor"] },
      { snack: "corn",         path: [["shoelessghost", "crystalball", "boat"]],      places: ["ghostball"] },
      { snack: "donut",        path: [["gateweb", "dancingshoes", "portrait"]],        places: ["moonyard"] },
    ] },

  /* 4. The Pirates: one night by the sea. Five rounds, and a door from each one to the next: a dark cave, two ships at play, the old town, a chicken auction, and the jail.
        Its backgrounds are in harbor.js, and pirateplay.js has the rest */
  { name: "pirates", plan: COVE_PLAN, places: ["bonecave"], music: "pirates", everyone: true, doors: true,
    outfits: { shaggy: "pirate", chihuahua: "compasspup", sunglasses: "bodice", mustache: "captain", curly: "greencoat", beard: "wayfinder", golfer: "shipwright", wavy: "deckhand",
               stubble: "sashed", redhead: "finecoat", jolly: "admiral", catglasses: "patchwork", specs: "mapkeeper", goatee: "helmsman", aussie: "sailorpup" },
    cover: "seabattle", party: "harbortown", present: "treasure",
    puzzles: [
      { snack: "cookie",       path: [["darkcave", "pillow", "banana"]],     places: ["bonecave"] },
      { snack: "orange",       path: [["shipgap", "teddy", "clock"]],        places: ["seabattle"] },
      { snack: "watermelon",   path: [["muddypigs", "trumpet", "key"]],      places: ["harbortown"] },
      { snack: "corn",         path: [["chickenrun", "umbrella", "wheel"]],  places: ["chickenmarket"] },
      { snack: "goldcoins",    path: [["jaildog", "flower", "umbrella"]],    places: ["oldjail"], chest: true },
    ] },

  /* 5. Outer Space: aliens, astronauts, and a planet with no ring */
  { name: "space", places: ["moon", "mars"], music: "", outfits: { shaggy: "alien" },
    puzzles: [
      { snack: "cheese",       path: [["alien", "carrot", "bucket"]] },
      { snack: "icecream",     path: [["fallenstar", "key", "sock"], ["robot", "egg", "bone"]] },
      { snack: "cookie",       path: [["rock", "pizzabox", "sock"], ["planet", "carrot", "shoe"]] },
      { snack: "taco",         path: [["astronaut", "banana", "duck"], ["gap", "flower", "plunger"], ["mountain", "bone", "sock", "teddy"]] },
      { snack: "cake",         path: [["toilet", "trumpet", "scissors", "bone"], ["ufo", "nest", "banana"]] },
    ] },

  /* 6. The Toy Adventure: blocks, wind-up toys, and a teddy with a rip. It ends in the backyard */
  { name: "toys", places: ["bedroom", "playroom"], music: "", outfits: { shaggy: "space" },
    puzzles: [
      { snack: "grapes",       path: [["wall", "trumpet", "duck"]] },
      { snack: "cupcake",      path: [["robot", "duck", "bone"], ["windup", "banana", "sock"]] },
      { snack: "pancakes",     path: [["rocker", "key", "broom"], ["bigteddy", "boat", "rock"]] },
      { snack: "pizza",        path: [["car", "nose", "flower"], ["jigsaw", "flashlight", "banana"], ["baby", "ladder", "bridge", "saucer"]] },
      { snack: "strawberry",   path: [["bunny", "clock", "chest", "umbrella"], ["tree", "bucket", "sock"]], places: ["garden", "garden"] },
    ] },

  /* 7. The Strange House: stripes, slime, and crooked doors */
  { name: "oddhouse", places: ["oddroom", "oddhall"], music: "oddhouse", outfits: { shaggy: "spooky" },
    puzzles: [
      { snack: "donut",        path: [["foot", "duck", "wheel"]] },
      { snack: "grapes",       path: [["door", "banana", "tissue"], ["sink", "clock", "shoe"]] },
      { snack: "cheese",       path: [["skeleton", "flower", "bucket"], ["toilet", "teddy", "trumpet"]] },
      { snack: "lollipop",     path: [["clown", "ladder", "battery"], ["plant", "flashlight", "wheel"], ["tv", "duck", "boat", "nest"]] },
      { snack: "cake",         path: [["monster", "plunger", "key", "carrot"], ["couch", "wheel", "cone"]] },
    ] },

  /* 8. The Jump-and-Run Kingdom: over the hills, through the mushroom forest, under the ground, up in the sky, and into the castle. Its backgrounds are in kingdom.js, and kingdomplay.js has the rest */
  { name: "jumpgame", places: ["kingdomhills"], music: "jumpgame", everyone: true,
    outfits: { shaggy: "overalls", chihuahua: "pupdino", sunglasses: "pinkgown", mustache: "greenoveralls", curly: "petalgown", beard: "bluevest", golfer: "gorilla", wavy: "turtle",
               stubble: "raccoon", redhead: "stargown", jolly: "redvest", catglasses: "swampdress", specs: "shellinventor", goatee: "karter", aussie: "mushroomdress" },
    cover: "kingdomhills", party: "throneroom", present: "starblock",
    puzzles: [
      { snack: "carrot",       path: [["fallenstar", "key", "sock"]] },
      { snack: "corn",         path: [["gap", "flower", "plunger"], ["wall", "trumpet", "duck"]], places: ["mushroompaths", "mushroomvillage"] },
      { snack: "hotdog",       path: [["cave", "rope", "banana"], ["hoop", "teddy", "rock"]], places: ["crystalcave", "underworks"] },
      { snack: "donut",        path: [["snowdrift", "duck", "clock"], ["yeti", "egg", "wheel"], ["mountain", "bucket", "teddy", "clock"]], places: ["cloudroad", "rainbowroad", "skypeak"] },
      { snack: "starcookie",   path: [["snowman", "bone", "nest", "key"], ["ice", "pillow", "flower"]], places: ["castlegate", "throneroom"] },
    ] },

  /* 9. The Theme Park: one whole day there. The main street in the morning, the storybook village, the riverside, the plaza of tomorrow, and fireworks over the castle at night.
        Its backgrounds are in park.js, and parkplay.js has the rest */
  { name: "themepark", places: ["mainstreet"], music: "themepark", everyone: true,
    outfits: { shaggy: "sorcerer", curly: "storybook", sunglasses: "dotdress", mustache: "castletee", catglasses: "furcoat", beard: "barberblue", golfer: "engineer", wavy: "racesuit",
               stubble: "barberred", redhead: "ballgown", specs: "futuresuit", goatee: "atomjacket", jolly: "postcards", aussie: "dotpup", chihuahua: "parkpup" },
    cover: "castlegarden", party: "castlenight", present: "castlebox",
    puzzles: [
      { snack: "popcorn",      path: [["popcorn", "flashlight", "key"]] },
      { snack: "churro",       path: [["sheep", "key", "boat"], ["rocker", "key", "broom"]], places: ["storyvillage", "storycourt"] },
      { snack: "pineapple",    path: [["ghost", "boat", "carrot"], ["river", "trumpet", "sock"]], places: ["gaslane", "riverwalk"] },
      { snack: "pretzel",      path: [["car", "banana", "umbrella"], ["robot", "duck", "bone"], ["cow", "clock", "spoon", "sock"]], places: ["skyway", "orbitplaza", "rocketport"] },
      { snack: "icecream",     path: [["moose", "bucket", "duck", "boat"], ["balloons", "plunger", "shoe"]], places: ["castlegarden", "castlecourt"] },
    ] },

  /* 10. The Lost Temple: through the jungle, under the ground, and all the way down to the treasure. It has its own plan (above), its own backgrounds (ruins.js), and its own obstacles (temple.js) */
  { name: "losttemple", plan: TEMPLE_PLAN, places: ["templegate"], music: "losttemple", everyone: true,
    outfits: { shaggy: "adventurer", curly: "botanist", sunglasses: "silverscreen", mustache: "flyer", catglasses: "grandtour", beard: "trailguide", golfer: "photographer", wavy: "rivercaptain",
               stubble: "wayfarer", redhead: "adventuress", specs: "professor", goatee: "showman", jolly: "quartermaster", aussie: "trackerpup", chihuahua: "skypup" },
    cover: "templegate", party: "treasury", present: "treasure",
    puzzles: [
      { snack: "orange",       path: [["vine", "sock", "trumpet"]] },
      { snack: "grapes",       path: [["oldbridge", "spoon", "clock"], ["minecart", "pillow", "bottle"]], places: ["ravine", "oldmine"] },
      { snack: "corn",         path: [["crocodile", "wheel", "candle"], ["quicksand", "bottle", "egg"]], places: ["sunkenruins", "rootgate"] },
      { snack: "cookie",       path: [["darktunnel", "duck", "comb"], ["boulder", "flower", "sock"], ["secretdoor", "banana", "teddy", "umbrella"]], places: ["torchhall", "machinehall", "sealedhall"] },
      { snack: "goldcoins",    path: [["guardian", "soap", "wheel", "sock"], ["goldcage", "banana", "pillow"]], places: ["goldgate", "treasury"], chest: true },
    ] },

  /* 11. The Ranch: a few slow days in the country, for four of them, all there together. A hammock, a trampoline, the swings, a movie, hidden pictures, and a jigsaw puzzle.
        Its backgrounds are in ranch.js, and ranchplay.js has the rest. They wear their own clothes until the present is open. Add "everyone: true" and they wear the new ones all the way through */
  { name: "ranch", plan: RANCH_PLAN, places: ["ranchoaks"], music: "", doors: true, treats: true, wide: 430, voices: 2,
    crew: ["sunglasses", "golfer", "stubble", "shaggy"],
    outfits: { sunglasses: "ranchdenim", golfer: "ranchcoat", stubble: "ranchplaid", shaggy: "ranchoveralls" },
    cover: "ranchview", party: "ranchporch",
    puzzles: [
      { snack: "smore",        path: [["hammock", "trumpet", "fish"]],       places: ["ranchoaks"] },
      { snack: "icecream",     path: [["trampoline", "spoon", "sock"]],      places: ["ranchfield"] },
      { snack: "peachyogurt",  path: [["swingset", "duck", "clock"]],        places: ["ranchswings"] },
      { snack: "banana",       path: [["dullmovie", "shoe", "umbrella"]],    places: ["ranchlounge"] },
      { snack: "marshmallow",  path: [["scratchcard", "pillow", "duck"]],    places: ["ranchkitchen"] },
      { snack: "maccheese",    path: [["almostdone", "sock", "trumpet"]],    places: ["ranchden"] },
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

const LEVELS = THEMES.flatMap(theme => (theme.plan || LEVEL_PLAN).map((plan, p) => {
  const { snack, path, places, chest, stuck } = theme.puzzles[p];
  const [first, ...then] = plan.map(({ objects, helper = false }, i) => {
    const [obstacle, ...chosen] = path[i], { answer, place } = ANSWERS[obstacle];
    return { obstacle, answer, wrong: wrongObjects(obstacle, chosen, objects - 1), canCall: helper, place: places?.[i] || place || theme.places[(p + i) % theme.places.length] };
  });
  return { ...first, snack, then, ...(chest && { chest }), ...(stuck && { stuck }) };
}));
