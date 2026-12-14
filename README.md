# Stockfish 19

A chess app for playing and analyzing with Stockfish 19, entirely in the browser. Install it to a phone's home screen and it works offline.

**Open it:** https://silas-oliver.github.io/stockfish-app/

- **Play:** choose your color, strength, think time and a playing style before each game.
- **Analyze:** see engine lines and move classifications, and explore every named opening line.
- **Setup:** set up a position by hand, paste a FEN, PGN or link, or read a screenshot of a board on the device.

## Updating

Bump `VERSION` in `sw.js` whenever a file changes, so installed copies fetch the new files.

## Credits and licenses

- **Engine:** Stockfish 19 by the Stockfish developers, compiled to WebAssembly by Stockfish.js. GPL-3.0; see `Copying.txt`. This app is distributed under the same license.
- **Pieces:** by Colin M.L. Burnett, GPL-2.0+.
- **Move rules:** chess.js by Jeff Hlywa, BSD-2-Clause.
- **Opening book:** the Lichess chess-openings list, CC0.
- **Screenshot reader:** compares piece shapes against Lichess piece sets: cburnett, merida and mpchess (GPL); chessnut (Apache-2.0); fantasy, celtic and spatial by Maurizio Monge (MIT).
