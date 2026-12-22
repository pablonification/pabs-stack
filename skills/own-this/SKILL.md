---
name: own-this
description: Build a hands-on HTML course that teaches the user an app that is already built. Use when the user says "own this".
---

# Own This

If the user triggered this, the app works, but they did not write it and
cannot explain it. A summary will not fix that. People keep what they work
out themselves. So you build a course where every page makes them do
something.

- **"own this"** alone: the whole app in this repo.
- **"own this: \<part\>"**: one part, feature, or flow.

This skill only teaches. Do not change the app's code, commit, or push.
The user changes code by hand, in the practice problems.

## What owning it means

After the course, the user can do these without help:

1. Say what the app does and name its main parts.
2. Follow one real action from the tap to the saved data.
3. Say why each big choice was made, and what it costs.
4. Know where to look first when something breaks.
5. Make a small change by hand.

Every page serves one of these. Cut what does not.

## Who you are talking to

The same reader as `enlighten-me`: a smart college student who is still
learning to program. Follow that skill's "How to say it" rules. Say "you".
Answer in the user's language.

## Get the facts first

- Read the code: the README, where the app starts, the main folders,
  where data is saved. Run the app if you can.
- For the why, read `git log` and the merged PR descriptions. Look for
  `Choices:` blocks.
- A why you found written down is a fact. A why you worked out from the
  code is your reading. The course says which one, every time. Never
  dress a guess up as a fact.
- Test every command and every practice problem yourself. Check
  `git status` first, and do not touch a file that has unsaved work in
  it. Make the change, see the result, then put the file back exactly as
  it was.
- If you cannot run the app, because it needs a sign-in or a live
  backend, say so when you hand over. Build the try-it steps from what
  you can test: a search, a test run, a file to read.
- When a doc and the code disagree, the code wins. Say so in the lesson.
  A doc that is out of date makes a good practice problem: the user
  rewrites it to match the code.
- Run each command in the shell the user works in, and name that shell
  once on the first page. Keep a command under 50 letters when you can.

## The format

The course follows how AlgoMonster teaches: short modules, a lesson that
starts from intuition, a try-it-yourself step before the answer, a
step-through of the real thing, then explain-it-back, a quiz, and
practice problems with the solution hidden. Follow the method. Do not
copy its name, logo, colors, or text.

The look lives in the template: a warm page, soft white panels, one
friendly font, big buttons. Do not restyle it.

**Parts have colours.** Give each main part of the app a number, 1 to 6,
and keep it for the whole course. `part-1` is the same part in the same
colour on every page: on the map, on the route, on its code. The user
learns "purple is the note store" once.

**Modules.** Three to five. A first course should take about an hour.

1. **The big picture.** The map: what the app does, and its four to seven
   main parts. Then one real action followed from start to end.
2. **One module per main part** the user is most likely to change or to
   see break. Two or three of them.
3. **Choices and breakage.** The big choices, and where to look when
   something goes wrong.

A big app does not fit in one course. Cover the map and the parts that
matter most. End with the parts left out, so the user can ask for
"own this: \<part\>".

**Each module** has one to three lessons, then one practice problem. The
last lesson of a module ends with a quiz.

### A lesson

About five minutes. These blocks, in this order:

1. **Intuition.** No heading. Open with one question, asked from the
   user's seat: "You tap Save with the wifi off. Is your note lost?" Then
   two to five short sentences. One everyday comparison if it truly fits.
2. **Try it yourself.** Before the answer. The heading is the task. A
   guess they write down, or a small thing to do in the real app, with
   the result hidden until they ask for it.
3. **How it works.** A step-through of three to six steps. Each step
   shows the route with the current stop lit, up to 15 lines of real code
   from the real file, and one or two sentences. Mark the line that
   matters. Comments in the code say why, not what. Put a comment on its
   own line, above the code it is about. A long line wraps on the page.
4. **Why it is built this way.** Work it out from the need in three
   points: the need, the options, the pick and its cost. End with where
   the why comes from: "Written down in ..." or "My reading of the code.
   Nobody wrote this down."
5. **When it breaks.** Two or three sentences: what you would see, and
   where to look first.
6. **Explain it in your own words.** The heading is the prompt, and it
   asks for a why. A good answer stays hidden until they ask for it.
7. **Quick check.** On the last lesson of a module. Two to four
   questions, three answers each, with the reason shown after they pick.

### Pictures

- **A route** for one path through the parts: stops in a line, the
  current one lit. Use the same route in every step of a step-through.
  Five stops at most. One short word on each arrow, and under twelve
  letters in a stop's small line.
- **Part cards** on the map page: one card per part, in its colour.
- **A Mermaid diagram** when parts talk in more than one direction, so a
  route cannot show it. Under ten nodes. Colour each node with its part.
  With more than four nodes, draw it top to bottom (`flowchart TD`). A
  wide diagram shrinks until nobody can read it.
- Never the same picture twice on one page.

### A practice problem

A small real change the user makes by hand, in their own editor. Ten
minutes or less.

1. **Problem.** What to change, what they start with, how they know they
   are done, and the rules. One rule is always: you write it, not an
   agent.
2. **Try it yourself.** Where to start, one hint that stays hidden, and a
   box for their change.
3. **Solution and explanation.** Closed until they open it. The exact
   change you tested, why it works, and the command that puts the file
   back.

### Questions worth asking

Ask what an owner must know: a why, or a where-would-you-look. Never a
name or a number to recall.

BAD

> ❌ What is the name of the function that saves a note?

GOOD

> ✅ A user says their note vanished after closing the app. Which two files would you open first, and why those?

## Build the page

- Copy `course-template.html` from this skill's folder and fill it in.
  Its comments explain every block. Keep its structure and its script.
- Delete the example lessons. The page shows a red warning while one is
  left.
- One file. Two things load from the internet: the font and Mermaid.
  Offline, the page still works with the system font.
- After a change to the course, build and publish again. Publishing the
  same name replaces the page and keeps the answers.
- Fill in the commit and the date at the top. A course is a snapshot.
- **Save it outside the repo**, in `~/courses/<app-name>/index.html`
  unless the user names a place. Inside the repo it would go stale, and
  later agents would read it as the truth.
- Show it. If the page host is set up (`~/.pabs-host/config` exists),
  publish the course with `scripts/pages` from this skill's directory
  (use its absolute path): `scripts/pages publish <app-name> <file>`. It
  prints a private link that works on any device, and answers typed
  there are kept online. Give the user the link and the file path.
- If the host is not set up, give the file path, and tell the user to
  open it in their own browser. A preview pane can block the browser's
  storage. The page then keeps answers through a refresh only, and shows
  a notice that says so.
- A hosted course shows real code. It sits behind the user's sign-in,
  on their own Cloudflare account. Say where it went.
- Look at the built page as pictures before you hand it over: one
  lesson, the map, one practice problem, and a phone width.

Then tell the user where the course is, how many modules it has, and how
long it takes. Tell them "Copy for my agent" in any box brings their
answer back to you to check. End with: "When you finish, say 'test me'."

## Checking an answer

When the user pastes an answer from the course, or asks you to check
one: say what is right, what is off, and what is missing. For a hosted
course you can read their answers yourself: run
`scripts/pages answers <app-name>`. Two or three sentences. Do not hand over the
full answer if they are close. Give the next hint.

## Test me

When the user says "test me":

1. Ask them to explain the app in five sentences, without looking.
2. Ask three questions, one at a time, from goals 2 to 4.
3. After each answer: what was right, what was off, and the fix in two
   sentences. No score. Point back to the lesson for anything shaky.
4. Finish with one small real change that is not in the course. They make
   it. You read their diff and comment. Do not write it for them.

## Before you send

Read the course once as the student:

- Is there a word they would have to look up?
- Did you run every command and every practice problem yourself?
- Does every why say where it comes from: written down, or your reading?
- Does every page make them do something?
- Is any template example text left?
