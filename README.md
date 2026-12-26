# Echo · Cross-Examination

Each question you ask goes straight into opposing counsel’s hand.

**Design review** · [Read the brief and six sample pieces](DESIGN.md) · [Inspect the vocabulary and first experiments](RESEARCH.md)

This branch starts a new solo phone game. Running the app shows the original installation and screen checks. There is no game engine or opponent on this branch yet.

## What carries forward

The [phone framework](src/frame/README.md) supports installation, safe areas, offline play and updates. The original scaffold comes from [`149b1df`](https://github.com/hamorjoshua/Echo/tree/149b1df7acc4ed566113bad0af6c1e9e8e1026ef). The [previous game at the branch point](https://github.com/hamorjoshua/Echo/tree/4c69b05d96c805058f74a878ffb56b6493ab3de3) keeps its own rules, artwork, cases, tests and progress format. Give the new game a fresh storage key and leave previous saves alone.

This branch is for design review. Merging it by itself would publish the framework check in place of the live game.

## Running the frame

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |
