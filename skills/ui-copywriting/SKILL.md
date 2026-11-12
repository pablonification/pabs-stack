---
name: ui-copywriting
description: Write or review the words on an app's screen, in English and Indonesian. Use when adding or changing UI text such as a button, title, error, empty state, toast, dialog, notification, or onboarding line.
---

# UI Copywriting

The reader is in the middle of doing something. They glance, they do not
read. Write the shortest true thing that tells them what happened or what
to do.

Copy that is correct can still be wrong: too long, or sounding like an AI
or a brochure wrote it. Both make the app feel fake, and tired people stop
reading.

This skill is for words inside a product. It is not for landing pages,
docs, or commit messages.

## The project's rules win

Before you write, look for the project's own voice guide, glossary, string
catalog, and copy lint. Follow them over this skill. Write every name the
way the product writes it ("Edunex", not "EduNex").

## Steps

1. **Name the job.** What happened, or what to do. One idea per string.
2. **Ask if it needs words at all.** A bar, a dot, an icon, a number, or a
   real example often says it faster. See "Show, don't tell".
3. **Write each language as a native speaker would.** Never translate one
   from the other. Read [english.md](english.md) and
   [indonesian.md](indonesian.md) for the language you are writing.
4. **Cut** until every word left carries a fact, a condition, or the
   action.
5. **Check it.** The budget, the punctuation, and the tells below. Run
   `scripts/copy-lint <string files>` from this skill's directory. Then
   look at the string on the real screen, at the narrowest width, in every
   language the app ships.

Done when the lint has no errors and each warning is fixed or checked,
nothing is clipped or wraps badly on screen, and each string still says
every number, date, and condition it said before.

## Length budget

| Element | Budget | English | Indonesian |
|---|---|---|---|
| Button | 1–3 words: a verb and its object | Delete 3 files | Hapus 3 berkas |
| Title | under 6 words, no full stop | Needs your attention | Perlu perhatianmu |
| Row meta line | facts joined by ` · `, no full stop | Due Fri 23:59 · not submitted | Tenggat Jum 23:59 · belum dikumpulkan |
| Hint | one line, about 10 words | Grouped when many arrive at once | Digabung jika banyak sekaligus |
| Placeholder | fits the field at its narrowest | Search courses | Cari mata kuliah |
| Error | what went wrong, then the one fix | Your session ended. Sign in again, then retry. | Sesimu berakhir. Masuk lagi, lalu coba lagi. |
| Toast | what happened, then Undo if it can be undone | Moved to Done | Dipindah ke Selesai |
| Empty state | what shows here, and when | Your courses show here once the term starts. | Mata kuliahmu muncul di sini setelah semester dimulai. |
| Confirm | the question names the action, the body names what is lost, the buttons are verbs | Disconnect all phones? | Putuskan semua HP? |
| Notification | title says what and for which thing, body gives the one detail | Due in 3 hours · {course} | Tenggat 3 jam lagi · {course} |

A sentence past 20 words gets split or cut. When one language runs longer,
fit the longer one. Indonesian usually does.

## Show, don't tell

Reading a screen should never feel like reading a page.

- **One fact, one place.** Each fact shows once per screen, where the
  person acts on it.
- **The picture carries the state.** A meter, dot, or countdown says it.
  The words keep only the key number or one word ("1 left", "sisa 1×").
- **The why is one tap away.** Advice and how-it-works go behind an info
  button or tooltip. The action and its deadline stay on screen.
- **No sentences in a list or on a card.** A sentence that stays is the
  answer, not a description of what is below it.
- **Teach a new idea by showing it once**, with the real thing and a word
  for each state. Then get out of the way.

Count it: the words on the screen before and after
(`document.querySelector("main").innerText.trim().split(/\s+/).length` on
the web). One real home screen went from 332 words to 160 and lost no
fact.

## Punctuation

- End a sentence with a full stop. A button, title, label, or fragment
  gets none: a dot there makes people expect more text after it.
- No semicolons. Two short sentences, or a comma and a joining word (*so,
  but, since* / *jadi, tapi, karena*).
- A colon only for a label, a time, or a list ("Advisor: {name}"). Never to
  set up a point ("Good news: …", "Perlu diingat: …"). Colons everywhere
  read as machine-written.
- No em dash. Hyphens and en dashes only. A range is an en dash with no
  spaces (15:00–23:59). An empty value is `-`.
- ` · ` joins the facts of one meta line. Never the clauses of a sentence.
- Sentence case. No exclamation marks. No emoji unless the product
  already speaks in them.

## AI tells, and what to write instead

| Tell | Instead |
|---|---|
| Explaining how the app works out a fact | The fact and the action. The how goes behind an info button, or nowhere. |
| The hint restating the title, the tooltip restating the label | A hint that adds the one thing the title can't say, or no hint |
| Setups: "Here's what…", "It's important to note", "Perlu diingat" | Start with the fact |
| "Not X, but Y" for rhythm | Say Y. Keep the contrast only when the person would otherwise guess X. |
| Three items for rhythm | The items that are true. One or two is fine. |
| Filler: seamlessly, easily, simply, smart, powerful, *dengan mudah* | Delete it |
| Stacked hedges: "might possibly", "mungkin saja bisa" | One hedge, only where the fact is uncertain |
| "We", "please", "oops", "kami", "mohon", "ups" | The app's name, or the verb alone |
| "successfully", "berhasil" on every toast | The past tense already says it: "Saved", "Tersimpan" |
| "Are you sure you want to…?" | The action as the question: "Delete 3 files?" |
| A greeting or pep talk: "Welcome back!", "You're all set!" | What is on this screen, or nothing |
| System words: snapshot, payload, sync job, data source | The word the person already uses for the thing |

## Facts stay exact

- Never shorten a fact into something false. Keep every count, date,
  condition, and uncertainty ("may not exist", never "does not exist").
- Never state what the app cannot know. "Your count went up after this
  class" is a guess if the app only saw the number change.
- Say it as the thing to do when there is one, and frame it honestly:
  "2 absences left", not three lines of what can't be reached.
- One percent at a time, with its label.
- Keys, `{placeholders}`, and plural forms stay as they are.

## Before and after

BAD

> ❌ Oops! Something went wrong while saving your changes. Please try again later.

GOOD

> ✅ Couldn't save. Check your connection, then try again.

BAD

> ❌ Lebih dari 100 MB: Edunex tidak menerima berkas sebesar ini

GOOD

> ✅ Edunex tidak menerima berkas lebih dari 100 MB

BAD

> ❌ Just this once; it usually takes under a minute.

GOOD

> ✅ Just this once, usually under a minute.

BAD

> ❌ Three lines under two buttons explaining when to use each one.

GOOD

> ✅ The deadline on the button itself: "Catat di Edunex · sebelum 09:30". The rule sits in its tooltip.

More pairs per language are in [english.md](english.md) and
[indonesian.md](indonesian.md).

## Make it stay fixed

A rule people keep breaking becomes a lint rule in the project: em dashes,
semicolons in the string catalog, the banned words. `scripts/copy-lint`
is a starting point to copy from. When you change a string, search the
tests for its old text and update what asserts on it.
