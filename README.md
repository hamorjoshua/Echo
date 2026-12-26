# Echo

The Mirror Grimoire

Defeat a mirror that casts your commands two turns later. Survive its spell and the storm with at least one HP before the end of turn ten. Both six-spell books in every case have winning lines.

## Playing

Choose a book, then cast or rest. The mirror resolves first. Ward adds mirror guard and repeating a spell grants five more guard. The queue shows the next two returns. Transmutation shifts each HP total by at most six.

Start with **Guided game** for a complete worked example. **Practice endings** gives you two shorter positions with undo. **Choose a case** opens 24 fixed challenges with separate saves. Challenge moves commit immediately and cannot be undone. Retrying keeps earlier wins.

The game records progress under `echo:edition-v` in the current browser. If storage is blocked, progress lasts for the open tab. **Playtest record** exports up to 100 ended or restarted attempts as Edition V JSON, including any optional ratings. Guided and practice games stay out of the export. Nothing is sent to a server.

## Running it

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |

Anything merged into `main` is tested, built and published at <https://hamorjoshua.github.io/Echo/>.

## Checking a build

1. Serve the production build with `npm run preview` and open it on localhost. Service workers also work over HTTPS. Wait for the first installation.
2. Start the guide, reload partway through and complete it. Try undo in practice. A practice win should leave the challenge count unchanged.
3. Cast on turn one and watch that spell move through the queue. Its echo should resolve before your turn-three cast.
4. Play a challenge, go offline and reload. The same position should return. Reconnect before testing an update.

## Source

- `src/main.ts` starts the app and handles navigation and input. `src/board.ts` draws the position, reference panels, history and results.
- `src/rules.ts` applies checked actions to immutable positions. `src/catalog.ts` and `src/content.ts` contain the game tables and fixed scenarios.
- `src/save.ts` checks saved command histories and stores local progress. `src/solutions.test.ts` contains spoilers and stays out of the browser bundle.
- [The shared frame](src/frame/README.md) handles installation, offline caches, updates and safe areas. Its seal and the existing icons and launch screens are unchanged.
