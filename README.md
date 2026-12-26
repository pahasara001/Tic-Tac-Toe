# TACTIX — Tic-Tac-Toe

A modern, responsive take on the classic game. Play against a computer opponent powered by Minimax, or switch to local two-player mode.

![TACTIX](https://img.shields.io/badge/TACTIX-v2.0-72e6ef?style=for-the-badge)
![Tests](https://img.shields.io/badge/tests-Node.js%20test%20runner-43853d?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

## Features

- **Three AI difficulty levels:** Easy, Medium, and Hard.
- **Minimax AI:** Hard mode searches the game tree and cannot be beaten with optimal play.
- **Local multiplayer:** Two people can play on the same device.
- **Scoreboard:** Tracks wins and draws for the current session.
- **Keyboard controls:** Use keys 1–9 to select a cell and R to start a new round.
- **Responsive interface:** Works on desktop, tablet, and mobile.
- **Accessible status updates:** Live announcements, labelled cells, and visible keyboard focus.
- **No runtime dependencies:** Built with browser-native HTML, CSS, and JavaScript.

## Play

Open the live GitHub Pages site after deployment, or open `index.html` in a modern browser.

## Run locally

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/pahasara001/Tic-Tac-Toe.git
cd Tic-Tac-Toe
npm test
npm start
```

The development server prints a local URL. Open it in your browser.

## Controls

| Input | Action |
| --- | --- |
| Click a square | Place your mark |
| `1`–`9` | Select a square from top-left to bottom-right |
| `R` | Start a new round |
| New Round | Reset the current board |
| Reset | Clear the scoreboard |

## AI implementation

The AI uses the Minimax algorithm with alpha-beta pruning. It evaluates terminal states with depth-aware scores so it prefers faster wins and delays unavoidable losses. Hard mode evaluates every relevant continuation and therefore never loses when it is playing correctly. Medium mode occasionally makes a random legal move; Easy mode chooses a random legal move.

## Project structure

```text
.
├── .github/workflows/
│   ├── ci.yml
│   └── pages.yml
├── src/
│   ├── ai.js
│   ├── app.js
│   ├── game.js
│   └── styles.css
├── tests/
│   └── game.test.js
├── index.html
├── package.json
└── README.md
```

## Tests

Run the automated test suite:

```bash
npm test
```

The tests cover board creation, all winning lines, draws, move validation, immutability, AI tactical choices, and exhaustive human-play paths proving Hard mode cannot lose.

## Deploy with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Merge the project into `main` when you are ready to publish.
4. The Pages workflow deploys the repository root automatically. Check the **Actions** tab for the deployment URL.

The workflow intentionally deploys from `main`, not from feature branches.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow and pull request expectations. Please report security concerns privately as described in [SECURITY.md](SECURITY.md).

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE).
