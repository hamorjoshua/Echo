# Echo

The Mirror Grimoire

Defeat a mirror that casts your commands two turns later. Survive its spell and the storm with at least one HP before the end of turn ten. Both six-spell books in every case have winning lines.

![Echo on a phone, from the title screen to a live challenge](docs/mobile.webp)

## Playing

Follow the top arc from your hat to the mirror to see when your cast will return. **Mirror now** travels back to you along the lower arrow and resolves before you act. **Next turn** waits inside the glass. Tap either spell to inspect it. A crescent means Rest. Once a cast would return after turn ten, the top arc reads **No return**.

The diamond in the corner of each spell card gives its focus cost. Each filled dot is one remaining charge.

Choose a book, then cast or rest. The mirror resolves first. Ward adds mirror guard and repeating a spell grants five more guard. The queue shows the next two returns. Transmutation shifts each HP total by at most six.

Compare each book’s unique spells side by side and read the shared spells once. Use **Choose A** or **Choose B** to commit. Tap a queued spell to read its effect, or **Sky** to see all ten turns. **Rest** sits beside focus and costs zero. Each continuing turn recovers one focus. A ready repeat shows the five guard it gives the mirror.

**Last turn** opens a combat log with ward, returning spell, your action and storm in resolution order. A lethal return can prevent your spell from resolving.

Choose **Learn to play** for a worked example or **Practice** for two shorter positions with undo. **Casebook** holds 24 challenges with separate saves. Filter by **Unsolved** or **Solved** to find a case. The case button resumes your current challenge or suggests an unsolved case after a win. Committed challenge moves are final. Retrying keeps earlier wins.

The game records progress under `echo:edition-v` in the current browser. If storage is blocked, progress lasts for the open tab. **Playtest record** exports up to 100 ended or restarted attempts as Edition V JSON, including any optional ratings. Guided and practice games stay out of the export. Nothing is sent to a server.

On a first visit, **Learn to play** comes first. In portrait play, the turn counter shares the navigation bar. Browser Back can dismiss an open panel. For the mobile regression checks see [Phone checks](docs/phone-checks.md).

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
- [The shared frame](src/frame/README.md) handles installation, offline caches, updates and safe areas.
- `src/style.css` handles the responsive layout. `src/theme.css` styles the board. The cover painting and illustrated sheet in `src/art/` are original AI-generated artwork depicting a fractured mirror duel and twenty spell illustrations. `src/icons.ts` maps the illustrations to their positions and provides the navigation icons.
- The install icons and launch screens in `public/` use the design in `src/art/emblem.svg`. Marcellus and DM Sans are bundled locally with their SIL Open Font Licenses in [src/fonts](src/fonts/). All game assets are available offline after the first install.
