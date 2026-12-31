# The Legwee'ers

A no-reading, no-losing logic puzzle game for a 3-year-old, made for iPhone.
Pick one of the 15 Legwee'ers. They bounce toward a snack, something blocks the path, and you pick
the one object that solves the problem. Solving puzzles opens more of them, and finishing
a level wins a new outfit. There are 11 levels, and each character has at least 9 outfits to win.

The levels, in order: a day across the bay (six rounds), the jungle cruise, the old mansion, the pirates, outer space, the toy adventure, the strange house, the jump-and-run game, the theme park, The Lost Temple, and the ranch (six rounds, for just four of the characters, who are all there together).

Every level has the same five puzzles (The Lost Temple adds two more rescues):

| Puzzle | What is in the way | Choices |
| --- | --- | --- |
| 1 | One thing | 3 objects |
| 2 | Two things | 3 objects, then 3 objects and a character to call over |
| 3 | Two things | 3 objects each |
| 4 | Three things | 3 objects, then 3 objects and a character, then 4 objects |
| 5 | One thing, then a friend to rescue | 4 objects, then 3 objects |

In four of the rescues, a character can be called over too.

Plain HTML, CSS, and JavaScript. No libraries, ads, tracking, or accounts.

| File | What it does |
| --- | --- |
| `levels.js` | The plan the levels follow, the ten themes, and their puzzles. **Edit this one to change what is in a level, its backgrounds, its treats, or its outfits.** There is an empty spot for each level's own music too, but nothing plays it yet |
| `wardrobe.js` | The list of outfits, hats, and shoes. **Edit this one to add clothes.** The ones marked `bonus` are put away for later |
| `index.html` | The page itself: the six screens and their buttons |
| `style.css` | Sizes, colors, and layout of the screens |
| `blob-*.png` | The original character pictures that the drawings are based on |
| `blob.js` | Draws the shaggy blob in layers, with his faces |
| `mustache.js` | Draws the mustache blob, his faces, and his clothes. He starts with stubble, and the mustache is in his dressing room |
| `costumes.js` | Draws the shaggy blob's costumes: the explorer, the alien, the striped suit, and the sorcerer's robe |
| `sunglasses.js` | Draws the sunglasses blob, her faces, and her clothes |
| `curly.js` | Draws the curly blob, her faces, and her clothes |
| `chihuahua.js` | Draws the little dog with the big ears, with faces and clothes |
| `goatee.js` | Draws the blob with the goatee and the wheelchair |
| `catglasses.js` | Draws the blob with the cat-eye glasses |
| `heads.js` | Draws the heads, hats, and glasses of six bell-shaped blobs |
| `bells.js` | Draws the body and clothes those six and the specs blob share |
| `specs.js` | Draws the blob with clear glasses, and the clothes only he has |
| `aussie.js` | Draws the fluffy dog with the black ears, with faces and clothes |
| `troupe.js` | The five sets of costumes for the whole cast: the kingdom's, the theme park's, the pirates', the 1930s expedition's, and a day at the shore (drawn, but no level uses it yet). **The list of who wears what is at the end.** Everybody wears them on their own in those four levels, and it never changes the clothes you picked |
| `scenes.js` | Ten obstacles and rescues (clown, alien, pirate, balloons, and more), each with its picture and its happy ending in one place. **Copy one to invent your own.** |
| `oddhouse.js` | The strange house level: the giant foot, the door with a face, the thirsty plant, the skeleton, the rude TV, and the hungry couch |
| `camping.js` | The raccoon, the sheep, the scarecrow, and the cow |
| `island.js` | The hermit crab, the whale, and the volcano. No level uses them right now |
| `circus.js` | The seal, the popcorn machine, and the hot hoop |
| `snowday.js` | The walrus, the moose, the yeti, and the snowdrift |
| `toybox.js` | The wind-up mouse, the big teddy, the rocking horse, and the jigsaw puzzle |
| `spooky.js` | The friendly ghost in the dark, and the candle |
| `space.js` | The astronaut, the fallen star, and the planet with no ring |
| `temple.js` | Everything in the way in The Lost Temple (the vine, the bridge, the crocodile, the secret door, and more), its objects, and its treasure chest |
| `places.js` | The scenery behind the path: barns, tents, palm trees, planets, and more |
| `ruins.js` | The Lost Temple's ten painted scenes, from the jungle outside down to the treasure room. **Colors for the whole temple are at the top** |
| `kingdom.js` | The Jump-and-Run Kingdom's ten painted scenes: hills, mushroom forest, caverns, sky, and castle. **Colors for the whole kingdom are at the top** |
| `kingdomplay.js` | How the things in the way look in the kingdom, the drawbridge, the throne room celebration, and the golden star cookie |
| `park.js` | The theme park's ten painted scenes, morning to night: the main street, the storybook village and its carousel, the riverside, the plaza of tomorrow, and the castle |
| `parkplay.js` | The park's snacks (popcorn, churros, and pineapple soft serve), how the things in the way look there, and the fireworks at the end |
| `harbor.js` | The pirates' five painted scenes: the cave of bones, the two ships, the old town, the market, and the jail. Each one but the last has a door |
| `pirateplay.js` | What is in the way in each pirate round, the lantern, sponge, and chicken feed, and how a door opens onto the next round |
| `bay.js` | The bay level's painted scenes: the ferry dock, the golf course, the road over the harbor, the submarine, the movie palace, and the ballroom. Also the two rides in between |
| `bayplay.js` | What is in the way in each bay round, the six new objects, the ferry and golf cart rides, the little movie, and the roller skating |
| `mansion.js` | The old mansion's five painted scenes: the front doors, the portrait hall, the parlor, the ballroom, and the garden wall. **Colors for the whole mansion are at the top** |
| `mansionplay.js` | What is in the way in each mansion round, the three keys, the portrait, the crystal ball, the dancing shoes, and how each door opens |
| `ranch.js` | The ranch's painted places: the oak trees, the field, the swings, the living room, the kitchen, the den, and the porch. **Colors for the whole ranch are at the top** |
| `ranchplay.js` | The four characters who are all in every ranch round, and the six rounds: the hammock, the trampoline, the swings, the movie, the hidden pictures, and the jigsaw puzzle |
| `reactions.js` | The shared silly wrong answers: the banana phone, the "Really?" look, the judging look, and the chicken |
| `gags.js` | The silly surprises that belong to one object: the tissue mummy, the dancing chicken, the bucket hat, the duck parade, and about 50 in all. **Copy one to invent your own** |
| `personality.js` | **What each character is like**: how lively they are, how they walk, their favorite moves, and how they get along. Only settings, so it is safe to edit |
| `acting.js` | The moves themselves, and what decides who does which one, and when |
| `stares.js` | The shared faces: raised eyebrow, side-eye, wink, and so on, for every character |
| `dressup.js`, `dressup.css` | The dress-up screen |
| `progress.js` | The levels and puzzles screens, what is unlocked, and the presents. For now every level is open for testing: change `ALL_LEVELS_OPEN` to `false` here to lock them again |
| `treats.js` | The ways to eat a treat, and the dances |
| `title.js` | The title screen and its dancing band. The song is in `sounds.js` |
| `skits.js` | The little moments during the title song: the kiss, the flower, the cool guys, and so on, with the beat each one starts on |
| `cameos.js` | The little surprises on the pick-a-character screen, who does which one, and how long the quiet lasts in between |
| `helpers.js` | The fourth choice: **how often each character manages to help** (0 is never, 100 is always), what each character does, and where the choices go in the tray |
| `teamwork.js` | The four rescues where somebody else can be called over too (mud, cage, couch, and vine), and how all three do it together |
| `theme.js` | **Every main color**: the six brand colors, the four skin colors and who has which, everyone's height and width, the paint box, and the sky, hills, and ground of each place |
| `art.js` | Lists the characters and draws the objects, obstacles, snacks, and backgrounds |
| `sounds.js` | Makes every sound effect and tune |
| `voicelist.js` | **Who has which recordings, and when they use them.** Everybody has a list of their own, and this is where a new recording goes |
| `voices.js` | How often they talk: always something like "what the heck?" at the puzzle, and always "mmmm" for a treat. Everything else only if there is room. A character can have rules of their own here |
| `music.js` | **The music in each level, and what each place sounds like.** How loud everything is |
| `music/` | The music files. The tunes are our own, played by recorded instruments from MuseScore General (free, MIT license, © S. Christian Collins, Frank Wen, Michael Cowgill, and others) |
| `tools/make_music.py`, `tools/make_songs.py` | Where the music comes from: the notes and the instruments. The game never runs these |
| `voices/` | The recordings, named like `mustache-heck.mp3` |
| `game.js` | The rules: tapping, bouncing, right and wrong answers |
| `manifest.webmanifest`, `icon-180.png`, `icon-512.png` | Home Screen name and icon |
| `sw.js` | Lets the game open without internet after the first visit |
