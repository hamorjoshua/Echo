# Cross-Examination · What survived the first tests

Start the human test here. A question offered as bait can swing another witness. The remaining risks are the strength of direct shifts, the last speaker’s advantage and the number of releases.

[Live rules](RULES.md) · [Protocol](RESEARCH.md) · [Raw holdout summary](lab/blind.json) · [Run all 40 batches](lab/reproduce.sh)

16,800 simulated matches across 40 batches. Each row represents 420 matches unless marked otherwise. These include repeated deals across variants. The match counts do not represent independent samples of players.

## How the comparison works

All six pairs face one another and themselves. Each of the 21 matchups has ten seeds and two seats per seed. When seats swap the same set and its shuffle follow their player. Seat A opens odd rounds. Bot assignment alternates across seeds so neither bot always gets the earlier listed pair. Costs, targets and win conditions are identical for both bots. Publicly visible information and a hidden-hand sample drive search. No new hearing or tide is revealed during a search.

Each lab file draws four different names per practice and duplicates one. The lead alternates. The phone starter uses one of each name. The sample excludes public returns and uses the mixed-draw penalty as a constraint with bounded retries. It approximates the remaining private cards without modeling which questions an opponent prefers to keep.

Block 10 was used to revise the game. Block 41 was reserved for the chosen version and difficulty comparisons. Piece removals reused 41 as an exploratory comparison. Block 76 checked the leading removal finding independently. The match-point share gives one point per win and half per draw. W / D / L lists wins, draws and losses, in that order. The ± range is an approximate 95% margin from variation across 210 mirrored deal means. This describes these bot policies on this schedule. It does not correct for testing multiple ideas.

## Does a better reply matter?

| Block 41 | W / D / L for first policy | Match points | Approx. margin |
| --- | ---: | ---: | ---: |
| Greedy vs uniform legal moves | 416 / 2 / 2 | 99.3% | ±0.7 pp |
| Tactical vs greedy | 277 / 21 / 122 | 68.5% | ±4.6 pp |
| Deep vs Tactical | 296 / 29 / 95 | 73.9% | ±4.3 pp |
| Tactical with habit vs Tactical without | 175 / 37 / 208 | 46.1% | ±4.8 pp |
| Tactical vs Tactical, no habit | 200 / 21 / 199 | 50.1% | ±4.8 pp |

Greedy compares current bank plus the verdict if the hearing closed. Tactical samples one hidden world, checks every reply and gives a small weight to immediate gain and resources. Deep averages two worlds. It expands up to four leading actions and pass, then four leading replies and pass, before checking every follow-up. Other root actions still get the two-ply check. All searches stop at a close. Nonrandom policies use the same release priorities. Vale gets a preference of 0.75 for repeating the last question. The phone rival uses this preference. The other comparisons omit it.

## When can play coast to the end?

The first Tactical bot switches to uniformly random legal moves from the indicated opening through the end. The other remains Tactical. All previous choices match the control. Games that finished before the switch inflate late results. The live columns exclude those games. A retained win means the switching player won both in control and after switching. Each switch uses one continuation per match. No row establishes a mathematically forced result.

| Random from | All W / D / L | All points | Live W / D / L | Live points | Control wins retained while live |
| --- | ---: | ---: | ---: | ---: | ---: |
| Hearing 3 | 6 / 2 / 412 | 1.7% | 6 / 2 / 412 | 1.7% | 6 / 200 |
| Hearing 4 | 33 / 18 / 369 | 10% | 20 / 18 / 361 | 7.3% | 19 / 187 |
| Hearing 5 | 97 / 20 / 303 | 25.5% | 57 / 20 / 275 | 19.0% | 56 / 160 |

In the fifth hearing 104 of the 160 live control wins disappeared when play turned random. The last exchange is a real test for this policy.

## What the initial rule changes did

| Block 10 variant | Change from baseline unless stated | Pair range | First seat W / D / L | Late empty hand | Immediate repeats |
| --- | --- | ---: | ---: | ---: | ---: |
| base | Original question passes to rival | 32.1–65.4% | 189 / 30 / 201 | 0.0% | 36.1% |
| discard | Discard the question | 25.0–73.9% | 199 / 20 / 201 | 10.0% | 0.0% |
| replace | Rival gets a random face-up question from their own list with replacement | 25.7–73.9% | 186 / 29 / 205 | 0.0% | 3.0% |
| premium | Returned questions cost one more | 27.1–72.5% | 171 / 27 / 222 | 0.0% | 20.2% |
| record | One use per witness per name | 37.1–62.1% | 175 / 30 / 215 | 0.0% | 21.3% |
| file | Enter the Record also shifts one step | 40.0–65.4% | 183 / 35 / 202 | 0.0% | 35.1% |
| brief | **Phone** · record + file | 41.8–59.6% | 165 / 36 / 219 | 0.0% | 20.1% |

Immediate repeat means a public copy with the same name was asked on the very next action, as a share of all questions. The first baseline transcript ends with eight consecutive Leading Questions on the same witness. The one-use rule cuts that loop. The premium made faction balance worse. Adding the shift to Enter the Record improved the low end on development deals. In matched Tactical vs greedy play the original transfer scored 63.8%, discard 56.7% and random replacement 60.6%. Discard also depleted hands, and a random replacement changes composition. The comparison supports keeping the transfer for a human test, with no proof of the player’s intent.

## Pair strength, including the independent check

| Pair | Baseline 10 | Selected 10 | Selected 41 W / D / L | Selected 41 | Selected 76 | 76 without Press the Point |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Clerks + Advocates | 58.2% | 51.4% | 85 / 9 / 46 | 63.9% | 58.9% | 56.4% |
| Clerks + Skeptics | 32.1% | 41.8% | 49 / 11 / 80 | 38.9% | 39.3% | 39.6% |
| Clerks + Patrons | 42.5% | 47.9% | 54 / 5 / 81 | 40.4% | 43.6% | 49.3% |
| Advocates + Skeptics | 54.6% | 56.8% | 67 / 7 / 66 | 50.4% | 51.1% | 52.9% |
| Advocates + Patrons | 65.4% | 59.6% | 88 / 5 / 47 | 64.6% | 62.9% | 57.1% |
| Skeptics + Patrons | 47.1% | 42.5% | 56 / 5 / 79 | 41.8% | 44.3% | 44.6% |

Each pair appears 140 times, including both positions in self-matches. The 40–60% band is an investigation threshold. The two strongest pairs on 41 both contain Advocates. Press the Point was in 193 of 383 winning sets on 76, compared with 356 of 840 total sets. Removing it narrowed the range again, with Clerks + Skeptics still just under 40%. Try changing its cost before dropping a clean teaching question.

## What happened on the table

On block 41, the average match lasted 4.79 hearings and 48.55 actions across both sides. Of these, 30.15 per game had two or more legal options outside releases. That count includes passes and low-value actions. On 2,454 of 12,661 such turns (19.4%), Tactical gave up immediate value. This measures disagreement with a one-step evaluator, not whether each trade was clever.

The first seat recorded 183 / 21 / 216 (46.1%). The lead changed sides 0.58 times per match, skipping ties. The trailer at the middle completed round, rounded up from half of actual length, came back to win 74 of 370 games with a leader (20.0%). Late empty-hand observations were 0 of 9,444 actions from hearing 3 onward, excluding releases.

Of 10,277 questions, 5,662 came from public cards. The receiving side had no legal immediate public reply of that name 3,708 times. Origin, timing, lean and affordability are observable. Deliberate bait is a question for players.

**Read the [baseline](lab/base.txt) and [holdout](lab/blind.txt) side by side.** In deal 4100000 both sides use Enter the Record and Read Back on different witnesses in hearing one. In the fifth, A trails 8–9. A reverses Pike. B spends the same Recantation on Reed because Pike is closed to it. It ends 10–10. The choices only stop with both sides at zero breath. The 4,684 releases across 420 games are the likeliest source of extra taps.

## Every piece, including removal tests

Offers count turns with a legal printed play. Plays and burns count actual uses. Unused counts appearances in a starting list whose owner never played that name, even if it never reached their hand. A returned copy with that name counts as a play. Set and winner percentages are inclusion rates in all 840 lists and in decisive winning lists. Each removal substitutes within the same faction up to the two-copy limit and replays block 41. The last column gives the new range across all six pairs. A change may come from the replacement.

| Piece | Offers | Plays | Unused / included | Burn share | Most common use | All sets | Winners | Range without |
| --- | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: |
| Read Back | 419 | 203 | 204 / 350 | — | fresh neutral 40.9% | 41.7% | 38.8% | 38.6–62.5% |
| Enter the Record | 1327 | 358 | 108 / 326 | — | fresh hostile 64.5% | 38.8% | 36.3% | 35.7–62.1% |
| Footnote | 3434 | 1078 | 37 / 358 | — | returned hostile 38.4% | 42.6% | 39.8% | 31.8–67.1% |
| Summation | 322 | 69 | 261 / 324 | — | fresh neutral 68.1% | 38.6% | 35.8% | 40.7–63.6% |
| Seal the File | 424 | 174 | 183 / 322 | — | fresh neutral 52.3% | 38.3% | 37.6% | 37.5–64.6% |
| Leading Question | 2457 | 752 | 46 / 302 | — | returned hostile 33.8% | 36.0% | 44.6% | 40.0–62.1% |
| Recantation | 2088 | 750 | 50 / 362 | — | returned hostile 54.8% | 43.1% | 52.6% | 38.6–58.9% |
| Press the Point | 2481 | 1326 | 15 / 360 | — | returned hostile 44.5% | 42.9% | 52.4% | 42.9–57.1% |
| Clarify | 1101 | 92 | 252 / 328 | — | **fresh friendly 82.6%** | 39.0% | 44.6% | 37.5–63.2% |
| Concession | 2780 | 1224 | 21 / 328 | — | returned hostile 51.1% | 39.0% | 46.4% | 40.7–60.7% |
| Objection | 1663 | 315 | 138 / 350 | — | fresh hostile 63.5% | 41.7% | 35.3% | 37.5–66.1% |
| Impeach | 1943 | 531 | 84 / 354 | — | fresh hostile 41.4% | 42.1% | 35.1% | 37.9–62.9% |
| Contradiction | 442 | 291 | 137 / 342 | — | fresh neutral 46.4% | 40.7% | 36.8% | 31.4–65.7% |
| Strike Out | 1730 | 438 | 99 / 336 | — | fresh hostile 54.6% | 40.0% | 36.3% | 35.4–67.5% |
| Crossfire | 2028 | 501 | 88 / 298 | — | returned hostile 36.3% | 35.5% | 28.8% | 38.2–65.4% |
| Rehabilitate | 1967 | 223 | 190 / 346 | — | fresh friendly 68.2% | 41.2% | 40.4% | 38.9–67.9% |
| Character | 1727 | 590 | 83 / 344 | — | fresh neutral 32.5% | 41.0% | 42.9% | 37.9–65.7% |
| Under Oath | 1156 | 368 | 118 / 336 | — | fresh friendly 56.5% | 40.0% | 38.3% | 40.4–61.8% |
| Endorse | 1006 | 487 | 78 / 346 | — | fresh neutral 56.9% | 41.2% | 38.8% | 34.6–65.4% |
| Reassure | 1640 | 507 | 81 / 308 | — | returned hostile 27.6% | 36.7% | 38.1% | 38.6–62.5% |

Bold marks an observed category over 80% or fuel at least 60%. Fresh means private, including private carryovers. Returned means face up. The second word describes lean before the action. The shared trait of both names above 50% winning inclusion is that they give the rival a large direct shift. Clarify has a narrow target by design.

## Repeat the work

Run from the repository root with Node 22.18 or newer. The simulator imports the same rules and policies as the phone app.

~~~sh
npm ci
npm test
npm run build
node lab/run.mjs blind brief 22 41 10 0 -1
sh lab/reproduce.sh
~~~

The arguments after the script are output tag, variant, levels for the two policies (0 uniform, 1 greedy, 2 Tactical, 3 Deep), block, seeds per matchup, switch round or 0, and omitted piece index or −1. The habit tag enables the preference on the first policy. Every run writes a JSON summary, one NDJSON row per game and a text transcript of the first game. The blind tag also produces per-turn NDJSON with the initial files, private hand for audit, legal triples, choice, best immediate alternative and gap in the greedy evaluator. A positive gap favors the alternative. No alternative is recorded for forced moves or releases.

Each triple stores piece index, target and auxiliary index, with −1 for absent fields. The first field is −1 for pass, −2 for file and −3 for release. For release the target is the hand index. For questions it is the witness index, with hand index last. A 100 offset in hand means public and 200 marks a private fresh draw. The game summaries identify which policy occupied the first seat and whether the seats were swapped.

## Phone test

Automated touch checks covered Chromium and WebKit at 320×568, 390×664, 412×839 and 390×844 CSS pixels. Complete scripted matches ran at 390×844. The checks included set editing, selection, save and resume, log, final download and replay. Chromium also reloaded the production app offline. The script shortens artificial reply pauses. No physical-device performance or human enjoyment has been measured.

For a first human session, start on Tactical and give no hints. Let the player change a single piece and replay the deal. Record the first hesitation, any missing fact, the turn they thought was decisive and when they wanted to stop. Ask which question they regretted giving Vale, and whether keeping two was a choice or housekeeping.
