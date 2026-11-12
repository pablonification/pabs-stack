# Cross-platform apps (React Native, Expo, Flutter, KMP/Compose Multiplatform)

Read this when one codebase ships to both iOS and Android. Also read `ios.md` and `android.md` for the platform rules themselves; this file is about deciding *what to unify and what to adapt*, plus framework-specific pitfalls. Framework APIs move fast — when a pointer below names a specific package or API, confirm it against the version the project pins before relying on it.

## 1. What to keep the same vs. what to adapt

Users judge your app against the other apps on *their* phone (Jakob's law), so platform behavior wins over brand consistency where the two clash. NN/g's consistency heuristic asks for both internal (within your app) and external (with the platform) consistency. [ux-patterns.md §17–18]

| Keep the same on both | Adapt per platform |
|---|---|
| Content, features, information architecture, core flows | Back behavior: iOS edge-swipe + chevron back button; Android system back / predictive back gesture |
| Brand color, imagery, illustration, voice and tone | Navigation chrome: iOS tab bar (floating glass on iOS 26+), centered inline titles; Android navigation bar / rail, leading-aligned top-app-bar titles, FAB |
| Spacing scale, type *hierarchy*, icon *meaning* | System fonts (SF Pro vs Roboto/system), type scale names, Dynamic Type vs `sp` |
| Data, copy, empty/error state content | System controls: switches, date/time pickers, action sheets vs bottom sheets/menus, alerts vs Material dialogs |
| Accessibility outcomes (labels, contrast, targets) | Target minimums: 44pt iOS / 48dp Android |
| | Standard icons: share (iOS `square.and.arrow.up` vs Android share glyph), back, more (iOS horizontal ellipsis vs Android vertical "⋮") |
| | Dialog button order and casing: iOS Title Case, preferred action trailing/bottom; Material sentence case, confirm on the trailing edge |
| | Permission pre-prompts (iOS: one "Continue" button; Android: allow "Not now"), notification opt-in, haptics |

A practical rule: **one design system, two "skins" of platform behavior.** Tokens (color roles, spacing, radii, type hierarchy) are shared; components that the OS users already know (navigation, back, pickers, switches, dialogs, share) follow the platform.

Break a platform convention only when testing shows it hurts the task (NN/g's example: don't put a form's Submit in the top-right just because iOS sometimes does). [ux-patterns.md §18]

## 2. Rendering reality: who draws the UI?

- **React Native** renders real native views. Components that wrap native controllers (native stack, native tabs, native date picker, native switch) get platform behavior — including iOS 26 Liquid Glass bars — for free. JS-drawn look-alikes don't.
- **Flutter** draws every pixel itself. Material and Cupertino widgets *imitate* the platforms, so new OS visuals (like Liquid Glass) don't appear automatically. Decide deliberately: imitate the platform closely, or use a consistent custom design that still honors platform *behaviors* (back gesture, safe areas, text scaling, system pickers where possible).
- **Compose Multiplatform / KMP:** shared Compose UI draws Material on iOS too. Same decision as Flutter; for iOS-native feel, consider SwiftUI screens for navigation and system UI with shared logic underneath.

## 3. React Native / Expo pointers

- **Safe areas:** use `react-native-safe-area-context` (`SafeAreaProvider`, `useSafeAreaInsets`, its `SafeAreaView`). React Native's own `SafeAreaView` is iOS-only and deprecated in recent versions. Never hard-code status-bar or home-indicator heights.
- **Navigation:** prefer native-backed navigators — React Navigation's native stack (real `UINavigationController` / Android back handling, swipe-back, large titles) and native bottom tabs where available (e.g. Expo Router's native tabs) to get the real system tab bar. JS tab bars must re-create labels, selected states, safe areas and accessibility by hand.
- **Android edge-to-edge:** apps targeting API 35/36 are edge-to-edge (no opt-out at 36). Recent RN/Expo templates turn it on; pad content with insets rather than assuming opaque system bars.
- **Platform differences in code:** `Platform.select` / `Platform.OS` for icons (back chevron vs arrow, ellipsis direction), dialog wording/casing, and pressed states (`Pressable` with `android_ripple` on Android, opacity/highlight on iOS).
- **Semantic colors:** `useColorScheme()` for light/dark; `PlatformColor('label')` / `PlatformColor('?attr/colorOnSurface')` to use system colors that adapt to dark mode and contrast settings.
- **Text scaling:** keep `allowFontScaling` on (the default). Use `maxFontSizeMultiplier` only on chrome that truly can't grow (tab labels), never on body text. Don't fix heights on text containers.
- **Touch targets:** use `hitSlop` or padding to reach 44/48 around small icons; `Pressable` visual size can stay small.
- **Haptics:** `expo-haptics` (or a native module) with the platform's semantic types (selection, success/warning/error, light/medium impact); always paired with a visual change.
- **Accessibility props:** see `accessibility.md` §9 (`accessibilityLabel`, `role`, `accessibilityState`, `accessibilityActions`, `AccessibilityInfo`).

## 4. Flutter pointers

- **Material 3 is the default** (`useMaterial3` defaults to true since Flutter 3.16). Build the theme from `ColorScheme.fromSeed(seedColor: …)` (separate light and dark schemes) and read `Theme.of(context).colorScheme` / `textTheme` — never raw colors or font sizes in widgets.
- **Adaptive widgets:** use `.adaptive` constructors (`Switch.adaptive`, `Slider.adaptive`, `CircularProgressIndicator.adaptive`, `AlertDialog.adaptive` / `showAdaptiveDialog`) so iOS users get Cupertino-style controls. Use `CupertinoPageRoute` (or the default `MaterialPageRoute`, which uses the iOS transition and swipe-back on iOS) for pushes.
- **Navigation:** Material 3 `NavigationBar` (not the older `BottomNavigationBar`) on compact widths, `NavigationRail` on wider windows; switch on `MediaQuery.sizeOf(context).width` breakpoints (600 / 840), not on device type.
- **Safe areas & insets:** `SafeArea`, `MediaQuery.paddingOf(context)` / `viewInsetsOf(context)` for the keyboard. Let backgrounds extend edge to edge; keep content inside.
- **Text scaling:** respect `MediaQuery.textScalerOf(context)`. Clamp only chrome with `MediaQuery.withClampedTextScaling(maxScaleFactor: …)`; never `withNoTextScaling` around body text.
- **Dynamic color (Android 12+):** the `dynamic_color` package can supply the wallpaper-based scheme with your seed scheme as the fallback.
- **Accessibility & tests:** see `accessibility.md` §10 (`Semantics`, `MergeSemantics`, `meetsGuideline(androidTapTargetGuideline / iOSTapTargetGuideline / labeledTapTargetGuideline / textContrastGuideline)`).

## 5. Common cross-platform mistakes

1. Shipping iOS chrome on Android (chevron back button, iOS-style switch, centered titles, action sheets) or Android chrome on iOS (FAB-everything, ripple, vertical ⋮ menus, Material snackbars for errors).
2. A JS/Flutter tab bar that hides on pushed screens, lacks labels, ignores the home-indicator inset, or isn't announced as a tab bar to screen readers.
3. Hard-coded `paddingTop: 44` / `paddingBottom: 34` instead of safe-area insets.
4. Disabling font scaling app-wide "to protect the layout".
5. Custom back buttons that break the iOS edge swipe or Android predictive back.
6. One set of colors with no dark variant; brand blue on white that fails 4.5:1 for small text (check with `scripts/contrast.py`).
7. Assuming iOS 26 Liquid Glass appears in a Flutter or JS-drawn UI — it won't; decide the look on purpose.
