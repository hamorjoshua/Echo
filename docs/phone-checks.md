# Echo phone checks

Build with `npm run build` and serve the result with `npm run preview`. Test in an isolated browser profile so the checks leave personal game saves alone.

## Portrait play

- Use touch-enabled WebKit at 320 × 568 and 390 × 664 CSS pixels, and mobile Chromium at 412 × 839. Start a guide, try Practice and Undo, and play a full case.
- Test browser Back while Rules is open. It should dismiss the panel. Verify focus and scroll position when re-entering a reference panel.
- Inspect controls before tapping. Automated taps can scroll to a hidden action. Check the scrolling area between the header and footer, including the bounds of any pinned content.
- For a height comparison, repeat the same case routes at 390 × 664 and 390 × 844. Check enabled actions for full visibility on entry. The winning routes used by unit tests are in `src/solutions.test.ts`.

## Game checks

- Compare the two books in Case 01. Common spells appear once. Choosing a book requires its own button.
- Pick A, then Gamble and Lance. Check that **Mirror cast I** sits above the circle on the top arrow and **Gamble** sits below it. **Your cast II** should sit above the circled question mark on the lower arrow. Both numerals should share a line with their label. Lance should be inside the mirror.
- Tap I and II in turn. Each explanation should point to the tapped numeral, replace the other explanation and leave the board in place. Dismiss by tapping again, tapping outside or pressing Escape. Tap each spell and check its effect without advancing the turn. Open Sky to compare the full forecast with the compact one. Rest must remain visible beside focus.
- Cast Riposte. Lance should move onto the return arrow and Riposte should appear in the glass. Last turn should show the mirror taking your HP from 29 to 21, Riposte adding four guard, then storm spending two guard. Check that a lethal return suppresses the later stages.
- On turn 10, check that the glass shows Final turn and only the returning spell can be inspected.
- Check the cost of a charged repeat, a cooling spell and an unaffordable spell. The card should distinguish each state.

## Device follow-up

Emulators do not establish physical reach or screen-reader speech. On a phone, test portrait play with browser controls visible and in installed mode. Check large type, focus order and spoken action labels, including disabled actions and costs.
