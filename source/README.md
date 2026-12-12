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

`build.py` reads and writes fixed paths under `/home/user/eng`, so change those at the top of the file to build somewhere else.
