---
tags: [skill-creator]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

We're building a running tracker for Android in Jetpack Compose (minSdk 26, targetSdk 36). It needs location to record runs, and we'd also like to send notifications with a weekly summary. Can you design the first-launch experience and the permission flow, and write the Compose code for it? Put the code in OnboardingFlow.kt and a short design note in DESIGN.md.
