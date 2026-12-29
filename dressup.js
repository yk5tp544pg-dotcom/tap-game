/* ============================================================
   THE DRESS-UP SCREEN. Picture tabs along the top, items below.
   An outfit comes with its own hat, glasses, and shoes, and the
   other tabs swap them. Tap something again to take it off.
   The mustache stays however it was left when outfits change.
   Clothes with a lock are won by playing (progress.js).
   Tap the blob to hear a random sound. The arrow goes to the levels.
   ============================================================ */

/* ---------- Remember what each blob is wearing on this device ---------- */

const LOOK_SAVE = { shaggy: "snack-blob-dressup", mustache: "snack-blob-dressup-mustache", sunglasses: "snack-blob-dressup-sunglasses", curly: "snack-blob-dressup-curly", chihuahua: "snack-blob-dressup-chihuahua",
                    goatee: "snack-blob-dressup-goatee", catglasses: "snack-blob-dressup-catglasses",
                    beard: "snack-blob-dressup-beard", golfer: "snack-blob-dressup-golfer", wavy: "snack-blob-dressup-wavy", stubble: "snack-blob-dressup-stubble", redhead: "snack-blob-dressup-redhead", jolly: "snack-blob-dressup-jolly", specs: "snack-blob-dressup-specs", aussie: "snack-blob-dressup-aussie" };
/* When an outfit is changed for a new one, anyone who had won the old one gets the new one too (progress.js),
   and anyone who was wearing the old one is wearing the new one */
const REPLACED = {
  shaggy: [["outfit:racer", "outfit:sorcerer"]],
  curly: [["outfit:gardenqueen", "outfit:petalgown"], ["hat:petalcrown", "hat:flowercrown"]], sunglasses: [["outfit:starracer", "outfit:pinkgown"], ["hat:racegoggles", "hat:jewelcrown"]],
  mustache: [["outfit:pitcrew", "outfit:greenoveralls"], ["hat:railcap", "hat:greencap"]], catglasses: [["outfit:toadstooldress", "outfit:swampdress"], ["hat:toadstool", "hat:swampcap"]],
  beard: [["outfit:goodking", "outfit:bluevest"], ["hat:bigcrown", "hat:bluemushroom"]], golfer: [["outfit:champion", "outfit:gorilla"], ["hat:racehelmet", "hat:gorillahood"]],
  wavy: [["outfit:inventor", "outfit:turtle"], ["hat:brassgoggles", "hat:turtlehood"]], stubble: [["outfit:dinosaur", "outfit:raccoon"], ["hat:dinohood", "hat:raccoonhat"]],
  redhead: [["outfit:starempress", "outfit:stargown"], ["hat:startiara", "hat:starcrown"]], specs: [["outfit:blockbuilder", "outfit:shellinventor"], ["hat:hardhat", "hat:tealgoggles"]],
  goatee: [["outfit:schemer", "outfit:karter"], ["hat:schemerhat", "hat:kartcap"]], jolly: [["outfit:overallstar", "outfit:redvest"], ["hat:spinnercap", "hat:redmushroom"]],
  aussie: [["outfit:kartpup", "outfit:mushroomdress"], ["hat:pupgoggles", "hat:pinkmushroom"]], chihuahua: [["outfit:pupqueen", "outfit:pupdino"], ["hat:pupcrown", "hat:dinohat"]],
};
const newName = (who, slot, name) => findItem(who, slot, name) ? name : REPLACED[who]?.find(([had]) => had === `${slot}:${name}`)?.[1].split(":")[1] ?? name;

const looks = {};
for (const who in WARDROBE) {
  looks[who] = { ...FIRST_LOOK[who] };
  try {
    const saved = JSON.parse(localStorage.getItem(LOOK_SAVE[who])) || {};
    if (newName(who, "outfit", saved.outfit) !== saved.outfit) for (const slot of ["shoes", "glasses"]) if (slot in WARDROBE[who] && saved[slot] !== undefined) saved[slot] = findItem(who, "outfit", newName(who, "outfit", saved.outfit))[slot] || null;
    for (const slot in saved) if (WARDROBE[who][slot]) saved[slot] = newName(who, slot, saved[slot]);
    for (const slot in WARDROBE[who]) if ((saved[slot] === null && slot !== "outfit") || findItem(who, slot, saved[slot])) looks[who][slot] = saved[slot];
  } catch (e) { /* nothing saved yet */ }
}

/* He used to have his mustache on from the start, so it was saved without anybody picking it.
   It comes off once, and only that. After this, it stays however it is left. */
try {
  if (!localStorage.getItem("snack-blob-stubble")) {
    looks.mustache.mustache = FIRST_LOOK.mustache.mustache;
    if (localStorage.getItem(LOOK_SAVE.mustache)) localStorage.setItem(LOOK_SAVE.mustache, JSON.stringify(looks.mustache));
    localStorage.setItem("snack-blob-stubble", "1");
  }
} catch (e) { /* private browsing */ }

function saveLook(who) {
  try { localStorage.setItem(LOOK_SAVE[who], JSON.stringify(looks[who])); } catch (e) { /* private browsing */ }
}

/* Some levels dress everybody up while they are there ("everyone: true" in levels.js).
   It is only for show: nothing here is saved, and their own clothes are back on as soon as they leave. */
let dressedFor = null;                                // the level's theme, or null
function lookNow(who) {
  const costume = dressedFor?.everyone && findItem(who, "outfit", dressedFor.outfits[who]);
  if (!costume) return looks[who];
  return { ...wholeLook(costume, who), ...("mustache" in looks[who] && { mustache: looks[who].mustache }) };
}

/* ---------- Drawing ---------- */

function drawDoll(face) {
  $("doll").innerHTML = blobPicture(character, looks[character], face, dollZoom(character));
  $("doll").className = "is-" + face;
}

/* Show some faces in order, then go back to the smirk */
let timer = 0;
function act(...steps) {
  clearTimeout(timer);
  stopIdling();
  const [face, seconds] = steps.shift() || ["smirk", 0];
  drawDoll(face);
  if (seconds) timer = setTimeout(() => act(...steps), seconds * 1000);
  else startIdling(doll);                              // nothing going on, so they do as they like (acting.js)
}

/* ---------- Tabs and cards ---------- */

let tab = "outfit";

function markWorn() {
  const look = looks[character];
  for (const b of $("closet").children) b.classList.toggle("on", look[b.dataset.slot] === b.dataset.name);
  for (const b of $("tabs").children) b.classList.toggle("on", tab === b.dataset.name);
}

/* Everything an outfit changes. The mustache is not part of it. */
function wholeLook(outfit, who = character) {
  const all = {};
  for (const slot in WARDROBE[who]) if (slot !== "mustache") all[slot] = slot === "outfit" ? outfit.name : outfit[slot] || null;
  return all;
}

function wear(slot, item) {
  const look = looks[character], first = FIRST_LOOK[character];
  const takeOff = look[slot] === item.name && !(slot === "outfit" && first.outfit === item.name);
  if (slot !== "outfit") look[slot] = takeOff ? null : item.name;
  else Object.assign(look, takeOff ? { ...first, ...(look.mustache !== undefined && { mustache: look.mustache }) } : wholeLook(item));
  saveLook(character);
  markWorn();
  Sound.play(takeOff ? "pop" : "boing");
  if (takeOff) act(["eyebrow", .9]); else act(["friendly", .5], ["happy", 1.3]);
}

const shownIn = slot => WARDROBE[character][slot].filter(item => !item.bonus || owns(character, slot, item.name));      // the bonus ones stay a secret until someone has them
function openTab({ name, lists }) {
  tab = name;
  const count = lists.reduce((n, slot) => n + shownIn(slot).length, 0);
  $("closet").className = name === "outfit" ? (count > 12 ? "outfit lots" : "outfit") : count === 2 || count === 4 ? "two" : "three";   // cards in each row
  $("closet").innerHTML = "";
  for (const slot of lists) for (const item of shownIn(slot)) {
    const art = slot === "outfit" ? closerPicture(character, { ...FIRST_LOOK[character], ...wholeLook(item) }) : wearPicture(character, item);
    const open = owns(character, slot, item.name);
    const b = addButton($("closet"), item.name, art + (open ? "" : LOCK), () => open ? wear(slot, item) : sayLocked(b));
    b.dataset.slot = slot;
    b.classList.toggle("locked", !open);
  }
  markWorn();
}

/* Tapping the blob makes a random sound, with a face to match */
const SAYING = { heck: ["happy", 1.6], huh: ["puzzled", 1.3], uhoh: ["kind", 1.3], grunt: ["happy", 1.6], yum: ["chewing", 1.8] };
function doTrick() {
  const word = sayAnything(character);
  if (word === "yum") Sound.play("munch");
  act(SAYING[word]);
}

function openDressUp() {
  show("dress");
  $("tabs").innerHTML = "";
  const tabs = TABS[character];
  $("tabrow").classList.toggle("many", tabs.length > 3);
  for (const t of tabs) addButton($("tabs"), t.name, wearPicture(character, findItem(character, t.lists[0], t.picture)), () => { Sound.play("tap"); openTab(t); });
  openTab(tabs[0]);
  act();
}
