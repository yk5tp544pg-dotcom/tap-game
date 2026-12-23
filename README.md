# Snack Blob

A no-reading, no-losing logic puzzle game for a 3-year-old, made for iPhone.
Pick one of 4 blob characters. It bounces toward a snack, something blocks the path, and you pick
the one object (of three) that solves the problem. Solving puzzles opens more of them, and finishing
a level wins a new outfit.

Plain HTML, CSS, and JavaScript. No libraries, ads, tracking, or accounts.

| File | What it does |
| --- | --- |
| `levels.js` | The list of puzzles. **Edit this one to add puzzles. Every 5 make a level.** |
| `wardrobe.js` | The list of outfits, hats, and shoes. **Edit this one to add clothes.** |
| `index.html` | The page itself: the six screens and their buttons |
| `style.css` | Sizes, colors, and layout of the screens |
| `blob-*.png` | The original character pictures that the drawings are based on |
| `blob.js` | Draws the shaggy blob in layers, with his faces |
| `mustache.js` | Draws the mustache blob, his faces, and his clothes |
| `sunglasses.js` | Draws the sunglasses blob, her faces, and her clothes |
| `curly.js` | Draws the curly blob, her faces, and her clothes |
| `dressup.js`, `dressup.css` | The dress-up screen |
| `progress.js` | The levels and puzzles screens, what is unlocked, and the presents |
| `treats.js` | The ways to eat a treat, and the dances |
| `art.js` | Lists the characters and draws the objects, obstacles, snacks, and backgrounds |
| `sounds.js` | Makes every sound effect and tune |
| `game.js` | The rules: tapping, bouncing, right and wrong answers |
| `manifest.webmanifest`, `icon-180.png`, `icon-512.png` | Home Screen name and icon |
| `sw.js` | Lets the game open without internet after the first visit |
