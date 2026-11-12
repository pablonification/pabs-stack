---
name: review-loop
description: Use when the user says "review loop".
---

# review-loop

This is a workflow for making your code changes more correct before (or
sometimes after) filing a pull request. tl;dr - a fresh Claude Fable 5.2
reviews your code in a loop until you both agree.

Make the most minimal possible changes to appease the reviewer. Be careful
of scope creep and don't be scared to push back.

## The reviewer

- **Model:** Claude Fable 5.2 on high effort.
- **Fallback:** Claude Opus 5.5 on high effort. Use it only when Fable has
  hit its usage limit. Nothing else is a reason to switch.
- **Accounts:** if this machine has more than one Claude account, spread the
  rounds over all of them. See "Start the reviewer".
- **Fresh every round.** A new reviewer each time, with no history, so it
  reads the code and not your reasoning.

The user can name another model, effort, or account. Their words win.

## Budget

- Default: 3 rounds total. Round 1 is full. Later rounds check only
  changed code and open findings.
- Extend to 5 only for security, permissions, auth, data loss, or
  state/concurrency, while a blocker or should stays open with evidence. Or when
  the user asks.
- Stop early if a round returns only nits. Declined nits and comment,
  doc, or format-only fixes need no new round.
- One reviewer per round. The reviewer must not start subagents or reviewers.
- Keep a ledger: id, severity, outcome, and per round the model and account
  that reviewed, with usage if returned. Never guess it.

## 1. Scope

Run `git status --short`. Do not stash, discard, or include unrelated
changes. Limit review to the change paths if they separate cleanly.
Otherwise stop and ask.

Find the base after `git fetch origin`:

- PR: `gh pr view <n> --json baseRefName,headRefOid`. Check out the branch
  only if clean. Confirm `HEAD` is the PR head, or ahead only by this
  change. Base: `git merge-base HEAD origin/<baseRefName>`.
- Local: `git merge-base HEAD origin/<default-branch>`. No remote: a base
  the user names, or `HEAD` for uncommitted changes only.

The change is base to working tree in those paths, with untracked files.
Use one diff command all rounds. State intent and out-of-scope in 1-2
sentences. Run covering checks. Do not send code this change breaks. Note
missing or pre-failing checks in the brief.

## 2. Start the reviewer

### In T3 Code

Call `orchestrator_capabilities` once. Each Claude account is its own
provider there (`driverKind: "claudeAgent"`), with its own
`providerInstanceId` and display name. List the ones that can run a child
task and offer Fable 5.2. Do not hardcode a model ID: pick the one labeled
Claude Fable 5.2 from that list.

Put the accounts in a fixed order, with your own account last. It is
already paying for this thread. Round 1 goes to the first account, round 2
to the next, and so on, wrapping around. With one account, every round runs
there.

Use `delegate_task` every round:

```
role: "review", mode: "async"
target: { providerInstanceId: <this round's account>,
          model: <Fable 5.2 id>, options: { effort: "high" } }
```

Save `taskId`. New `clientRequestId` per round. `childThreadId` is storage,
not the next target. Do not use `t3_thread_send`, `create_threads`, or
`t3_thread_launch` for review.

### When Fable hits its limit

A child that fails because the account's Fable usage limit is used up has
not reviewed anything. It is not approval, and the round does not count.

1. Send the same round to the next account, still on Fable 5.2. The
   limited account rests for the remainder of this loop.
2. When every account has hit the Fable limit, run the round on Claude
   Opus 5.5 with `effort: "high"`. Take turns over the accounts the same
   way.
3. When Opus is limited everywhere too, stop and report the blocker with
   the ledger. Do not use a smaller model or another provider.

Any other failure is not a limit: a timeout, a crash, no reply, a brief
rate limit, an overloaded server. Cancel, verify the stop, and restart the
round on the same model with the ledger.

### Outside T3 Code

- Claude Code: start a fresh subagent with the `Agent` tool, `model:
  "fable"`, `effort: "high"`. Never a fork: a fork keeps your context and
  your model. On a Fable limit error, use `model: "opus"` with the same
  effort. There is one account here, so nothing to spread.
- Any other harness: use a native subagent only if it is set up to run
  Fable 5.2 or Opus 5.5. If no route runs either, report the blocker. Do
  not substitute a model.

### While it runs

Do not edit scoped files while review runs. Wait for the notice. Do not
poll or start a second reviewer. Timeout, error, or no reply is not
approval. A reply with no VERDICT line is not a review.

Round 1 brief (the reviewer gets no history):

```
Review only. Do not edit, commit, push, comment on PRs, or start subagents.
Repo: <abs path> Base: <sha> Intent: <intent> Out of scope: <scope> Checks: <results>
See: git diff <base> [-- <paths>]; git status --short (read untracked).
Read surrounding code. Find bugs, broken callers, mismatch with intent.
Skip style unless it hides a bug. Hold to the smallest change. Flag code,
tests, or guards the intent does not need. Other paths, rare cases, small
perf, extra compat: nits.
blocker = intended case wrong. should = real bug callers will hit, in intent. nit = rest.
Reply:
VERDICT: APPROVE or CHANGES
R1 [blocker|should|nit] <file>:<line> <claim>. Fix: <suggestion> (stable ids)
```

## 3. Answer findings

Check each finding and severity yourself. Another path, rare case, or
small cost is a nit, whatever label it came with.

- Agree: smallest fix. Prefer delete or narrow over new lock, cache,
  helper, or option. Fix the case that happened. Add one focused test
  that fails without the fix, if intent needs it.
- Disagree: say why, with evidence (file:line, test, output).
- Out of scope or nit: decline in one line. List as follow-up.

Update the ledger. Re-run checks and `git diff --shortstat <base>`. If
review grew the diff, cut first. Do not agree just to end the loop.

## 4. Next round

Start one only if budget remains and a blocker or should is open, behavior code
changed, or approval does not cover the current behavior diff. Start a fresh
reviewer on the next account. Send the round 1 brief, the ledger (`fixed:` /
`disagree:` / `declined:` + evidence), the same base diff, and the change since
last round. Tell the reviewer: open ids and changed code only. Mark each old
id `resolved` or `still open: <reason>`.

## 5. Stop and ship

Agreed: APPROVE on the current behavior diff, no blocker or should open,
no concern of your own. Stuck: an item stays disputed after two replies,
or budget ends. Show both sides in 2-3 lines each. The user decides.
Budget end is not approval.

Do not push during the loop. Push after agreement only if the user asked
to push, ship, or update the PR. If you push to a PR, add above the model
blurb:

`Reviewed with review-loop: <N> rounds with <model> on high effort. Verdict: approved`.

Name the model that really reviewed. If the fallback ran, say which rounds:
`rounds 1-2 with Claude Fable 5.2, round 3 with Claude Opus 5.5`. Leave out
`on high effort` if you could not verify it.

Report: rounds, the model and account per round, what the review changed,
diff size before/after, fixed and declined findings with reasons, usage if
exposed (else say not), pushed or not.
