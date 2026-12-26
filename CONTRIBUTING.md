# Contributing

Thanks for considering a contribution to TACTIX.

## Development setup

1. Install Node.js 20 or newer.
2. Fork the repository and create a focused feature branch.
3. Run `npm test` before changing code.
4. Make your change and add or update tests.
5. Run `npm test` again and open a pull request with a clear explanation.

## Guidelines

- Keep the application dependency-free unless a dependency is clearly justified.
- Keep game rules in `src/game.js` and AI decisions in `src/ai.js`.
- Keep DOM and interaction code in `src/app.js`.
- Do not mutate the input board in public game-rule functions.
- Include tests for bug fixes and new game logic.
- Preserve keyboard accessibility, responsive layout, and reduced-motion support.
- Keep pull requests focused and describe how they were tested.

## Commit messages

Use concise, imperative messages, for example: `Add keyboard navigation tests`.
