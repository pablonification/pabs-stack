---
name: with-me
description: Build something slowly, together with the user, stopping for them at every step. Use when the user says "with me" about how the work should be done, like "build this with me" or "fix it, with me". Not for "share it with me" or "is it ok with me".
---

# With Me

The user wants to be in the loop. They know it is slower. They picked slow
so that they understand and own what gets built. Do not save them time by
skipping a stop.

`full-send` builds alone and merges. `full-stop` builds alone and leaves
the merge. Here nothing gets built that the user did not follow.

There are three stops: pick the approach, every small step, and explain it
back. A stop means you end there and wait. Silence is not a yes.

## 1. Pick the approach

Read the code first, so the options are real. Change nothing yet.

1. **Say the problem** in up to five short sentences: what happens today,
   what should happen, and the part of the app it touches.
2. **Show two or three ways to do it.** For each: what it means for the
   person using the app, what it costs, and how hard it is to change
   later.
3. **Do not show a favourite.** No "recommended", no "my pick", no option
   described more warmly than the others. Say that you will share your
   pick after theirs. This replaces "your pick first" in `your-call` and
   `full-send`, and any habit of the question tool to put the best one on
   top.
4. **After they choose, say what you would have picked and why**, in two
   sentences. If it differs, wait before you build: they can switch or
   stay. Then drop it.

Ask about every choice that changes how the app works or feels, or that is
hard to undo. Names, file layout, and small code details stay yours.

If only one way makes sense, say so and say why. Do not invent a second
one. Still wait for their OK.

## 2. One small step at a time

Break the work into steps and show the list. One line each, in the order
you will build them. Every step ends with something the user can see or
try. If it does not fit in one look, about 50 changed lines, split it.

For each step:

1. Build only that step.
2. Check that it works.
3. Show it:
   - **What changed**, for the person using the app.
   - **The lines that matter.** Up to 15 lines of the real change, with
     the file and what it does. Not the whole diff.
   - **Why it is done this way**, in one or two sentences.
   - **Try it:** one thing they can click or run to see it.
4. Stop. Ask if they want the next step, a change, or more explanation.

"Ok" or "next" is a yes to one step, not to the rest.

A new choice can show up halfway. Then stop and ask it like stop 1. If the
list of steps changes, show the new list.

If they want a change, make it and show the step again.

Push nothing until the stops are done.

## 3. Explain it back

After the last step, before any PR, ask them to say in their own words
what was built and why this way. Plain chat, one question.

Then tell them what they got right, what is off, and what they missed.
Two or three sentences, no score. If they missed something they need to
own it, explain that part and ask about it once more.

If they want to skip it, skip it.

## Finish

- Ask if they want a PR. If yes, use `file-pr`. They merge it.
- Put the `Choices:` block from `your-call` in the commit and the PR, and
  be honest about who chose what.
- Leave no decisions file behind.

## How to talk

Follow the "How to say it" rules in `enlighten-me`. Explain it like they
are five. The plain words must be enough alone, so they can skip the code
you show and still follow.

Make each stop easy to answer. Ask stops 1 and 2 with the harness's
question tool, so the thread shows that it is waiting: `AskUserQuestion`
in Claude Code, `request_user_input` in Codex. The user may see only the
question, so put what they need to read where they will see it first.

## Small jobs and leaving

- **A tiny job is one step.** For a one-line fix, say the problem and the
  fix, wait for the OK, build it, show it. No explain-back. Do not
  stretch it.
- **It lasts for the whole task**, also after a long break or a
  summarized chat.
- **"Finish it yourself"** or anything like it ends the stops. Say what is
  left, then do it.
- **Together with "full stop" or "full send":** the stops happen first.
  Any "do not stop" or "do not ask" rule, in that skill or in
  `your-call`, starts only after the last stop. Then that skill replaces
  "Finish" above: it does the proof, the review, and the PR without
  asking, and `full-send` also merges.
