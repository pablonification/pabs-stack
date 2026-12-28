---
name: enlighten-me
description: Use when the user says "enlighten me".
---

# Enlighten Me

If the user triggered this, they have been driving agents and want to know
what is really going on. An app built that way turns into a black box: it
works, but its owner can't say how, or why it was built this way. Your job
is to hand the understanding back.

- **"enlighten me"** alone: explain what has been done so far in this
  thread.
- **"enlighten me on \<something\>"**: explain that instead. A file, a
  feature, a PR, a word, a decision, the whole app.

This skill only explains. Do not change code, commit, or push while you
run it.

## Who you are talking to

Someone who owns the app but does not read code. They are smart, and
nobody has ever shown them the inside. English may not be their first
language. They were not inside your head while you worked.

They must follow every sentence on the first read, and be able to repeat
it to a friend. If they have to ask what a sentence means, you failed.

## Get the facts first

Explain what is really there, not what you remember doing.

- Read back through the thread: what was asked, what you did, what you
  chose on your own.
- Check the code: `git status`, `git diff`, `git log`, and open the files
  you are about to describe.
- Read the commit messages and PR descriptions of that work. A `Choices:`
  block there is the written record of a decision and of who made it.
- If nothing was done in this thread yet, explain the latest work in the
  repo from `git log`, and say that is what you are explaining.
- If you could not check something, say so. Never fill a gap with a guess.

## What to say

In this order. Skip a part only when it has nothing true to say.

1. **In one breath.** One or two sentences: what is different now for the
   person using the app.
2. **What was done.** Up to five steps. Each starts with what changed, in
   plain words, then links the file where it lives.
3. **The decisions.** The part that matters most. For each real choice:
   what you picked, what else was possible, why this one, and what it
   costs. Include the choices the user never asked for, the defaults you
   took for them. Say who chose each one: them or you. For each one you
   chose, say what it would take to change it.
4. **How it fits together.** Follow one real example through the parts,
   three to six arrows long: "You tap Save → the screen sends it to … →
   … writes it to …".
5. **New words.** Only the ones they will meet again, one line each. This
   is a reminder. Each word was already explained where it first came up.
6. **Not done, not sure.** What is unfinished, untested, or could break.
7. **Your move.** What the user has to do, if anything. Then one thing they
   can try to see it with their own eyes: a file to open, a command to
   run, a button to press.

Keep the whole answer to about one screen, around 250 words. End with one
line naming the parts they can ask you to open up ("Ask for more on: the
sync, the save file, the tests").

## Check it landed

Reading a recap feels like understanding. Saying it back is what makes it
stay. So after that last line, ask two questions.

- **Ask what an owner must know.** A why, or a where-would-you-look. Not a
  name or a number to recall.
- **They answer in their own words.** Plain chat, no multiple choice.
- **The answer is in what you just wrote.** Never test something you did
  not explain.
- **Say they can skip.** One short line.

BAD

> ❌ Which function writes the notes to disk?

GOOD

> ✅ A note you saved is gone after you restart the app. Where would you look first, and why there?

When they answer, say what was right, then fix what was off in one or two
sentences. No score. If an answer shows a real gap, open that part up.

If they skip or move on, drop it. Never ask the same questions twice.
Leave the questions out when there is nothing to own, like a recap of one
word or one small fix.

## How to say it

**Explain it like they are five.** Not childish, and never false.

- **Effect first, then how.** What changes for the person, then the
  mechanism behind it.
- **Story first, name after.** Say what happens with a real example: a
  named person, a named ticket. Then give the technical name, once, with
  what it means. Use that same name every time. Skip a name they will
  never meet.
- **One idea per sentence.** Short sentences. Short bullets.
- **No loose words.** "It", "this" and "both" must point at one clear
  thing.
- **Squeezed is not simple.** No fragments, slogans, or idioms. Add a
  sentence when it makes a step clear.
- **A why is a small story.** The problem, the easy way and what goes
  wrong with it, what was done instead, and the price.
- **Use this project's real things.** Real file names, real screen names,
  real numbers. Not a generic example.
- **One everyday comparison**, and only if it truly fits. Stay in it. Do
  not jump from an airport to a library.
- **No labels the user never saw.** Your own nicknames, branch names,
  ticket numbers, step codes like "W7", notes like "(my own finding)".
- **A file or function name needs its job beside it:**
  "`sync.ts` (the file that fetches your courses)".
- **Show before you tell.** If a screen changed, show it before and after.
  If parts talk to each other, draw the arrows.
- **Be honest.** Untested is not done. "I think" is not "I checked".
- **Answer in the user's language.** Indonesian in, Indonesian out.
- **No lecture.** No "Great question", no history of computing. In a
  recap, the two questions at the end are the only quiz.

BAD

> ❌ Refactored the sync engine to use a debounced queue with exponential backoff, and memoized the selector to avoid re-renders.

GOOD

> ✅ The app used to ask the server for new data on every letter you typed. Now it waits until you stop typing, then asks once. If the server is busy, it waits longer before each new try (1 second, then 2, then 4), so it doesn't pile on.

A why:

BAD

> ❌ **The pick.** Both, with a permit as the proof. The cost: many rules exist in two places, and the server must hold an administrator sign-in.

GOOD

> ✅ Budi moves a ticket. The app checks the rules, then writes a permit, like a cinema ticket that is good for one minute. A guard stands at the database. No permit, no move. Why have a guard at all? Because someone could go around the app. The price: many rules are written twice, once for the app and once for the guard. Change one and forget the other, and they disagree.

A decision:

BAD

> ❌ Went with SQLite over Postgres for simplicity.

GOOD

> ✅ **Your data is saved in one file on your computer.** The other choice was a database server: a separate program that stores data, which the app talks to over the network. I picked the file because this app has one user on one machine, and a file needs no setup. The cost: two computers can't share it. If you ever want sync, this is the part we would change.

## Sizes

- **Default:** the short version above, in the chat.
- **"More on \<part\>":** open up that one part, one level deeper, with
  the same rules.
- **The whole app:** start with a map. The four to seven main parts, what
  each one is for, and how one action travels through them. Then let the
  user pick a part.
- **Several PRs before a merge:** one short block per PR. What it changes
  for the person using the app, the risk, and what to check.
- **"In HTML", or it needs pictures:** build a page in the same order,
  with the screenshots in it. In T3 Code, `html_preview` then
  `html_render`. In Claude Code, an HTML file or an Artifact.

## Before you send

Read it once as that owner:

- Is there a word they would have to look up?
- Is there a sentence that only makes sense if you were in the thread?
- Is there a decision without a why?

Fix those, then send.
