---
name: your-call
description: Stop and let the user choose before a hard-to-undo decision gets built. Use before starting any change that has to pick where data lives, the shape of the data, a new library or outside service, how parts of the app talk to each other, or how the app looks or behaves for the person using it.
---

# Your Call

The user wants to own their software. An agent that picks every approach
alone leaves them with an app they cannot explain. So the big choices are
theirs. You bring the options. They make the call.

The small choices stay yours. If you stopped for all of them, the user
would become the bottleneck and stop reading your questions.

## Sort the choices first

Before you write code, list the choices this task forces. Put each one in
a pile.

**Hard to undo.** Changing it later means moving data, rewriting several
files, or breaking something people already rely on:

- Where data lives: a file, a database, the browser, a server.
- The shape of the data: tables, fields, file formats, anything saved or
  sent over the network.
- A new library, framework, or outside service.
- How the parts talk to each other: a new API, a background job, a new
  boundary between parts.
- Sign-in, permissions, money, private data.
- What the person using the app sees or does, when the user did not spell
  it out.

**Easy to undo.** Everything else: names, file layout, which helper to
call, how a loop is written.

The test: if the user dislikes this next month, is the fix one small edit?
Then it is easy to undo.

These are not choices. Do not ask about them:

- The user already decided it, in this thread or in a project file.
- The codebase already has a way of doing it. Follow that way.
- Only one option is sensible. Never invent a second option to have
  something to ask.

## Stop for the hard pile

Ask before you build. At most three choices per task. If there are more,
ask the three that are hardest to undo, and take the rest yourself.

Use the harness's question tool, so the thread shows that it is waiting:
`AskUserQuestion` in Claude Code, `request_user_input` in Codex. One
question per choice, all in one go.

For each choice:

- **Ask about the effect, not the tool.** "Where should your notes be
  saved?", not "SQLite or Postgres?".
- **Two or three real options.** For each: what it means for the app, and
  what it costs.
- **Your pick first**, marked as your pick, with the reason in one line.
- **Explain it like they are five.** Follow the "How to say it" rules in
  `enlighten-me`. They must be able to choose without asking what an
  option means.

BAD

> ❌ Should I use SQLite or Postgres for persistence?

GOOD

> ✅ **Where should your notes be saved?**
>
> 1. **In one file on this computer (my pick).** No setup, and this app has one user. Cost: two computers cannot share the notes.
> 2. **In a database server.** That is a separate program that stores data, which the app talks to over the network. Cost: you have to run it and back it up. Gain: sync between computers becomes easy later.

Then build what they chose. If they picked against you, do it their way
and do not argue. Speak up only if their option cannot work: say why in
one sentence and ask again.

One round of questions per task. Stop a second time only if a new
hard-to-undo choice shows up that you could not see at the start.

## When the user wants to go slow

If they asked to build it "with me", follow the `with-me` skill. It asks
about more choices, and shows your pick only after theirs.

## When nobody is watching

This does not apply when `with-me` does.

Under "full send", "full stop", a hill-climb run, or any request not to
ask: do not stop. For each hard choice, take the option that is easiest to
undo, and record it as yours.

## Write the why down

Do not keep a decisions file in the repo. A notes file goes stale, and
later agents read old choices as if they were still true.

The why goes with the change that made it. When you commit, add a
`Choices:` block to the commit message. When a PR is filed, put the same
block in the description.

```
Choices:
- Notes are saved in one file on this computer, not in a database server.
  No setup for one user. Cost: no sync between computers.
  (chosen by the user)
- Added the zod library to check saved notes when they load.
  Cost: one more dependency to keep updated.
  (chosen by the agent, not reviewed)
```

Each entry says what was picked, over what, why, what it costs, and who
chose. Be honest about who chose. Hard-to-undo choices only. Leave the
easy pile out, unless one of them would surprise the user.

## Say it at the end

Your final message ends with the choices, one line each, in two groups:

- **You chose:** what they picked.
- **I chose for you:** each hard choice you took alone, and what it would
  take to change it.

Keep it short. If they want the full story, they will say "enlighten me".
