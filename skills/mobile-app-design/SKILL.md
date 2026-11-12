---
name: mobile-app-design
description: Design, build, or review mobile app UI for iOS and Android so it feels native, looks deliberate, and works for everyone. Use when the work touches a mobile screen, flow, navigation, form, state, or design system, or when the user says a mobile app looks amateur or feels off.
---

# Mobile App Design

Use this whenever you touch a mobile app's UI, even when nobody says
"design": a screen, onboarding, sign-in, a form, navigation, settings, a
list, an empty or error state, dark mode, a permission prompt. It covers
SwiftUI, UIKit, Jetpack Compose, React Native, Expo, and Flutter, and
mockups and specs too.

These are research-backed rules for screens and flows that people find
easy, that look deliberate, and that work for everyone. They come from
Apple, Google, the W3C, Nielsen Norman Group, Baymard, and other usability
research. Current as of **October 2026**: iOS/iPadOS 26–27 (Liquid Glass),
Android 16–17 with Material 3 Expressive, WCAG 2.2.

The core idea:

- **Respect what people already know:** their platform's conventions.
- **Put their task first:** one clear job per screen.
- **Design for real conditions:** big text, dark mode, bad networks, one
  hand, screen readers.

Visual polish comes from consistency (a few sizes, one accent, one spacing
scale) far more than from decoration.

If the app already looks AI-made, start with the `eliminate-slop-ui`
skill and come back here for the platform's rules. Every word on screen
goes through `ui-copywriting`.

## 1. Start here: identify the target

Look at the project before designing anything:

| You see | Platform / stack |
|---|---|
| `*.xcodeproj`, `Package.swift`, `.swift` views | iOS/iPadOS: SwiftUI or UIKit |
| `build.gradle(.kts)` with Compose deps, `@Composable` | Android: Jetpack Compose |
| `package.json` with `react-native` / `expo` | Both, via React Native |
| `pubspec.yaml` | Both, via Flutter |
| Only a description, no code | Ask which platform(s) if it changes the answer; otherwise design for both and note the differences |

Then check the **minimum OS / SDK** (iOS deployment target; Android `minSdk`/`targetSdk`). It decides whether Liquid Glass or M3 Expressive APIs are available, and whether Android edge-to-edge is already enforced.

If the project already has a **theme, tokens or shared components**, read them first and extend them. A second, parallel design system is worse than an imperfect one used consistently.

## 2. Which reference to read

The reference files are detailed (300–450 lines). Each starts with a contents line, so read only the sections you need.

| You're working on | Read |
|---|---|
| Anything on iPhone/iPad | `references/ios.md` |
| Anything on Android | `references/android.md` |
| One codebase for both (React Native, Expo, Flutter, KMP) | `references/cross-platform.md`, plus the relevant parts of both platform files |
| Look and feel: spacing, type, color, depth, components, "make it look better" | `references/visual-design.md` |
| Flows and behavior: navigation structure, forms, sign-in, onboarding, permissions, loading/empty/error, gestures, notifications, search, checkout | `references/ux-patterns.md` |
| Screen readers, contrast, text scaling, motion, compliance (ADA/EAA) | `references/accessibility.md` |
| Reviewing or auditing an existing app, screen, screenshot or PR | `references/review-checklist.md` |

Tool: `scripts/contrast.py` (in this skill's folder; Python 3, no dependencies) checks WCAG contrast for color pairs, handles translucent colors, and suggests the nearest passing color:

```bash
python3 scripts/contrast.py "#8E8E93" "#FFFFFF" --fix        # one pair, suggest a fix
python3 scripts/contrast.py --pairs "#6750A4:#FFFFFF" "#3C3C4399:#F2F2F7"   # many pairs
```

## 3. Workflow for a new screen or flow

1. **Name the job.** Write one sentence: who is here, what they're trying to get done, and the *one* primary action. Everything on the screen either serves that job or steps back. (Apple's "Purpose" principle; one primary action per view.)
2. **Place it in the structure.** Is this a top-level destination (tab), a drill-down (push), or a short focused task (sheet/modal)? Use the navigation table in §4.
3. **Content first, in priority order.** Use real content and realistic data (long names, missing photos, big numbers), never lorem ipsum. Put the most important information and the primary action in the first screenful; push secondary detail behind progressive disclosure (max 2 levels).
4. **Lay it out with tokens.** A 4-based spacing scale (4, 8, 12, 16, 24, 32, 48); tighter spacing *inside* groups than *between* them; platform margins (16 on phones); safe areas and system insets respected; layouts that adapt to window size, not device type.
5. **Style with the platform system.** Platform text styles (iOS Dynamic Type styles, Material type scale), semantic colors / color roles, one accent color with one meaning, one icon set (SF Symbols / Material Symbols), light *and* dark appearance.
6. **Design every state, not just the happy one:** first-use empty, no results, loading, failed to load, offline, partial data, success, disabled, permission denied, very long content, largest text size, landscape / large window.
7. **Build accessibility in as you go:** labels and roles for everything tappable, 44pt/48dp targets, passing contrast, scalable text, Reduce Motion support, a visible alternative for every gesture.
8. **Check before you say "done".** Walk the relevant parts of `references/review-checklist.md`, run `scripts/contrast.py` on your color pairs, and if you can run the app, look at it in dark mode and at the largest text size.

## 4. Choosing navigation and containers

| Situation | iOS | Android |
|---|---|---|
| 3–5 top-level sections | Tab bar: labeled, always visible, never used for actions | Navigation bar (3–5, labeled); navigation rail at ≥ 600dp |
| 2–5 sibling views inside one section | Segmented control | Tabs |
| Many sections, content-heavy | ≤ 5 tabs (search can be a tab); sidebar on iPad | Modal expanded navigation rail (replaces the drawer in M3 Expressive) |
| Drill into a hierarchy | Push; chevron back button + edge swipe | Push; system Back / predictive back |
| Short focused task (compose, edit, pick) | Sheet: Cancel leading, Done trailing; confirm before discarding typed input | Modal bottom sheet (≤ 50% height initially); full-screen dialog on compact |
| Critical decision | Alert (≤ 3 buttons) or confirmation dialog anchored to its button | Dialog with a clear statement; confirm on the trailing edge |
| Brief status, undo | Inline status near the change | Snackbar above the nav bar and FAB |
| The main "create" action | Toolbar button (never a "+" tab) | One FAB, constructive actions only |

Don't hide primary navigation behind a hamburger menu when it fits in a tab bar: in NN/g's study, hidden navigation on phones was used 57% of the time versus 86% for visible navigation, and tasks took longer.

## 5. The rules that matter most

These are the mistakes that most often separate a good app from a bad one. Numbers are what the sources require; reasons are why people care.

1. **Touch targets: 44×44pt on iOS, 48×48dp on Android**, never below 24×24 (WCAG 2.5.8). Grow the tap area, not the icon. Keep destructive actions away from frequent ones: nobody hits the exact center of a target.
2. **Contrast: 4.5:1 for text, 3:1 for icons, input borders and focus rings.** The 3:1 text exception only applies at ≥ 24pt regular or ≥ 19pt bold. Usual failures: light-gray secondary or placeholder text, classic iOS blue `#007AFF` on white (4.02:1), white text on mid-tone brand colors. Fix the color; text shadows don't count.
3. **Text must scale.** Use the platform text styles (iOS) or `sp` (Android); support at least 200% (iOS AX5 body is 53pt). No fixed-height text containers; wrap rather than truncate; stack side-by-side items at large sizes. Never disable font scaling to protect a layout.
4. **Never use color alone** to show state (errors, selection, status, charts). Add an icon, text, shape or size change.
5. **One primary action per screen**, visibly the strongest; button labels are specific verbs ("Send reset link", "Add to cart · $12.40"), not "OK"/"Submit".
6. **Forms:** a visible label above every field (a placeholder is not a label); the right keyboard and autofill/content-type tags; paste and password managers allowed; a show-password toggle; validate when the person leaves a field, not while they type; errors shown inline, in text, saying how to fix it. Don't disable Submit to signal missing fields. Let people tap it and show what's missing.
7. **Respect safe areas and system bars.** Backgrounds may run edge to edge; text and controls stay inside the insets. Never hard-code status bar, nav bar or home-indicator heights.
8. **Follow the platform's navigation and Back.** Keep iOS edge-swipe back and Android predictive back working; keep tab bars visible; use the platform's standard components before building custom ones.
9. **Every gesture has a visible alternative**: swipe-to-delete also has a button or menu item; drag-to-reorder has move buttons (WCAG 2.5.1, 2.5.7).
10. **Show system status.** Visible response to every tap within 0.1 s. No spinner under ~1 s; skeletons for full-screen loads; spinners for 2–10 s waits; a progress bar with Cancel beyond 10 s.
11. **Empty states explain and offer a next step**; never show "No items" while data is still loading.
12. **Prefer undo to confirmation** for routine destructive actions; confirm only what's irreversible, naming exactly what happens ("Delete 3 photos").
13. **Ask for permissions in context**, when the person uses the feature, with a specific reason, and keep the app usable after "Don't allow".
14. **No login wall or swipe-through tutorial at launch** unless the app can't work without it. Let people try first; teach with contextual tips.
15. **Errors don't go in toasts**: they vanish before people read them. Inline for fields, a banner for page-level problems, a dialog only for blocking issues.
16. **Motion has a job** (feedback, continuity, status), is short (≈ 150–300 ms for most transitions), uses the platform's springs/easing, and is replaced by fades when Reduce Motion is on.
17. **Support dark mode with semantic colors**: a separate palette, not an inversion; re-check contrast in both.
18. **No deceptive patterns.** "No" is as easy as "Yes"; cancelling is as easy as signing up; nothing that costs money or shares data is pre-selected; no confirmshaming, fake urgency, or disguised permission prompts.

## 6. Key numbers

| | iOS | Android |
|---|---|---|
| Minimum touch target | 44×44 pt (28 absolute min) | 48×48 dp, ≥ 8 dp apart |
| Body text | 17 pt (Body) | 16 sp (Body Large) |
| Smallest text | 11 pt | ~11–12 sp (Label Small 11) |
| Phone side margin | system layout margins (≈ 16–20) | 16 dp; 24 dp at ≥ 600 dp |
| Spacing grid | 4 / 8 | 4 / 8 dp |
| Top-level destinations | ≤ 5 tabs on iPhone | 3–5 nav-bar items; 3–7 rail items |
| Width breakpoints | size classes (compact / regular) | 600 / 840 / 1200 / 1600 dp |
| Largest text setting | AX5 (Body 53 pt, ≈ 310%) | 200%, nonlinear |
| Contrast (both) | text 4.5:1 · large text, icons, borders 3:1 · AAA 7:1 | same |
| Response times (both) | 0.1 s feels instant · 1 s keeps flow · 10 s loses attention | same |

## 7. When you write UI code

- **Let the system do the work.** SwiftUI: text styles (`.font(.body)`), semantic colors (`.foregroundStyle(.secondary)`), standard containers (`TabView`, `NavigationStack`, `.sheet`, `.toolbar`, `ContentUnavailableView`). They bring Liquid Glass, Dynamic Type, VoiceOver and dark mode for free. Compose: `MaterialTheme.colorScheme/typography/shapes`, `Scaffold` + `NavigationSuiteScaffold`, `minimumInteractiveComponentSize()`, `enableEdgeToEdge()`. React Native and Flutter: see `references/cross-platform.md`.
- **Never hard-code** font sizes, raw hex colors inside components, bar heights, or device-type checks. Put tokens (colors, spacing, radii, type) in one theme file and reference them.
- **Every icon-only button gets an accessibility label**; decorative images are hidden from screen readers; related bits of a row are grouped into one element.
- **Gate newer APIs** (`if #available(iOS 26, *)`, `Build.VERSION.SDK_INT`) and give older OS versions a sensible fallback.
- When you make a design decision the user might not expect (e.g. moving their submit button, changing a color for contrast), say so briefly and give the reason.

## 8. When reviewing an existing screen, screenshot, PR or app

Use `references/review-checklist.md`. Report findings as a prioritized list, most important first:

```
### [Blocker | Major | Minor | Polish] <short title>
Where: <screen / component / file:line>
Problem: <what's wrong, concretely>
Why it matters: <effect on real people + the rule and source, e.g. "WCAG 1.4.3", "Apple HIG Tab bars", "NN/g testing">
Fix: <specific change: values, component, or code>
```

- **Blocker:** stops a task or excludes people (unlabeled controls, text that fails contrast, broken Back, targets far too small, data loss). **Major:** clear usability or platform-convention problem. **Minor:** inconsistency or friction. **Polish:** visual refinement.
- Lead with the 3–5 changes that would help most; group repeated issues instead of listing every instance; mention briefly what already works well.
- From a screenshot you can't measure exact colors. Say "likely fails, check with `scripts/contrast.py`" unless you have the values from code.

## 9. Explaining design to the user

- Explain choices in plain words, in terms of what the person using the app experiences ("people with larger text settings would see this cut off"), and name the source briefly ("Apple's guidelines", "Baymard's checkout testing").
- When sources disagree, the order is: accessibility standards and platform rules → usability research → practitioner taste. Say which one you followed and why.
- Taste is allowed, but label it as taste, and don't let it override readability, platform behavior, or accessibility.

## 10. Freshness and sources

Each reference ends with its sources and a short list of claims that couldn't be fully verified. Guidance was gathered on 2026-10-31 from: Apple HIG and WWDC25/26 sessions; m3.material.io, developer.android.com and the androidx source; W3C WCAG 2.2, WCAG2ICT and COGA; NN/g, Baymard, Steven Hoober, Luke Wroblewski, NIST 800-63B and peer-reviewed HCI studies; and practitioner craft from Michal Malewicz's "FULL UI Design Mobile Apps Course" and uxpeak's redesign and UX-psychology videos (cross-checked, with conflicts marked). Platform guidelines change several times a year. If the project targets a newer OS than covered here, check Apple's "What's new" design page and m3.material.io before relying on version-specific details.
