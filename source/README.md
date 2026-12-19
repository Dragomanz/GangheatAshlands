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

`build.py` reads and writes fixed paths under `/home/user/eng`, so change those at the top of the file to build somewhere else.

## Playtest bot

`playbot.js` adds a bot that plays the missions by itself. Open the dev menu, tick **Playtest bot**, pick the missions, speed, skill (casual, average or expert) and how many tries, then press Start. Escape or F8 stops it.

For each mission it reports whether it beat it, a difficulty score out of 10 (failed tries, health lost, deaths, how tight the timer was), and any bugs it saw: script errors, objects with no position, things off the map, too many people or cars, slow frames, the player stuck in a wall, markers inside buildings, steps that finish at once, rooms with no way out, and arrests in steps that are not police chases. Copy or save the report as JSON from the report window.

`harness/botrun.js` runs the same bot without a browser, under Node, for long runs (`PBM` missions, `PBT` tries, `PBS` skill, `PBOUT` report file).
