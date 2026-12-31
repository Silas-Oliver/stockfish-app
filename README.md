# Brilliancy

A chess app for playing and analyzing with Stockfish 19, entirely in the browser. Install it to a phone's home screen and it works offline.

**Open it:** https://silas-oliver.github.io/stockfish-app/

- **Home:** continue your game or start one, and review your latest Chess.com games. Tabs along the bottom lead everywhere else.
- **Play:** choose your color, strength, think time and a playing style before each game.
- **Analyze:** see engine lines and move classifications, and explore every named opening line.
- **Openings:** learn 40 openings with the coach: main lines, sidelines, ideas, tactics and traps, then practice them from memory. Your Games ranks the openings from your Chess.com games by how often you leave the book, by results or by how often you play them, and turns your own mistakes into practice.
- **Setup:** set up a position by hand, paste a FEN, PGN or link, or read a screenshot of a board on the device.

## Engine

The app picks the strongest engine the browser can run:

1. `stockfish-19.js`: several cores, full network. Optional 95 MB download from Options.
2. `stockfish-19-lite.js`: several cores, small network. The default.
3. `stockfish-19-lite-single.js`: one core. Used when the page isn't cross-origin isolated, or when the others can't start.

Several cores need the `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` headers. GitHub Pages can't send them, so `sw.js` adds them, and everything the page loads must come from this site.

The multi-core builds are changed in one place: they reserve up to 512 MB of memory instead of 2 GB, and less if that is refused, because phones refuse the original amount.

## Game Review

The review is a screen inside the app: `index.html` loads `review/review.js` and hands it the game. It has the coach's review, free moves on the board with Stockfish's reply, analysis with an opening explorer, opening, tactics, strategy and endgame review with practice.

Its source is in `review-src/`. The interface (`src/app/`) is Brilliancy's own; the analysis underneath is from [chess-game-review](https://github.com/JohanBruns/chess-game-review) by Johan Bruns (MIT license, see `review-src/NOTICE.md`).

To change it: edit `review-src/`, run `npm install` once and `npm run build` there, then bump `VERSION` in `sw.js`.

## Customize

Options > Customize replaces any piece, the board or its squares, move marks, avatars, colors, background, fonts, icons and sounds.

- A whole set (several files or a .zip) is sorted by file name: `wK`, `white-king`, `blunder`, `move-check` and so on. Anything it can't place is listed with a menu to choose where it goes.
- Tapping a single part picks a file for just that part.
- Files are stored on the device (IndexedDB) and are never uploaded.

`look.js` holds the pictures, colors and saved files, `sounds.js` the sounds, and `customize.js` the Customize page. The main app and the review both draw from them.

## Strength levels

Levels run from about 650 to 2930 Elo in steps of 120, then full strength. Below full strength the engine scores the moves and `humanPick` chooses one the way a player of that level might. `LEVELS` holds the measured settings.

## Updating

Bump `VERSION` in `sw.js` whenever a file changes, so installed copies fetch the new files.

## Credits and licenses

- **Engine:** Stockfish 19 by the Stockfish developers, compiled to WebAssembly by Stockfish.js. GPL-3.0; see `Copying.txt`. This app is distributed under the same license.
- **Pieces:** the Classic set is by Colin M.L. Burnett, GPL-2.0+. The other sets, the coaches and the move marks are Brilliancy's own.
- **Sounds:** wood taps from [Kenney](https://kenney.nl)'s Impact Sounds, CC0. Customize loads your own instead; those stay on the device.
- **Move rules:** chess.js by Jeff Hlywa, BSD-2-Clause.
- **Fonts:** Inter and Figtree, OFL-1.1.
- **Opening book:** the Lichess chess-openings list, CC0.
- **Opening lessons:** the 40 openings in `review-src/lessons/` are written from Wikipedia's opening articles and Wikibooks' Chess Opening Theory (CC BY-SA 4.0), with every line checked by Stockfish. The lesson text is CC BY-SA 4.0. `node review-src/lessons/build.cjs` compiles it into `review/lessons.json`.
- **Screenshot reader:** compares piece shapes against Lichess piece sets: cburnett, merida and mpchess (GPL); chessnut (Apache-2.0); fantasy, celtic and spatial by Maurizio Monge (MIT).
