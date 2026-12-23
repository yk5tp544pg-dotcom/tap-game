/* ============================================================
   THE DRESS-UP SCREEN. Picture tabs along the top, items below.
   An outfit comes with its own hat, glasses, and shoes, and the
   other tabs swap them. Tap something again to take it off.
   The mustache stays however it was left when outfits change.
   Tap the blob to see his faces. The arrow starts the puzzles.
   ============================================================ */

/* ---------- Remember what each blob is wearing on this device ---------- */

const LOOK_SAVE = { shaggy: "snack-blob-dressup", mustache: "snack-blob-dressup-mustache", sunglasses: "snack-blob-dressup-sunglasses", curly: "snack-blob-dressup-curly" };
const looks = {};
for (const who in WARDROBE) {
  looks[who] = { ...FIRST_LOOK[who] };
  try {
    const saved = JSON.parse(localStorage.getItem(LOOK_SAVE[who])) || {};
    for (const slot in WARDROBE[who]) if (saved[slot] === null || findItem(who, slot, saved[slot])) looks[who][slot] = saved[slot];
  } catch (e) { /* nothing saved yet */ }
}

function save() {
  try { localStorage.setItem(LOOK_SAVE[character], JSON.stringify(looks[character])); } catch (e) { /* private browsing */ }
}

/* ---------- Drawing ---------- */

function drawDoll(face) {
  $("doll").innerHTML = blobPicture(character, looks[character], face);
  $("doll").className = "is-" + face;
}

/* Show some faces in order, then go back to the smirk */
let timer = 0;
function act(...steps) {
  clearTimeout(timer);
  const [face, seconds] = steps.shift() || ["smirk", 0];
  drawDoll(face);
  if (seconds) timer = setTimeout(() => act(...steps), seconds * 1000);
}

/* ---------- Tabs and cards ---------- */

let tab = "outfit";

function markWorn() {
  const look = looks[character];
  for (const b of $("closet").children) b.classList.toggle("on", look[b.dataset.slot] === b.dataset.name);
  for (const b of $("tabs").children) b.classList.toggle("on", tab === b.dataset.name);
}

/* Everything an outfit changes. The mustache is not part of it. */
function wholeLook(outfit) {
  const all = {};
  for (const slot in WARDROBE[character]) if (slot !== "mustache") all[slot] = slot === "outfit" ? outfit.name : outfit[slot] || null;
  return all;
}

function wear(slot, item) {
  const look = looks[character], first = FIRST_LOOK[character];
  const takeOff = look[slot] === item.name && !(slot === "outfit" && first.outfit === item.name);
  if (slot !== "outfit") look[slot] = takeOff ? null : item.name;
  else Object.assign(look, takeOff ? { ...first, ...(look.mustache !== undefined && { mustache: look.mustache }) } : wholeLook(item));
  save();
  markWorn();
  Sound.play(takeOff ? "pop" : "boing");
  if (takeOff) act(["surprised", .9]); else act(["surprised", .5], ["happy", 1.3]);
}

function openTab({ name, lists }) {
  tab = name;
  const count = lists.reduce((n, slot) => n + WARDROBE[character][slot].length, 0);
  $("closet").className = name === "outfit" ? "outfit" : count === 2 || count === 4 ? "two" : "three";   // cards in each row
  $("closet").innerHTML = "";
  for (const slot of lists) for (const item of WARDROBE[character][slot]) {
    const art = slot === "outfit" ? snugPicture(character, { ...FIRST_LOOK[character], ...wholeLook(item) }) : wearPicture(character, item);
    addButton($("closet"), item.name, art, () => wear(slot, item)).dataset.slot = slot;
  }
  markWorn();
}

/* Tapping the blob shows each face in turn */
const TRICKS = [["happy", "giggle", 1.6], ["surprised", "uhoh", 1.3], ["chewing", "munch", 1.8]];
let trick = 0;
function doTrick() {
  const [face, sound, seconds] = TRICKS[trick++ % TRICKS.length];
  Sound.play(sound);
  act([face, seconds]);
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
