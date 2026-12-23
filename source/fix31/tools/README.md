How the railway lines were drawn. Needs Node with Playwright; run in this folder, with the game before fix31 copied here as `b23.html`.

1. `node rails_export.js` reads the ground, highways and towns out of the game into `ex.json`.
2. `node rails_smooth.js` finds a way beside the highways (`rails_route.js`), smooths it, sets every road crossing at a fair angle and writes `rails.json`.
3. The lines in `rails.json`, as steps, are what `../rails31_data.js` holds.

## Test palette

`test31.js` is a panel for trying every new v2.3 feature by hand (yellow TEST tab, or F7). It is only for preview files:
`TEST31=1 python3 source/fix31/fix31.py in.html out.html`. Without `TEST31=1` the panel is left out, and an old one is removed.
