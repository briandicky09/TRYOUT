# Contributing to TRYOUT

Thank you for contributing to **TRYOUT**! Bug fixes, UI improvements, tests, and documentation updates are welcome.

## Prerequisites

- **Node.js 22+** and `npm`

## Local Setup

```bash
git clone https://github.com/<your-username>/TRYOUT.git
cd TRYOUT
npm ci
npm run dev
```

## Quality Checks

Run the linter and production build before opening a pull request:

```bash
npm run lint
npm run build
```

## Pull Request Guidelines

1. Fork this repository and create a focused branch from `main` (e.g., `fix/timer-sync`, `docs/update-setup`).
2. Keep each pull request focused on a single logical change.
3. Never commit `.env` files, API keys, or build artifacts (`dist/`).
4. Describe what changed and how it was verified in the PR description.

## License

By contributing to TRYOUT, you agree that your contributions are licensed under the [MIT License](LICENSE).
