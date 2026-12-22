# The 1.2x map (Dec 2026)

`index.html` in the repo root is now the game on a map 1.2 times bigger (mainland about 6.8 x 5.1 km).
It was made from the v1.6 + D-pad `index.html` in these steps, each a script applied to the built page:

1. `make12.py`: scale 300 -> 360 px per blueprint unit, the v1.6 coast (with its bays) carried over by lat/lon,
   Spring Creek and Ned's hut placed the same way.
2. `make12b.py` (with `litll.json`, `vroad12.js`): mission spots written as fixed numbers moved onto the bigger map,
   Brightwater shifted so its river runs through it again, Viper Tower rooms, Bridge Job timers, the volcano road,
   and Tern Point (a town, a lighthouse and a road on the northern cape).
3. `make12c.py` (with `lm_peaks.js`, `lm_draw.js`, `iso24.js`, `end12c.js`): tree crowns, lone trees, fitted buildings,
   animals and easter eggs sit on the raised ground; no crowns on mountain rock; the "Furthest point from the sea" marker;
   eleven hard missions made a little easier; nine landmarks (Red Heart Rock, Many Heads, the Devil's Eggs,
   Starfall Crater, the Beehives, the Breaker, the Needles, the Table Hills, the Ten Sisters).
4. `big24.js`: ten big places (a mine, a cattle station, a solar farm, a wind farm, a prison, three roadhouses,
   crop circles and the Tin Creek ghost town).
5. `fix26.py` (with `crater.js`, `kbnew.json`): bug sweep: the pounamu moved onto the bigger map, fences and houses
   keep off the landmarks, no cold on the red centre hills, towers split by a thin gap drawn as one building,
   the Table Hills moved clear of the salt flat, more detail in Starfall Crater, landmark names hidden until visited.
6. `notrails25.js`: the old hidden 4WD trails from Southern Legacy are taken out.
7. `fix27.js` (with bot changes in `source/playbot.js`): Blackwater's blackout always starts on foot at Mack's tunnel
   (no driving in the cell block), and in The Big Boss the marker points at Silas when he runs, with a warning.
   (Its slower run for Silas was dropped in step 9, so Eddy's 4-second shout plays first.)
   The playtest bot now shoots patrol boats in Harbour Lights, rams Kessler in The Pit, leaves the van in Blackwater
   and chases Silas when he runs.
8. `life12.js` (last): people at the big places, stops at the new roadhouses, the version on the pause card.
9. Eddy's own build (Dec 22, from a Claude Code session on his Mac, made from step 6), merged in by hand with steps 7 and 8:
   The Books detours only on open road, The Convoy starts closer with a tougher car, Tremors' last trip and lava,
   the Turn Back car cleanup, distances shown in km, Silas shouts for 4 seconds before he runs, a level floor in
   the Blackwater cell block, gangs cleared when a mission fails, stage directions taken out of phone lines,
   full-strength title art on narrow screens, a shorter list of eased missions, and new playtest bot plans.
   Its changes went into `act5m.js`, `act6m.js`, `act7m.js`, `engine.html`, `playbot.js` and `map12/end12c.js`.

The scripts read their inputs from the paths at their top, so point those at your own copies to run them again.
