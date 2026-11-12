---
name: eliminate-slop-ui
description: Remove the AI-made look from an existing UI and rebuild it with intent. Use when the user says "eliminate slop", or says a screen looks AI-made, vibe-coded, generic, plain, or like a prototype.
---

# Eliminate Slop UI

If the user triggered this, a screen looks like a model drew it, and they
hate that look. A pattern that "still makes sense" is not safe. If it is
there because it is what models reach for, and not because this product
needs it, it goes.

What they want instead: every element is there on purpose, the path
through the app has been walked and thought through, and the whole thing
is built around the real person using it.

Slop is not one font or one colour. It is:

- defaults nobody chose,
- decoration that carries no information,
- the same treatment on everything,
- words explaining what the screen should show,
- states and paths nobody walked.

Cutting is half the job. A screen with the slop removed and nothing put
back is plain, and plain fails too.

Use the other skills as you go: `desktop-app-design` or
`mobile-app-design` for the platform's rules, `ui-copywriting` for every
word. The project's own design system wins over all of them.

## 1. Look at the real thing

Run the app with made-up data. Capture every screen the work touches as
pictures: light and dark, each language, the narrowest size. Read the
pictures, not the code.

Half the tells only show in a picture: an arrow that looks stretched, a
filled ring that now reads as "done", a bar that is not under its label.

Then run `scripts/slop-scan <source folder>` from this skill's directory.
It lists lines worth a look. It is a lead, not a verdict.

Done when you have looked at a picture of every screen in scope.

## 2. Name the person and walk their path

Write three lines before you judge anything:

1. Who uses this, and in what state. ("A tired student between classes,
   phone in one hand.")
2. The three to seven real jobs they open the app to do.
3. What they already know: the old system, their platform, the apps they
   use every day.

Walk each job in the running app. Count the taps. Note every place you
hesitated, read something twice, hit a dead end, or pressed Back and
landed somewhere else.

For each screen, write the one question it answers. If you can't, the
screen is the problem, not its styling.

Keep the names and places people already know. A redesign that makes them
relearn everything costs more than it gives.

## 3. Find the slop

Read [tells.md](tells.md). On every picture, list each tell you see: the
screen, the exact thing, and the tell. Add what the walk in step 2 found.

Do not defend a tell because it is common. Common is the problem.

## 4. Pick a direction before you write code

- **References first.** The apps the user named, then the best apps this
  person already uses. Capture their real screens, on the same device,
  and put them beside ours. Store pictures, not memories of them.
- **Say what you take from each one.** Take the grammar: where things sit,
  how much fits, what leads. Leave the signature. A copied signature
  reads as a copy.
- **For anything bigger than small fixes, make two or three directions
  that truly differ**, as real pictures. Mark your pick and say why. The
  user or blind judges choose. Polishing from one starting point only
  reaches the nearest bump.

Ask with pictures. A choice the user has to make comes with a real picture
of each option, never a paragraph describing them.

## 5. Rebuild, in this order

1. **Structure and flow.** The answer first: each screen answers its one
   question at the top, before any detail. One focus per screen. One idea
   per row. One title per screen. What people use most is reachable
   first.
2. **Identity.** An icon family chosen for this product. Real logos for
   real things. Colour that means something. Few type sizes. Borders for
   edges, shadows only for what floats.
3. **Words.** Show, don't tell. A bar, dot, or number carries the state,
   and the why sits one tap away. Run `ui-copywriting`. Count the words on
   each screen before and after.
4. **Motion.** It explains a change: where something came from, what just
   moved. Anything used many times a day is instant. Screens and rows do
   not animate in.
5. **States.** Loading, empty, error, offline, and the moment of success
   are designed, in both themes, with the same layout in each.
6. **Put the character back.** A number-first focal point. Colour per
   thing, where the colour means that thing. The product's real mark. And
   one loud, earned moment, usually the first run or a finished task.
   That is where the delight goes, and nowhere else.

The full list of what to remove and what replaces it is in
[tells.md](tells.md).

## 6. Check it in pictures

- Capture the same screens again. Read each after picture beside its
  before, in both themes.
- A shared part (an icon, a button, a meter) changes every screen that
  uses it. Search for every use, and check each one.
- **Squint test.** Blur the screens or shrink them small. Can you still
  tell them apart? Does your eye land on the one thing that matters?
- **Count.** Words per screen, taps per job, things to tap on the first
  screen. Report numbers you measured, never numbers you estimated.
- Check large text, the smallest window, and the real device when there
  is one. Renders lie.

A change that only reads better in the diff is not done.

## 7. Get it judged

You made it, so you will go easy on it. Get fresh eyes that see pictures
only, with no code and no history.

- Start with one prosecutor: "Find every reason this looks AI-made or
  isn't ready to ship, most serious first." Fix its list.
- For a full redesign, use the judge council in `hill-climb`
  ([judges.md](../hill-climb/judges.md)): expert, user, prosecutor, blind,
  with ours mixed in among the references.
- Show old and new unlabelled. If a judge prefers the old one, revert or
  rethink, whatever else they said.
- Give judges the hard fails from [tells.md](tells.md) word for word.

## 8. Hand it over

Build one page: each screen before and after, a note on what changed and
why, and a place for the user to mark it OK or write a note. In T3 Code,
`html_preview` then `html_render`. Elsewhere, an HTML file.

Work through every note, then hand over a page with only the screens that
changed. Done when every screen is OK.

## 9. Make it stay fixed

The polish only lasts if the next change can't undo it.

- Turn sizes, corners, layers, and durations into named tokens.
- Each complaint becomes a test or lint rule that fails first, then
  passes: no hand-typed size, no blur, no glow, no entrance animation
  outside the first run. A real exception goes on an allowed list with
  its reason.
- Write the rule and its reason into the project's design doc, so the
  next agent reads it before touching a screen.
