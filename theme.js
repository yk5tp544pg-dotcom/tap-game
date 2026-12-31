/* ============================================================
   THE COLORS. The whole look of the game starts here.

   Seaside Club: old beach postcards, painted toy boxes, and
   picture books. To change a color everywhere, change it here.

     BRAND     the six main colors
     SKINS     the four skin colors, and who has which one
     (paints)  the colors that objects and scenery are painted with
     PLACES    the sky, hills, ground, and sun of each background

   This file loads first. The screens (style.css and dressup.css)
   use the same colors by name, like var(--linen).
   ============================================================ */

const BRAND = {
  grapefruit: "#E68165",
  shortbread: "#EACD87",
  pistachio:  "#AFC58E",
  ocean:      "#6FA3BE",
  linen:      "#FAF0DC",
  slate:      "#303D42",
};

/* ---------- Skin ----------
   Every character who isn't a dog has one of these four colors, and sharing is on purpose.
     skin      the color itself
     skinLine  a darker shade, for noses and wrinkles
     skinGlow  a lighter shade, for the inside of an ear */
const SKINS = {
  grapefruit: { skin: BRAND.grapefruit, skinLine: "#A3432C", skinGlow: "#EFA38C" },
  shortbread: { skin: BRAND.shortbread, skinLine: "#A67A32", skinGlow: "#F3E0AE" },
  pistachio:  { skin: BRAND.pistachio,  skinLine: "#66803F", skinGlow: "#C8D8AE" },
  ocean:      { skin: BRAND.ocean,      skinLine: "#376883", skinGlow: "#98BFD2" },
};

/* A new character only needs a line here. The dogs keep their own fur colors in chihuahua.js and aussie.js.
   To go back to a character's first color, swap skinOf(...) in their file for the color on the right. */
const SKIN_OF = {
  shaggy:     "pistachio",       // was #bddc9d
  sunglasses: "grapefruit",      // was #ff7d66
  mustache:   "ocean",           // was #80cdb6
  curly:      "shortbread",      // was #fccf58
  beard:      "pistachio",       // was #587a3f
  golfer:     "grapefruit",      // was #d05f45
  catglasses: "grapefruit",      // was #ea4a5c
  specs:      "pistachio",       // was #a9aadb
  wavy:       "shortbread",      // was #b3a840
  stubble:    "ocean",           // was #7a92b8
  redhead:    "pistachio",       // was #43bfb4
  goatee:     "shortbread",      // was #f7902c
  jolly:      "ocean",           // was #5ab4fb
};
const skinOf = who => SKINS[SKIN_OF[who]];

/* ---------- Sizes ----------
   How big everyone is next to a standard grown-up, who is 100 tall and 100 wide.
     tall  feet to the top of the head, with whatever is on it in their first look (hair, ears, a cap, or the wheelchair)
     wide  the body, without the hair. The dogs have no "wide": they grow evenly, so their shape never changes
     head  how much of the height is head, from the chin up
   blob.js turns these into a separate size for the head and the body, and faces are never stretched.
   How big a picture is on each screen is a different thing. That is in style.css. */
const SIZES = {
  curly:      { tall: 98,   wide: 93,  head: .57 },
  beard:      { tall: 104,  wide: 100, head: .62 },
  golfer:     { tall: 110,  wide: 103, head: .63 },     // the tallest
  catglasses: { tall: 94,   wide: 102, head: .62 },
  specs:      { tall: 99,   wide: 104, head: .61 },
  wavy:       { tall: 103,  wide: 98,  head: .62 },
  stubble:    { tall: 105,  wide: 108, head: .6 },
  redhead:    { tall: 96,   wide: 115, head: .66 },
  goatee:     { tall: 99.2, wide: 111, head: .6 },      // sitting down. Both numbers include the wheelchair, so change them together
  jolly:      { tall: 104,  wide: 108, head: .59 },
  sunglasses: { tall: 100,  wide: 95,  head: .6 },
  mustache:   { tall: 104,  wide: 104, head: .61 },
  shaggy:     { tall: 82,   wide: 86,  head: .68 },     // the kid: a bigger head and a shorter body
  chihuahua:  { tall: 82,   head: .59 },                // both dogs are exactly as tall as the kid, ears and all
  aussie:     { tall: 82,   head: .58 },
};
const STANDARD_TALL = 488, STANDARD_WIDE = 410;          // the standard grown-up, in drawing units

/* ---------- Paint box: objects, animals, food, and scenery ----------
   INK is the thick outline of every drawing. Buttons and symbols use SLATE. */
const INK = "#1a130a", SLATE = BRAND.slate, CREAM = BRAND.linen, WHITE = "#FFFBF2",
      CORAL = BRAND.grapefruit, BUTTER = "#F0C868", MINT = BRAND.pistachio, BLUE = BRAND.ocean,
      TEAL = "#6BA89C", WATER = "#86BDCB", NAVY = "#2F4A5C", RED = "#CF4F38", ORANGE = "#E3934A",
      OLIVE = "#84934F", BROWN = "#8A5233", TAN = "#CC9461", PLUM = "#8C78A6";

/* The same color, a little darker. Scenery has outlines like this instead of black, so it stays quietly in the back. */
const deeper = (color, amount = .16) => "#" + [1, 3, 5].map(i => Math.round(parseInt(color.slice(i, i + 2), 16) * (1 - amount)).toString(16).padStart(2, "0")).join("");

/* ---------- Backgrounds: pages from one picture book ----------
   sky, rays = the sky and its soft sunbeams.  far, near = the hills.  light = the sun or moon.
   shape = "mesas" or "sea" instead of round hills, or "room" for a crooked room indoors: far and near are the
           panels along the wall, ground and tile are the floor, and curtain is the two colors of its stripes.
           "tent" is inside the big top
   paint = a whole painted scene instead, from ruins.js, kingdom.js or park.js. It doesn't use the other colors
   behind = what stands behind the path: a name from places.js, how far along, and its size */
const PLACES = {
  meadow: { sky: "#DFEBE1", rays: "#E9F1E6", far: "#C2D3A3", near: "#A4BC82", ground: "#8A9F5E", light: BUTTER },                       // a fresh morning
  canyon: { sky: "#FAE4C8", rays: "#FCECD6", far: "#EDBE94", near: "#DF9C76", ground: "#CB7D55", light: BRAND.grapefruit, shape: "mesas" },   // hot red rock
  garden: { sky: "#FAE9DE", rays: "#FCF1E8", far: "#EDBBA6", near: "#AFC58E", ground: "#7FAA8B", light: BUTTER },                       // rosy, with green beds
  dusk:   { sky: "#F6D3B6", rays: "#F9DEC6", far: "#E0A592", near: "#B78B98", ground: "#8D7A90", light: BRAND.grapefruit },             // the sun going down
  night:  { sky: "#7188AB", rays: "#788FB1", far: "#5B7196", near: "#4F6588", ground: "#435878", light: BUTTER, moon: true },
  snow:   { sky: "#D5E4EA", rays: "#DFEBEF", far: "#B4CCD9", near: "#F8F6EF", ground: "#D0DFE3", light: BUTTER },
  beach:  { sky: "#FBE6D0", rays: "#FDEEDD", far: "#8DB9C9", near: "#6FA3BE", ground: BRAND.shortbread, light: BRAND.grapefruit, shape: "sea" },
  oddroom: { sky: "#D3E0A8", rays: "#DCE7B8", far: "#A893BF", near: "#9680B0", ground: "#6F6084", tile: "#85769A", light: BUTTER, shape: "room", curtain: ["#4A4256", "#EFE7DA"] },      // slimy green
  oddhall: { sky: "#CDBEDB", rays: "#D6C9E2", far: "#A9BF72", near: "#98AF62", ground: "#5F6B52", tile: "#77855F", light: BUTTER, shape: "room", curtain: ["#4A4256", "#EFE7DA"] },      // pale purple
  camp:     { sky: "#DFEBE1", rays: "#E9F1E6", far: "#B4C99E", near: "#98B27C", ground: "#7F9660", light: BUTTER, leaf: "#86A47C", behind: [["pine", 18, 1.15], ["tent", 118, .95], ["pine", 268, 1], ["pine", 332, 1.25]] },      // pine trees and a tent
  campnight: { sky: "#6F86A6", rays: "#778DAC", far: "#5A7488", near: "#4F6B74", ground: "#4A6459", light: BUTTER, moon: true, leaf: "#4C6B66", behind: [["pine", 30, 1.3], ["pine", 92, .9], ["tent", 262, .9], ["pine", 340, 1.1]] },
  farm:     { sky: "#DDEBEA", rays: "#E9F2EC", far: "#D9CF96", near: "#A9C084", ground: "#93A862", light: BUTTER, behind: [["silo", 22, 1], ["barn", 92, 1], ["fence", 225, 1], ["hay", 318, 1.05]] },
  farmdusk: { sky: "#F6D3B6", rays: "#F9DEC6", far: "#E3B48C", near: "#C9A56E", ground: "#A98C5C", light: BRAND.grapefruit, behind: [["hay", 34, 1.1], ["fence", 130, 1], ["barn", 290, 1.05]] },
  island:   { sky: "#D6EAEA", rays: "#E3F1EE", far: "#8DB9C9", near: "#6FA3BE", ground: BRAND.shortbread, light: BUTTER, shape: "sea", behind: [["palm", 30, 1.2], ["ship", 170, .8], ["palm", 330, 1]] },
  cove:     { sky: "#F7D9B8", rays: "#FAE4CA", far: "#7FAFC0", near: "#6296B0", ground: "#E4C48E", light: BRAND.grapefruit, shape: "sea", behind: [["ship", 92, 1.35], ["palm", 336, 1.15], ["ship", 236, .7]] },      // where the pirate ships are
  jungle:   { sky: "#E6EBC6", rays: "#EFF1D6", far: "#A9C48A", near: "#8CB07A", ground: "#7C9A5C", light: BUTTER, behind: [["palm", 12, 1.35], ["palm", 120, .9], ["palm", 300, 1.2]] },
  bigtop:   { sky: "#E7B196", rays: "#F8E7CC", far: "#D39A74", near: "#E0B089", ground: "#C99A62", light: BUTTER, shape: "tent", behind: [["stands", 180, 1]] },      // inside the circus tent
  fair:     { sky: "#F3CDB6", rays: "#F7DAC7", far: "#D7A29A", near: "#B9909B", ground: "#94809A", light: BRAND.grapefruit, behind: [["bigtent", 60, 1], ["wheel", 300, .95]] },
  parknight: { sky: "#6C6796", rays: "#75709E", far: "#8A6F98", near: "#775F88", ground: "#665577", light: BUTTER, moon: true, behind: [["bigtent", 60, 1], ["wheel", 300, .95]] },      // the park when the lights come on
  blockland: { sky: "#BFDDE8", rays: "#CBE4EC", far: "#A9CB8C", near: "#8DB673", ground: "#7FA65A", light: BUTTER, behind: [["blocks", 62, 1.25], ["fence", 188, .9], ["blocks", 318, 1]] },      // bright hills and blocks
  castle:   { sky: "#A69BB5", rays: "#AFA4BD", far: "#84768F", near: "#746680", ground: "#6B5F74", light: BRAND.grapefruit, behind: [["silo", 22, 1.2], ["haunted", 96, 1.05], ["silo", 300, 1.05], ["silo", 346, 1.3]] },
  snowwoods: { sky: "#CFE0E8", rays: "#DAE8EE", far: "#B4CCD9", near: "#F8F6EF", ground: "#D0DFE3", light: BUTTER, leaf: "#8FB0A6", snowy: true, behind: [["pine", 24, 1.2], ["igloo", 126, .9], ["pine", 330, 1.1]] },
  snownight: { sky: "#7E97B8", rays: "#879FBE", far: "#8FA9C2", near: "#C6D6E0", ground: "#B2C6D3", light: BUTTER, moon: true, leaf: "#6F8F94", snowy: true, behind: [["pine", 40, 1.1], ["pine", 100, .8], ["igloo", 300, 1]] },
  bedroom:  { sky: "#CFE2E6", rays: "#D8E8EB", far: "#EBC48F", near: "#E2B57C", ground: "#C98F78", tile: "#D7A089", light: BUTTER, glass: "#E6F2F2", straight: true, shape: "room", curtain: ["#E08B70", "#F7EBD4"], behind: [["shelf", 66, 1], ["blocks", 30, .9], ["toybox", 330, .9]] },      // a sunny kid's room
  playroom: { sky: "#F2DFA9", rays: "#F6E7BC", far: "#9CC0B4", near: "#8AB2A5", ground: "#7E9DB0", tile: "#8FAEBF", light: BUTTER, glass: "#E6F2F2", straight: true, shape: "room", curtain: ["#6BA89C", "#F7EBD4"], behind: [["shelf", 70, 1], ["toybox", 36, .85], ["blocks", 326, 1]] },
  moon:     { sky: "#4F5D86", rays: "#56648D", far: "#8C93AE", near: "#A2A8BE", ground: "#B4B8C8", light: BUTTER, moon: true, space: true, behind: [["ringworld", 285, 1.15], ["crater", 40, 1], ["base", 330, .85]] },      // gray moon dust
  mars:     { sky: "#6B4F74", rays: "#73577B", far: "#C07A62", near: "#D08A68", ground: "#D79A72", light: BUTTER, moon: true, space: true, behind: [["ringworld", 60, .9], ["crater", 320, 1.05], ["crater", 100, .7]] },
  /* The Jump-and-Run Kingdom, painted one by one in kingdom.js. "props" is how the things in the way look here (kingdomplay.js) */
  kingdomhills:    { paint: "kingdomhills",    sky: "#46AEE6", ground: "#DB7A3E", air: "birds",   props: true },
  mushroompaths:   { paint: "mushroompaths",   sky: "#5B6FC9", ground: "#8A5AA0", air: "birds",   props: true, step: "boing" },
  mushroomvillage: { paint: "mushroomvillage", sky: "#5B6FC9", ground: "#8A5AA0", air: "birds",   props: true },
  crystalcave:     { paint: "crystalcave",     sky: "#17375C", ground: "#255579", air: "drips",   props: true, step: "echo" },
  underworks:      { paint: "underworks",      sky: "#17375C", ground: "#255579", air: "drips",   props: true, step: "echo" },
  cloudroad:       { paint: "cloudroad",       sky: "#2E9BE0", ground: "#BFE3F2", air: "wind",    props: true },
  rainbowroad:     { paint: "rainbowroad",     sky: "#3C8FE0", ground: "#FBD9E4", air: "sparkle", props: true },
  skypeak:         { paint: "skypeak",         sky: "#4A66C8", ground: "#DB7A3E", air: "wind",    props: true },
  castlegate:      { paint: "castlegate",      sky: "#3E8FDB", ground: "#F0CF95", air: "birds",   props: true },
  throneroom:      { paint: "throneroom",      sky: "#4A67B4", ground: "#F4E3BE", air: "sparkle", props: true, step: "echo" },
  /* The Theme Park, painted one by one in park.js, from morning to night */
  mainstreet:   { paint: "mainstreet",   sky: "#8CC9E6", ground: "#D9A988", air: "birds",   props: true },
  storyvillage: { paint: "storyvillage", sky: "#6FBBE6", ground: "#CDBB9A", air: "birds",   props: true },
  storycourt:   { paint: "storycourt",   sky: "#6FBBE6", ground: "#E3CDB0", air: "sparkle", props: true },
  gaslane:      { paint: "gaslane",      sky: "#E9B777", ground: "#8E7A6C", air: "drips",   props: true, step: "echo" },
  riverwalk:    { paint: "riverwalk",    sky: "#F0B66E", ground: "#A87B52", air: "birds",   props: true, step: "plank" },
  skyway:       { paint: "skyway",       sky: "#4FA9D6", ground: "#DDE7E6", air: "wind",    props: true },
  orbitplaza:   { paint: "orbitplaza",   sky: "#3F93C4", ground: "#D3E2E2", air: "sparkle", props: true },
  rocketport:   { paint: "rocketport",   sky: "#4C7FBE", ground: "#CFDDE0", air: "wind",    props: true },
  castlegarden: { paint: "castlegarden", sky: "#6A67B4", ground: "#B99AAE", air: "sparkle", props: true },
  castlecourt:  { paint: "castlecourt",  sky: "#5A5AA8", ground: "#B493AC", air: "sparkle", props: true },
  castlenight:  { paint: "castlenight",  sky: "#1C2350", ground: "#5E5486", air: "sparkle", props: true },
  /* The Pirates, painted one by one in harbor.js */
  bonecave:      { paint: "bonecave",      sky: "#1B373F", ground: "#5E7A70", air: "drips", step: "echo" },
  seabattle:     { paint: "seabattle",     sky: "#22405C", ground: "#3E7478", air: "farbattle", step: "plank" },
  harbortown:    { paint: "harbortown",    sky: "#2B4A66", ground: "#8D8272", air: "waves" },
  chickenmarket: { paint: "chickenmarket", sky: "#233E5A", ground: "#8D8272", air: "waves" },
  oldjail:       { paint: "oldjail",       sky: "#5E5D57", ground: "#6A675D", air: "drips", step: "echo" },
  /* The Bay, painted one by one in bay.js. "crossing" and "downhill" are the two rides */
  ferrydock:   { paint: "ferrydock",   sky: "#A9D6E2", ground: "#C9A67C", air: "waves", step: "plank" },
  crossing:    { paint: "crossing",    sky: "#A9D6E2", ground: "#3F8CAE", air: "waves" },
  golfgarden:  { paint: "golfgarden",  sky: "#A9D6E2", ground: "#5FA36B", air: "birds" },
  hillroad:    { paint: "hillroad",    sky: "#A9D6E2", ground: "#8F9396", air: "birds" },
  downhill:    { paint: "downhill",    sky: "#A9D6E2", ground: "#3F8CAE", air: "birds" },
  submarine:   { paint: "submarine",   sky: "#4C8DB5", ground: "#27577A", air: "drips", step: "echo" },
  moviepalace: { paint: "moviepalace", sky: "#5A2430", ground: "#8E3442" },
  ballroom:    { paint: "ballroom",    sky: "#E9D3A8", ground: "#D79A4E", air: "sparkle", step: "echo" },
  bayview:     { paint: "bayview",     sky: "#A9D6E2", ground: "#3F8CAE" },
  seafront:    { paint: "seafront",    sky: "#A9D6E2", ground: "#E3C79C", air: "waves" },
  /* The Old Mansion, painted one by one in mansion.js */
  mansionfront:  { paint: "mansionfront",  sky: "#26364D", ground: "#5A5759", air: "owl" },
  portraithall:  { paint: "portraithall",  sky: "#3F2A32", ground: "#7C4F45", step: "plank" },
  crystalparlor: { paint: "crystalparlor", sky: "#24403F", ground: "#50474C", air: "sparkle" },
  ghostball:     { paint: "ghostball",     sky: "#3C3239", ground: "#83584A", air: "sparkle", step: "plank" },
  moonyard:      { paint: "moonyard",      sky: "#26364D", ground: "#5A5759", air: "owl" },
  /* The Ranch, painted one by one in ranch.js */
  ranchoaks:    { paint: "ranchoaks",    sky: "#A9D2DA", ground: "#E2BF72", air: "birds" },
  ranchfield:   { paint: "ranchfield",   sky: "#A9D2DA", ground: "#E2BF72", air: "birds" },
  ranchswings:  { paint: "ranchswings",  sky: "#D9875F", ground: "#E2BF72", air: "birds" },
  ranchlounge:  { paint: "ranchlounge",  sky: "#EBD3A3", ground: "#C08E5C", step: "plank" },
  ranchkitchen: { paint: "ranchkitchen", sky: "#DCD9B4", ground: "#C08E5C", step: "plank" },
  ranchden:     { paint: "ranchden",     sky: "#DDB98A", ground: "#C08E5C", step: "plank" },
  ranchporch:   { paint: "ranchporch",   sky: "#D9875F", ground: "#C08E5C", air: "birds", step: "plank" },
  ranchview:    { paint: "ranchview",    sky: "#D9875F", ground: "#E2BF72" },
  /* The Lost Temple. These are painted one by one in ruins.js.  step = how the footsteps sound.  air = what you hear in the distance (sounds.js) */
  templegate:  { paint: "templegate",  sky: "#EBD49B", ground: "#4F6240", air: "birds" },
  ravine:      { paint: "ravine",      sky: "#EAD09A", ground: "#2B4745", air: "wind", step: "plank" },
  oldmine:     { paint: "oldmine",     sky: "#76573A", ground: "#7A5E40", air: "drips", step: "echo" },
  sunkenruins: { paint: "sunkenruins", sky: "#B8B988", ground: "#3B4D44", air: "birds" },
  rootgate:    { paint: "rootgate",    sky: "#B8B988", ground: "#8A7148", air: "birds" },
  torchhall:   { paint: "torchhall",   sky: "#7C5C3B", ground: "#6E5238", air: "drips", step: "echo" },
  machinehall: { paint: "machinehall", sky: "#6E5338", ground: "#6A5037", air: "drips", step: "echo" },
  sealedhall:  { paint: "sealedhall",  sky: "#80603D", ground: "#7A5C3C", air: "drips", step: "echo" },
  goldgate:    { paint: "goldgate",    sky: "#8A6438", ground: "#8C693F", air: "drips", step: "echo" },
  treasury:    { paint: "treasury",    sky: "#A97B3E", ground: "#B78943", air: "sparkle", step: "echo" },
};

/* ---------- Give the colors to the screens ---------- */
const SCREEN_COLORS = { ...BRAND, paper: WHITE, rays: "#F5E8CB", ring: "#D2553A", faded: "#E9DFC9" };
for (const name in SCREEN_COLORS) document.documentElement.style.setProperty("--" + name, SCREEN_COLORS[name]);
