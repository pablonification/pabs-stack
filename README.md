# pabs-stack

The agent skills I use every day. This is a fork of Theo's
[tstack](https://github.com/t3dotgg/tstack), changed to fit how I work. The
skills work in Claude Code and Codex. Some use
[T3 Code](https://github.com/pingdotgg/t3code) features when they are
available and fall back to native tools when they are not.

## Skills

**Ship a change**

| Skill | Say | What it does |
|---|---|---|
| `full-send` | "full send" | Takes a change to a merged PR with nobody watching: proves it, reviews it, files it, babysits it, merges it. |
| `full-stop` | "full stop" | Same as `full-send`, but stops when the PR is ready for you to merge. |
| `review-loop` | "review loop" | A fresh Claude Fable 5.2 reviews a change in a loop until both agents agree. |
| `file-pr` | "file a PR" | Files a short PR that leads with the problem, not an inventory of changes. |
| `takeover` | "take over" | Finishes someone else's PR, branch, or agent thread, and keeps their credit. |
| `babysit-pr` | "babysit" | Watches a PR through CI and review bots, and fixes the real findings. Works with no bots too. |
| `modernize` | "modernize" | Rebases an old PR and decides if it should still exist. |
| `leaving-pr-comments` | (automatic) | Formats comments that an agent posts on your behalf. |

**Run for hours**

| Skill | Say | What it does |
|---|---|---|
| `hill-climb` | `/hill-climb` | Writes the goal and the prompt for a long run nobody watches, with targets the run can score by itself. |

**Own what was built**

| Skill | Say | What it does |
|---|---|---|
| `your-call` | (automatic) | Before building, stops for the choices that are hard to undo and lets you pick. Writes the why into the commit and the PR. |
| `with-me` | "with me" | Builds slowly, with you in the loop on purpose: you pick the approach, OK each small step, and explain it back at the end. |
| `enlighten-me` | "enlighten me" | Explains what was done and why, in words anyone can follow, then asks you two questions to check it landed. |
| `own-this` | "own this" | Builds a hands-on HTML course of an app that is already built: short lessons in very simple words, with guesses, quizzes, your own notes, and an optional chat. No code to write. |

**Design**

| Skill | Say | What it does |
|---|---|---|
| `eliminate-slop-ui` | "eliminate slop" | Removes the AI-made look from a UI and rebuilds it around the person using it. |
| `ui-copywriting` | (automatic) | Keeps on-screen text short, true, and human, in English and Indonesian. |
| `desktop-app-design` | (automatic) | Rules and tools for desktop apps on macOS, Windows, and Linux. |
| `mobile-app-design` | (automatic) | Rules and tools for mobile apps on iOS and Android. |

Some skills call others. Install the ones they need too:

- `full-send` uses `review-loop`, `file-pr`, and `babysit-pr`.
- `full-stop` uses `full-send`.
- `takeover` uses `modernize`, `file-pr`, `babysit-pr`, and `leaving-pr-comments`.
- `file-pr`, `babysit-pr`, and `modernize` use `leaving-pr-comments`.
- `babysit-pr` uses `review-loop` when the repo has no review bot.
- `eliminate-slop-ui` uses `ui-copywriting`, `desktop-app-design` or
  `mobile-app-design`, and the judges in `hill-climb`.
- `own-this` and `your-call` use the writing rules in `enlighten-me`.
- `own-this` can put the course on the page host
  in `host/`, so it opens on any device. The host is optional. See
  `host/README.md`.
- `with-me` uses `your-call`, `file-pr`, and the writing rules in
  `enlighten-me`.
- `file-pr` and `full-send` use the `Choices:` format in `your-call`.

There is no decisions file. A notes file in the repo goes stale, and
agents then read old choices as if they were still true. The why lives in
the commit and the PR that made the choice.

## What is different from tstack

- `sol-loop` became `review-loop`. The reviewer is Claude Fable 5.2 on high
  effort. Rounds are spread over every Claude account on the machine. If
  Fable hits its usage limit, Claude Opus 5.5 on high effort takes over.
- `council` is gone. It needs models from three providers, and I only have
  a Claude Code subscription lol.
- `babysit-pr` finishes on a repo with no review bot, and on a repo with no
  CI. The first half is Dhruv Arora's fix from
  [tstack#16](https://github.com/t3dotgg/tstack/pull/16).
- `hill-climb`, `your-call`, `with-me`, `enlighten-me`, `own-this`,
  `eliminate-slop-ui`, `ui-copywriting`, `desktop-app-design`, and
  `mobile-app-design` are new here.

## Install

```bash
git clone https://github.com/pablonification/pabs-stack
cd pabs-stack
./install.sh                    # links every skill into ~/.claude/skills
./install.sh ~/.codex/skills    # Codex
./install.sh --all              # every ~/.claude*/skills folder that exists, and Codex
```

The script makes links, so `git pull` updates every skill. It leaves a
skill that is already installed alone, unless you pass `--force`. Then it
moves the old one to `.trash` first.

To copy instead of link: `cp -R skills/* ~/.claude/skills/`.

## Requirements

- An authenticated [GitHub CLI](https://cli.github.com) (`gh`).
- `python3` for the scripts: `pr-wait`, `copy-lint`, `slop-scan`, and the
  design tools.
- `review-loop` needs a way to start a fresh Claude Fable 5.2 or Opus 5.5
  subagent. T3 Code does this with `delegate_task`, on any of your Claude
  accounts. Claude Code does it with its own subagents, on one account.

## Make them yours

These are starting points. Edit them. Put personal settings, like which
accounts review or which apps you compare against, in your `CLAUDE.md` or
`AGENTS.md`, so you can update the skills without losing them.

## License

[MIT](LICENSE)
