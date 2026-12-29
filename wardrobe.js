/* ============================================================
   THE WARDROBE. This is the list to edit.

   Each line is one item. Easy changes:
     - New color:  change a color code (search "color picker" online)
     - New item:   copy a line, give it a new name, change its colors
     - Remove one: delete its line

   name   any word, but each item in a list needs its own
   shape  which drawing to use (they are further down this file)
   main   the biggest color
   trim   the detail color
   bonus  no level wins it. It is kept for later, and for anyone who already has it
   hat, hair, glasses, shoes   what comes with an outfit (names from the lists below)
   ============================================================ */

const WARDROBE = {

  /* ---------- the shaggy blob ---------- */
  shaggy: {
    outfit: [
      /* what he starts with, and then the outfit from each level, 1 to 9 (levels.js says which) */
      { name: "tunic",    shape: "tunic",    main: "#908b38", trim: "#d9a441" },
      { name: "tropical", shape: "tropical", main: "#1a2434", trim: "#fa7a57", shoes: "clogs" },
      { name: "safari",   shape: "safari",   main: "#d9b57c", trim: "#e0452f", dark: "#8a6436", hat: "pithhelmet", shoes: "brownboots" },
      { name: "skeleton", shape: "skeleton", main: "#1d1b1c", trim: "#cdebf0", shoes: "blackshoes" },
      { name: "pirate",   shape: "pirate",   main: "#fbf0dc", trim: "#4a7fae", vest: "#2f2c2f", gold: "#e0a23c", hat: "pirathat", shoes: "brownboots" },
      { name: "alien",    shape: "alien",    main: "#3aa5a5", trim: "#c4d63c", dark: "#247c82", hat: "alienhood", shoes: "blackshoes" },
      { name: "space",    shape: "space",    main: "#fbf4e2", trim: "#7d4fa3", hat: "helmet", shoes: "spaceboots" },
      { name: "spooky",   shape: "spookysuit", main: "#f5efe0", trim: "#2b292c", shirt: "#fffaf0", shoes: "blackshoes" },
      { name: "overalls", shape: "overalls", main: "#2f63a9", trim: "#dd3627", hat: "redcap", shoes: "redsneakers" },
      { name: "sorcerer", shape: "robe",     main: "#dc4a32", trim: "#f3d9a0", hat: "wizard", shoes: "robeshoes" },
      { name: "adventurer", shape: "adventurer", main: "#5a3a26", trim: "#6f4a30", shirt: "#e3cfa0", bag: "#9a7040", hat: "trailfedora", shoes: "brownboots" },
      /* put away for later. "bonus" means no level wins it, and it only shows for someone who already has it */
      { name: "racer",    shape: "racer",    main: "#dc3a28", trim: "#fff3d9", hat: "wizard", bonus: true },
      { name: "monsters", shape: "monsters", main: "#fbf4e2", trim: "#6b9a3e", bonus: true },
      { name: "gator",    shape: "gator",    main: "#d2c7c0", trim: "#ea6a3f", hat: "horns", bonus: true },
      { name: "camo",     shape: "camo",     main: "#8a7638", trim: "#fff3d9", shoes: "bluesneakers", bonus: true },
      { name: "snowcoat", shape: "snowcoat", main: "#5c7f36", trim: "#7ea2d8", hat: "snowhat", bonus: true },
      { name: "soccer",   shape: "soccer",   main: "#2147a9", trim: "#fff8ea", shoes: "cleats", bonus: true },
    ],
    hat: [
      { name: "pithhelmet", shape: "pithhelmet", main: "#dcb981", trim: "#8a6436" },
      { name: "trailfedora", shape: "trailfedora", main: "#8a5a38", trim: "#40281a" },
      { name: "pirathat",  shape: "pirathat",  main: "#2f2c2f", trim: "#dca650", scarf: "#e0452f" },
      { name: "alienhood", shape: "alienhood", main: "#3aa5a5", trim: "#c4d63c", dark: "#247c82" },
      { name: "helmet",   shape: "helmet",   main: "#7d4fa3", trim: "#fff3d9" },
      { name: "redcap",   shape: "cap",      main: "#e2432a", trim: "#fff3d9", letter: "C" },
      { name: "wizard",   shape: "wizard",   main: "#2447ad", trim: "#f6c23c" },
      { name: "horns",    shape: "horns",    main: "#dc3a28", trim: "#ffffff", bonus: true },
      { name: "snowhat",  shape: "snowhat",  main: "#fff3d9", trim: "#2f63b5", bonus: true },
    ],
    shoes: [
      { name: "clogs",        shape: "clogs",    main: "#8fc3ee", trim: "#1a2434" },
      { name: "brownboots",   shape: "explorerboots", main: "#8a5230", trim: "#5c351d" },
      { name: "blackshoes",   shape: "dressshoes", main: "#2d2b2e", trim: "#8b8890" },
      { name: "spaceboots",   shape: "sneakers", main: "#fbf4e2", trim: "#b3cb22", socks: "#7d4fa3" },
      { name: "redsneakers",  shape: "sneakers", main: "#dd3627", trim: "#2f63a9" },
      { name: "robeshoes",    shape: "sneakers", main: "#c9442e", trim: "#8a5230" },
      { name: "bluesneakers", shape: "sneakers", main: "#2a86b8", trim: "#c9d84a", bonus: true },
      { name: "cleats",       shape: "sneakers", main: "#dd3627", trim: "#fff8ea", socks: "#2f63a9", bonus: true },
    ],
  },

  /* ---------- the mustache blob ---------- */
  mustache: {
    outfit: [
      { name: "flowers",   shape: "flowers",     main: "#1f4058", hat: "navycap" },
      { name: "swirls",    shape: "swirlhoodie", main: "#1c4aa6", trim: "#fb6764", hood: "#9ae05c", hat: "blackcap", glasses: "orangevisor" },
      { name: "rugby",     shape: "rugby",       main: "#1b2a55", trim: "#fff1d8", hat: "blackcap", glasses: "orangevisor" },
      { name: "tracksuit", shape: "tracksuit",   main: "#2d2c2e", trim: "#fff1d8", hat: "navycap", glasses: "redvisor", shoes: "slides" },
      { name: "golf",      shape: "carts",       main: "#fff1d8", glasses: "orangevisor" },
      { name: "suit",      shape: "suit",        main: "#253a63", trim: "#e8402a", shirt: "#c3cdf2", pocket: "#fff1d8", shoes: "dressshoes" },
      { name: "stripes",   shape: "suit",        main: "#fff1d8", trim: "#2d2c2e", shirt: "#fff8ea", stripes: "#232224", hat: "navycap", shoes: "dressshoes" },
      { name: "golfchain", shape: "carts",       main: "#fff1d8", chain: true, hat: "blackcap", glasses: "orangevisor" },
      { name: "rainbow",   shape: "rainbow",     main: "#fff1d8", hat: "navycap", shoes: "slides" },
      { name: "bird",      shape: "birdsweater", main: "#2b3650", trim: "#d6a05a", hat: "blackcap", glasses: "sunglasses", shoes: "whitesneakers" },
    ],
    hat: [
      { name: "navycap",  shape: "backcap", main: "#26456b", dark: "#142944" },
      { name: "blackcap", shape: "backcap", main: "#333234", dark: "#151415" },
    ],
    mustache: [
      { name: "mustache", shape: "mustache", main: "#7a4520" },
    ],
    glasses: [
      { name: "orangevisor", shape: "visor",      main: "#ffa50a", trim: "#ff7a0d", shine: "#ffc53a" },
      { name: "redvisor",    shape: "visor",      main: "#f2452f", trim: "#ff7030", shine: "#ffa91a" },
      { name: "sunglasses",  shape: "sunglasses", main: "#df9030", trim: "#f5581c" },
    ],
    shoes: [
      { name: "slides",        shape: "slides",     main: "#2d2c2e", trim: "#fff1d8" },
      { name: "dressshoes",    shape: "dressshoes", main: "#232224", trim: "#8b8890" },
      { name: "whitesneakers", shape: "sneakers",   main: "#fffaf0", trim: "#efe2c6" },
    ],
  },

  /* ---------- the sunglasses blob ---------- */
  sunglasses: {
    outfit: [
      { name: "shearling", shape: "shearling",   main: "#8a4a1e", trim: "#fff3dc", glasses: "brownsquare", shoes: "navysneakers" },
      { name: "cardigan",  shape: "cardigan",    main: "#7b777c", trim: "#fff3dc", shoes: "maryjanes" },
      { name: "navystripes", shape: "striped",   main: "#fff3dc", denim: "#6fa3d2", glasses: "redcateye", shoes: "sandals",
        stripes: [[302, "#13284f", 17], [338, "#13284f", 18], [374, "#13284f", 17]] },
      { name: "sunset",    shape: "striped",     main: "#fff0c9", denim: "#6fa3d2", glasses: "sunnies", shoes: "sandals",
        stripes: [[286, "#fbcf6c", 9], [296, "#f9532f", 10], [304, "#1a130a", 4], [328, "#f9532f", 16], [327, "#8c2b14", 4], [342, "#fbcf6c", 10], [352, "#fb8a0c", 11], [378, "#f9532f", 18], [376, "#8c2b14", 4]] },
      { name: "greentop",  shape: "plaintop",    main: "#5d6e2e", denim: "#6fa3d2", glasses: "orangeframes", shoes: "sandals" },
      { name: "rocktee",   shape: "rocktee",     main: "#232224", denim: "#6fa3d2", glasses: "sunnies", shoes: "whitesneakers" },
      { name: "reddress",  shape: "ruffledress", main: "#dc2a30", trim: "#7a0f16" },
      { name: "redstripes", shape: "striped",    main: "#fff3dc", denim: "#6fa3d2", hair: "ponytail", glasses: "shield", shoes: "pinksneakers",
        stripes: [[295, "#cf2224", 14], [320, "#cf2224", 17], [348, "#cf2224", 18], [375, "#cf2224", 16]] },
      { name: "sweater",   shape: "sweater",     main: "#a5b77c", trim: "#fff8e6", dark: "#55683a", shoes: "whitesneakers" },
      { name: "cowgirl",   shape: "vest",        main: "#43301f", trim: "#f8c414", hat: "cowgirl", hair: "braid", shoes: "boots" },
    ],
    hat: [
      { name: "cowgirl",  shape: "cowgirl",  main: "#d02324", trim: "#fff3dc" },
    ],
    hair: [
      { name: "ponytail", shape: "ponytail", main: "#fbdb82", trim: "#cf2224" },
      { name: "braid",    shape: "braid",    main: "#fbdb82", trim: "#c4551c" },
    ],
    glasses: [
      { name: "sunnies",      shape: "topsunnies",  main: "#d4651a", lens: "#1d1310" },
      { name: "brownsquare",  shape: "bigsquare",   main: "#8a4a26", lens: "#1d1310" },
      { name: "redcateye",    shape: "cateye",      main: "#ee4a30", lens: "#1d1310" },
      { name: "orangeframes", shape: "clearframes", main: "#a83c1c", lens: "#8a5a1e", clear: true },
      { name: "shield",       shape: "shield",      main: "#ffd00a", trim: "#ff7a0d" },
    ],
    shoes: [
      { name: "navysneakers",  shape: "sneakers",  main: "#1f4a80", trim: "#17386a" },
      { name: "maryjanes",     shape: "maryjanes", main: "#2d211c", trim: "#fff3dc" },
      { name: "sandals",       shape: "sandals",   main: "#ee9a1c", trim: "#fcc95a" },
      { name: "whitesneakers", shape: "sneakers",  main: "#fffaf0", trim: "#efe2c6" },
      { name: "pinksneakers",  shape: "sneakers",  main: "#f0325c", trim: "#f0325c", wave: "#fffaf0" },
      { name: "boots",         shape: "boots",     main: "#b5651d", trim: "#ffe9b8" },
    ],
  },

  /* ---------- the curly blob ---------- */
  curly: {
    outfit: [
      { name: "folk",     shape: "folkblouse",    main: "#96a8de", trim: "#e02a20" },
      { name: "heart",    shape: "heartsweater",  main: "#fff3dc", trim: "#e63a26", shoes: "blacksneakers" },
      { name: "guitar",   shape: "guitartee",     main: "#28211e", trim: "#fff3dc", shoes: "blackshoes" },
      { name: "gingham",  shape: "gingham",       main: "#1c3476", trim: "#fff6e2", shoes: "whitesneakers" },
      { name: "doll",     shape: "dollshirt",     main: "#fff6e6", trim: "#e23a28", skin: "#fdd36c", glasses: "sunnies", shoes: "whitesneakers" },
      { name: "tulips",   shape: "tulipblouse",   main: "#fde6cb", trim: "#e8503a", hat: "strawhat", shoes: "whitesneakers" },
      { name: "berry",    shape: "flowersweater", main: "#741f36", trim: "#dd5164", shoes: "slippers" },
      { name: "bag",      shape: "bagblouse",     main: "#a4c0ea", trim: "#dc2c22", bag: "#332722", glasses: "ovals", shoes: "whitesneakers" },
      { name: "cardigan", shape: "cablecardi",    main: "#2b3866", trim: "#fbe6a2", glasses: "goldrims", shoes: "graysneakers" },
      { name: "sash",     shape: "sashshirt",     main: "#b12f2a", trim: "#ffefc0", sash: "#22335f", hat: "strawhat", shoes: "sandals" },
    ],
    hat: [
      { name: "strawhat", shape: "strawhat", main: "#fbd77e", trim: "#dd9d42" },
    ],
    glasses: [
      { name: "sunnies",  shape: "curlysunnies", main: "#b5601f", lens: "#1d1310" },
      { name: "ovals",    shape: "ovals",        main: "#3b2a24", lens: "#17100d" },
      { name: "goldrims", shape: "goldrims",     main: "#f3cf4e", lens: "#3a200c" },
    ],
    shoes: [
      { name: "blacksneakers", shape: "sneakers",  main: "#2f2624", trim: "#2f2624" },
      { name: "blackshoes",    shape: "maryjanes", main: "#2d211c", trim: "#fff3dc" },
      { name: "whitesneakers", shape: "sneakers",  main: "#fffaf0", trim: "#efe2c6" },
      { name: "slippers",      shape: "slippers",  main: "#fff0d2", trim: "#d3ab6e" },
      { name: "graysneakers",  shape: "sneakers",  main: "#c9b394", trim: "#8b8078" },
      { name: "sandals",       shape: "sandals",   main: "#e08a1e", trim: "#fcc95a" },
    ],
  },

  /* ---------- the chihuahua ---------- */
  chihuahua: {
    outfit: [
      { name: "collar",    shape: "pupcollar",    main: "#ee6c2c", trim: "#f0b92f" },
      { name: "space",     shape: "pupspace",     main: "#fdf0d5", trim: "#df3f2c", hat: "bubble" },
      { name: "cowboy",    shape: "pupcowboy",    main: "#db3a2b", trim: "#f6c632", hat: "cowboyhat" },
      { name: "hotdog",    shape: "puphotdog",    main: "#d8402a", trim: "#e9a648" },
      { name: "bee",       shape: "pupbee",       main: "#f8c530", trim: "#17120f", hat: "antennae" },
      { name: "tutu",      shape: "puptutu",      main: "#f79a9e", trim: "#f58a90", hat: "bow", shoes: "ballet" },
      { name: "detective", shape: "pupdetective", main: "#d99a3e", trim: "#6b3d1e", hat: "fedora" },
      { name: "diva",      shape: "pupdiva",      main: "#dd3a2c", trim: "#ffe9c4", glasses: "sunnies" },
      { name: "shark",     shape: "pupshark",     main: "#5587ab", trim: "#fdf0d5", hat: "sharkhood" },
      { name: "suit",      shape: "pupsuit",      main: "#34507f", trim: "#d93a2b" },
    ],
    hat: [
      { name: "bubble",    shape: "bubble",       main: "#d9e9e4", trim: "#ffffff" },
      { name: "cowboyhat", shape: "pupcowboyhat", main: "#e8a94a", trim: "#8a4b22" },
      { name: "antennae",  shape: "antennae",     main: "#f8c530", trim: "#17120f" },
      { name: "bow",       shape: "pupbow",       main: "#f47d8b", trim: "#c2485a" },
      { name: "fedora",    shape: "fedora",       main: "#a5692f", trim: "#5b3217" },
      { name: "sharkhood", shape: "sharkhood",    main: "#5587ab", trim: "#fdf0d5" },
    ],
    glasses: [
      { name: "sunnies",   shape: "pupsunnies",   main: "#e2402f", lens: "#17100d" },
    ],
    shoes: [
      { name: "ballet",    shape: "ballet",       main: "#f58a90", trim: "#8c2f3c" },
    ],
  },

  /* ---------- the goatee blob ---------- */
  goatee: {
    outfit: [
      { name: "stripes",  shape: "greenstripes",  main: "#3f8a45", trim: "#fdf0d6" },
      { name: "denim",    shape: "denimjacket",   main: "#467aae", trim: "#fdf4e2", hat: "ringcap" },
      { name: "comet",    shape: "cometsweater",  main: "#df3230", trim: "#fff8e8", hat: "mouseears" },
      { name: "giraffe",  shape: "giraffe",       main: "#f7c648", trim: "#8a4a22" },
      { name: "knight",   shape: "armor",         main: "#c3c7c8", trim: "#f5bd30", hat: "knighthelm" },
      { name: "tuxedo",   shape: "tuxedo",        main: "#2c477c", trim: "#1d1918" },
      { name: "squiggle", shape: "squiggles",     main: "#1e1b1c", trim: "#ec3f77", hat: "daisyhat" },
      { name: "explorer", shape: "explorer",      main: "#7d2b31", trim: "#7d8a42", hat: "explorerhat" },
      { name: "tropical", shape: "tropicalshirt", main: "#28678c", trim: "#f2543a" },
      { name: "gold",     shape: "goldblazer",    main: "#e3ab2e", trim: "#1e1b1c", glasses: "goldvisor" },
    ],
    hat: [
      { name: "ringcap",     shape: "ringcap",     main: "#231f1f", trim: "#f3c12f" },
      { name: "mouseears",   shape: "mouseears",   main: "#8d8a93", trim: "#f3b3b0", bow: "#e2343c" },
      { name: "knighthelm",  shape: "knighthelm",  main: "#c3c7c8", trim: "#e2382f" },
      { name: "daisyhat",    shape: "daisyhat",    main: "#231f1f", trim: "#fff8e8" },
      { name: "explorerhat", shape: "explorerhat", main: "#c07a38", trim: "#53301a" },
    ],
    glasses: [
      { name: "goldvisor",   shape: "goldvisor",   main: "#f6d341", lens: "#c93a78" },
    ],
  },

  /* ---------- the cat-glasses blob ---------- */
  catglasses: {
    outfit: [
      { name: "zip",      shape: "zipjacket",     main: "#dccb4b", trim: "#1f4f9e", hat: "leopardband", glasses: "leopard" },
      { name: "sailor",   shape: "sailorstripes", main: "#fdf6e6", trim: "#1d1918", hat: "whitecap", glasses: "leopard" },
      { name: "waves",    shape: "wavysweater",   main: "#3cc0c2", trim: "#fdf6e6", glasses: "leopard" },
      { name: "shapes",   shape: "geometric",     main: "#fdf6e6", trim: "#1f4fa8", glasses: "leopard" },
      { name: "chef",     shape: "apron",         main: "#2f6fd0", trim: "#fdf6e6", hat: "chefhat", glasses: "leopard" },
      { name: "starry",   shape: "starrytop",     main: "#1d1a1b", trim: "#efece8", glasses: "leopard", shoes: "silver" },
      { name: "safari",   shape: "safarishirt",   main: "#eccb92", trim: "#f0bb40", hat: "safarihat", glasses: "leopard", shoes: "brown" },
      { name: "polka",    shape: "polkadress",    main: "#1d1a1b", trim: "#e2322c", hat: "redscarf", glasses: "leopard" },
      { name: "hibiscus", shape: "hibiscustop",   main: "#f6e6a8", trim: "#e2322c", hat: "sunhat", glasses: "shades", shoes: "gold" },
      { name: "tulips",   shape: "tulipcardi",    main: "#2458b0", trim: "#e23b38", glasses: "leopard" },
    ],
    hat: [
      { name: "leopardband", shape: "leopardband", main: "#f6b73c" },
      { name: "whitecap",    shape: "whitecap",    main: "#fffaf0" },
      { name: "chefhat",     shape: "chefhat",     main: "#fffaf0" },
      { name: "safarihat",   shape: "safarihat",   main: "#f1cf90", trim: "#a87c42" },
      { name: "redscarf",    shape: "redscarf",    main: "#e2322c" },
      { name: "sunhat",      shape: "sunhat",      main: "#f8c655", trim: "#e2322c" },
    ],
    glasses: [
      { name: "leopard", shape: "leopardframes", main: "#eda52c" },
      { name: "shades",  shape: "yellowshades",  main: "#f3dc3e", lens: "#1d1918" },
    ],
    shoes: [
      { name: "silver", shape: "nanashoes", main: "#cbc7c4", trim: "#e6e2df" },
      { name: "brown",  shape: "nanashoes", main: "#a4632c", trim: "#eccb92" },
      { name: "gold",   shape: "nanashoes", main: "#e0952c", trim: "#f6dc9a" },
    ],
  },

  /* ---------- the bearded blob ---------- */
  beard: {
    outfit: [
      { name: "canvas",    shape: "belljacket",  main: "#a5683a", trim: "#c98f55", under: "#3a3839", underPattern: "gingham", wide: true, shoes: "brown" },
      { name: "blackpolo", shape: "bellshirt",   main: "#2b2828", trim: "#fdf0d6", edge: "#fdf0d6", polo: true, hang: { frame: "#fdf0d6", lens: "#2b2828" } },
      { name: "rider",     shape: "bellbiker",   main: "#2a2829", trim: "#d8cbb8", hat: "helmet", shoes: "gray" },
      { name: "graysuit",  shape: "bellsuit",    main: "#45444c", trim: "#8b8988", dotted: true, square: true, button: "#fdf0d6", shoes: "gray" },
      { name: "fieldshirt", shape: "bellshirt",  main: "#66713a", trim: "#fdf0d6", pockets: "big", shoes: "brown" },
      { name: "raceline",  shape: "belltee",     main: "#a92e33", trim: "#fdf0d6", accent: "#f9a51a", print: "raceline" },
      { name: "island",    shape: "bellshirt",   main: "#1c3d5a", trim: "#f4693c", collar: "camp", pattern: "islands", buttons: [336, 380] },
      { name: "fishing",   shape: "bellvest",    main: "#d5ad6c", trim: "#5b3a1c", under: "skin", shoes: "brown" },
      { name: "workshop",  shape: "belloveralls", main: "#2c5a94", trim: "#e9ad2c" },
      { name: "redplaid",  shape: "bellshirt",   main: "#f0583f", trim: "#1c3558", collar: "camp", edge: "#fdf0d6", pattern: "lumber", pockets: "one", buttons: [342, 382], shoes: "slippers" },
    ],
    hat: [
      { name: "helmet", shape: "helmetblue", main: "#3a6ba0", trim: "#fdf0d6" },
    ],
    shoes: [
      { name: "brown",    shape: "workshoes",      main: "#9a6236" },
      { name: "gray",     shape: "workshoes",      main: "#a9a099" },
      { name: "slippers", shape: "fluffyslippers", main: "#c98f4c", trim: "#fdf0d6" },
    ],
  },

  /* ---------- the golfing blob ---------- */
  golfer: {
    outfit: [
      { name: "dots",     shape: "bellshirt",   main: "#bcd2e2", trim: "#2f4f96", pattern: "dots", pockets: "one", buttons: [336, 382], hat: "graycap", glasses: "greenframes" },
      { name: "clubpolo", shape: "bellshirt",   main: "#2450a4", trim: "#fdf0d6", edge: "#fdf0d6", polo: true, badge: true, hang: { x: 172, frame: "#1b1f26", lens: "#b9ccd4" }, hat: "golfcap" },
      { name: "gray",     shape: "bellsweater", main: "#9a9895", trim: "#4b4a49", hat: "linedcap" },
      { name: "blackzip", shape: "bellzip",     main: "#2a2829", trim: "#9a9895", edge: "#9a9895", slits: "#fdf0d6", hat: "tweedcap" },
      { name: "greenbow", shape: "bellsuit",    main: "#2b3b74", trim: "#1f7a4c", tie: "bow", flower: "daisy", square: true },
      { name: "navytee",  shape: "belltee",     main: "#28335c", trim: "#fdf0d6", cuffs: true, hat: "blackcap", glasses: "sunnies" },
      { name: "tiedye",   shape: "bellshirt",   main: "#2a4182", trim: "#fdf0d6", pattern: "tiedye", buttons: [336, 380] },
      { name: "bluesuit", shape: "bellsuit",    main: "#33559c", trim: "#8b8988", pattern: "windowpane", square: true, button: "#fdf0d6" },
      { name: "checks",   shape: "bellshirt",   main: "#fdf0d6", trim: "#2a2829", pattern: "buffalo", pockets: "flaps", buttons: [336, 382], hat: "darkcap" },
      { name: "putting",  shape: "belltee",     main: "#222c4c", trim: "#fdf0d6", print: "golf", glasses: "blackframes" },
    ],
    hat: [
      { name: "golfcap",  shape: "golfcap",   main: "#fdf0d6" },
      { name: "linedcap", shape: "linedcap",  main: "#2a2829", trim: "#fdf0d6" },
      { name: "tweedcap", shape: "tweedcap",  main: "#a8a5a1", trim: "#4b4a49" },
      { name: "blackcap", shape: "linedcap",  main: "#3b393b", trim: "#fdf0d6" },
      { name: "graycap",  shape: "shadescap", main: "#a8a5a3" },
      { name: "darkcap",  shape: "shadescap", main: "#2a2829", trim: "#fdf0d6" },
    ],
    glasses: [
      { name: "sunnies",     shape: "tealshades", main: "#1b1a1c", lens: "#2a3648" },
      { name: "greenframes", shape: "readers",    main: "#1f6b4c" },
      { name: "blackframes", shape: "readers",    main: "#2a2829" },
    ],
  },

  /* ---------- the wavy-haired blob ---------- */
  wavy: {
    outfit: [
      { name: "brown",     shape: "bellshirt", main: "#4f3626", trim: "#fdf0d6", pockets: "big" },
      { name: "hoodie",    shape: "bellzip",   main: "#4a4746", trim: "#fdf0d6", hood: true, lining: "#84363a" },
      { name: "motorbike", shape: "belltee",   main: "#262425", trim: "#fdf0d6", print: "motorcycle", glasses: "shades" },
      { name: "waves",     shape: "bellshirt", main: "#fdf0d6", trim: "#2f5f95", collar: "camp", pattern: "waves", collarPattern: false },
      { name: "autumn",    shape: "bellshirt", main: "#a48c74", trim: "#2e2220", pattern: "autumn", pockets: "flaps" },
      { name: "mountains", shape: "belltee",   main: "#3a3838", trim: "#fdf0d6", print: "mountains", glasses: "shades" },
      { name: "meadow",    shape: "bellshirt", main: "#7d8c63", trim: "#3d4a34", pattern: "meadow", hang: { frame: "#1d1b1c", lens: "#2b2a2d" }, buttons: [396] },
      { name: "opensuit",  shape: "bellsuit",  main: "#2a2829", trim: "#8d8c8d", shirt: "#8d8c8d", tie: "none", square: true },
      { name: "squares",   shape: "bellshirt", main: "#75492a", trim: "#ecd3a2", pattern: "greek" },
      { name: "track",     shape: "bellzip",   main: "#2f4a72", trim: "#fdf0d6", edge: "#fdf0d6", stripe: "#fdf0d6", under: "skin" },
    ],
    glasses: [
      { name: "shades", shape: "slimshades", main: "#262527" },
    ],
  },

  /* ---------- the stubbly blob ---------- */
  stubble: {
    outfit: [
      { name: "flannel",  shape: "bellshirt",  main: "#e9dcc4", trim: "#4a4848", pattern: "gingham", pockets: "big", buttons: [334, 380], under: "#fdf0d6", glasses: "sunnies" },
      { name: "rocket",   shape: "belltee",    main: "#262425", trim: "#fdf0d6", print: "rocket" },
      { name: "blacksuit", shape: "bellsuit",  main: "#262425", trim: "#343233", shirt: "#2f2d2e", flower: "poppy", square: true },
      { name: "sunroad",  shape: "belltee",    main: "#4a4a24", trim: "#fdf0d6", accent: "#eaa61d", print: "sunroad" },
      { name: "navypolo", shape: "bellshirt",  main: "#26304e", trim: "#fdf0d6", edge: "#fdf0d6", polo: true },
      { name: "ghost",    shape: "belltee",    main: "#262425", trim: "#fdf0d6", print: "ghost" },
      { name: "gamer",    shape: "bellgamer",  main: "#4a4949", trim: "#e2492f" },
      { name: "pajamas",  shape: "bellshirt",  main: "#3f6ca8", trim: "#1d2a4c", collar: "camp", edge: "#fdf0d6", pattern: "night", pockets: "one", buttons: [336, 366, 392], shoes: "slippers" },
      { name: "denim",    shape: "belljacket", main: "#4a7fa5", trim: "#fdf0d6", stitches: "#fdf0d6", stud: "#fdf0d6" },
      { name: "bowling",  shape: "bellshirt",  main: "#3d3b3b", trim: "#fdf0d6", collar: "camp", pattern: "bigstripes", collarPattern: false, buttons: [340, 382] },
    ],
    glasses: [
      { name: "sunnies", shape: "tealshades", main: "#1b1a1c", lens: "#1f7490" },
    ],
    shoes: [
      { name: "slippers", shape: "fluffyslippers", main: "#a3724a", trim: "#fdf0d6" },
    ],
  },

  /* ---------- the red-haired blob ---------- */
  redhead: {
    outfit: [
      { name: "sundress", shape: "bellsundress", main: "#262425", trim: "#f59a94", pattern: "blossoms", glasses: "greenshades" },
      { name: "garden",   shape: "bellgarden",   main: "#262425", trim: "#fdf0d6", pattern: "blossoms", hat: "bow" },
      { name: "leopard",  shape: "bellleopard",  main: "#1f1d1e", trim: "#a78b78", hair: "updo", glasses: "blackshades" },
      { name: "gala",     shape: "bellsundress", main: "#262425", trim: "#f4f1ec", jewels: true, hat: "tiara" },
      { name: "blacktee", shape: "belltee",      main: "#262425", trim: "#fdf0d6", cuffs: true, hang: true },
      { name: "rose",     shape: "belltee",      main: "#262425", trim: "#fdf0d6", cuffs: true, print: "rose" },
      { name: "redplaid", shape: "bellshirt",    main: "#d3272a", trim: "#1d1415", pattern: "buffalo", pockets: "flaps", buttons: [326, 356, 388] },
      { name: "denim",    shape: "belljacket",   main: "#3f739f", trim: "#fdf0d6", stitches: "#fdf0d6", glasses: "hoops" },
      { name: "hearts",   shape: "bellshirt",    main: "#262425", trim: "#e2565a", collar: "camp", edge: "#fdf0d6", pattern: "hearts", collarPattern: false, buttons: [340, 382], hair: "updo", shoes: "bunnies" },
      { name: "brocade",  shape: "bellshirt",    main: "#11543f", trim: "#d3a13e", edge: "#d3a13e", pattern: "brocade", collarPattern: false, button: "#e0b04a", buttons: [322, 356, 390] },
    ],
    hat: [
      { name: "bow",   shape: "dottedbow", main: "#e23a2e", trim: "#fdf0d6" },
      { name: "tiara", shape: "tiara",     main: "#efedea", trim: "#b5b2b0" },
    ],
    hair: [
      { name: "updo", shape: "updo", main: "#8f1222" },
    ],
    glasses: [
      { name: "greenshades", shape: "kittyshades", main: "#56a548", lens: "#1d1b1c" },
      { name: "blackshades", shape: "kittyshades", main: "#2f2d2f", lens: "#141314" },
      { name: "hoops",       shape: "goldhoops",   main: "#efb84c" },
    ],
    shoes: [
      { name: "bunnies", shape: "bunnyslippers", main: "#fdf0d6", trim: "#f59a94" },
    ],
  },

  /* ---------- the jolly blob ---------- */
  jolly: {
    outfit: [
      { name: "stripes",  shape: "bellshirt",  main: "#b9d2ec", trim: "#fdf0d6", pattern: "thinstripes", hang: { frame: "#2a2829", lens: "#c4d6ee", tilt: -14 }, buttons: [] },
      { name: "redzip",   shape: "bellzip",    main: "#f22a22", trim: "#fdf0d6", arms: "#fdf0d6", zip: "#f58a5c", hat: "ringcap" },
      { name: "bluegrid", shape: "bellshirt",  main: "#fdf0d6", trim: "#86aeea", pattern: "windowpane", polo: true, button: "#c9a878", collarPattern: false, hat: "bluecap", glasses: "sunnies" },
      { name: "diamonds", shape: "bellshirt",  main: "#fdf0d6", trim: "#1c2c50", pattern: "diamonds", collarPattern: false, buttons: [376] },
      { name: "diner",    shape: "bellshirt",  main: "#fdf0d6", trim: "#17377c", pattern: "diner", polo: true, collarPattern: false, collarColor: "#fdf1d7", placketColor: "#fdf0d6", hat: "dinerhat" },
      { name: "peacock",  shape: "bellsuit",   main: "#2a2829", trim: "#173fa6", tie: "bow", vest: "#1d4fc4", lapel: "#4a4849", flower: "peacock" },
      { name: "varsity",  shape: "bellvarsity", main: "#2a2829", trim: "#fdf0d6" },
      { name: "safari",   shape: "bellvest",   main: "#dcae66", trim: "#5b3a1c", under: "#fdf0d6", pattern: "leaves", hat: "trailhat" },
      { name: "luau",     shape: "bellshirt",  main: "#143a86", trim: "#f0382f", collar: "camp", pattern: "hibiscus", buttons: [348, 384], hat: "strawhat" },
      { name: "biker",    shape: "bellbiker",  main: "#2f2d2e", trim: "#d8cbb8", glasses: "sunnies" },
    ],
    hat: [
      { name: "ringcap",  shape: "ringedcap",   main: "#353335", trim: "#f8d432" },
      { name: "bluecap",  shape: "ringedcap",   main: "#3e63a0" },
      { name: "dinerhat", shape: "dinerhat",    main: "#fffaf0" },
      { name: "trailhat", shape: "trailhat",    main: "#e3b467", trim: "#8a5a2a" },
      { name: "strawhat", shape: "strawboater", main: "#f3c767", trim: "#16306e" },
    ],
    glasses: [
      { name: "sunnies", shape: "bigshades", main: "#232123" },
    ],
  },

  /* ---------- the blob with clear glasses ---------- */
  specs: {
    outfit: [
      { name: "palms",     shape: "bellshirt",  main: "#262425", trim: "#ecc98a", collar: "camp", pattern: "palms", buttons: [334, 372], glasses: "clear", shoes: "black" },
      { name: "chambray",  shape: "overjeans", over: "bellshirt", main: "#3b69b0", trim: "#ecd9b4", pattern: "crossthread", pockets: "big", tall: 52, buttons: [328, 362], under: "#fdf0d6", hat: "palmcap", glasses: "clear", shoes: "tan" },
      { name: "redfleece", shape: "overjeans", over: "bellzip", main: "#d5302a", trim: "#262425", yoke: "#2f2d2e", puffy: true, slits: "#d5302a", glasses: "clear", shoes: "blue" },
      { name: "quarterzip", shape: "overjeans", over: "bellzip", main: "#2a2829", trim: "#fdf0d6", edge: "#fdf0d6", half: true, logo: true, glasses: "clear", shoes: "gray" },
      { name: "tweed",     shape: "bellsuit",   main: "#dcbf94", trim: "#262425", shirt: "#b9c4b0", pattern: "tweed", button: "#8a7a68", glasses: "clear", shoes: "black" },
      { name: "pinkcoat",  shape: "overjeans", over: "belljacket", main: "#d77a80", trim: "#a34a55", under: "#3c6fae", underPattern: "plain", stud: "#fdf0d6", wide: true, hat: "palmcap", glasses: "clear", shoes: "tan" },
      { name: "limezip",   shape: "overjeans", over: "bellzip", main: "#3b3839", trim: "#fdf0d6", collar: "#b5cf3f", puffy: true, slits: "#b5cf3f", zip: "#b5cf3f", hat: "greencap", glasses: "clear", shoes: "tan" },
      { name: "booksweater", shape: "bellvneck", main: "#274170", trim: "#f0dcb4", glasses: "clear", shoes: "brown" },
      { name: "fishing",   shape: "bellfishing", main: "#a59a5c", trim: "#f0b070", under: "#a8592c", hat: "treecap", glasses: "clear", shoes: "tan" },
      { name: "cozy",      shape: "bellzip",    main: "#403d3e", trim: "#fdf0d6", puffy: true, half: true, logo: true, glasses: "clear", shoes: "socks" },
    ],
    hat: [
      { name: "palmcap",  shape: "picturecap", main: "#65503f", trim: "#fdeccb", picture: "palm" },
      { name: "greencap", shape: "picturecap", main: "#65763f", trim: "#a9c04a" },
      { name: "treecap",  shape: "picturecap", main: "#46582f", trim: "#8fa845", picture: "trees" },
    ],
    glasses: [
      { name: "clear", shape: "clearframes", main: "#efe6d6" },
    ],
    shoes: [
      { name: "black", shape: "workshoes", main: "#3a3738" },
      { name: "tan",   shape: "workshoes", main: "#c9a678" },
      { name: "blue",  shape: "workshoes", main: "#3c6fae" },
      { name: "gray",  shape: "workshoes", main: "#c9c8c6" },
      { name: "brown", shape: "workshoes", main: "#84512f" },
      { name: "socks", shape: "toesocks",  main: "#f3e8d2", trim: "#d9574a" },
    ],
  },

  /* ---------- the fluffy dog ---------- */
  aussie: {
    outfit: [
      { name: "collar",    shape: "auscollar",    main: "#5fa8a6", trim: "#f2617f" },
      { name: "puffer",    shape: "auspuffer",    main: "#fa5c8c", trim: "#a7a3a0" },
      { name: "harness",   shape: "ausharness",   main: "#2f5a8f", trim: "#b9b7b4" },
      { name: "ribbon",    shape: "ausribbon",    main: "#8a2440", trim: "#de3a24" },
      { name: "raincoat",  shape: "ausraincoat",  main: "#fbcb22", trim: "#8d9296" },
      { name: "princess",  shape: "ausprincess",  main: "#f98bb0", trim: "#fdeed3", hat: "tiara" },
      { name: "snowy",     shape: "aussnowy",     main: "#7fa5bd", trim: "#fdeed3", hat: "beanie" },
      { name: "bandana",   shape: "ausbandana",   main: "#cc2a1f", trim: "#fdeed3", hat: "ranchhat" },
      { name: "butterfly", shape: "ausbutterfly", main: "#b184cf", trim: "#fdd9ad", hat: "feelers" },
      { name: "pajamas",   shape: "auspajamas",   main: "#26346f", trim: "#f3c46a" },
    ],
    hat: [
      { name: "tiara",    shape: "austiara",   main: "#fdeed3", trim: "#f2617f" },
      { name: "beanie",   shape: "ausbeanie",  main: "#c987a6", trim: "#d8a3a6" },
      { name: "ranchhat", shape: "ausranchhat", main: "#c98a44", trim: "#6d4122" },
      { name: "feelers",  shape: "ausfeelers", main: "#b184cf" },
    ],
  },
};

/* What each one wears the very first time, and when an outfit is taken off */
const FIRST_LOOK = {
  shaggy:   { outfit: "tunic", hat: null, shoes: null },
  mustache: { outfit: "flowers", hat: "navycap", mustache: "mustache", glasses: null, shoes: null },
  sunglasses: { outfit: "sunset", hat: null, hair: null, glasses: "sunnies", shoes: null },
  curly: { outfit: "folk", hat: null, glasses: null, shoes: null },
  chihuahua: { outfit: "collar", hat: null, glasses: null, shoes: null },
  goatee: { outfit: "stripes", hat: null, glasses: null },
  catglasses: { outfit: "zip", hat: "leopardband", glasses: "leopard", shoes: null },
  beard:   { outfit: "canvas", hat: null, shoes: "brown" },
  golfer:  { outfit: "dots", hat: "graycap", glasses: "greenframes" },
  wavy:    { outfit: "brown", glasses: null },
  stubble: { outfit: "flannel", glasses: "sunnies", shoes: null },
  redhead: { outfit: "sundress", hat: null, hair: null, glasses: "greenshades", shoes: null },
  jolly:   { outfit: "stripes", hat: null, glasses: null },
  specs:   { outfit: "palms", hat: null, glasses: "clear", shoes: "black" },
  aussie:  { outfit: "collar", hat: null },
};

/* The shirt for when no outfit is picked */
const PLAIN_OUTFIT = {
  shaggy: WARDROBE.shaggy.outfit[0],
  mustache: WARDROBE.mustache.outfit[0],
  sunglasses: WARDROBE.sunglasses.outfit[3],
  curly: WARDROBE.curly.outfit[0],
  chihuahua: WARDROBE.chihuahua.outfit[0],
  goatee: WARDROBE.goatee.outfit[0],
  catglasses: WARDROBE.catglasses.outfit[0],
  beard: WARDROBE.beard.outfit[0],
  golfer: WARDROBE.golfer.outfit[0],
  wavy: WARDROBE.wavy.outfit[0],
  stubble: WARDROBE.stubble.outfit[0],
  redhead: WARDROBE.redhead.outfit[0],
  jolly: WARDROBE.jolly.outfit[0],
  specs: WARDROBE.specs.outfit[0],
  aussie: WARDROBE.aussie.outfit[0],
};

/* The tabs. "picture" is the item shown on the tab, "lists" is what is inside. */
const TABS = {
  shaggy: [
    { name: "outfit", picture: "safari", lists: ["outfit"] },
    { name: "hat", picture: "redcap", lists: ["hat"] },
    { name: "shoes", picture: "redsneakers", lists: ["shoes"] },
  ],
  mustache: [
    { name: "outfit", picture: "flowers", lists: ["outfit"] },
    { name: "hat", picture: "navycap", lists: ["hat"] },
    { name: "mustache", picture: "mustache", lists: ["mustache", "glasses"] },
    { name: "shoes", picture: "slides", lists: ["shoes"] },
  ],
  sunglasses: [
    { name: "outfit", picture: "sunset", lists: ["outfit"] },
    { name: "hat", picture: "cowgirl", lists: ["hat", "hair"] },
    { name: "glasses", picture: "sunnies", lists: ["glasses"] },
    { name: "shoes", picture: "pinksneakers", lists: ["shoes"] },
  ],
  curly: [
    { name: "outfit", picture: "folk", lists: ["outfit"] },
    { name: "hat", picture: "strawhat", lists: ["hat", "glasses"] },
    { name: "shoes", picture: "slippers", lists: ["shoes"] },
  ],
  chihuahua: [
    { name: "outfit", picture: "collar", lists: ["outfit"] },
    { name: "hat", picture: "cowboyhat", lists: ["hat"] },
    { name: "glasses", picture: "sunnies", lists: ["glasses", "shoes"] },
  ],
  goatee: [
    { name: "outfit", picture: "stripes", lists: ["outfit"] },
    { name: "hat", picture: "explorerhat", lists: ["hat", "glasses"] },
  ],
  catglasses: [
    { name: "outfit", picture: "zip", lists: ["outfit"] },
    { name: "hat", picture: "safarihat", lists: ["hat"] },
    { name: "glasses", picture: "leopard", lists: ["glasses", "shoes"] },
  ],
  beard: [
    { name: "outfit", picture: "redplaid", lists: ["outfit"] },
    { name: "hat", picture: "helmet", lists: ["hat", "shoes"] },
  ],
  golfer: [
    { name: "outfit", picture: "checks", lists: ["outfit"] },
    { name: "hat", picture: "golfcap", lists: ["hat"] },
    { name: "glasses", picture: "sunnies", lists: ["glasses"] },
  ],
  wavy: [
    { name: "outfit", picture: "autumn", lists: ["outfit"] },
    { name: "glasses", picture: "shades", lists: ["glasses"] },
  ],
  stubble: [
    { name: "outfit", picture: "rocket", lists: ["outfit"] },
    { name: "glasses", picture: "sunnies", lists: ["glasses", "shoes"] },
  ],
  redhead: [
    { name: "outfit", picture: "sundress", lists: ["outfit"] },
    { name: "hat", picture: "bow", lists: ["hat", "hair"] },
    { name: "glasses", picture: "greenshades", lists: ["glasses", "shoes"] },
  ],
  jolly: [
    { name: "outfit", picture: "redzip", lists: ["outfit"] },
    { name: "hat", picture: "trailhat", lists: ["hat", "glasses"] },
  ],
  specs: [
    { name: "outfit", picture: "palms", lists: ["outfit"] },
    { name: "hat", picture: "palmcap", lists: ["hat"] },
    { name: "glasses", picture: "clear", lists: ["glasses", "shoes"] },
  ],
  aussie: [
    { name: "outfit", picture: "collar", lists: ["outfit"] },
    { name: "hat", picture: "ranchhat", lists: ["hat"] },
  ],
};


/* ============================================================
   THE DRAWINGS for each shape. Every one is drawn on the same
   body (see blob.js), so it fits any character with that body.
   In each one, "main" and "trim" are the colors from the list.
   ============================================================ */

/* Every outfit shares these outlines */
const HEM = "C392,304 420,336 429,372 C438,414 406,438 360,442 C316,446 268,447 223,447 C178,447 130,446 86,442 C40,438 8,414 17,372 C26,336 54,304 77,278Z";
const ROUND_LINE = "M77,278 C130,313 316,313 371,280";
const V_LINE = "M77,278 C120,296 180,314 222,342 C264,314 330,296 371,280";
const ROUND_NECK = ROUND_LINE + " " + HEM, V_NECK = V_LINE + " " + HEM;

const button = (x, y, color, r = 7) => dot(x, y, r, color, 5);

/* A knitted band: color, black edges, and rib lines */
const knit = (d, color, dark, width) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width + 11}"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/><path d="${d}" fill="none" stroke="${dark}" stroke-width="${width}" stroke-dasharray="4 14"/>`;

/* A fluffy ball */
function pompom(x, y, r, color, dark) {
  const n = 12, bumps = [...Array(n)].map((_, i) => { const a = i / n * Math.PI * 2; return [x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8]; });
  return bumps.map(([a, b]) => dot(a, b, r * .28, color, 10)).join("") + dot(x, y, r * .85, color) + bumps.map(([a, b]) => dot(a, b, r * .28, color)).join("") +
    [0, 1, 2, 3, 4, 5].map(i => pen(`M${x + Math.cos(i) * r * .45},${y + Math.sin(i) * r * .45} l${Math.cos(i * 1.7) * r * .25},${Math.sin(i * 1.7) * r * .25}`, dark, 4)).join("");
}

const snowflake = (x, y, r, color, width) => [0, 45, 90, 135].map(a => { const c = Math.cos(a * Math.PI / 180) * r, s = Math.sin(a * Math.PI / 180) * r; return pen(`M${x - c},${y - s} L${x + c},${y + s}`, color, width); }).join("");

/* Camouflage: wavy blobs scattered the same way every time */
function camo() {
  let art = "";
  for (let i = 0; i < 34; i++) {
    const x = (i * 97) % 460 - 5, y = 268 + (i * 53) % 185, w = 24 + (i * 7) % 14;
    const color = ["#2f3a20", "#cda75c", "#56592c"][i % 3];
    art += `<g fill="${color}"><ellipse cx="${x}" cy="${y}" rx="${w}" ry="13"/><ellipse cx="${x + w * .7}" cy="${y + 8}" rx="${w * .7}" ry="11"/><ellipse cx="${x - w * .6}" cy="${y - 6}" rx="${w * .55}" ry="10"/></g>`;
  }
  return art;
}

const hibiscus = (x, y, size, color) => move(`<g fill="${color}" stroke="${INK}" stroke-width="7">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-24" rx="19" ry="23" transform="rotate(${a})"/>`).join("")}</g>
  <g fill="${color}">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-24" rx="19" ry="23" transform="rotate(${a})"/>`).join("")}</g>${[0, 72, 144, 216, 288].map(a => `<path d="M0,-6 V-20" stroke="#c9432c" stroke-width="4" stroke-linecap="round" transform="rotate(${a})"/>`).join("")}
  ${pen("M0,0 Q-2,-24 -8,-46", "#f6c23c", 6)}${dot(-12, -48, 5, "#f6c23c")}${dot(-4, -52, 5, "#f6c23c")}`, x, y, 0, size);
const jungleLeaf = (x, y, turn, size = 1) => move(paint("M0,34 C-34,30 -40,-6 -22,-26 C-12,-36 -4,-30 0,-24 C4,-30 12,-36 22,-26 C40,-6 34,30 0,34Z", "#3cb3a0") + pen("M0,30 V-18 M-36,2 L-14,8 M36,2 L14,8 M-32,20 L-13,20 M32,20 L13,20 M-28,-16 L-11,-5 M28,-16 L11,-5", "#1a2434", 4), x, y, turn, size);

function monster(x, color, body) {
  return move(`<path d="${body}" fill="${color}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${dot(-9, -6, 9, "#fff", 3.5) + dot(9, -6, 9, "#fff", 3.5) + dot(-8, -5, 4, INK) + dot(8, -5, 4, INK)}${pen("M-6,10 Q0,15 6,10", INK, 3.5)}`, x, 374);
}
const SPIKY = [...Array(28)].map((_, i) => { const a = i / 28 * Math.PI * 2, r = i % 2 ? 28 : 38; return (i ? "L" : "M") + (Math.cos(a) * r).toFixed(1) + "," + (Math.sin(a) * r * .9).toFixed(1); }).join("") + "Z";

function checkeredFlag() {
  const at = (u, v) => `${(196 + u * 100 - v * 12).toFixed(1)},${(332 + v * 62 + Math.sin(u * 6.3) * 7).toFixed(1)}`;
  let cells = "";
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) cells += `<polygon points="${at(i / 5, j / 4)} ${at((i + 1) / 5, j / 4)} ${at((i + 1) / 5, (j + 1) / 4)} ${at(i / 5, (j + 1) / 4)}" fill="${INK}"/>`;
  const edge = [0, .2, .4, .6, .8, 1], outline = [...edge.map(u => at(u, 0)), ...edge.reverse().map(u => at(u, 1))].join(" ");
  return `<polygon points="${outline}" fill="#fffaf0"/>${cells}<polygon points="${outline}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + tube("M194,326 L168,418", "#f6c23c", 8, 8);
}

/* Helmet: a ring around the face, so the middle is a hole */
const HELMET_HOLE = "M224,76 C312,76 362,128 362,192 C362,262 306,304 224,304 C142,304 86,262 86,192 C86,128 136,76 224,76Z";
const HELMET = "M224,36 C338,36 406,104 406,190 C406,282 330,334 224,334 C118,334 42,282 42,190 C42,104 110,36 224,36Z";

const SHAPES = {
  /* ---------- outfits ---------- */
  tunic: ({ main, trim }) =>
    solid("M77,278 C105,297 150,310 188,314 Q194,316 197,322 L213,350 L230,321 Q233,316 240,316 C290,312 335,299 371,280 " + HEM, main) +
    pen("M80,299 C105,319 145,327 181,332 M250,333 C300,331 345,315 373,298", "#6a661f", 5) + paint("M180,330 C184,342 190,351 199,355 C186,353 180,344 180,330Z", INK) +
    pen("M212,351 C204,370 203,396 208,406 Q213,411 238,409", INK, 6) + button(239, 350, trim) + button(229, 383, trim),

  skeleton: ({ main, trim }) => {
    const ribs = "M224,344 C176,342 136,330 112,310 M224,374 C172,374 138,366 118,348 M224,402 C178,406 144,402 122,388", bones = "M86,316 L58,392";
    const knobs = [[78, 310], [94, 316], [50, 390], [66, 398]];
    const half = both(pen(ribs, "#7cc4dc", 19) + pen(bones, "#7cc4dc", 17) + knobs.map(([x, y]) => dot(x, y, 12, "#7cc4dc")).join("") + pen(ribs, trim, 13) + pen(bones, trim, 11) + knobs.map(([x, y]) => dot(x, y, 9, trim)).join(""));
    return solid(ROUND_NECK, main) + half + [320, 346, 372, 398, 422].map(y => `<rect x="207" y="${y - 11}" width="34" height="22" rx="9" fill="${trim}" stroke="#7cc4dc" stroke-width="3"/>`).join("");
  },

  racer: ({ main, trim }) =>
    solid(ROUND_NECK, main, { inside: pen("M70,286 C130,325 316,325 378,288", trim, 13) + pen("M64,300 C130,342 316,342 386,302", INK, 4) + both(pen("M10,372 Q46,396 80,396 M4,400 Q40,420 72,420", trim, 13)) }) +
    both(pen("M84,372 Q76,400 70,432", INK, 7)) + checkeredFlag() + pen("M150,346 l-16,-12 M146,368 l-20,-2 M148,390 l-16,8 M310,346 l16,-12 M314,368 l20,-2 M310,390 l16,8", "#f6c23c", 7),

  monsters: ({ main, trim }) =>
    solid(ROUND_NECK, main, { inside: knit("M24,428 C150,442 300,442 424,428", trim, "#3f6322", 24) + both(knit("M8,384 L76,412", trim, "#3f6322", 24)) }) +
    both(pen("M84,384 Q78,404 74,420", INK, 7)) + `<path d="${ROUND_LINE}" fill="none" stroke="${INK}" stroke-width="35" stroke-linecap="round"/><path d="${ROUND_LINE}" fill="none" stroke="${trim}" stroke-width="22"  stroke-linecap="round"/><path d="${ROUND_LINE}" fill="none" stroke="#3f6322" stroke-width="22" stroke-dasharray="4 16"/>` +
    monster(134, "#e2432a", "M-36,22 C-38,8 -30,2 -27,-8 C-20,-34 20,-34 27,-8 C30,2 38,8 36,22 Q27,31 17,24 Q0,27 -17,24 Q-27,31 -36,22Z") + monster(224, "#3f7fc0", SPIKY) +
    monster(314, "#f6b92f", "M-32,24 C-36,8 -26,2 -23,-12 L-22,-34 L-10,-27 Q0,-30 10,-27 L22,-34 L23,-12 C26,2 36,8 32,24 Q22,30 14,24 Q0,30 -14,24 Q-22,30 -32,24Z") +
    pen("M96,322 l8,14 M80,336 l12,8", "#e2432a", 5) + pen("M352,322 l-8,14 M368,336 l-12,8", "#3f7fc0", 5),

  space: ({ main, trim }) =>
    both(solid("M80,300 L26,316 V380 L62,392Z", main) + solid("M8,276 C28,294 34,330 31,380 Q8,400 -15,380 C-18,330 -12,294 8,276Z", main, { inside: paint("M-24,260 H40 V322 H-24Z", "#ee5a30") + paint("M-24,322 H40 V338 H-24Z M-24,366 H40 V400 H-24Z", trim) + pen("M-24,340 H40 M-24,366 H40", INK, 4) })) +
    solid(ROUND_NECK, main, { inside: solid("M30,404 C150,422 300,422 418,404 V460 H30Z", trim, { edge: 7 }) + both(tube("M88,288 C74,340 58,390 52,440", trim, 13)) + solid("M190,416 H258 V460 H190Z", trim === "#7d4fa3" ? "#fff3d9" : main, { edge: 7 }) }) +
    solid("M104,300 C160,322 290,322 344,300 L338,340 L298,364 L272,402 H176 L150,364 L110,340Z", "#b3cb22", { edge: 8 }) + dot(184, 352, 13, "#2f63b5", 5) + dot(224, 352, 13, "#e2432a", 5) + dot(264, 352, 13, "#2f63b5", 5),

  gator: ({ main, trim }) =>
    solid(ROUND_NECK, main) + pen("M92,322 l14,-8 l-4,14 l14,-4 l-8,14 M62,384 l16,-6 l-4,12 l18,-4 l-2,12 M234,322 l12,8 l4,-10 l10,14 M352,318 l12,4 l-4,10 l16,2 M352,392 l12,-10 l4,12 l14,-10 M96,414 l12,-6 l4,10 l12,-4", trim, 6) +
    paint("M322,312 A28,28 0 1 0 346,352 A25,25 0 0 1 322,312Z", "#f6c23c", `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`) +
    paint("M136,368 H196 V388 H136Z", "#7d2a20") +
    paint("M112,350 Q112,334 130,338 Q136,326 148,336 L186,352 Q188,334 202,340 Q214,332 220,350 L230,344 L236,354 L248,350 L254,360 L266,357 L272,366 L284,364 L290,371 Q314,372 334,366 C322,392 296,398 274,398 L278,416 H256 L250,402 H216 L212,416 H190 L190,402 C164,404 140,402 128,390 Q130,380 144,382 L190,384 Q196,376 186,370 L132,366 Q114,362 112,350Z", "#5c9a34", `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`) +
    paint("M126,366 l5,9 l5,-8 l5,10 l5,-9 l5,10 l5,-9 l5,10 l5,-9 l5,9 l5,-8Z M144,383 l5,-8 l5,8 l5,-8 l5,8 l5,-8 l5,8Z", "#fff") + dot(197, 349, 8, "#fff", 4) + dot(213, 349, 8, "#fff", 4) + dot(196, 350, 3.5, INK) + dot(212, 350, 3.5, INK) + dot(122, 345, 2.5, INK),

  camo: ({ main, trim }) =>
    solid(ROUND_NECK, main, { inside: camo() }) +
    solid("M88,262 C46,266 34,304 58,326 C116,330 172,344 222,362 C274,344 334,330 390,326 C414,304 402,266 362,262 C336,298 276,318 224,342 C174,318 114,298 88,262Z", main, { inside: camo() }) +
    [182, 264].map(x => tube(`M${x},352 V402`, trim, 9) + dot(x, 410, 9, trim, 5)).join(""),

  snowcoat: ({ main, trim }) =>
    solid(ROUND_NECK, main) + pen("M74,298 C130,336 316,336 376,300", "#3b5620", 5) + solid("M200,312 H248 V384 Q248,392 240,392 H208 Q200,392 200,384Z", main, { edge: 7 }) + button(224, 334, "#f6c23c", 9) + button(224, 366, "#f6c23c", 9) +
    both(solid("M80,356 C60,378 70,426 116,426 C152,426 166,400 162,376 C162,362 146,360 142,370 L134,340Z", trim, { edge: 9 }) + solid("M66,346 Q60,330 74,324 L116,310 Q130,308 134,322 L138,336 Q140,346 128,350 L88,366 Q74,370 70,358Z", "#c3c9dc", { edge: 8, inside: pen("M84,322 L92,362 M98,316 L106,356 M112,312 L122,352", "#8e96b0", 4) }) + snowflake(114, 394, 19, "#fff", 6)),

  overalls: ({ main, trim }) =>
    solid(ROUND_NECK, trim, { inside: both(solid("M-10,362 L78,386 L70,460 H-10Z", main, { edge: 8 })) + solid("M126,332 H322 C330,380 356,412 372,460 H76 C92,412 118,380 126,332Z", main, { edge: 9 }) }) +
    both(solid("M104,291 L134,300 L146,350 H110Z", main, { edge: 9 }) + dot(128, 350, 15, "#f6c23c", 7)) +
    solid("M162,362 H286 L280,408 Q278,418 266,418 H182 Q170,418 168,408Z", main, { edge: 7 }) + pen("M174,374 H274 L270,402 Q268,407 262,407 H186 Q180,407 178,402Z", trim === "#dd3627" ? "#dfe9f6" : trim, 4, 'stroke-dasharray="9 9"'),

  soccer: ({ main, trim }) =>
    solid(V_NECK, main, { inside: `<path d="${V_LINE}" transform="translate(0,7)" fill="none" stroke="${trim}" stroke-width="28"/>` + both(pen("M106,302 L64,384 M84,300 L42,384", trim, 10) + pen("M40,390 L84,398", trim, 9)) }) + `<path d="${V_LINE}" transform="translate(0,22)" fill="none" stroke="${INK}" stroke-width="5"/>` + both(pen("M100,372 L88,402", INK, 6)) +
    solid("M278,342 Q296,346 306,336 Q316,346 334,342 C338,376 326,394 306,404 C286,394 274,376 278,342Z", "#fff3d9", { edge: 8, inside: paint("M260,330 H306 V368 H260Z M306,368 H350 V410 H306Z", "#ee5a30") }),

  tropical: ({ main, trim }) =>
    solid(V_NECK, main, { inside: jungleLeaf(166, 404, 150) + jungleLeaf(286, 392, 200) + jungleLeaf(34, 412, 60, .8) + jungleLeaf(410, 412, -60, .8) + jungleLeaf(86, 316, 40, .7) + jungleLeaf(118, 440, 20, .7) + jungleLeaf(330, 440, -20, .7) + hibiscus(94, 372, 1, trim) + hibiscus(352, 372, 1, trim) }) +
    pen("M222,344 V444", INK, 7) + button(236, 372, "#fffaf0", 9) + button(236, 414, "#fffaf0", 9) +
    solid("M78,279 C120,296 180,314 222,342 L196,364 L158,332 L148,342 Q96,318 78,279Z", main, { edge: 8, inside: jungleLeaf(134, 316, 100, .8) + hibiscus(196, 340, .6, trim) }) + solid("M370,281 C330,296 264,314 222,342 L250,364 L288,332 L298,342 Q350,318 370,281Z", main, { edge: 8, inside: jungleLeaf(312, 316, 260, .8) + hibiscus(250, 340, .6, trim) }),

  /* ---------- hats ---------- */
  wizard: ({ main, trim }) =>
    solid("M118,80 C156,30 168,-54 214,-78 C262,-100 338,-66 346,-18 C348,8 326,10 320,-8 C314,-28 294,-34 278,-28 C302,0 318,40 332,80Z", main) + badgeStar(224, -40, 25, "#ffe9a8") + badgeStar(182, 14, 24, "#ffe9a8") + paint("M268,-6 A27,27 0 1 0 292,36 A23,23 0 0 1 268,-6Z", "#ffe08a", `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`) +
    both(dot(66, 54, 40, "#2b2829", 11) + pen("M44,42 Q50,30 62,26", "#575055", 6)) +
    solid("M24,170 C14,98 120,60 224,60 C328,60 434,98 424,170 C404,118 316,96 224,96 C132,96 44,118 24,170Z", main) +
    `<path d="M116,72 C180,48 268,48 334,72" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round"/><path d="M116,72 C180,48 268,48 334,72" fill="none" stroke="${trim}" stroke-width="15" stroke-linecap="round"/>` + [130, 154, 178, 202, 226, 250, 274, 298, 320].map(x => { const y = 72 - (1 - ((x - 225) / 109) ** 2) * 18; return pen(`M${x - 5},${y + 7} L${x + 5},${y - 7}`, "#a86f10", 4); }).join(""),

  helmet: ({ main, trim }) =>
    both(`<ellipse cx="36" cy="188" rx="25" ry="50" fill="${trim}" stroke="${INK}" stroke-width="11"/><ellipse cx="29" cy="188" rx="12" ry="29" fill="#ee5a30" stroke="${INK}" stroke-width="6"/>`) +
    `<path d="${HELMET} ${HELMET_HOLE}" fill="${main}" fill-rule="evenodd" stroke="${INK}" stroke-width="11"/>` + pen("M66,150 C80,100 110,72 140,60", "#a07ac4", 6) +
    tube("M206,46 Q224,34 244,46", trim, 18, 11) + both(move(`<ellipse rx="70" ry="38" fill="${trim}" stroke="${INK}" stroke-width="11"/><ellipse rx="48" ry="21" fill="#6b4330" stroke="${INK}" stroke-width="7"/>${pen("M-22,6 L-4,-10 M-6,8 L12,-10", "#94694f", 6)}`, 138, 42, -17)),

  horns: ({ main, trim }) => {
    const sequins = [...Array(70)].map((_, i) => dot(62 + (i % 9) * 10 + (Math.floor(i / 9) % 2) * 5, -18 + Math.floor(i / 9) * 16, 5.5, i % 11 === 3 ? trim : ["#f0634c", "#b3261a", "#e2432a"][i % 3])).join("");
    return tube("M96,116 C132,48 316,48 352,116", main, 16, 11) + both(solid("M88,108 C58,66 62,4 124,-20 C112,20 116,44 146,62 C132,84 112,98 88,108Z", main, { inside: sequins }));
  },

  snowhat: ({ main, trim }) =>
    pompom(224, -42, 44, main, "#e3cb98") + solid("M66,130 C66,34 146,-6 224,-6 C302,-6 382,34 382,130Z", main) + snowflake(224, 40, 25, trim, 9) + snowflake(142, 56, 22, trim, 8) + snowflake(306, 56, 22, trim, 8) +
    `<path d="M42,150 C110,84 338,84 406,150" fill="none" stroke="${INK}" stroke-width="51" stroke-linecap="round"/><path d="M42,150 C110,84 338,84 406,150" fill="none" stroke="${trim}" stroke-width="40" stroke-linecap="round"/><path d="M42,150 C110,84 338,84 406,150" fill="none" stroke="#1d3f7d" stroke-width="38" stroke-dasharray="5 19"/>`,

  cap: ({ main, trim, letter }) =>
    dot(262, -32, 14, main, 10) + solid("M108,70 C116,2 180,-30 250,-30 C358,-30 426,42 420,148 C390,154 356,148 334,138Z", main) + pen("M300,-18 C330,20 338,70 330,110", "#9c2616", 5) +
    solid("M112,64 C58,66 10,88 16,122 C20,146 46,150 62,138 C116,104 236,98 336,142 C288,84 194,54 112,64Z", main) + paint("M32,120 C38,102 76,92 128,96 C98,102 76,114 56,132 C44,140 32,134 32,120Z", "#9c2616") +
    dot(212, 20, 37, trim, 7) + `<text x="212" y="22" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900" font-size="56" text-anchor="middle" dominant-baseline="central" fill="#b52c1b">${letter || ""}</text>`,

  /* ---------- shoes (with a bit of leg) ---------- */
  sneakers: ({ main, trim, socks, wave }, skin) => both(
    solid("M118,420 V470 H176 V420Z", socks ? "#fffaf0" : skin, { inside: socks ? pen("M110,446 H184", socks, 7) : "" }) +
    solid("M80,480 Q78,503 104,503 H172 Q186,503 185,480Z", "#fffaf0", { edge: 9 }) +
    solid("M80,484 C82,464 106,464 122,450 Q150,458 182,448 Q190,466 185,486 Q130,492 80,484Z", main, { edge: 9, inside: paint("M150,440 L164,496 H190 V440Z", trim) + pen("M150,440 L164,496", INK, 4) }) + (wave ? pen("M136,486 Q146,470 156,476 T180,464", wave, 6) : "") + pen("M112,464 L132,474 M124,456 L144,468", "#fff3d9", 6)),

  clogs: ({ main, trim }, skin) => both(
    solid("M118,420 V470 H176 V420Z", skin) + solid("M78,482 C78,450 112,446 140,446 C174,446 188,460 186,484 Q184,503 132,503 Q78,503 78,482Z", main, { edge: 9 }) +
    [[100, 476], [118, 464], [120, 484], [138, 474], [142, 458], [158, 466], [156, 484]].map(([x, y]) => dot(x, y, 4.5, trim)).join("")),
};

/* Face paint that comes with an outfit. The dark eye sockets only show around an open eye, so a closed one can still be seen. */
const eyesOpen = face => ["happy", "sleepy", "chewing"].includes(face) ? [false, false] : (EXPRESSIONS[face]?.lids || [0, 0]).map(closed => closed < 1);
const FACE_PAINT = {
  skeleton: face => {
    const puffs = [[108, 240], [114, 264], [134, 284], [162, 297], [192, 304], [224, 306], [256, 304], [286, 297], [314, 284], [334, 264], [340, 240]].map(([x, y]) => dot(x, y, 18, "#fffaf0")).join("");
    const [left, right] = eyesOpen(face), eyes = (left ? `<ellipse cx="162" cy="193" rx="51" ry="42" fill="${INK}"/>` : "") + (right ? `<ellipse cx="274" cy="191" rx="52" ry="42" fill="${INK}"/>` : "");
    return puffs + paint("M110,90 H338 L340,240 L330,270 L286,298 H162 L118,270 L108,240Z", "#fffaf0") + eyes + paint("M218,206 C210,218 200,232 208,236 Q214,238 218,231 Q222,238 229,236 C237,232 227,218 218,206Z", INK);
  },
};

/* Which part of the hair shows under each hat, so none pokes through */
const TUCKS_HAIR = {
  wizard:  "M-40,168 H26 C36,110 130,78 224,78 C318,78 412,110 422,168 H490 V500 H-40Z",
  helmet:  HELMET_HOLE,
  snowhat: "M-40,152 H42 C110,86 338,86 406,152 H490 V500 H-40Z",
  cap:     "M-40,128 H60 C116,96 236,92 336,138 L420,146 H490 V500 H-40Z",
};

/* Parts of a hat that go behind the hair */
const BEHIND_HAIR = {};
const DRAWN_BEHIND = new Set();          // items that go behind the hair completely
const DRAWN_IN_FRONT = new Set();        // shoes that go in front of the clothes

/* The part of the drawing each button zooms in on */
const CLOSE_UP = {
  racer: "4 262 440 196", safari: "4 262 440 196", wizard: "6 -100 436 280", helmet: "-2 -14 452 360", horns: "56 -34 336 170", snowhat: "18 -98 412 270", cap: "4 -58 430 220",
  sneakers: "68 408 128 104", clogs: "68 408 128 104",
};
