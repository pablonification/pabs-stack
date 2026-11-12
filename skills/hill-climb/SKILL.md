---
name: hill-climb
description: Write the goal and prompt for a long run nobody watches. Use only when the user types /hill-climb or says "hill climb".
disable-model-invocation: true
---

# Hill Climb

If the user triggered this, they want to start a long run and walk away:
hours of work, nobody watching, climbing until every hill is at the top or
the clock runs out.

You do not do the climbing here. You write the brief for **another**
thread. Your output is a **goal** (one line) and a **prompt** (a file),
built on facts you checked, with every human step done before the human
leaves.

A **hill** is something the run can score by itself, again and again, and
push upward:

- a number with a top (cold start ≤ 1.0 s),
- a pass/fail check (every flow passes),
- for taste, the verdict of a judge council.

If the run can't tell on its own whether it climbed, it isn't a hill yet.
Make it one or cut it.

## 1. Pin the ask

From the user's words, get: what "done" means for them, the **deadline**
(machine time, run `date`), the main hill versus the extras, and what they
want to be careful about.

Ask only what changes the prompt. Take sensible defaults for the rest and
name them in the prompt. Done when you can write the goal line.

## 2. Look at the real thing

The prompt is only as good as its facts.

- Read the repo's agent docs: `CLAUDE.md`, `AGENTS.md`, progress and
  hand-off notes, design and review rules.
- Check every place the run will act: the device, the account, the
  session, the build tools, the disk, the agent accounts and models on
  hand (`orchestrator_capabilities` in T3 Code).
- Check each against what the user assumed. A stale build, a dead session,
  a full disk, or a missing SDK each change the plan.
- Look at the work itself with your own eyes: the screens, the output, and
  the references it must beat, side by side.

Write your verdict: what's wrong, what to keep. For a judged hill, write a
concrete blueprint to start from. Turn each finding into something the run
can measure.

Done when every fact the run depends on is checked and written down with
how you checked it, and every surprise is either fixed or a step in the
prompt.

## 3. Clear the human steps now

Some steps only the human can do: authorize a device, sign in with their
authenticator, free space, choose what may be deleted, install something
that needs their account. Those happen **now**, while they're awake. What
can't happen now becomes Phase 0 of the prompt, which the run finishes
first and fast.

For cleanup, delete only what rebuilds itself. Ask about anything that is
theirs, with the size and what's lost.

Done when the run needs the human for nothing after Phase 0, except one
notification if a guardrail trips.

## 4. Choose the hills

For each part of the ask, pick the strongest check you can build, in this
order:

1. **Code says pass or fail.** A test, a script, a measurement with a
   number (`time`, `gfxinfo`, request counts, a word count). Best:
   tireless, cheap, honest.
2. **A reference to match.** The output side by side with something known
   good: a real app, the original, last round's version.
3. **A judge council**, for taste. Read [judges.md](judges.md) before you
   write this hill.

Give each hill a table: what's measured, how, and the top. Start from a
**baseline** the run measures first. Where you can't know the right number
yet, write the top relative to it ("≥ 3× faster than the start").

When tests run against a world kinder than the real one, add a hill that
makes the test world realistic, so the fix stays fixed in CI.

## 5. Write the guardrails as walls

List what the run must never do where it can't be undone: real accounts,
real data, other people's files, servers it could hammer, sessions it
could lose, money.

1. State the allowed side first ("looking is fine: …").
2. Then the never-list.
3. Then **a wall in code** where one fits: a read-only network guard
   behind a build flag, with a test proving it blocks.
4. Then what to do if a guardrail trips anyway: stop that line, write it
   down, notify once, don't try to undo it on someone else's server.

## 6. Write the goal and the prompt

The **goal** is one sentence: the top of every hill, the deadline, and the
fallback ("if the clock wins: the best version so far with an honest
scoreboard").

The **prompt** follows [prompt-template.md](prompt-template.md): every
section, filled with this run's checked facts, no placeholders left. Write
it for an agent with no history. Say why. Point to docs instead of
retelling them. Use tables for facts and targets. Keep each rule in one
place.

Done when a fresh agent could run it from the file alone, and every hill
in it can be scored without asking anyone.

## 7. Hand it over

Save it outside the repo, where it lasts: `~/hill-climb/<project>-<run>.md`.
Give the user:

- the file's absolute path;
- the kickoff message to paste:
  ``Read <path> in full. It's your goal and your instructions for this
  whole run. Follow it exactly, starting with Phase 0 now while I'm
  awake.``
- the settings to start the thread with (model, effort, fast mode, which
  account), since the prompt can't set its own;
- what's still on them before they leave, if anything.

When they report back on the device or setup, check it again and update
the file in place.
