/* ============================================================
   LEVELS AND PRIZES. Which puzzles are open, which clothes have
   been won, and the two screens for choosing a level and a puzzle.

   Solving a puzzle opens the next one and earns a star.
   All the stars in a level earn a present: that level's outfit for
   whoever is playing, with its hat, glasses, and shoes. Then the
   stars start over, so playing the level again earns another.
   ============================================================ */

/* The one outfit each character owns from the start */
const START_OUTFIT = { shaggy: "tunic", mustache: "flowers", sunglasses: "sunset", curly: "folk", chihuahua: "collar", goatee: "stripes", catglasses: "zip",
                       beard: "canvas", golfer: "dots", wavy: "brown", stubble: "flannel", redhead: "sundress", jolly: "stripes", specs: "palms", aussie: "collar" };

/* ---------- Remember it all on this device ----------
   solved  how many puzzles have been solved, in order
   stars   the puzzles solved in each level since its last present
   own     each character's clothes, such as "hat:helmet" */

/* A level has as many puzzles as its theme lists in levels.js. Most have five */
const levelCount = THEMES.length;
const levelOf = puzzle => { let level = 0; while (level < levelCount - 1 && puzzle >= THEMES[level].puzzles.length) puzzle -= THEMES[level++].puzzles.length; return level; };
const firstIn = level => THEMES.slice(0, level).reduce((all, theme) => all + theme.puzzles.length, 0);

const PROGRESS_SAVE = "snack-blob-progress";
const progress = { solved: 0, stars: {}, own: {} };
/* Puzzles are remembered by their place in the list, so this remembers how long each level was too.
   When a level gets longer, everything after it moves over, and the new puzzle starts without a star. */
function movedOver(saved) {
  const sizes = Array.isArray(saved.sizes) ? saved.sizes : THEMES.map(() => 5);
  if (sizes.join() === THEMES.map(theme => theme.puzzles.length).join()) return saved;
  const now = puzzle => {
    let level = 0, n = puzzle;
    while (level < sizes.length && n >= sizes[level]) n -= sizes[level++];
    return level < levelCount ? firstIn(level) + n : LEVELS.length + n;
  };
  const stars = {};
  for (const i in saved.stars) if (Array.isArray(saved.stars[i])) stars[i] = saved.stars[i].map(now);
  return { ...saved, stars, solved: now(Math.max(0, Math.floor(saved.solved) || 0)) };
}

const wardrobeSlots = who => Object.keys(WARDROBE[who]);
/* An outfit and everything that comes with it */
function piecesOf(who, outfit) {
  return ["outfit:" + outfit.name, ...wardrobeSlots(who).filter(slot => slot !== "outfit" && outfit[slot]).map(slot => slot + ":" + outfit[slot]), ...(outfit.also || [])];      // "also" is something extra that comes with it, but isn't part of the look
}
/* The outfits that can be won. The "bonus" ones are put away for later, for those who don't already have them. */
const prizesOf = who => WARDROBE[who].outfit.filter(o => !o.bonus);
const wearing = look => Object.keys(look).filter(slot => look[slot]).map(slot => slot + ":" + look[slot]);

(function loadProgress() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(PROGRESS_SAVE)); } catch (e) { /* nothing saved yet */ }
  if (saved && typeof saved === "object") {
    saved = movedOver(saved);
    progress.solved = Math.max(0, Math.min(LEVELS.length, Math.floor(saved.solved) || 0));
    const extra = [];                                // there used to be more levels. Their stars move to the first puzzles without one
    for (const i in saved.stars) if (Array.isArray(saved.stars[i])) {
      if (i < levelCount) progress.stars[i] = saved.stars[i].filter(n => levelOf(n) === +i);
      else extra.push(...saved.stars[i]);
    }
    for (let i = 0; i < LEVELS.length && extra.length; i++) {
      const stars = progress.stars[levelOf(i)] ||= [];
      if (!stars.includes(i)) { stars.push(i); extra.pop(); }
    }
  }
  for (const who in WARDROBE) {
    const start = piecesOf(who, findItem(who, "outfit", START_OUTFIT[who]));
    const before = saved?.own?.[who];                // the first time, they keep whatever they have on
    const mine = [...start, ...wearing(FIRST_LOOK[who]), ...(Array.isArray(before) ? before : wearing(looks[who]))];
    for (const [had, now] of REPLACED[who] || []) if (mine.includes(had)) mine.push(now);
    for (const outfit of WARDROBE[who].outfit) if (mine.includes("outfit:" + outfit.name)) mine.push(...piecesOf(who, outfit));      // clothes can get new shoes later
    progress.own[who] = [...new Set(mine)];
  }
  saveProgress();
})();

function saveProgress() {
  try { localStorage.setItem(PROGRESS_SAVE, JSON.stringify({ ...progress, sizes: THEMES.map(theme => theme.puzzles.length) })); } catch (e) { /* private browsing */ }
}

/* ---------- Rules ---------- */

const owns = (who, slot, name) => slot === "mustache" || progress.own[who].includes(slot + ":" + name);
/* While the game is being built, every puzzle is open for testing. Change true to false to lock them again. */
const ALL_LEVELS_OPEN = true;
const isOpen = puzzle => ALL_LEVELS_OPEN || puzzle <= progress.solved;
const puzzlesIn = level => LEVELS.map((_, i) => i).filter(i => levelOf(i) === level);
const starsIn = level => (progress.stars[level] || []).length;
const presentReady = level => starsIn(level) >= puzzlesIn(level).length;

function markSolved(puzzle) {
  const stars = progress.stars[levelOf(puzzle)] ||= [];
  if (!stars.includes(puzzle)) stars.push(puzzle);
  if (puzzle === progress.solved) progress.solved++;           // only in order, so jumping ahead to test does not unlock anything for good
  saveProgress();
}

/* A puzzle can have more parts, met farther down the path */
const partsOf = puzzle => [puzzle, ...[puzzle.then || []].flat().map(part => ({ place: puzzle.place, snack: puzzle.snack, ...part }))];

/* Who needs rescuing: never the one you are playing as, and a different friend for each rescue.
   The main characters go first, then the extras, starting with a different one for each character.
   The very last rescue is a rival, for anyone who has one. */
function friendFor(puzzle) {
  const always = LEVELS[puzzle].stuck;                       // some puzzles say who it is. If that is who you are playing as, somebody else takes a turn
  if (always && always !== character) return always;
  const rescues = LEVELS.map((_, i) => i).filter(i => partsOf(LEVELS[i]).some(part => obstacleInfo(part.obstacle).friend)), turn = Math.max(0, rescues.indexOf(puzzle)), rival = rivalOf(character), start = EVERYONE.indexOf(character) * 2 % EXTRAS.length;
  const friends = [...MAIN_CAST, ...EXTRAS.slice(start), ...EXTRAS.slice(0, start)].filter(who => who !== character && who !== rival);
  if (rival) friends.splice(rescues.length - 1, 0, rival);
  rescues.forEach((i, up) => {                               // no wheelchairs up in trees or vines, so two friends trade places
    if (!CHARACTER_LAYERS[friends[up % friends.length]].rolls || !partsOf(LEVELS[i]).some(part => ["tree", "vine"].includes(part.obstacle))) return;
    const other = up ? up - 1 : 1;
    [friends[up], friends[other]] = [friends[other], friends[up]];
  });
  return friends[turn % friends.length];
}

/* Every level has its own outfit for each character: the one its theme asks for (levels.js), or level 1 has the first one to win, and so on */
const outfitFor = level => findItem(character, "outfit", THEMES[level]?.outfits?.[character]) || prizesOf(character).filter(o => o.name !== START_OUTFIT[character])[level];

/* It comes in a present, or in whatever the theme says */
const presentFor = level => THEMES[level]?.present || "gift";

/* What a level's present holds. Won that one already? Then the next one for whoever is playing, then for the others. */
function nextPrize(level) {
  const mine = outfitFor(level);
  if (mine && !owns(character, "outfit", mine.name)) return { who: character, outfit: mine };
  for (const who of [character, ...Object.keys(WARDROBE)]) {
    const outfit = prizesOf(who).find(o => !owns(who, "outfit", o.name));
    if (outfit) return { who, outfit };
  }
  return null;
}

/* Open the present: keep the clothes, and start the stars over */
function winPrize(level) {
  const prize = nextPrize(level);
  if (prize) progress.own[prize.who] = [...new Set([...progress.own[prize.who], ...piecesOf(prize.who, prize.outfit)])];
  progress.stars[level] = [];
  saveProgress();
  return prize;
}

/* ---------- The two screens ---------- */

/* Locked cards give a little shake */
function sayLocked(button) {
  Sound.play("locked");
  button.animate([{ transform: "rotate(0)" }, { transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }, { transform: "rotate(-3deg)" }, { transform: "rotate(0)" }], 350);
}

/* A little picture of the clothes to win, in the corner of a card. It turns green once they are won. */
const prizeBadge = (who, outfit) => outfit ? `<span class="prize${owns(who, "outfit", outfit.name) ? " won" : ""}">${closerPicture(who, { ...FIRST_LOOK[who], ...wholeLook(outfit, who) })}</span>` : "";

/* Fit any number of cards: 2 or 3 across upright, 1 or 2 rows sideways */
function fitCards(grid, count) {
  const rows = count > 4 ? 2 : 1, across = count > 6 ? 3 : 2;
  grid.classList.toggle("lastalone", count % across === 1);
  for (const [name, value] of [["--up-cols", across], ["--up-rows", Math.ceil(count / across)], ["--side-rows", rows], ["--side-cols", Math.ceil(count / rows)]]) grid.style.setProperty(name, value);
}

function openLevels() {
  show("levels");
  $("levelgrid").innerHTML = "";
  fitCards($("levelgrid"), levelCount);
  for (let level = 0; level < levelCount; level++) {
    const all = puzzlesIn(level), open = isOpen(all[0]), mine = outfitFor(level), away = THEMES[level].crew && !THEMES[level].crew.includes(character), prize = away ? null : mine ? { who: character, outfit: mine } : nextPrize(level);
    const b = addButton($("levelgrid"), "Level " + (level + 1), (THEMES[level].cover ? coverCard(THEMES[level].cover) : sceneCard(LEVELS[all[0]])) + (open ? starRow(starsIn(level), all.length) : LOCK) + (prize ? prizeBadge(prize.who, prize.outfit) : ""), () => {
      if (!open) return sayLocked(b);
      Sound.play("tap");
      if (away) chooseTraveler(level); else openPuzzles(level);
    });
    b.classList.toggle("locked", !open);
    b.classList.toggle("next", all.includes(progress.solved));
  }
}

let levelShown = 0;
function openPuzzles(level) {
  levelShown = level;
  show("puzzles");
  $("puzzlegrid").innerHTML = "";
  const all = puzzlesIn(level), stars = progress.stars[level] || [];
  fitCards($("puzzlegrid"), all.length + 1);
  for (const i of all) {
    const b = addButton($("puzzlegrid"), "Puzzle " + (i + 1), sceneCard(LEVELS[i]) + (!isOpen(i) ? LOCK : stars.includes(i) ? starRow(1, 1) : ""), () => {
      if (!isOpen(i)) return sayLocked(b);
      Sound.play("tap");
      playLevel(i);
    });
    b.classList.toggle("locked", !isOpen(i));
    b.classList.toggle("next", i === progress.solved);
  }
  /* The present waits at the end, and wiggles when it is ready to open */
  const ready = presentReady(level), prize = nextPrize(level);
  const gift = addButton($("puzzlegrid"), "Present", itemPicture(presentFor(level)) + starRow(stars.length, all.length) + (prize ? prizeBadge(prize.who, prize.outfit) : ""), () => { if (ready) { Sound.play("tap"); party(level); } else sayLocked(gift); });
  gift.classList.add("gift");
  gift.classList.toggle("next", ready);
}
