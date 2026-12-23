/* ============================================================
   THE DRESS-UP SCREEN. Three picture tabs: outfits, hats, shoes.
   An outfit comes with its own hat and shoes, and the other two
   tabs swap them. Tap something again to take it off.
   Tap the blob to see his faces.
   ============================================================ */

const $ = id => document.getElementById(id);
const CHARACTER = "shaggy";
const SAVE_NAME = "snack-blob-dressup";

/* No zooming, scrolling, or pop-up menus */
["gesturestart", "gesturechange", "touchmove", "dblclick", "contextmenu"].forEach(
  name => document.addEventListener(name, e => e.preventDefault(), { passive: false }));

let lastTouch = -1000;
function onTap(button, action) {
  const go = async () => { action(); await Sound.unlock(); };
  button.addEventListener("pointerup", () => { lastTouch = performance.now(); go(); });
  button.addEventListener("click", () => { if (performance.now() - lastTouch > 700) go(); });
}
async function playSound(name) { await Sound.unlock(); Sound.play(name); }

/* ---------- Remember what he is wearing on this device ---------- */

const look = { ...FIRST_LOOK };
try {
  const saved = JSON.parse(localStorage.getItem(SAVE_NAME)) || {};
  for (const slot in WARDROBE) if (saved[slot] === null || findItem(slot, saved[slot])) look[slot] = saved[slot];
} catch (e) { /* nothing saved yet */ }

function save() {
  try { localStorage.setItem(SAVE_NAME, JSON.stringify(look)); } catch (e) { /* private browsing */ }
}

/* ---------- Drawing ---------- */

function drawBlob(face) {
  $("blob").innerHTML = blobPicture(CHARACTER, look, face);
  $("blob").className = face;
}

/* Show some faces in order, then go back to the smirk */
let timer = 0;
function act(...steps) {
  clearTimeout(timer);
  const [face, seconds] = steps.shift() || ["smirk", 0];
  drawBlob(face);
  if (seconds) timer = setTimeout(() => act(...steps), seconds * 1000);
}

/* ---------- Tabs and cards ---------- */

let tab = "outfit";

function addCard(parent, name, picture, action) {
  const b = document.createElement("button");
  b.dataset.name = name;
  b.setAttribute("aria-label", name);
  b.innerHTML = picture;
  onTap(b, action);
  parent.append(b);
}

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
    addCard($("closet"), item.name, slot === "outfit" ? blobPicture(CHARACTER, wholeLook, "smirk", item.hat ? undefined : "0 26 448 484") : itemPicture(item), () => {
      const takeOff = look[slot] === item.name;
      if (slot === "outfit") Object.assign(look, takeOff ? FIRST_LOOK : wholeLook);
      else look[slot] = takeOff ? null : item.name;
      save();
      markWorn();
      playSound(takeOff ? "pop" : "boing");
      if (takeOff) act(["surprised", .9]); else act(["surprised", .5], ["happy", 1.3]);
    });
  }
  markWorn();
}

for (const slot in WARDROBE) addCard($("tabs"), slot, itemPicture(findItem(slot, TAB_PICTURES[slot])), () => { playSound("tap"); openTab(slot); });

/* Tapping the blob shows each face in turn */
const TRICKS = [["happy", "giggle", 1.6], ["surprised", "uhoh", 1.3], ["chewing", "munch", 1.8]];
let trick = 0;
onTap($("blob"), () => {
  const [face, sound, seconds] = TRICKS[trick++ % TRICKS.length];
  playSound(sound);
  act([face, seconds]);
});

openTab("outfit");
drawBlob("smirk");
