# Prompt template

Every section, in this order, filled with this run's checked facts. Drop a section only when it truly doesn't
apply (no device, no real account), and say so in one line.

```markdown
# Goal (one line, for /goal)

<the top of every hill> by <deadline, machine time>. If the clock wins: the best version so far, with an honest
scoreboard.

---

# Prompt

## <Short title: the climb, by the deadline>

<Who leads, that nobody watches, when the human leaves.> Keep climbing until every hill is at the top or `date`
says <deadline>. Don't stop to ask: decide, write down why, keep going.

### Why
<The problem as the human sees it, and the suspected cause. 3–5 sentences.>

### Read first
<The repo's docs and skills that matter, each with what to take from it.>

### <The environment> (checked <date time>)
| | |
| --- | --- |
<One row per fact the run depends on: device, build installed, signer, session state, disk, tools, accounts,
what's installed and what isn't. Each a checked fact, with what it means for the run.>

### Phase 0: while <human> is awake
<Numbered. Only what needs the human, plus what must happen before those steps (e.g. measure the old build
before replacing it). Each step ends on how the run knows it's done. Last step: tell the human they can go.>

### <The guardrail that matters most>: <one-line rule>
<What's allowed, positively. The never-list. The wall in code and its test. What to do if it trips.>

### Tools (set them up yourself)
<What's missing and how to get it. The fast loop for iterating and the honest loop for measuring.>

### Hill 1: <name> (the main goal, measured by code)
<How and where to measure. Baseline first.>
| What | Top of the hill |
| --- | --- |
<Rows.>
<How to make the fix stay fixed: tests, a realistic test world.>
<Limits on the measuring itself: rate limits, servers to be kind to.>

### Hill N: <name> (judged | measured by code)
<Same shape. For a judged hill: the council protocol from judges.md, with the project's rules and references
filled in, the categories, the top, and the hard fails that fail an item whatever its score.>

### Accounts and subagents
<Which agent accounts exist and their ids; every subagent through the tool that can pick an account, with its
model, effort and speed settings; round-robin, the lead's own account last; what to do when one hits its
limit.>
<What to split and how (parts, shared decisions written down before children start, files each may touch). The
machine's limits: which heavy processes only the lead runs (device, bundler, build), how worktrees get their
dependencies without installing, the free disk and memory checked before each child, a cap on code children, and
cleaning as you go.>

### How to work
- <Branch, commits, one PR (draft until the end), don't merge.>
- One board, `<path>`: a row per round with the commit, every hill's numbers, what changed.
- Biggest gap first. Each round: the 1–3 changes that move the worst number, then measure, judge, log. A round
  that makes a number worse is reverted.
- <Who touches the shared device or resource (only the lead).>
- <The repo's checks that stay green, its privacy rules, its hand-over rules.>

### The clock
Run `date` every round. At <deadline − 30 min>, stop starting new work: make it green, finish the PR by the
repo's rules (including the board's first and last rows and the judges' rounds and verdicts), leave the
<device/build> in its best state, and write the hand-off: what's at the top now (numbers), what was removed and
why, what's still below the top, and the 3 things <human> should try first. Stop at <deadline>.
```
