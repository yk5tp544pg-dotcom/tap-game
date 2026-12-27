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
  curly:      { tall: 98,   wide: 93,  head: .66 },
  beard:      { tall: 104,  wide: 100, head: .62 },
  golfer:     { tall: 110,  wide: 103, head: .63 },     // the tallest
  catglasses: { tall: 94,   wide: 102, head: .62 },
  specs:      { tall: 99,   wide: 104, head: .61 },
  wavy:       { tall: 103,  wide: 98,  head: .62 },
  stubble:    { tall: 105,  wide: 108, head: .6 },
  redhead:    { tall: 96,   wide: 115, head: .66 },
  goatee:     { tall: 99.2, wide: 111, head: .6 },      // sitting down. Both numbers include the wheelchair, so change them together
  jolly:      { tall: 104,  wide: 108, head: .59 },
  sunglasses: { tall: 100,  wide: 95,  head: .65 },
  mustache:   { tall: 104,  wide: 104, head: .67 },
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
           panels along the wall, ground and tile are the floor, and curtain is the two colors of its stripes */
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
};

/* ---------- Give the colors to the screens ---------- */
const SCREEN_COLORS = { ...BRAND, paper: WHITE, rays: "#F5E8CB", ring: "#D2553A", faded: "#E9DFC9" };
for (const name in SCREEN_COLORS) document.documentElement.style.setProperty("--" + name, SCREEN_COLORS[name]);
