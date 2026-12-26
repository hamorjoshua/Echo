# Echo · First experiments

[Read the initial brief](DESIGN.md) · [Current rules](RULES.md) · [Results and revision history](LAB.md)

## Vocabulary

These are proposed jobs across the pool, including roles beyond the six samples. A dash marks an open slot. The table distinguishes effects that merely remove something from those that spend it to get something else.

| Noun | Enters | Leaves | While present | Quantity matters | Spent on |
| --- | --- | --- | --- | --- | --- |
| Witness | Call the stand | Closing | Holds testimony | Three contested rows | — |
| Testimony | Leading Question | Opposing shift | Determines winner | Strength of lean | Recantation flips it |
| Credibility | Rehabilitate | Recantation | Award ceiling | Closing value | Reversal cost |
| Doubt | Objection | Rehabilitate | Suppresses award | Value floor | — |
| Exhibit | File | Read Back | Visible threat | Return targets | Read Back |
| Question | Draw or receive | Ask | Threat in hand | Carry limit | Hand it over |
| Breath | New hearing | Pay | Blocks returns | Return affordability | Question or exhibit |
| Verdict | Closing | — | Match lead | Eighteen wins | — |

A witness is the home for other effects. Test whether three types of witness value are legible before adding more testimony rules.

## Six ways to mix factions

| Pair | Plan to try |
| --- | --- |
| Clerks + Advocates | Force a reply on a minor exhibit, then reverse the main witness. |
| Clerks + Skeptics | Reduce a hostile award while stocking evidence. |
| Clerks + Patrons | Move the lean with a record and restore the reward. |
| Advocates + Skeptics | Threaten a reversal on the only witness still worth points. |
| Advocates + Patrons | Take a neglected witness, then repair credibility. |
| Skeptics + Patrons | Depress all rows before restoring your own. |

## Questions before writing the engine

Can a returned question be carried into the next hearing? Is the last word decided more by breath or by initiative? How do we distinguish a forced return from a deliberate trap?

## Test the defining restriction

Discard spent questions instead of passing them. Keep breath, draws and hearings identical. Count plays that deliberately give the rival a question they cannot profit from, then compare hand starvation as a possible confound.

Look for an endless exchange of cheap questions in spirit even though breath guarantees an end. Count immediate repeats and value gained on the return trip. Compare with drawing a replacement instead of receiving the exact question.

## Trial protocol

**First deal** — Write down setup, ties, costs, exhaustion and all legal targets. Start with about twenty simple pieces, drawing from all four factions. Give the human and rival the same legal moves and observation rules. Keep unknown facts out of legal highlights and search inputs.

**Rivals** — Compare random play, immediate gain and two increasing search budgets. Sample hidden information consistent with the public history. Run an equal-budget match with the rival’s habit switched off. Measure latency separately on a phone.

**Matched trials** — For each version, pair all six faction combinations against each other and themselves. Start with ten independent seeds per pairing and swap seats for each seed. That gives 21 pairings × 10 seeds × 2 seats = 420 games per version. Replay identical deals across one-rule changes. Keep a fresh seed block for the final check.

**Decision quality** — Record the options offered, the chosen use, the best immediate alternative, lead changes, repeated actions, time to finish and recoveries from a deficit halfway through. Count each piece’s uses and nonuse. Record fuel use only where fuel exists. Compare longer searches within this game, including uncertainty across deals.

**Failure signals** — Investigate a pair outside 40–60% overall, a single use above 80%, or fuel use at 60% or more. Look for a piece in over half the winning sets, compare its base inclusion rate and rerun without it. Treat these as prompts to inspect matches. Report ties separately.

**Review** — Read at least one whole match and record where the decisions stopped changing. Log one change, reason, before and after, and whether it stayed. Keep failed changes. On a plain phone screen ask the player what was fun, what dragged and which missing fact would have changed a hard choice.

## Design log

| Version | Change | Reason | Evidence | Next |
| --- | --- | --- | --- | --- |
| 0 | Propose the rule “Each question you ask goes straight into opposing counsel’s hand.” | Test whether the same piece changes value with the rival’s options. | Desk review only. No game trials yet. | Which of your own questions are you most afraid of hearing again? |
| 1 | Implement the first deal and matched tests | Measure the cost of the defining restriction | [Baseline transcript](lab/base.txt) | Revise one rule at a time |
| 2 | Select the phone rules | Test with unseen deals | [Results](LAB.md) and [transcript](lab/blind.txt) | Watch a human play without coaching |
