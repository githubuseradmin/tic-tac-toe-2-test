# Tic-Tac-Toe ∞

![CI](https://github.com/githubuseradmin/tic-tac-toe-2-test/actions/workflows/ci.yml/badge.svg)
![license](https://img.shields.io/badge/license-MIT-blue)
![built with](https://img.shields.io/badge/HTML%20·%20CSS%20·%20JS-informational)
![demo](https://img.shields.io/badge/demo-live-success)

**[▶ Live demo](https://githubuseradmin.github.io/tic-tac-toe-2-test/)**

A single-file, dependency-free HTML tic-tac-toe game with a classic mode and an "Infinity" twist mode, plus an optional unbeatable (minimax) bot. Zero build step — just open `index.html`.

## Game modes

- **Classic** — standard 3x3 tic-tac-toe. The bot uses minimax, so it's unbeatable: a draw is the best you can do.
- **Infinity** — each player can have at most 3 marks on the board at once. When you place a 4th mark, your oldest mark (which blinks as a warning) disappears. There are no draws, which keeps the game dynamic.

Other features: winning-line highlight with animation, a running match score, and a "Play vs bot" toggle.

## Run / play locally

No build step and no server required. Just open the game in any modern browser:

1. Clone or download this repository.
2. Open `index.html` by double-clicking it, or drag it into your browser window.

That's it — pick a mode at the top, optionally tick **Play vs bot**, and start playing.

## Deploy to GitHub Pages

This is a static site with `index.html` at the repository root, so GitHub Pages serves it as-is:

1. Push this repository to GitHub.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select your default branch (e.g. `main`) and the `/ (root)` folder, then **Save**.
5. After a minute or two your game will be live at `https://<your-username>.github.io/<repo-name>/`.

## Tech stack

- Plain HTML, CSS, and vanilla JavaScript — no frameworks, no build tools, no runtime dependencies.
- Bot AI implemented with the minimax algorithm and alpha-beta pruning.

## Project structure

- `index.html` — the entire game (markup, styles, and logic in one file).
- `presentation/` — supporting presentation materials and their build script (`build.js`, using pptxgenjs). Not required to run the game; its `node_modules/` is git-ignored.
