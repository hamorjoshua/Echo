# Cross-Examination · First playable rules

This is the phone game (`brief` in the simulator). [The initial proposal](DESIGN.md) remains available for comparison. [Experiments](LAB.md) explain the changes.

## Start a case

Choose two of Clerks, Advocates, Skeptics and Patrons. Choose one as lead. Each side shuffles a separate ten-question file, five per practice and at most two copies of a name. The starter file has one of each. Tap **Edit** to swap within a practice or change lead. Both files and leads are public. Vale takes a randomly selected starter file with the first listed practice as lead. The human opens odd hearings and Vale opens even ones.

1. Start at 0–0. Reset both sides to five breath each hearing. Deal each side two fresh questions face down, without replacement. Both fresh draws outside the lead practice cost **one** opening breath in total. This penalty is visible. A carried or returned question never triggers it.
2. Call Pike, Reed and Ash. Randomly assign one lean toward you, one neutral and one toward Vale, uniformly without replacement. Each starts with independent uniform credibility 1–4, zero doubt, no exhibits and an empty history.
3. Breath, hand counts, public questions, all releases and witness details stay visible. Tap Vale’s hand count to inspect the files and discards. Private unplayed questions stay private. A public question retains its mark across hearings.

## Take one action

- **Ask** a question. Pay its cost and resolve it on one eligible witness. Then hand it to the other side face up, immediately usable at printed cost regardless of practice. Each name can target each witness **once per hearing across both sides and all copies**. Crossfire’s secondary shifts never mark other witnesses as asked. Tap a witness before selecting a question to inspect that history.
- **File** one shared exhibit on any witness for one breath. This never passes a question or uses a name. Exhibits are uncapped. Either side can use them.
- **Rest** for free. You may act again after a reply. Only two consecutive rests close a hearing. A side with zero breath must rest.

A shift moves toward the speaker. Lean stops at three either way, credibility at 0–5 and doubt at zero on the low end with no upper bound. Neutral means lean zero. Friendly and hostile refer to lean, even on a worthless witness. A question must change a printed witness quantity after clamping. Removing or spending exhibits or doubt requires them to be present. This last requirement applies to spending doubt for Contradiction, while Clarify and the restorative questions may act with zero doubt if another quantity changes. A dashed question is currently unplayable. Identical copies with the same visibility and age are interchangeable.

## Close and carry

Bank each leaning witness’s **max(0, credibility − doubt)** simultaneously for the favored side. Neutral witnesses pay nobody. If either reaches 18, or hearing five has closed, the higher bank wins. An equal bank draws. Otherwise the human, then Vale, publicly release excess questions one at a time until holding at most two apiece. The other questions stay in hand. Clear all witnesses and start the next hearing. No reshuffle is needed. The fifth deal exhausts both files.

## Questions

The following table uses the live phone wording. Read Back, Summation and Seal the File all need an exhibit. Summation leaves exhibits in place. Recantation and Strike Out require a nonzero lean. Under Oath doubles the existing lean. Crossfire adds doubt to its chosen witness before shifting everyone with doubt.

| # | Group | Name | Cost | Rule |
| --- | --- | --- | --- | --- |
| 0 | Clerks | Read Back | 2 | Spend an exhibit to shift two steps toward you. |
| 1 | Clerks | Enter the Record | 1 | Place two exhibits on a hostile witness. Shift one step toward you. |
| 2 | Clerks | Footnote | 1 | File one exhibit and shift one step toward you. |
| 3 | Clerks | Summation | 2 | Shift one step toward you for each exhibit here, up to three. |
| 4 | Clerks | Seal the File | 1 | Remove all exhibits here. Shift one step toward you. |
| 5 | Advocates | Leading Question | 1 | Shift one step toward you. |
| 6 | Advocates | Recantation | 3 | Reverse a lean. Reduce credibility by one. |
| 7 | Advocates | Press the Point | 2 | Shift two steps toward you. |
| 8 | Advocates | Clarify | 1 | Shift a friendly witness one step further and clear one doubt. |
| 9 | Advocates | Concession | 1 | Shift two toward you. Reduce credibility by one. |
| 10 | Skeptics | Objection | 1 | Add one doubt to a witness worth at least one. |
| 11 | Skeptics | Impeach | 2 | Add two doubt and shift one step toward you. |
| 12 | Skeptics | Contradiction | 1 | Spend one doubt to shift two steps toward you. |
| 13 | Skeptics | Strike Out | 2 | Neutralize a leaning witness. Add one doubt. |
| 14 | Skeptics | Crossfire | 2 | Add one doubt here and shift every doubtful witness one step toward you. |
| 15 | Patrons | Rehabilitate | 1 | Clear all doubt and raise credibility by one. |
| 16 | Patrons | Character | 2 | Raise credibility by two. Shift one step toward you unless hostile. |
| 17 | Patrons | Under Oath | 1 | Double a friendly lean and raise credibility by one. |
| 18 | Patrons | Endorse | 1 | Raise a neutral witness’s credibility by one and win one step. |
| 19 | Patrons | Reassure | 2 | Clear doubt. Move a hostile witness to neutral, otherwise one step toward you. |
