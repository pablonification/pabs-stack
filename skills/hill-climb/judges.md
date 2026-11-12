# The judge council

For hills that are taste: does it look good, does it feel right, is it
ready.

One model judging its own work goes easy on it. Scores wobble too: the
same picture can score differently twice, and a judge that knows the goal
bends toward it. So the council is built to be independent and opposed.

Use the providers the user allows. By default: the strongest model on
hand, as fresh subagents, spread over different accounts if there are
several.

## Rules

- **Fresh every round.** A new subagent each time, read only, with no
  history: no code, no diff, no reasoning, no earlier scores.
- **Blind.** Never tell a judge there's a target score, that a score is
  being climbed, or who made what. Name every candidate by letter, ours
  mixed in with the references, shuffled each round.
- **Opposite seats**, with the same material and rules for each:
  1. **The expert.** A senior practitioner who puts ours beside the
     references and scores each.
  2. **The user.** The real person in their real situation, given 3 real
     jobs to do. Reports where they hesitated or read twice.
  3. **The prosecutor.** Told only "find every reason this isn't ready to
     ship, most serious first". Its list is fixed first.
- **Two questions.** Scores 1–10 per category, for ours and each
  reference. Then side by side, unlabelled, in random order: last round's
  version and this round's, "which is better, and why". If a judge prefers
  last round's, revert or rethink, whatever the scores say.
- **The top holds for two rounds in a row.** Every judge, every item,
  every category at or above the bar. Ours at or above each reference. No
  judge preferring last round's.
- **Fix** what two or more judges raise, plus the prosecutor's most
  serious items. A note from one judge is a hint.
- **Save time.** Run the prosecutor alone until its list has nothing
  serious, then all three.
- **Give judges the project's own rules word for word**: its design
  system, its banned patterns, the user's past verdicts. Make the rule the
  user cares most about its own scored category.
- **Keep private material with the judges the user trusts with it.**
  Real-account screenshots and personal apps stay local. Judges from other
  providers get demo or public material.

## Categories

Pick 6–10 that fit the work. For a UI:

- what you need in 3 seconds
- hierarchy and one focus
- type
- spacing
- colour and contrast in both themes
- touch and gestures
- motion and feedback
- states (loading, empty, offline, error)
- the project's key rule
- "would you ship this to every user"

## References

The user's own picks first: apps or works they named. Screenshots of
references stay in the scratchpad, never in the repo. Never open apps that
move money or message people to take them.
