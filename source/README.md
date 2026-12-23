# Gangheat: Ashlands source

`index.html` in the repo root is the built game. Open it in a browser to play.

These are the files it is built from. `build.py` starts from `engine.html` (the GG engine), swaps in the Fire Coast map (`geo.js`) and the missions (`missions.js` for Act 1, `act2m.js` for Act 2, `act3m.js` for Act 3), then adds the extra scripts before `</body>`:

- `extra.js`: Rusty, sneaking, Act 1 systems
- `look.js`: the new graphics and character portraits
- `act2.js`, `act3.js`: each act's cast, endings and special effects
- `etex.js`, `etex_data.js`: textures
- `speed8.js`, `prof.js`: speed fixes and the frame profiler
- `intro.js`, `cutscenes.js`: intro and cutscenes
- `devtools.js`: the dev menu
- `playbot.js`: the playtest bot (dev menu, Playtest bot)
- `biome10.js`: the final map look, added last: a red centre, ochre and savanna bands and green coasts that fade into each other, dunes, claypans, spinifex, dry creeks with gums, wheat paddocks, red ranges, and the overview map and minimap repainted to match
- `detail11.js`: close-up map detail: wet sand and surf on the coast, limestone cliffs on the Bight, sandbars, reeds and billabongs on the rivers, homesteads and sheds by the highways, fences, dams, stock, rest stops, road shoulders, and a busier volcano. Also caches two slow drawing steps.
- `geo12_patch.py` (with `geo12_roads.js`): more shape to the island: nine bays, four new islands, the Iron and Ochre ranges, and five outback roads (Gunbarrel Road, Tanami Track, Plenty Road, Gulf Road, Ochre Loop). It changes the engine text, and nothing it adds moves a town, shop or mission spot.
- `outback12.js`: nine new easter eggs (the Big Banana, a crop circle, the Rusty Maid wreck, dinosaur footprints, a drop bear, the Dish, the Min Min light, a message in a bottle and Gaz's camp) and a small Outback ecosystem with roos, emus, camels, dingoes and eagles.
- `geo12_patch.py` also brings in `geo12_bays.js`, `geo13_hwy.js` (state highways re-laid round the hills), `geo13_rivers.js` (rivers that wander round the ranges), `geo13_taper.js` (rivers start as a trickle and reach the sea through estuaries), `volc17.js` (a rebuilt Mount Caldor with a lava lake) and `rail20.js` (railways run in tunnels under the cities).
- `islands13.js`: settlements on the islands, car ferries (including the Gannet Bay ferry town on Wrenhold), a city on Long Sand Island, and surfing: buy a board at a surf shop and ride the waves at four breaks.
- `eggs14.js`: five more easter eggs.
- `fit14.js`: buildings shaped to fit the blocks that curved roads cut through, and the gaps those roads leave, with street trees.
- `climb15.js`: climbable peaks with slipping and cold, and stamina training at the gym.
- `buggy15.js`: a bouncy all-terrain dune buggy.
- `canopy16.js`: tree crowns drawn as their own layer above people, animals and cars (never above buildings or roads), see-through around you.
- `rivers18.js`: springs, stones, white water, pebble bars, lily pads and snags on the rivers.
- `cellar19.js`: a fairer Cellar mission (dogs pace shorter lines, a smell meter, you leave the car at the door).
- `npc21.js`: every person uses Eddy's people sprites, story characters recoloured to their own clothes.
- `downtown21.js`: a big downtown of towers in the middle of Port Solano.
- `hunt22.js`: hunting: a hunting shop in each major city (rifles, rounds, game calls, buys hides), and hunting in the Outback (Q for the rifle, Z to call, Shift+Z to change call).
- `v15.js`: version 1.5: headlights stop at walls, every building drawn on the map and minimap (blocks you haven't visited are built in the background), the Crown Casino roof only lifts on foot and no forest inside it, boats show in the Iron Range spring, and every turf is Silas's territory (no gang members hanging about, no turf wars). `geo12_patch.py` puts trees under buildings, stops trains hitting helicopters in the air, makes jumps come down sooner and turns the old gang signs into Silas's.
- `dealer15.js`: Solano Motors, a car dealership in Port Solano: choose a paint colour, buy one of seven cars (the dune buggy too), and collect any car you've bought again from its garage for free.
- `perf16.js`: version 1.6, speed only: the ground and roads ahead of you are painted before you reach them (more when you travel fast), a fine grain covers any ground not painted yet, and new forest canopy is spread over several frames. `geo12_patch.py` overlaps road squares a hair and closes the seams where hills meet flat ground; `canopy16.js` now gives every ground tree a matching crown, and none over a river; `v15.js` draws every boat again after the hills so none goes invisible next to one.
- `dpad23.js`: on phones and tablets, driving uses a D-pad in place of the joystick: up is gas, down is brake and reverse, left and right steer, and the corners do both at once. It shows for anything you drive; on foot the joystick stays. The pad works like the arrow keys, so the keyboard and the test bot are unchanged.
- `map12/`: the 1.2x map. The built `index.html` is v1.6 + `dpad23.js` taken 1.2 times bigger, with landmarks, ten big places, a bug sweep, no old dirt trails and people at the new places. `map12/README.md` lists the steps and their scripts in order.
- `side28/`: two side jobs and a fast travel, added to the finished page by `side28/add28.py ../../index.html` (safe to run again: it replaces its own scripts). `side28.js` is the shared side-job core, `prison28.js` the prison break at Red Rock Prison, `muster28.js` the cattle muster with Rusty at Mulga Downs, `road28.js` the road train between the roadhouses. `free28.js` gives real free roam between missions: normal clock, and no objective bar until the next giver rings. `casino28.js` fixes glitches at the Crown Casino. The bot ignores the side jobs, road train and free roam, and keeps the old quick wait for dark. Best times and wins are saved under `gangheat_ashlands_side`.
- `fix29/`: ten fixes and additions from the playtest notes, applied by `fix29/fix29.py ../../index.html` after `add28.py` and before `fast28.py` (safe to run again). `sound29.js` (sound stops with the tab, tyre screeches), `drift29.js` (Stinger drifting), `boat29.js`, `river29.js` (river mouths), `stadium29.js`, `forest29.js` (tall trees), `lamps29.js` (street lights cars can knock over; `lamp_pole.png` and `lamp_head.png`, made by `mkpng.js`, are what is drawn far away), `touch29.js` (the DRIFT button on phones), `bank29.js` (points for drifts and jumps, and banks that swap them for cash), `pay29.js`; the water-tile, rain, casino roof and pay changes are small edits inside `fix29.py`.
- `fix30/fix30.patch`: eleven bug fixes for v2.3, as a patch against the v2.2 `index.html` (`patch index.html < source/fix30/fix30.patch`). Among them: quitting mid-mission leaves nothing behind, New Game starts from nothing, the dealership knows each car you own, and phones get RUN, CALL and RADIO buttons.
- `fix31/`: version 2.3, applied by `fix31/fix31.py in.html out.html` after `fix30.patch` and before `fast28.py` (safe to run again). `rails31.js` lays the railways beside the highways (`rails31_data.js`, made by the scripts in `tools/`), `xing31.js` the level crossings, `stations31.js` the Victorian stations, `journey31.js` the train journey you watch when you buy a ticket, `train31.js` tough trains you can damage and hijack, `sky31.js` and `sky_lots31.js` the bank tower, department store and hotel, `icons31.js` the map icons, `eggs31.js` nine more secrets, `dev31.js` the bigger dev menu (free roam, everything on screen, optimisation and world tools). Slower police, tougher armour, snow only on the pass, readable menus and the last New Zealand leftovers are small edits inside `fix31.py`. `blast31.js` makes explosions bigger and lets them knock down street lights, burn trees, and set off fuel drums, petrol stations and cars; `wire31.js` is the hot-wire minigame used by `train31.js` and by `plane31.js`, which puts real airliners on the airport runways to hijack and fly.
- `side28/fast28.py ../../index.html`: run last of all. Loading took twice as long because 22 map-wide shapes were drawn and read back at every start; this works them out once and stores them in the page. Run it again after any change to the map. It checks that the map comes out exactly the same, and writes nothing if it doesn't. Needs node and Playwright.
- `ready22.js`: added last. No city block is built until every script above has loaded, so they all apply.

`build.py` reads and writes fixed paths under `/home/user/eng`, so change those at the top of the file to build somewhere else.

## Playtest bot

`playbot.js` adds a bot that plays the missions by itself. Open the dev menu, tick **Playtest bot**, pick the missions, speed, skill (casual, average or expert) and how many tries, then press Start. Escape or F8 stops it.

For each mission it reports whether it beat it, a difficulty score out of 10 (failed tries, health lost, deaths, how tight the timer was), and any bugs it saw: script errors, objects with no position, things off the map, too many people or cars, slow frames, the player stuck in a wall, markers inside buildings, steps that finish at once, rooms with no way out, and arrests in steps that are not police chases. Copy or save the report as JSON from the report window.

`harness/botrun.js` runs the same bot without a browser, under Node, for long runs (`PBM` missions, `PBT` tries, `PBS` skill, `PBOUT` report file).
