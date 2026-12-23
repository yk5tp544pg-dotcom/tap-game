/* ============================================================
   THE DRESS-UP SCREEN. Tap an item to wear it. Tap it again to
   take it off. Tap the blob to see his faces.
   ============================================================ */

const $ = id => document.getElementById(id);
const CHARACTER = "shaggy";
const SAVE_NAME = "snack-blob-outfit";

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

function markWorn() {
  for (const b of $("closet").children) b.classList.toggle("on", look[b.dataset.slot] === b.dataset.name);
}

for (const slot in WARDROBE) for (const item of WARDROBE[slot]) {
  const b = document.createElement("button");
  b.className = slot;
  b.dataset.slot = slot;
  b.dataset.name = item.name;
  b.setAttribute("aria-label", item.name);
  b.innerHTML = itemPicture(item);
  onTap(b, () => {
    const takeOff = look[slot] === item.name;
    look[slot] = takeOff ? null : item.name;
    save();
    markWorn();
    playSound(takeOff ? "pop" : "boing");
    if (takeOff) act(["surprised", .9]); else act(["surprised", .5], ["happy", 1.3]);
  });
  $("closet").append(b);
}

/* Tapping the blob shows each face in turn */
const TRICKS = [["happy", "giggle", 1.6], ["surprised", "uhoh", 1.3], ["chewing", "munch", 1.8]];
let trick = 0;
onTap($("blob"), () => {
  const [face, sound, seconds] = TRICKS[trick++ % TRICKS.length];
  playSound(sound);
  act([face, seconds]);
});

markWorn();
drawBlob("smirk");
