/* ============================================================
   THE DRESS-UP SCREEN. Three picture tabs: outfits, hats, shoes.
   An outfit comes with its own hat and shoes, and the other two
   tabs swap them. Tap something again to take it off.
   Tap the blob to see his faces. The arrow starts the puzzles.
   ============================================================ */

const LOOK_SAVE = "snack-blob-dressup";

/* ---------- Remember what he is wearing on this device ---------- */

const look = { ...FIRST_LOOK };
try {
  const saved = JSON.parse(localStorage.getItem(LOOK_SAVE)) || {};
  for (const slot in WARDROBE) if (saved[slot] === null || findItem(slot, saved[slot])) look[slot] = saved[slot];
} catch (e) { /* nothing saved yet */ }

function save() {
  try { localStorage.setItem(LOOK_SAVE, JSON.stringify(look)); } catch (e) { /* private browsing */ }
}

/* ---------- Drawing ---------- */

function drawDoll(face) {
  $("doll").innerHTML = blobPicture(character, look, face);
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
  for (const b of $("closet").children) b.classList.toggle("on", look[tab] === b.dataset.name);
  for (const b of $("tabs").children) b.classList.toggle("on", tab === b.dataset.name);
}

function openTab(slot) {
  tab = slot;
  $("closet").className = slot;
  $("closet").innerHTML = "";
  for (const item of WARDROBE[slot]) {
    const wholeLook = { outfit: item.name, hat: item.hat || null, shoes: item.shoes || null };
    addButton($("closet"), item.name, slot === "outfit" ? blobPicture(character, wholeLook, "smirk", item.hat ? undefined : "0 26 448 484") : wearPicture(item), () => {
      const takeOff = look[slot] === item.name;
      if (slot === "outfit") Object.assign(look, takeOff ? FIRST_LOOK : wholeLook);
      else look[slot] = takeOff ? null : item.name;
      save();
      markWorn();
      Sound.play(takeOff ? "pop" : "boing");
      if (takeOff) act(["surprised", .9]); else act(["surprised", .5], ["happy", 1.3]);
    });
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
  for (const slot in WARDROBE) addButton($("tabs"), slot, wearPicture(findItem(slot, TAB_PICTURES[slot])), () => { Sound.play("tap"); openTab(slot); });
  openTab("outfit");
  act();
}
