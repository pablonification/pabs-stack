# Mobile design review checklist

Use this to audit an existing screen, flow, screenshot or PR — or to check your own work before calling it done. It pulls the highest-impact checks from the other reference files; each line points to where the detail lives. Not every section applies to every screen: skip what's irrelevant, and spend your attention on the job the screen exists for.

Severity guide: **Blocker** = stops a task, loses data, or excludes people (screen-reader, low-vision, motor). **Major** = clear usability or platform-convention problem most people will hit. **Minor** = friction or inconsistency. **Polish** = visual refinement. Report in the format in SKILL.md §8, most important first.

## 1. Purpose & hierarchy
- [ ] The screen's one job is obvious within a few seconds; the primary action is the visually strongest element. *(visual-design §3)*
- [ ] Only one (at most two) prominent buttons; secondary actions look secondary. *(ios §5, android §8)*
- [ ] Most important info and the primary action sit in the first screenful; secondary detail uses progressive disclosure ≤ 2 levels. *(ux-patterns §4)*
- [ ] Information sits where the decision happens (price/rating near title, quantity next to Add to cart, total in the button). *(visual-design §3)*

## 2. Navigation & structure
- [ ] Top-level sections use a visible, labeled tab bar / navigation bar (3–5), not a hidden hamburger. Rail on ≥ 600dp Android. *(ux-patterns §3, android §2, ios §4)*
- [ ] Tabs are destinations, never actions; tab bar stays visible on pushed screens (iOS). *(ios §4)*
- [ ] Back works the platform way: iOS chevron + edge swipe intact; Android system Back / predictive back handled with `BackHandler`, not `onBackPressed`. Back returns to the exact previous state (scroll, filters). *(ios §4, android §10, ux-patterns §3)*
- [ ] Modals are for short focused tasks, have an obvious exit, never stack, and confirm before discarding typed input. *(ios §4, ux-patterns §11)*
- [ ] Screen titles are short and describe the screen (not the app name). *(ios §4)*
- [ ] Layout adapts by window size class / breakpoint, not device type; no portrait lock without need. *(ios §3, android §1)*

## 3. Layout & visual craft
- [ ] Every gap comes from one spacing scale; groups are tighter inside than between. *(visual-design §2)*
- [ ] One left edge / alignment grid; icons optically aligned. *(visual-design §2)*
- [ ] Safe areas and system insets respected; no content under the status bar, Dynamic Island, home indicator, or Android gesture bar; no hard-coded bar heights. *(ios §3, android §9)*
- [ ] Platform type styles used; ≤ 4 sizes and 2–3 weights on screen; one font family; no thin weights. *(visual-design §4)*
- [ ] One accent color with a consistent meaning; colors come from semantic tokens / color roles, not raw hex in components. *(visual-design §5, android §5, ios §7)*
- [ ] One icon set and style; icons over photos have a backing/scrim. *(visual-design §7)*
- [ ] Shadows/borders/dividers subtle and consistent; nested corners concentric. *(visual-design §6)*
- [ ] iOS 26+: no custom backgrounds on bars, no glass on content (rows/cards), no glass on glass, only the primary action tinted. *(ios §2)*
- [ ] Realistic content tested: long names, missing images, big numbers, other languages. *(visual-design §8)*

## 4. Accessibility
- [ ] Text contrast ≥ 4.5:1 (3:1 only at ≥ 24pt or ≥ 19pt bold); icons, input borders, focus rings, selected states ≥ 3:1 — in light **and** dark, and over images/glass. Run `scripts/contrast.py`. *(accessibility §2)*
- [ ] Nothing relies on color alone (errors, status, selection, charts, links). *(accessibility §2)*
- [ ] Touch targets ≥ 44pt / 48dp (never < 24 without the spacing exception), including close buttons, small links, icon buttons. *(accessibility §4)*
- [ ] Text scales to the largest setting (iOS AX5, Android 200%) with no clipping or overlap; rows grow, layouts stack, only vertical scrolling. Font scaling is not disabled. *(accessibility §3)*
- [ ] Every control has a short accessible name containing its visible text, the right role/trait and state; icon-only buttons labeled; decoration hidden; headings marked; related row content grouped. *(accessibility §6–10)*
- [ ] Screen-reader order matches visual order; modals trap focus and return it on close; status messages and errors are announced. *(accessibility §6)*
- [ ] Every gesture, drag or shake has a single-tap alternative; actions fire on lift. *(accessibility §4–5)*
- [ ] Reduce Motion / Remove animations honored; nothing flashes > 3×/s; auto-advancing content can be paused. *(accessibility §5)*
- [ ] Sticky bars, FABs, mini-players and the keyboard never fully cover the focused field. *(accessibility §12)*

## 5. Forms, sign-in, input
- [ ] Visible label above every field; placeholder isn't the label and still passes contrast if it carries info. *(ux-patterns §5)*
- [ ] Single column; only needed fields; optional/required both marked; sensitive fields explain why. *(ux-patterns §5)*
- [ ] Correct keyboard types and autofill/content-type tags; no re-entering data already given. *(ux-patterns §5, accessibility §11)*
- [ ] Validation after leaving a field; errors inline, in text + icon, saying how to fix; never in a toast. *(ux-patterns §5, §11)*
- [ ] Submit after the last field (or sticky bottom), enabled — tapping shows what's missing; disabled briefly after tap to stop double submits. *(ux-patterns §5)*
- [ ] Passwords: show toggle, paste and password managers allowed, no confirm-password field, no composition rules; one-time codes autofill and paste. Passkeys / Sign in with Apple / Google where possible. *(ux-patterns §6, accessibility §11)*

## 6. States & feedback
- [ ] Visible feedback within 0.1 s of every tap (pressed state). *(ux-patterns §9)*
- [ ] Loading matches duration: nothing < 1 s, skeleton for full-screen loads, spinner 2–10 s, progress + Cancel > 10 s. *(ux-patterns §9)*
- [ ] Empty states: first-use, no-results and failed-to-load are distinct; each explains why and offers an action; "No items" never flashes during loading. *(ux-patterns §11)*
- [ ] Offline: says what still works, queues actions, shows "last updated"; doesn't grey out the whole UI. *(ux-patterns §10)*
- [ ] Routine destructive actions offer undo; only irreversible ones confirm, naming what will happen. *(ux-patterns §11)*
- [ ] Success feedback is quiet and non-blocking for routine actions. *(ux-patterns §11)*

## 7. Onboarding, permissions, notifications
- [ ] No login wall or swipe-through tutorial at launch unless essential; guest/try-first path is prominent; contextual tips instead of tours. *(ux-patterns §7)*
- [ ] Permissions requested in context with a specific reason; app stays useful after denial and points to Settings only when the feature is retried. Pre-prompt screens follow each platform's rules. *(ux-patterns §8, ios §14)*
- [ ] Notification permission asked after value is shown; in-app per-type notification settings exist. *(ux-patterns §13)*

## 8. Platform fit (cross-platform apps)
- [ ] Navigation chrome, Back, system controls, dialogs, share/more icons and button casing follow each platform. *(cross-platform §1)*
- [ ] Shared tokens (color, spacing, type hierarchy) are consistent across both. *(cross-platform §1)*

## 9. Ethics
- [ ] "No" as easy as "Yes"; cancel as easy as sign-up; no pre-selected paid add-ons or data sharing; no confirmshaming, fake countdowns, fake progress, disguised ads or permission prompts. *(ux-patterns §16, §19)*

## 10. Tools to run when you can
- `python3 scripts/contrast.py --pairs FG:BG …` for every text/icon/border color pair.
- iOS: Accessibility Inspector audit; `XCUIApplication().performAccessibilityAudit()` in UI tests; VoiceOver on a real device; Xcode Previews at AX5 and dark mode.
- Android: Accessibility Scanner; Compose `enableAccessibilityChecks()`; TalkBack; font scale 200%; resizable emulator / foldable.
- Flutter: `meetsGuideline(androidTapTargetGuideline | iOSTapTargetGuideline | labeledTapTargetGuideline | textContrastGuideline)`.
- Automated checks miss reading order, label quality and gesture alternatives — always do a manual pass too.
