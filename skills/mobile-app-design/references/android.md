# Android: Material 3 (incl. Expressive) + Android UI quality rules you can check (as of 2026-10-31)

Read this when the app runs on Android — native (Jetpack Compose / Views) or cross-platform (React Native, Flutter, Expo) shipping to Android. Built from primary sources (m3.material.io, developer.android.com, Android Developers Blog, material-components GitHub, androidx source). Every bullet gives the rule, the number, a short *why*, and a citation key (e.g. `[m3-breakpoints]`) that maps to a URL in **Sources** at the bottom.

If the project uses Views/XML or an older `material3` version, the layout, navigation, touch-target, type-scale, color-role and inset rules still apply; skip the M3 Expressive–only components or check they exist in the version the project pins.

**Contents:** 0 What changed recently · 1 Layout & breakpoints · 2 Navigation (bar, rail, app bars, FAB) · 3 Touch targets · 4 Typography (type-scale table) · 5 Color roles & dark theme · 6 Shape & elevation · 7 Motion · 8 Components (buttons, dialogs vs snackbars vs sheets, chips, lists, cards) · 9 Edge-to-edge & insets · 10 Back & predictive back · 11 Splash & icons · 12 Core app quality · 13 Adaptive quality tiers · 14 Compose quick reference · Common mistakes · Unverified · Sources

---

## 0. What changed recently (read this first)

- **M3 Expressive (May 2025)** is an *expansion* of M3, not "M4": it adds emphasized type styles, a spring-based motion system, a 35-shape library with morphing, richer color use, and 14 new or updated components. *Why it matters:* new guidance replaces some older patterns (see below). [m3-expressive-blog]
- **"Window size classes" are now called "breakpoints"** on m3.material.io, and there are 5 width breakpoints (large and extra-large were added for desktop and external monitors). [m3-breakpoints]
- **The navigation drawer has been replaced:** "In the expressive update, use an expanded navigation rail." Medium and large top app bars are "no longer recommended" (use the *flexible* versions). The small FAB is "no longer recommended". [m3-panes] [m3-appbars] [m3-fab]
- **Motion:** the spring "motion physics system is replacing the previous system based on easing and duration." [m3-motion]
- **Compose status (as of 2026-10-31):** `material3` **1.4.0** is the latest stable release (24 Sep 2025). It made `ShortNavigationBar`, `WideNavigationRail` and `NavigationItem` stable, but it *removed* every `@ExperimentalMaterial3ExpressiveApi` API. **1.5.0-beta02** (21 Oct 2026) adds back and stabilizes: the expressive theme and color scheme, `MotionScheme`, FAB and FAB menu, expressive buttons, toggle buttons, `ButtonGroup`, `SplitButton`, `FloatingToolbar`, flexible top app bars, `BottomAppBar`, `SearchBar`, menus and list items. `MaterialShapes` and `LoadingIndicator` are **still experimental**. [dev-m3-rel]
- **Edge-to-edge can no longer be opted out of:** it is enforced on Android 15 when targeting SDK 35. For apps targeting 36 on Android 16, `windowOptOutEdgeToEdgeEnforcement` is "deprecated and disabled". [dev-a15] [dev-a16]
- **Predictive back is on by default:** for apps targeting 36 on Android 16+, the system back animations are on by default, "`onBackPressed` is not called and `KeyEvent.KEYCODE_BACK` is not dispatched anymore." [dev-a16]
- **Large screens ignore orientation and resize locks:** when targeting 36, `screenOrientation`, `resizableActivity` and min/max aspect ratio are ignored on displays with sw ≥ 600dp. A temporary opt-out exists, but **it is removed when targeting API 37 (Android 17).** [dev-a16] [dev-a17] [blog-adaptive26]
- **Google Play deadline:** since **31 Aug 2026**, new apps and updates must target **API 36** (extensions to 1 Nov 2026). In practice, the three changes above are mandatory for anything you ship now. [dev-play-target]
- **Google I/O 2026:** Android is "Compose First" and "Views are now in maintenance mode". The README of MDC-Android (the Material library for Views) says "no more planned feature releases for Views". The Android 17 standard is "adaptive first". New experimental Compose APIs: Grid, FlexBox, MediaQuery and Styles. Navigation 3 adds scene decorators. Compose ships built-in focus rings. [blog-io26] [blog-adaptive26] [mdc-readme]
- **Icons:** since Android 16 QPR2, the system auto-themes icons for apps that don't provide a monochrome layer. [dev-icons]

---

## 1. Layout and adaptive design

### Breakpoints (window size classes)
- **Width breakpoints:** Compact <600dp · Medium 600–839dp · Expanded 840–1199dp · Large 1200–1599dp · Extra-large ≥1600dp. *Why:* layouts should change where ergonomics change, not per device. [m3-breakpoints] [dev-wsc]
- **Height breakpoints** (Android only): Compact <480dp · Medium 480–899dp · Expanded ≥900dp. Use them rarely (most screens scroll vertically). One exception: compact height (phone in landscape) should trigger layout changes. [m3-breakpoints] [dev-wsc]
- **Never branch on "is tablet" or device type.** Branch on the *window* size class, which "can change throughout the lifetime of your app" (split screen, folding, resizing a desktop window). [dev-wsc]
- **Compose:** `currentWindowAdaptiveInfo(supportLargeAndXLargeWidth = true).windowSizeClass`, then `isWidthAtLeastBreakpoint(WindowSizeClass.WIDTH_DP_EXPANDED_LOWER_BOUND)`. Large and XL need `material3-adaptive` 1.2.0+ / `androidx.window` 1.5.0+ (current stable versions are 1.3.0 and 1.5.1). Hoist the class and pass it down as state. [dev-wsc] [dev-adaptive-rel] [dev-window-rel]

### Margins, spacers, grid
- **Margins:** 16dp in compact, 24dp in medium, expanded, large and XL. **Spacer between panes:** 24dp. *Why:* consistent edge rhythm across breakpoints. [m3-compact] [m3-medium] [m3-expanded] [m3-large]
- **Grid:** "Android UI utilizes an 8 dp grid for layout, components, and spacing". Icons, type and small elements align to a **4dp** grid. M3 spacing tokens are multiples of 8dp (`space100 = 8dp`). [dev-grids] [m3-spacing]
- **Prefer padding and gaps on the parent over margins on children.** "Material rarely uses margins in components." *Why:* this needs fewer tokens and gives more uniform spacing. [m3-spacing]
- **Targets should be ≥8dp apart.** [m3-a11y-structure]
- **Line length:** keep text blocks to **45–75 characters** (core quality item Line_Length). M3 says **40–60** per line, achieved by adjusting margins and type across breakpoints. Pick a max width so both hold (about 60–70 characters). [dev-core-quality] [m3-breakpoints]
- **Set a max width on content and components. Never stretch buttons, text fields or bottom sheets to full width on large screens.** (Adaptive quality Tier 2, UI_Secondary_Elements.) The Compose `ModalBottomSheet` max width is **640dp** (`SheetDefaults.SheetMaxWidth`). [dev-tier2] [dev-adapt-layout] [ax-sheet]

### Panes and canonical layouts
- **Pane count:** Compact 1 · Medium 1 (2 only for *low-density* content, such as settings) · Expanded 2 recommended · Large 2 · XL 2 (3 allowed). All layouts need ≥1 flexible pane. [m3-panes] [m3-breakpoints]
- **Fixed pane width:** 360dp in expanded, 412dp in large and XL. Side sheets max out at 400dp. Resizable panes snap to 360dp, 412dp, or a centered split. [m3-expanded] [m3-large] [m3-panes]
- **Split-pane:** keep the spacer visually centered. The navigation plus the first pane take 50% of the window. *Why:* it fits the fold on foldables. [m3-panes]
- **List-detail** (email, messages, contacts): show both panes at expanded+. Compact and medium show list *or* detail, and Back returns from detail to list. Compose: `ListDetailPaneScaffold` + `rememberListDetailPaneScaffoldNavigator()`. [dev-canonical]
- **Supporting pane** (doc + comments, video + related): the main pane is about 2/3. Medium splits 50/50, expanded 70/30. On compact, put the support content below or in a bottom sheet. Compose: `SupportingPaneScaffold`. [dev-canonical] [m3-canonical]
- **Feed** (news, social, galleries): `LazyVerticalGrid(columns = GridCells.Adaptive(minSize = 180.dp))`. It becomes one column on compact automatically. [dev-canonical]
- **Remember pane widths the user drags to** (persistent resizing). Temporary panes (supporting) reset on reopen. [m3-panes]
- **Swap only components that do the same job:** nav bar → rail, bottom sheet → menu or side sheet, full-screen dialog → basic dialog. "Don't swap a button for a chip." [m3-breakpoints]
- **Adapt per pane or component, not by drawing whole screens per device.** Also adapt for input type (pointer vs touch), viewing distance and posture. Compose's experimental `mediaQuery` API reports these. [dev-adapt-layout] [blog-adaptive26]
- **Don't lock to portrait.** It letterboxes on large screens, and at API 37 the lock is ignored anyway. Phone layouts locked to portrait commonly break as "stretched layouts and off-screen animations and components". [dev-adapt-layout] [dev-a16]

---

## 2. Navigation

### Choosing the component
- **By breakpoint:** Compact = navigation bar (or modal expanded rail). Medium = bar *or* collapsed rail. Expanded and above = rail (collapsed, or standard expanded at large and XL). "Avoid using the same bottom navigation bar across sizes." [m3-breakpoints] [m3-navbar] [dev-nav-patterns]
- **Compose:** `NavigationSuiteScaffold` switches automatically. By default it shows a bar when the width *or* height is compact or the device is in tabletop posture, and a rail otherwise. androidx main also has `NavigationSuiteScaffoldDefaults.navigationSuiteType(adaptiveInfo)`, which returns `ShortNavigationBarCompact`/`ShortNavigationBarMedium`/`WideNavigationRailCollapsed`. Its KDoc says to prefer it over `calculateFromAdaptiveInfo`. Override `layoutType` to customize. [dev-adaptive-nav] [ax-nss]

### Navigation bar
- **3–5 destinations.** Fewer than 3 → use tabs. More than 5 → modal expanded rail or tabs. Positions are fixed, so never scroll or reorder them. [m3-navbar]
- **Every item has a label of 1–2 words.** Never remove labels, truncate, wrap, or shrink the text. *Why:* icons alone are ambiguous, and translations get longer. [m3-navbar]
- **Active item = filled icon** (or semibold if no filled version exists). Inactive = outlined. Only one active indicator. Icons need ≥3:1 contrast with the container. [m3-navbar]
- **Item orientation:** vertical items (icon above label) in compact, horizontal items (icon beside label) in medium. Never use the bar on desktop. [m3-navbar]
- **Re-selecting or switching destinations should restore that tab's scroll, tab and search state,** or deliberately reset it. Be consistent. [m3-navbar]
- **The bar stays visible while scrolling.** Material `NavigationBar` has no `scrollBehavior`. It can be *temporarily* covered by the keyboard, sheets or dialogs, but never permanently. [dev-e2e-design] [m3-navbar]
- **Size (Compose tokens):** the expressive short bar is 64dp tall. The baseline "tall" bar is 80dp. [ax-tokens]

### Navigation rail
- **Collapsed rail: 3–7 items, on the leading edge, never hidden, outside any pane.** It should be the only visible navigation element. [m3-navrail]
- **The menu button and FAB are top-aligned. Items can be top- or center-aligned (center on tablets for reach).** A FAB inside the rail rests at elevation level 0. [m3-navrail]
- **Expanded rail:** opens from a menu icon. It can be *standard* (beside content, for big windows) or *modal* (over content, for dense or small layouts). The active indicator hugs the label, and the target spans the full width. Compose: `WideNavigationRail` / `ModalWideNavigationRail`. Width 220–360dp; collapsed rail is 96dp (narrow 80dp). [m3-navrail] [ax-tokens]
- **Rail labels are one word. Don't truncate them or reduce their type size.** [m3-navrail]

### Top app bars, tabs, actions
- **Variants:** Search app bar (home screens where search is key) · Small (dense, or after scrolling) · Medium flexible · Large flexible. The old Medium and Large bars are deprecated in the guidance. [m3-appbars]
- **1 action in the app bar (2 if necessary).** More actions → a toolbar. Avoid overflow menus where possible. Use at most one filled or tonal icon button for emphasis. [m3-appbars]
- **Search app bar:** the placeholder always contains the word "Search" (e.g., "Search inbox"). Up to 2 trailing icons + avatar on mobile, up to 4 on large screens. The search text needs ≥3:1 contrast with the container. [m3-appbars]
- **Top app bars collapse on scroll** (`TopAppBarDefaults.*ScrollBehavior` + `Modifier.nestedScroll`). [dev-e2e-design]
- **Tabs group sibling content within one destination.** They are not primary navigation. [dev-nav-patterns] [m3-navbar]

### FAB
- **At most one FAB per screen, for the single most important *constructive* action** (create, compose, share, start). Never use it for destructive, minor or unclear actions (archive, trash, adjust volume). [m3-fab]
- **Sizes:** FAB 56dp · **Medium FAB 80dp (the recommended default)** · Large FAB 96dp. Use Large on expanded and above. The small FAB is no longer recommended. [m3-fab] [ax-tokens]
- **Placement:** in compact and medium, the lower trailing corner, above the nav bar (never covering it). In expanded and above, the top of the nav rail. Pin it with `Scaffold(floatingActionButton = …)`. Cards don't get their own FAB. [m3-fab] [m3-navbar] [dev-nav-patterns]
- **Use an extended FAB when a label is needed, or a FAB menu (`FloatingActionButtonMenu`, stable in 1.5) for several related create actions.** [m3-fab] [dev-m3-rel]

---

## 3. Touch targets and accessibility basics

- **Every interactive element has a touch target of at least 48×48dp** (about 9mm physical), even if the visible element is smaller (e.g., a 24dp icon padded to 48dp). Core quality item Touch_Target_Size, Tier 2 item Touch_Targets. [dev-core-quality] [dev-tier2] [m3-a11y-structure]
- **Pointer-only targets (mouse) can be 44×44dp.** Touch rules still apply on touch devices. [m3-a11y-structure] [dev-a11y]
- **Compose:** Material `Button`, `IconButton`, `Checkbox`, `Switch`, `Slider`, `RadioButton` and clickable `Surface` enforce 48dp *only when they're clickable*. For custom controls use `Modifier.minimumInteractiveComponentSize()` **before** `.size(...)`, or `sizeIn(minWidth = 48.dp, minHeight = 48.dp)`. [dev-compose-a11y]
- **Text contrast ≥4.5:1** below 18sp (or below 14sp bold). **≥3:1** for large text and for graphics and UI elements. [dev-core-quality] [dev-a11y]
- **Give every non-text element a content description that describes purpose, not appearance** ("Share", not "Share button"). Pass `contentDescription = null` for decorative items. Merge row semantics with `clickable(onClickLabel = …)`. [dev-a11y] [dev-compose-a11y]
- **Focus order must match visual order across panes.** A modal floating pane moves focus to its first element and returns focus to its trigger on close. [m3-panes]
- **Every interactive custom drawable needs a visible focused state. Main flows must work with Tab/arrow keys, and Esc must close dialogs, menus and search.** (Tier 2.) [dev-tier2]

---

## 4. Typography

- **Always use `sp` for text sizes *and* line heights. Never use `sp` for padding or heights.** *Why:* since Android 14, font scaling goes up to **200%** and is nonlinear ("4sp + 20sp might not equal 24sp"). Test at maximum font size. Don't compute sizes from `fontScale` or `scaledDensity`. [dev-fontscale] [dev-grids]
- **Baseline M3 type scale (size/line-height sp, weight, tracking sp):**
  - Display L 57/64 Regular −0.2 · M 45/52 Regular 0 · S 36/44 Regular 0
  - Headline L 32/40 Regular 0 · M 28/36 Regular 0 · S 24/32 Regular 0
  - Title L 22/28 Regular 0 · M 16/24 Medium 0.2 · S 14/20 Medium 0.1
  - Body L 16/24 Regular 0.5 · M 14/20 Regular 0.2 · S 12/16 Regular 0.4
  - Label L 14/20 Medium 0.1 · M 12/16 Medium 0.5 · S 11/16 Medium 0.5
  - Source: androidx `TypeScaleTokens`, which matches [dev-compose-m3] and [mdc-type] on sizes. [ax-tokens]
- **Use the roles as named.** Display = short, large numerals or hero text (best on large screens). Headline = screen titles. Title = medium-emphasis text, app bar titles, list headers. Body = paragraphs. Label = buttons, chips, nav labels. In Compose, read styles from `MaterialTheme.typography.*`. Never hardcode `fontSize`. [m3-type] [dev-compose-m3]
- **Emphasized styles (M3 Expressive): 15 extra styles with heavier weights** (e.g., Title M Bold, Label L Bold). Use them for selected states, primary actions, unread items and editorial headlines. Components don't use them by default, so swap them in deliberately. [m3-type] [mdc-type]
- **Customize a font family, line height or letter spacing, but avoid changing the token *sizes*.** *Why:* "this can affect how components render and reflow". You can use a "brand" typeface for Display/Headline and a "plain" one for Body/Label. [m3-type]
- **Leave room for tall scripts.** Many scripts are ~7% taller (Arabic, Hindi, Thai, CJK…), Burmese and Telugu ~30%. Fixed-height containers "may not adapt by default". Android 16 ignores `elegantTextHeight` for apps targeting 36, so Arabic, Thai, Tamil and similar text gets taller. [m3-type] [dev-a16]
- **Button labels: sentence case, 1–3 words, single line, never truncated.** No ALL CAPS. [m3-buttons]

---

## 5. Color

- **Always use color *roles* from `MaterialTheme.colorScheme`, never raw hex values in components.** Pair each fill with its matching "on" role: `primary`/`onPrimary`, `primaryContainer`/`onPrimaryContainer`, `surface`/`onSurface`/`onSurfaceVariant`. *Why:* the pairs guarantee contrast, even when dynamic color changes the hues. [m3-color-roles] [mdc-color]
- **Never use `*Container` roles for text or icons.** They are fills only. [m3-color-roles]
- **Accent roles:** primary for the most important elements (FAB, filled buttons, active states). Secondary for less prominent elements (tonal buttons, filter chips, selected nav icon). Tertiary for contrasting accents (badges, highlighted inputs). Error roles stay static under dynamic color. [m3-color-roles]
- **Surfaces:** use `surface` for backgrounds and the 5 `surfaceContainer*` roles (Lowest → Highest) for cards, sheets, nav and dialogs. Nested or overlapping containers get *different* surface roles. Keep the same role mapping across breakpoints. [m3-color-roles] [m3-elevation]
- **Outline vs variant:** `outline` for important boundaries (text field borders). `outlineVariant` for decorative dividers only. [m3-color-roles]
- **Tones** (useful for custom palettes): light primary = tone 40, onPrimary = 100, container = 90, onContainer = 10. Dark primary = tone 80, onPrimary = 20, container = 30, onContainer = 90. Surface = neutral 98 (light) / 6 (dark). [mdc-color]
- **Dynamic color (Android 12+):** `dynamicLightColorScheme(context)` / `dynamicDarkColorScheme(context)` when `SDK_INT >= S`, with a branded fallback scheme otherwise. A content-based scheme (from album art and similar) suits media apps. [dev-compose-m3] [m3-dynamic]
- **Contrast settings (Android 14+):** dynamic schemes adapt to the user's contrast setting automatically. For static brand schemes, ship medium- and high-contrast variants. [mdc-color]
- **Dark theme is required.** Core quality item Theme_Support: "The app's content, and all web content accessed by the app, support both light and dark themes". Offer an in-app Light / Dark / **System default** choice, with System default as the default. Use `isSystemInDarkTheme()` and no hardcoded colors. On API 31+ call `UiModeManager.setApplicationNightMode` so the splash screen matches. [dev-core-quality] [dev-dark]
- **Disabled states:** use `onX` colors with reduced alpha. [dev-compose-m3]
- **Expressive color tactic:** emphasize *one* main takeaway per screen with container contrast. Don't make everything vivid. [m3-expressive-blog]

---

## 6. Shape and elevation

- **Corner scale:** None 0 · XS 4 · S 8 · M 12 · L 16 · L-increased 20 · XL 28 · XL-increased 32 · XXL 48 · Full (pill). Compose `Shapes` exposes `extraSmall…extraLarge`. Read `MaterialTheme.shapes.*`, don't hardcode `RoundedCornerShape`. [m3-shape] [dev-compose-m3]
- **Nested corners: inner radius = outer radius − padding** (optical roundness). Never reuse the same radius for nested shapes. [m3-shape]
- **Don't put large or full corners on information-dense components** (they clip content). [m3-shape]
- **Expressive shapes:** a 35-shape library (`MaterialShapes`, still experimental) for *decorative* uses like avatars and image crops, plus shape morphs. Buttons are round by default, and toggle buttons go round → square when selected. "Smaller shapes can result in essential actions looking less important." [m3-expressive-blog] [m3-buttons] [dev-m3-rel]
- **Elevation levels:** 0, 1, 3, 6, 8, 12dp (levels 0–5). Resting elements use levels 0–3. Hover raises an element by 1 level. [m3-elevation] [m3-elevation-overview] [ax-tokens]
- **Show separation with *tonal difference* (surface roles) by default. Add shadows only to protect elements on busy or image backgrounds, or to signal interaction (lift on drag or focus).** "Less is more." In Compose, `Surface(tonalElevation=…, shadowElevation=…)`. [m3-elevation] [dev-compose-m3]
- **Scrims** behind modals and expanded nav use the `scrim` role at **32%** opacity. [m3-elevation] [ax-tokens]

---

## 7. Motion

- **Use the spring motion system (M3 Expressive).** The **expressive** scheme suits most products and hero moments, because it overshoots slightly. The **standard** scheme suits utilitarian apps. Use one scheme product-wide. Compose: `MaterialExpressiveTheme(motionScheme = MotionScheme.expressive())` or `MaterialTheme(motionScheme = …)`. Read it with `MaterialTheme.motionScheme` (`LocalMotionScheme` was removed). [m3-motion] [dev-m3-rel]
- **Spatial vs effects:** *spatial* springs move things (position, size, rotation, corners) and may bounce. *Effects* springs change color and opacity and **never overshoot**. In Compose: `motionScheme.fastSpatialSpec()`, `defaultSpatialSpec()`, `slowSpatialSpec()`, and the matching `*EffectsSpec()`. [m3-motion] [ax-tokens]
- **Speed:** fast = small components (switches, buttons). Default = partial-screen elements (sheets, rails). Slow = full-screen transitions. [m3-motion]
- **Spring values (Compose tokens):** expressive spatial: fast 0.6 damping / 800 stiffness, default 0.8/380, slow 0.8/200. Standard spatial: 0.9/1400, 0.9/700, 0.9/300. Effects (both schemes): damping 1.0, stiffness 3800/1600/800. [ax-tokens] [mdc-motion]
- **Older easing and duration tokens (Views, or non-spring cases):** standard `cubic-bezier(0.2,0,0,1)`, emphasized decelerate `(0.05,0.7,0.1,1)`, emphasized accelerate `(0.3,0,0.8,0.15)`. Durations: short1–4 = 50–200ms, medium1–4 = 250–400ms, long1–4 = 450–600ms, extraLong1–4 = 700–1000ms. [m3-easing] [mdc-motion]
- **Transition patterns:** container transform (card → detail, FAB → screen), shared axis (steps in a flow), fade through (switching unrelated top-level destinations), fade (elements entering or leaving within a screen). [mdc-motion] [m3-navbar]
- **Limit expressive "hero moments" to 1–2 per product.** "Too many moments can be overwhelming." [m3-expressive-blog]
- **Smoothness:** render frames in ≤16ms (≥60fps), with no visible jank. Sync layout with the keyboard using IME inset animations. [dev-core-quality] [dev-system-bars]

---

## 8. Components: which to use when

### Buttons
- **Emphasis order:** FAB > Filled > Tonal > Elevated/Outlined > Text. *Filled*: final, flow-completing actions ("Save", "Join now"), **ideally one per screen**. *Tonal*: medium-high emphasis ("Next" in onboarding). *Outlined*: secondary actions paired with filled. *Text*: lowest priority, dialogs, cards, snackbars. *Elevated*: only when the button needs separation from a busy background. Compose: `Button`, `FilledTonalButton`, `OutlinedButton`, `TextButton`, `ElevatedButton`. [m3-buttons] [dev-compose-m3]
- **Too many buttons breaks hierarchy.** Move low-priority actions to overflow menus or icon buttons. [m3-buttons]
- **Button width fits the label. Never make a fixed width narrower than the label. On large screens don't stretch buttons full width; reposition them.** [m3-buttons] [dev-tier2]
- **Icon goes on the leading side. Max one icon per button.** [m3-buttons]
- **Expressive sizes** (container height): XS 32 · S 40 (default) · M 56 · L 96 · XL 136dp. Use larger sizes for the key action. A 32–40dp button still needs a 48dp touch target. [ax-tokens] [m3-a11y-structure]
- **Use toggle buttons for binary states** (Save/Favorite): outlined icon when off, filled when on, and keep the label length similar. Use `ButtonGroup` for related buttons and `SplitButton` for an action plus its options. [m3-buttons] [dev-m3-rel]

### Dialogs vs snackbars vs toasts vs sheets
- **Dialog = high-priority, blocking, needs a decision.** Use dialogs sparingly. Low or medium priority → snackbar or menu. [m3-dialogs]
- **The dialog headline is a clear statement or question.** No "Are you sure?", "Warning!" or apologies. [m3-dialogs]
- **Dialog buttons sit on the trailing edge, with the confirm action closest to the edge.** Disable confirm until the user makes a choice. Never disable dismiss. [m3-dialogs]
- **Full-screen dialogs are for compact only (multi-step tasks). At medium and above, use a basic dialog.** [m3-breakpoints]
- **Snackbar = low priority, optional action.** One at a time. At most 1 text action. No icons or links. 1 line preferred, 2 max on mobile. Auto-dismiss after **4–10s** when there is no action. With an action, it stays until acted on or dismissed. Never make it the only path to a core feature. [m3-snackbar]
- **Snackbar placement: bottom, *above* the FAB and nav bar, never covering navigation.** In Compose, use `Scaffold(snackbarHost = { SnackbarHost(state) })`. [m3-snackbar] [dev-m3-rel]
- **Toast:** in the foreground, prefer a snackbar. In the background, use a notification. Android 12+ toasts show at most 2 lines plus the app icon. [dev-toasts]
- **Modal bottom sheet** (mobile only) = an alternative to menus or simple dialogs. Initial height ≤ **50%** of the screen. It dismisses via scrim tap, swipe down or Back. If the drag handle exists, tapping it must cycle heights (accessibility). **Standard bottom sheet** = coexists with content (e.g., a mini player). [m3-sheets]
- **On medium and above, sheets get a max width (Compose 640dp).** On expanded or desktop, swap to a side sheet. On medium and above, swap compact bottom-sheet pickers for menus. [m3-sheets] [m3-breakpoints] [ax-sheet]

### Chips, lists, cards
- **Chips (assist, filter, input, suggestion) are for contextual, supplemental choices. Buttons are for progressing or completing a task.** Never show a single chip alone. Labels ≤20 characters. Use an outline on plain backgrounds and elevation only over images. Use the ripple, not elevation, for the pressed state. [m3-chips]
- **Lists:** keep leading visuals and primary text in the same position in every row. Supporting text is 1–3 lines, truncated by screen size. Use `ListItem` (it handles the 48dp minimum and slots). [m3-lists] [dev-a11y]
- **Cards:** one subject per card. Elevated, filled and outlined variants differ only in style. "Don't force content into cards when spacing, headlines, or dividers would create a simpler visual hierarchy." [m3-cards]
- **Loading:** show progress if startup takes >2s, and audio feedback within 1s. Compose's expressive `LoadingIndicator` is still experimental, so use `CircularProgressIndicator`/`LinearProgressIndicator` (wavy variants stable in 1.5) for production. [dev-core-quality] [dev-m3-rel]

---

## 9. Edge-to-edge, system bars and insets

- **Assume edge-to-edge.** It is enforced on Android 15 for targetSdk 35+, and it can't be opted out of for targetSdk 36 on Android 16+. Call `enableEdgeToEdge()` in `onCreate` *before* `setContent` (backward compatibility) and set `android:windowSoftInputMode="adjustResize"`. [dev-setup-e2e] [dev-a15] [dev-a16]
- **Draw backgrounds, images and scrolling content behind the bars. Keep text and tappable elements out of the insets.** "Avoid adding tap gestures or drag targets under system insets." [dev-e2e-design]
- **Don't set system bar colors.** `setStatusBarColor`/`statusBarColor` "have no effect on Android 15". `setDecorFitsSystemWindows` is disabled. [dev-a15]
- **Status bar:** transparent when nothing scrolls under it. Translucent or protected when content scrolls under it. Let M3 `TopAppBar` provide the protection. Never stack two protections. Each pane with a different background needs its own protection. [dev-e2e-design] [dev-system-bars]
- **Gesture nav bar: always transparent, no scrim.** Three-button nav: the system adds an **80%** opaque scrim by default. Keep it for scrolling content. Set `window.isNavigationBarContrastEnforced = false` when a bottom bar or nav bar sits there, then pad the bar to draw underneath. [dev-system-bars] [dev-a15]
- **Display cutouts:** handle cutout insets for critical UI. App bar backgrounds and horizontal carousels *should* extend into the cutout. [dev-e2e-design]
- **Compose `Scaffold` gives you `innerPadding` but does *not* apply it.** Use `LazyColumn(contentPadding = innerPadding, modifier = Modifier.consumeWindowInsets(innerPadding))`. Don't add other inset padding on top (double padding). [dev-material-insets]
- **M3 components apply their own insets:** `TopAppBar` (top + horizontal), `BottomAppBar`/`NavigationBar` (bottom + horizontal), `NavigationRail` and drawer sheets (vertical + start), `ModalBottomSheet` (bottom). Material **2** components don't. To opt out, pass `windowInsets = WindowInsets(0,0,0,0)`. [dev-material-insets]
- **Inset types:** `WindowInsets.safeDrawing` for content (most common). `safeGestures` for swipeable UI (carousels, sheets). `safeContent` = both. In desktop windows, `systemBars` includes the caption bar, which remains even in immersive mode. [dev-insets] [dev-setup-e2e]
- **Keyboard:** use `Modifier.imePadding()`. For the last `TextField` in a `LazyColumn`, use a `Spacer(Modifier.windowInsetsBottomHeight(...))` rather than `contentPadding`, or the keyboard may hide it. Inset modifiers consume what they apply, so nesting them is safe. [dev-insets-ui]
- **Don't wrap the whole app in `safeDrawingPadding()`.** That defeats edge-to-edge. Apply insets per screen or component. [dev-insets-ui]
- **Immersive mode** (video, games): hide bars with `WindowInsetsControllerCompat`, and let the user swipe to reveal them. [dev-setup-e2e] [dev-system-bars]

---

## 10. Back navigation and predictive back

- **Support system Back and the back gesture. No custom on-screen "back" prompts that replace them.** (Core quality items Back_Button_Nav and Back_Gesture_Nav.) [dev-core-quality]
- **Never lose user data on Back.** Restore state after Recents, sleep, or relaunching within minutes (State_Preservation). [dev-core-quality]
- **Handle Back only through `BackHandler` / `PredictiveBackHandler` (Compose) or `OnBackPressedCallback`.** For targetSdk 36 on Android 16+, `onBackPressed()` and `KEYCODE_BACK` are never delivered. [dev-a16] [dev-pb]
- **Enable a back callback only while it is needed, tied to observable UI state** (sheet open, unsaved edits). *Why:* an enabled callback disables the system back-to-home and cross-activity preview animations. [dev-pb]
- **Back callbacks only drive UI (close sheet, show discard dialog, animate). No logging or business logic in them.** Log in `ViewModel.onCleared()` instead. [dev-pb]
- **List-detail on small windows:** add a `BackHandler` so Back from the detail shows the list. [dev-canonical]
- **Custom predictive-back animation specs:** scale the surface down to **90%**, keep an **8dp** edge gap, use a fade through at the commit threshold (35% of the animation), and return smoothly on cancel. Use `PathInterpolator(0,0,0,1)` / standard decelerate, not raw linear progress. [dev-pb-design]
- **Material components already animate predictive back:** Compose `ModalBottomSheet`, `SearchBar` and the navigation drawer. MDC bottom sheets, side sheets and search do too. Prefer them over custom sheets. [dev-m3-rel] [dev-pb-design]

---

## 11. Splash screen and app icons

- **Use the system splash (Android 12+) via `androidx.core:core-splashscreen` (works from API 23).** Call `installSplashScreen()` *before* `super.onCreate()`. Don't build a separate splash Activity: "migrate your app to the SplashScreen compat library". [dev-splash]
- **Hold the splash only with `setKeepOnScreenCondition { !ready }`, keep the check fast, and dismiss it only when the first screen is visually stable** (no follow-up spinner). [dev-splash]
- **Splash icon:** with an icon background, 240×240dp inside a 160dp circle. Without one, 288×288dp inside a 192dp circle. Animated icon (AVD): 432dp, **≤1000ms** recommended. Use a single opaque background color. Branding images are not recommended. [dev-splash]
- **Adaptive icon:** foreground and background layers of **108×108dp**. The outer 18dp per side is masked. Keep the logo within the **66dp** safe zone (logo 48–66dp). Use vectors. [dev-icons]
- **Ship a `<monochrome>` layer for themed icons (Android 13+).** Android 16 QPR2 auto-themes icons that lack one, so provide your own to control the result. [dev-icons]
- **Graphics must not be blurry or pixelated:** use vector drawables and correct densities (Graphic_Quality). [dev-core-quality]

---

## 12. Core app quality: UI and UX items to check

Each item is from [dev-core-quality]:
- **Consistent_UX:** consistent experience on all form factors.
- **Display_State_Parity:** same features in every orientation and fold state.
- **Fullscreen_Display:** fills the window in both orientations, not letterboxed on fold or unfold.
- **Orientation_Transitions:** survives rapid rotation and fold/unfold with no rendering glitches or state loss.
- **Line_Length:** 45–75 characters.
- **Theme_Support:** light + dark.
- **Material components:** use Material components "in place of Android platform components where possible".
- **Touch_Target_Size:** ≥48dp.
- **Visual_Contrast:** 4.5:1 / 3:1.
- **Content_Description:** on all non-text elements.
- **Runtime_Permissions / Permission_Rationale / Graceful_Degradation:** ask in context, not at startup. Explain why. Keep the app usable if the user says no.
- **App_Startup_Time:** progress indicator if loading takes >2s.
- **Rendering_Performance:** ≤16ms frames.
- **Stability_ANR:** no crashes or ANRs.
- **Notification_Quality:** use channels, no ads in notifications, group related notifications, persistent only for ongoing events.

## 13. Adaptive app quality tiers

From [dev-adaptive-quality], [dev-tier3] and [dev-tier2]:
- **Tier 3, "Adaptive ready" (minimum):** no letterboxing or compatibility mode. State survives rotation, fold and resize: scroll position, typed text and keyboard state, and media position (Config_Changes). Fully works in multi-window and keeps updating when not focused. External keyboard, mouse/trackpad click, select and scroll, and basic stylus all work.
- **Tier 2, "Adaptive optimized":** responsive layouts driven by window size classes, with multi-pane where appropriate (`ListDetailPaneScaffold`). Rails replace bars. Drawers become expanded rails. Sheets, buttons and text fields are not full width. Context menus appear next to the item. 48dp targets. Visible focus states. Tab and arrow-key navigation. Ctrl+C/V/X/Z. Space for play/pause. Enter sends. Esc exits. Right-click context menus. Ctrl+scroll and pinch to zoom. Hover states.
- **Tier 1, "Adaptive differentiated":** designed per device. Multitasking, foldable postures, drag and drop, stylus.
- **Test sizes:** foldable 841×701dp, 8" tablet 1024×640dp, 10.5" tablet 1280×800dp, 13" Chromebook 1600×900dp, Googlebook (160ppi). Emulators: Pixel Fold, Medium Tablet, Desktop (Canary), and the resizable emulator.
- Meeting the bar earns the Play "Optimized for large screens" badge. [blog-adaptive26]

---

## 14. Compose quick reference

- **Theme root:** `MaterialTheme(colorScheme, typography, shapes, motionScheme) { … }`, or `MaterialExpressiveTheme(...)` (stable from 1.5.0-beta, with `expressiveLightColorScheme()` as its default light scheme). Read tokens via `MaterialTheme.colorScheme / typography / shapes / motionScheme`. [dev-compose-m3] [dev-m3-rel]
- **App frame:** `NavigationSuiteScaffold` (navigation) → `Scaffold` (top bar, FAB, snackbar host, `innerPadding`) → `ListDetailPaneScaffold` / `SupportingPaneScaffold` (panes). [dev-adaptive-nav] [dev-canonical]
- **Adaptive info:** `currentWindowAdaptiveInfo(supportLargeAndXLargeWidth = true)` → `.windowSizeClass`, `.windowPosture.isTabletop`. [dev-wsc] [ax-nss]
- **Insets:** `enableEdgeToEdge()`, `Scaffold` `innerPadding` + `consumeWindowInsets`, `safeDrawingPadding()`, `imePadding()`, `windowInsetsBottomHeight(...)`. [dev-insets-ui]
- **Back:** `BackHandler(enabled = state)`, `PredictiveBackHandler { progress: Flow<BackEventCompat> -> … }` (activity-compose 1.8+). [dev-pb]
- **Targets:** `Modifier.minimumInteractiveComponentSize()` before `size()`. [dev-compose-a11y]
- **Version pins (2026-10-31):** material3 1.4.0 stable / 1.5.0-beta02. material3-adaptive 1.3.0 stable. androidx.window 1.5.1 stable. [dev-m3-rel] [dev-adaptive-rel] [dev-window-rel]

---

## Common mistakes (flag these in review)

1. **Branching on "tablet vs phone"** (screen size, `smallestScreenWidthDp` hacks) instead of the window size class. It breaks in split screen, on foldables and in desktop windows. [dev-wsc]
2. **Locking `screenOrientation="portrait"` / `resizableActivity=false`.** It is ignored on sw600dp+ at targetSdk 36 (opt-out removed at 37), so the hidden layout bugs become visible. [dev-a16] [dev-a17]
3. **Stretching a phone layout to a tablet:** full-width buttons, text fields and sheets, single-column lists with 150-character lines. [dev-tier2] [dev-core-quality]
4. **Keeping a bottom nav bar on expanded or desktop**, or using a nav bar with 2 or 6+ items, unlabeled icons, or truncated labels. [m3-navbar] [dev-nav-patterns]
5. **Using the old navigation drawer or baseline Medium/Large top app bars in new designs**, instead of the expanded nav rail and flexible app bars. [m3-panes] [m3-appbars]
6. **Ignoring `Scaffold`'s `innerPadding`** (content hidden under bars), or applying it *plus* `systemBarsPadding()` (double gaps). Painting an opaque nav-bar background in gesture mode. [dev-material-insets] [dev-system-bars]
7. **Calling `window.statusBarColor = …`** to "fix" edge-to-edge. It has no effect on Android 15+. [dev-a15]
8. **Overriding `onBackPressed()`**, or leaving a `BackHandler` always enabled. Back breaks or loses its predictive animation. Showing "Are you sure you want to exit?" dialogs. [dev-a16] [dev-pb] [m3-dialogs]
9. **Hardcoded colors, `Color.White` backgrounds, or `onSurface` text on a `primaryContainer` fill.** These break dark theme, dynamic color and contrast. [m3-color-roles] [dev-dark]
10. **Text in `dp`, line height in `dp`, or fixed-height text containers.** They clip at 200% font scale and with tall scripts. [dev-fontscale] [m3-type]
11. **Icon buttons or custom clickables smaller than 48dp**, or `.size(24.dp)` placed before `minimumInteractiveComponentSize()`. [dev-compose-a11y]
12. **Several filled buttons per screen, several FABs, or a FAB for delete or archive.** [m3-buttons] [m3-fab]
13. **Using dialogs for low-priority info, or snackbars for errors that need a decision.** Snackbars with icons or links, stacked snackbars, or a snackbar covering the FAB or nav bar. [m3-dialogs] [m3-snackbar]
14. **Shadows on everything.** M3 separates surfaces by tone first, with shadows only for busy backgrounds or interaction. [m3-elevation]
15. **Overusing expressive motion and shapes** (bouncy springs on color fades, every element morphing). Effects springs must not overshoot. Keep 1–2 hero moments. [m3-motion] [m3-expressive-blog]
16. **A custom splash Activity, or a splash held while data loads with no limit.** [dev-splash]
17. **Shipping experimental APIs (`MaterialShapes`, `LoadingIndicator`) without noting they may change.** [dev-m3-rel]

---

## Gaps and claims not fully verified

- **How m3.material.io was read:** the site is JS-rendered, so its pages were read through the `r.jina.ai` rendering proxy (a third-party fetcher). The *content* is m3.material.io's own. The old URL `/foundations/layout/applying-layout/window-size-classes` now returns 404; layout pages moved to `/foundations/layout/breakpoints/*`.
- **Elevation:** the sentence about levels 4–5 was cut off in the fetched page. "Resting = 0–3" is confirmed; the exact use of 4–5 beyond "hover +1 level" was not.
- **Nav bar height:** 64dp ("ContainerHeight") vs 80dp ("TallContainerHeight") is read from androidx token names. Which component uses which is inferred.
- **Spec values vs documentation:** letter-spacing (e.g., Body M 0.2sp, Display L −0.2sp) and Title L weight = Regular come from androidx `TypeScaleTokens`. The Compose docs page lists Title L as "Medium". The Compose `Shapes` sample uses `extraLarge = 24.dp`, while the M3 token is 28dp.
- **Line length:** core quality says 45–75 characters, M3 says 40–60. Both are quoted; neither overrides the other.
- **Release status:** `NavigationSuiteScaffoldDefaults.navigationSuiteType()` (expressive short bar and wide rail defaults) is in androidx main source. I did not confirm which stable or beta artifact ships it. The Android 17 stable release date was not stated on developer.android.com pages fetched. The I/O 2026 APIs (Grid, FlexBox, MediaQuery, Styles, Compose 1.11 trackpad) come from the official blog only, and their API details were not checked.
- **Not covered:** reduced-motion and "remove animations" handling, and exact top app bar heights. No primary source with numbers was found.

---

## Sources

Citation keys used above (e.g. `[m3-breakpoints]`) map to these URLs. All are primary sources: Google/Material sites, official GitHub repos, or androidx source code.

- `[m3-breakpoints]` https://m3.material.io/foundations/layout/breakpoints/overview
- `[m3-compact]` https://m3.material.io/foundations/layout/breakpoints/compact
- `[m3-medium]` https://m3.material.io/foundations/layout/breakpoints/medium
- `[m3-expanded]` https://m3.material.io/foundations/layout/breakpoints/expanded
- `[m3-large]` https://m3.material.io/foundations/layout/breakpoints/large-extra-large
- `[m3-panes]` https://m3.material.io/foundations/layout/scaffold/panes
- `[m3-canonical]` https://m3.material.io/foundations/layout/canonical-layouts
- `[m3-spacing]` https://m3.material.io/styles/spacing
- `[m3-a11y-structure]` https://m3.material.io/foundations/designing/structure
- `[m3-type]` https://m3.material.io/styles/typography/type-scale-tokens
- `[m3-color-roles]` https://m3.material.io/styles/color/roles
- `[m3-dynamic]` https://m3.material.io/styles/color/dynamic/choosing-a-source
- `[m3-elevation]` https://m3.material.io/styles/elevation/applying-elevation
- `[m3-elevation-overview]` https://m3.material.io/styles/elevation/overview
- `[m3-shape]` https://m3.material.io/styles/shape/corner-radius-scale
- `[m3-motion]` https://m3.material.io/styles/motion/overview/how-it-works
- `[m3-easing]` https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- `[m3-expressive-blog]` https://m3.material.io/blog/building-with-m3-expressive
- `[m3-navbar]` https://m3.material.io/components/navigation-bar/guidelines
- `[m3-navrail]` https://m3.material.io/components/navigation-rail/guidelines
- `[m3-appbars]` https://m3.material.io/components/app-bars/guidelines
- `[m3-fab]` https://m3.material.io/components/floating-action-button/guidelines
- `[m3-buttons]` https://m3.material.io/components/buttons/guidelines
- `[m3-dialogs]` https://m3.material.io/components/dialogs/guidelines
- `[m3-snackbar]` https://m3.material.io/components/snackbar/guidelines
- `[m3-sheets]` https://m3.material.io/components/bottom-sheets/guidelines
- `[m3-chips]` https://m3.material.io/components/chips/guidelines
- `[m3-lists]` https://m3.material.io/components/lists/guidelines
- `[m3-cards]` https://m3.material.io/components/cards/guidelines
- `[dev-wsc]` https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes
- `[dev-canonical]` https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts
- `[dev-adaptive-nav]` https://developer.android.com/develop/ui/compose/layouts/adaptive/build-adaptive-navigation
- `[dev-adapt-layout]` https://developer.android.com/design/ui/mobile/guides/layout-and-content/adapt-layout
- `[dev-nav-patterns]` https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-and-nav-patterns
- `[dev-grids]` https://developer.android.com/design/ui/mobile/guides/layout-and-content/grids-and-units
- `[dev-e2e-design]` https://developer.android.com/design/ui/mobile/guides/layout-and-content/edge-to-edge
- `[dev-system-bars]` https://developer.android.com/design/ui/mobile/guides/foundations/system-bars
- `[dev-insets]` https://developer.android.com/develop/ui/compose/system/insets
- `[dev-insets-ui]` https://developer.android.com/develop/ui/compose/system/insets-ui
- `[dev-setup-e2e]` https://developer.android.com/develop/ui/compose/system/setup-e2e
- `[dev-material-insets]` https://developer.android.com/develop/ui/compose/system/material-insets
- `[dev-a15]` https://developer.android.com/about/versions/15/behavior-changes-15
- `[dev-a16]` https://developer.android.com/about/versions/16/behavior-changes-16
- `[dev-a17]` https://developer.android.com/about/versions/17/behavior-changes-17
- `[dev-pb]` https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture
- `[dev-pb-design]` https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back
- `[dev-core-quality]` https://developer.android.com/docs/quality-guidelines/core-app-quality
- `[dev-adaptive-quality]` https://developer.android.com/docs/quality-guidelines/adaptive-app-quality
- `[dev-tier3]` https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/tier-3
- `[dev-tier2]` https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/tier-2
- `[dev-a11y]` https://developer.android.com/guide/topics/ui/accessibility/apps
- `[dev-compose-a11y]` https://developer.android.com/develop/ui/compose/accessibility/api-defaults
- `[dev-fontscale]` https://developer.android.com/about/versions/14/features#non-linear-font-scaling
- `[dev-compose-m3]` https://developer.android.com/develop/ui/compose/designsystems/material3
- `[dev-dark]` https://developer.android.com/develop/ui/views/theming/darktheme
- `[dev-splash]` https://developer.android.com/develop/ui/views/launch/splash-screen
- `[dev-icons]` https://developer.android.com/develop/ui/views/launch/icon_design_adaptive
- `[dev-toasts]` https://developer.android.com/guide/topics/ui/notifiers/toasts
- `[dev-m3-rel]` https://developer.android.com/jetpack/androidx/releases/compose-material3
- `[dev-adaptive-rel]` https://developer.android.com/jetpack/androidx/releases/compose-material3-adaptive
- `[dev-window-rel]` https://developer.android.com/jetpack/androidx/releases/window
- `[dev-play-target]` https://developer.android.com/google/play/requirements/target-sdk
- `[blog-io26]` https://developer.android.com/blog/posts/17-things-to-know-for-android-developers-at-google-i-o
- `[blog-adaptive26]` https://developer.android.com/blog/posts/adaptive-development-for-the-expanding-android-ecosystem
- `[mdc-readme]` https://github.com/material-components/material-components-android
- `[mdc-color]` https://github.com/material-components/material-components-android/blob/master/docs/theming/Color.md
- `[mdc-motion]` https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md
- `[mdc-type]` https://github.com/material-components/material-components-android/blob/master/docs/theming/Typography.md
- `[ax-tokens]` https://github.com/androidx/androidx/tree/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens
- `[ax-sheet]` https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SheetDefaults.kt
- `[ax-nss]` https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3-adaptive-navigation-suite/src/commonMain/kotlin/androidx/compose/material3/adaptive/navigationsuite/NavigationSuiteScaffold.kt
