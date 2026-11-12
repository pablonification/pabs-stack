# Accessibility & inclusive design for native mobile apps (research notes)

Researched 2026-10-31. Purpose: concrete, checkable rules an agent can apply when designing screens or writing SwiftUI / Jetpack Compose / React Native / Flutter code.

**Source labels.** `[W3C]` w3.org · `[Apple]` developer.apple.com · `[Android]` developer.android.com or Google's official Android accessibility help · `[RN]` reactnative.dev · `[Flutter]` docs.flutter.dev / api.flutter.dev · `[Secondary]` anything else (law firms, vendors, news). `[Computed]` = I calculated it with the WCAG formula. `[Unverified]` = I could not confirm it from a primary source this session.

**Default target for an agent:** WCAG 2.2 Level AA, plus platform guidance (44pt iOS / 48dp Android targets, Dynamic Type / font scale, screen reader labels). WCAG 2.2 is backward compatible, so meeting 2.2 AA also meets 2.1 AA and 2.0 AA ([W3C](https://www.w3.org/WAI/standards-guidelines/wcag/)).

---

## 0. What changed recently / status (read first)

- **WCAG 2.2 is the current standard.** Published 5 Oct 2023, updated 12 Dec 2024. Adds 9 success criteria (SC). **4.1.1 Parsing is obsolete and removed.** WCAG 2.2 is now **ISO/IEC 40500:2025** (same as the Oct 2023 text); W3C expects the Dec 2024 text to become ISO/IEC 40500:2026 "by late 2026". [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **New in 2.2 at A/AA (the ones that matter):** 2.4.11 Focus Not Obscured (Min, AA), 2.5.7 Dragging Movements (AA), 2.5.8 Target Size (Min, AA), 3.2.6 Consistent Help (A), 3.3.7 Redundant Entry (A), 3.3.8 Accessible Authentication (Min, AA). AAA-only additions: 2.4.12, 2.4.13, 3.3.9. [W3C](https://www.w3.org/TR/WCAG22/)
- **WCAG 3 is still a draft.** Latest Working Draft: **10 Sept 2026**. W3C says it is "not expected to be a completed W3C standard for a few more years" and won't replace WCAG 2 for years after that. The draft says the contrast formula is "yet to be determined". **Do not design to WCAG 3 or APCA as a requirement.** [W3C WCAG 3 WD](https://www.w3.org/TR/wcag-3.0/), [W3C WCAG 3 intro](https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/)
- **WCAG2ICT (how WCAG applies to native apps)** was updated as a Group Note on **11 Dec 2025**. Key point: use **iOS points (pt)** and **Android density-independent pixels (dp)** wherever WCAG says "CSS pixels". [W3C WCAG2ICT](https://www.w3.org/TR/wcag2ict-22/#applying-css-pixel-to-non-web-documents-and-software)
- **WCAG2Mobile** ("Guidance on Applying WCAG 2.2 to Mobile Applications") is only a **Group Draft Note (6 May 2025)**, and most of its sections are still placeholders that repeat WCAG2ICT. The older 2015 "Mobile Accessibility: How WCAG 2.0… Apply to Mobile" was a **First Public Working Draft that never became final**. It is still useful for mobile tips. [W3C WCAG2Mobile](https://www.w3.org/TR/wcag2mobile-22/), [W3C 2015 mapping](https://www.w3.org/TR/mobile-accessibility-mapping/)
- **Android 14+:** font scaling goes up to **200%** and is **nonlinear**: big text grows less than small text. [Android 14](https://developer.android.com/about/versions/14/features)
- **Android 16:** "outline text" replaces "high contrast text". `announceForAccessibility` is **deprecated**: use pane titles, live regions and error semantics instead. Apps targeting API 36 **can't opt out of edge-to-edge**. [Android 16 features](https://developer.android.com/about/versions/16/features), [Android 16 changes](https://developer.android.com/about/versions/16/behavior-changes-all), [API 36 changes](https://developer.android.com/about/versions/16/behavior-changes-16)
- **Android 16/17:** on large screens (smallest width ≥600dp), orientation, resizability and aspect-ratio locks are ignored for apps targeting API 36. The opt-out is removed for apps targeting **API 37 (Android 17)**. [Android 17](https://developer.android.com/about/versions/17/behavior-changes-17)
- **Apple:**
  - The HIG Accessibility page was rewritten on 7 Mar 2025. VoiceOver guidance moved to its own page and Dynamic Type moved to Typography.
  - June 2025 added **Accessibility Nutrition Labels** (App Store). They are **voluntary for now**. Apple says they will become mandatory "over time" but gives **no date**.
  - Liquid Glass (2025) adds translucent controls. Check contrast over moving content.
  - [HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Nutrition Labels](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels), [HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- **Compose 1.8+** can run the Accessibility Test Framework checks inside Compose UI tests (`enableAccessibilityChecks()`). [Android](https://developer.android.com/develop/ui/compose/accessibility/testing)
- **Legal dates moved:** the US ADA Title II deadlines were pushed back by an Interim Final Rule on **20 Apr 2026**. The EU **EAA has applied since 28 June 2025**. See §15.

## 1. Units: turning WCAG numbers into native numbers

- **Rule:** read "CSS px" in WCAG as **pt on iOS** and **dp on Android**. In React Native, layout units are already pt/dp. In Flutter, logical pixels are the same idea. *Why:* WCAG2ICT says to use the platform's density-independent unit, which approximates the CSS reference pixel. [W3C WCAG2ICT](https://www.w3.org/TR/wcag2ict-22/#applying-css-pixel-to-non-web-documents-and-software)
- **Text sizes in WCAG are typographic points:** 1pt = 1.333 CSS px, so "14pt bold" ≈ **18.5px** and "18pt" ≈ **24px**. On mobile that means **≈18.5pt/dp bold** or **24pt/dp regular** is the strict "large text" line. [W3C Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- **Platform vendors are looser than that.**
  - Apple's Accessibility Inspector treats **18pt+ (any weight) or bold text of any size** as large.
  - Android docs say 4.5:1 is needed below **18sp, or below 14sp when bold**.
  - **Agent rule:** to be safe, only use the 3:1 "large text" ratio for text ≥24pt/dp regular or ≥19pt/dp bold. [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Android](https://developer.android.com/guide/topics/ui/accessibility/apps)

## 2. Contrast and color

- **Text contrast ≥ 4.5:1** (normal text); **≥ 3:1** for large text. *SC 1.4.3, AA.* Logos, disabled controls and pure decoration are exempt. Placeholder text is **not** exempt. *Why:* people with low vision or poor contrast sensitivity, and anyone in sunlight, need it. [W3C](https://www.w3.org/TR/WCAG22/#contrast-minimum), [Understanding](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- **Enhanced:** ≥ **7:1** normal text, ≥ **4.5:1** large text. *SC 1.4.6, AAA.* Use this for long reading screens if possible. [W3C](https://www.w3.org/TR/WCAG22/#contrast-enhanced)
- **Non-text contrast ≥ 3:1** against adjacent colors. *SC 1.4.11, AA.* Applies to:
  - icons that carry meaning
  - text-field borders when the border is the only thing showing where the field is
  - checkbox, radio and switch states
  - focus indicators
  - chart lines and segments
  - Disabled (inactive) controls are exempt. [W3C](https://www.w3.org/TR/WCAG22/#non-text-contrast), [Understanding](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- **Never round.** 4.499:1 fails 4.5:1. [W3C Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- **Use of color:** color must not be the *only* way to show information, an action, a prompt, or a difference between elements. *SC 1.4.1, A.* For example, an error field needs an icon or text as well as a red border, and links in text need an underline or other cue. *Why:* about red-green and blue-orange color blindness. [W3C](https://www.w3.org/TR/WCAG22/#use-of-color), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Check every appearance:**
  - Check contrast in **light and dark**, and with **Increase Contrast** on (iOS).
  - Prefer system or semantic colors. They have accessible variants that adapt automatically. [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Apple Color](https://developer.apple.com/design/human-interface-guidelines/color)
- **Translucent / glass surfaces:**
  - Measure text against the *worst* realistic content that can scroll underneath.
  - Prefer the regular (blurred) Liquid Glass variant behind text.
  - Add a dimming layer when using the clear variant.
  - Respect Reduce Transparency (make the surface opaque).
  - [Apple Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [SwiftUI accessibilityReduceTransparency](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducetransparency)
- **Implementation note (my inference, not WCAG text):** for colors with alpha, blend the foreground over the actual background first. Then compute contrast on the resulting opaque color.

### 2a. Exact WCAG formula (for the script)

From the WCAG 2.2 glossary ([relative luminance](https://www.w3.org/TR/WCAG22/#dfn-relative-luminance), [contrast ratio](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio)):

```
For each sRGB channel C8bit in {R, G, B} (0–255):
  Cs = C8bit / 255
  C  = Cs / 12.92                      if Cs <= 0.04045
       ((Cs + 0.055) / 1.055) ^ 2.4    otherwise
L  = 0.2126 * R + 0.7152 * G + 0.0722 * B          # relative luminance, 0..1
contrast = (L1 + 0.05) / (L2 + 0.05)               # L1 = lighter, L2 = darker; range 1..21
```

- **Threshold constant:** WCAG uses **0.04045**. Before May 2021 the text said 0.03928. W3C says the change has "no practical effect". [W3C](https://www.w3.org/TR/WCAG22/#dfn-relative-luminance)
- **Pass/fail:** compare the raw (unrounded) ratio against 4.5, 3, or 7.
- **Test values** `[Computed]`:
  - #FFFFFF/#000000 = 21.00
  - #767676 on white = 4.54 (pass)
  - #777777 on white = 4.48 (fail)
  - #949494 on white = 3.03 (3:1 pass)
  - #959595 on white = 2.99 (fail)
  - #595959 on white = 7.00 (AAA pass)
  - #007AFF (classic iOS blue) on white = **4.02** (fails for small text)
  - #FF3B30 (classic iOS red) on white = 3.55 (fails for small text)

## 3. Text size, Dynamic Type, font scaling, layout

- **Text must scale to 200%** with no lost content or function. *SC 1.4.4, AA.* For native apps this can be done by supporting the platform text-size setting. Where the platform can't reach 200%, scale as far as the user setting allows. [W3C](https://www.w3.org/TR/WCAG22/#resize-text), [WCAG2ICT 1.4.4](https://www.w3.org/TR/wcag2ict-22/#applying-sc-1-4-4-resize-text-to-non-web-software)
- **iOS sizes:**
  - Apple recommends enlarging text by **at least 200%** (140% on watchOS).
  - Default body text is **17pt**; minimum is **11pt**.
  - Body text scales from 17pt (Large, default) to **53pt at AX5**, the largest accessibility size (~312%).
  - **Test at AX5:** Settings › Accessibility › Display & Text Size › Larger Text.
  - [Apple HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Apple Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- **iOS layout rules at large sizes** [Apple Typography](https://developer.apple.com/design/human-interface-guidelines/typography):
  - Use the built-in text styles (`.body`, `.headline`…).
  - Scale icons that carry meaning (SF Symbols do this automatically).
  - **Keep truncation to a minimum.** Let labels wrap (`lineLimit(nil)` / `numberOfLines = 0`).
  - Switch from horizontal rows to **stacked layouts** and fewer columns when `dynamicTypeSize.isAccessibilitySize` is true.
  - Scale custom spacing and sizes with `@ScaledMetric`.
  - [SwiftUI DynamicTypeSize](https://developer.apple.com/documentation/swiftui/dynamictypesize), [ScaledMetric](https://developer.apple.com/documentation/swiftui/scaledmetric)
- **Custom fonts on iOS** must support Dynamic Type and Bold Text themselves. System fonts do this automatically. Avoid Ultralight, Thin and Light weights at small sizes. [Apple Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- **Android:**
  - Text sizes must be in **`sp`**. Line height must also be in `sp` so it grows with the text.
  - Do **not** use `sp` for padding or fixed heights: with nonlinear scaling, 4sp + 20sp ≠ 24sp.
  - Don't hand-compute sizes from `fontScale` or `scaledDensity`. Use `TypedValue.applyDimension()` / `deriveDimension()`.
  - **Test at 200%:** Settings › Accessibility › Display size and text.
  - [Android 14](https://developer.android.com/about/versions/14/features)
- **Reflow:** content must work at a **320 pt/dp wide** viewport without scrolling in two directions. *SC 1.4.10, AA.* Exceptions are maps, data tables, video and games. For native apps it applies where the platform can show content at that width. Practical rule: build screens to work at 320pt wide and at max text size, with only vertical scrolling. [W3C](https://www.w3.org/TR/WCAG22/#reflow), [WCAG2Mobile](https://www.w3.org/TR/wcag2mobile-22/)
- **Text spacing:** *SC 1.4.12, AA.* No content may be lost when line height = 1.5× font size, paragraph spacing = 2×, letter spacing = 0.12×, word spacing = 0.16×. WCAG2ICT says this applies to native UI only where it uses markup *and* the user has a way to change spacing, so it is mostly not applicable to native screens. It does apply to web views. Practical rule: never fix the height of text containers. [W3C](https://www.w3.org/TR/WCAG22/#text-spacing), [WCAG2ICT](https://www.w3.org/TR/wcag2ict-22/)
- **Capping scale:** scale less-important chrome (tab titles, badges) less than content, but never block scaling of main content. iOS offers the Large Content Viewer for bars that can't grow. React Native has `maxFontSizeMultiplier`; Flutter has `MediaQuery.withClampedTextScaling(maxScaleFactor:)`. **Never** set RN `allowFontScaling={false}` or Flutter `withNoTextScaling` on body text. [Apple Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [RN Text](https://reactnative.dev/docs/text), [Flutter MediaQuery](https://api.flutter.dev/flutter/widgets/MediaQuery-class.html)

## 4. Touch targets and pointer input

- **Platform default (use this):**
  - **iOS 44×44pt** (minimum 28×28pt).
  - **Android 48×48dp**, with **≥8dp** between targets. 48dp is about 9mm.
  - The WCAG AAA level is **44×44** (*SC 2.5.5*).
  - [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Android](https://developer.android.com/guide/topics/ui/accessibility/apps), [Google touch targets](https://support.google.com/accessibility/android/answer/7101858), [W3C 2.5.5](https://www.w3.org/TR/WCAG22/#target-size-enhanced)
- **Hard floor:** **24×24 pt/dp**. *SC 2.5.8 Target Size (Minimum), AA, new in 2.2.* [W3C](https://www.w3.org/TR/WCAG22/#target-size-minimum)
- **The 2.5.8 spacing exception, explained.** A target smaller than 24×24 can still pass if it has clear space around it:
  1. Draw a **24-unit-diameter circle centered on the small target's bounding box**.
  2. The target passes if that circle doesn't touch **any other target** or **another small target's circle**.
  3. In practice, small targets need their centers **≥24 units apart** from each other.
  - **Examples:** 20×20 icons with a 4-unit gap pass. 20×20 icons touching each other fail. Rows 16 units tall with a 1-unit gap fail.
  - **Other exceptions:**
    - another control on the same screen does the same job and meets the size;
    - inline links in a sentence;
    - the size is set by the platform and not changed by you;
    - the size is essential or legally required (e.g. map pins).
  - Zooming in doesn't count toward meeting the size. [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- **Apple spacing tip:** about **12pt** of padding around bezeled elements and **~24pt** around elements without a bezel. [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Compose:**
  - Material components already enforce 48dp when they are interactive.
  - For custom controls, use `Modifier.sizeIn(minWidth = 48.dp, minHeight = 48.dp)` or `minimumInteractiveComponentSize()`.
  - Put `minimumInteractiveComponentSize()` *before* any size modifier.
  - Compose may stretch a small touch area beyond its bounds, and those areas can overlap, so size elements properly. [Android](https://developer.android.com/develop/ui/compose/accessibility/api-defaults)
- **Pointer gestures:** anything done with multi-finger or path gestures (pinch, swipe patterns, drawing shapes) must also work with a **single tap**, unless the gesture is essential. *SC 2.5.1, A.* For example, add +/− buttons next to pinch-zoom and a delete button next to swipe-to-delete. [W3C](https://www.w3.org/TR/WCAG22/#pointer-gestures), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Dragging:** anything done by dragging must also work with taps and no drag, unless dragging is essential. *SC 2.5.7, AA, new.* Examples:
  - for reorder, offer move up/down buttons or a menu;
  - for sliders, let a tap on the track set the value.
  - The alternative can't be a swipe either, because that fails 2.5.1. [W3C](https://www.w3.org/TR/WCAG22/#dragging-movements), [Understanding](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
- **Pointer cancellation:** trigger actions when the finger **lifts**, not when it presses down, and let users slide off to cancel. If an action does fire on press, users must be able to cancel or undo it. *SC 2.5.2, A.* Keyboard or piano keys are exempt. [W3C](https://www.w3.org/TR/WCAG22/#pointer-cancellation), [W3C mobile mapping](https://www.w3.org/TR/mobile-accessibility-mapping/)
- **Label in name:** the accessible name must **contain the visible label text**, ideally at the start. *SC 2.5.3, A.* Example: a button showing "Send" must not be named "Submit message". *Why:* Voice Control users say what they see. [W3C](https://www.w3.org/TR/WCAG22/#label-in-name), [Understanding](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)
- **Gesture hints:** custom gestures need on-screen hints that users can open again later, not just on first launch. Prefer system gestures. [W3C mobile mapping §4.6](https://www.w3.org/TR/mobile-accessibility-mapping/), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)

## 5. Motion, sensors, orientation, flashing

- **Motion actuation:** anything triggered by shaking, tilting or camera gestures must also have a normal on-screen control, **and** users must be able to turn the motion trigger off. *SC 2.5.4, A.* Example: an app setting that disables shake-to-undo. [W3C](https://www.w3.org/TR/WCAG22/#motion-actuation), [Understanding](https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation.html)
- **Orientation:** don't lock to portrait or landscape unless it's essential (bank check, piano, VR). *SC 1.3.4, AA.* Android 16/17 ignores orientation locks on large screens anyway, so test landscape and tablet layouts. [W3C](https://www.w3.org/TR/WCAG22/#orientation), [Android 17](https://developer.android.com/about/versions/17/behavior-changes-17)
- **Reduce Motion: honor it.**
  - Settings to read: iOS `accessibilityReduceMotion`, RN `AccessibilityInfo.isReduceMotionEnabled()`, Flutter `MediaQuery.disableAnimations` (Android's "Remove animations") plus `AccessibilityFeatures.reduceMotion` (iOS).
  - When it's on, replace slides, zooms and parallax with fades.
  - Tighten springs (less bounce).
  - Avoid z-axis depth animation and blur in/out.
  - Have the motion follow the user's finger.
  - *Why:* vestibular disorders can cause nausea and migraine.
  - [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility), [SwiftUI](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducemotion), [Flutter](https://api.flutter.dev/flutter/widgets/MediaQueryData/disableAnimations.html), [W3C Understanding 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- **Animation from interactions:** users must be able to turn off non-essential motion caused by their own actions. *SC 2.3.3, AAA*, but cheap to meet by honoring the OS setting. [W3C](https://www.w3.org/TR/WCAG22/#animation-from-interactions)
- **Pause, stop, hide:** auto-moving content (carousels, tickers, auto-advancing banners) that lasts **>5 s** next to other content needs pause/stop. *SC 2.2.2, A.* [W3C](https://www.w3.org/TR/WCAG22/#pause-stop-hide)
- **Flashing:** **no more than 3 flashes per second**. *SC 2.3.1, A.* On iOS, respect Dim Flashing Lights for video. [W3C](https://www.w3.org/TR/WCAG22/#three-flashes-or-below-threshold), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Don't rely on motion alone** to communicate. Pair it with haptics, audio or text. [Apple Motion](https://developer.apple.com/design/human-interface-guidelines/motion)

## 6. Screen readers: name, role, value, state (all platforms)

- **Every control needs a name, role and state, and state changes must be announced.** *SC 4.1.2, A.* Standard system controls do this for you. Custom controls must set it by hand. [W3C](https://www.w3.org/TR/WCAG22/#name-role-value)
- **Meaningful images and icon-only buttons need a text alternative.** Decorative images must be hidden from screen readers. *SC 1.1.1, A.* [W3C](https://www.w3.org/TR/WCAG22/#non-text-content), [Apple VoiceOver HIG](https://developer.apple.com/design/human-interface-guidelines/voiceover)
- **How to write a label** [Apple guide (archived)](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/iPhoneAccessibility/Making_Application_Accessible/Making_Application_Accessible.html), [Android](https://developer.android.com/guide/topics/ui/accessibility/apps):
  - Short, ideally one word ("Add", "Play").
  - Starts with a capital letter, no period, localized.
  - **Never includes the control type**: "Save", not "Save button", which VoiceOver would read as "Save button button".
  - Each label is unique within lists (e.g. "Delete Paris", not "Delete" ×10).
- **How to write a hint** (optional, only when the result isn't obvious). [Apple guide](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/iPhoneAccessibility/Making_Application_Accessible/Making_Application_Accessible.html), [SwiftUI](https://developer.apple.com/documentation/swiftui/view/accessibilityhint(_:)):
  - Starts with a third-person verb ("Plays the song.").
  - **Never names the gesture** ("Tap to…"), the label, or the control type.
  - On iOS users can turn hints off. On Android TalkBack, RN docs say hints can't be turned off, so keep them short. [RN](https://reactnative.dev/docs/accessibility)
- **Group related bits into one stop.** An avatar + name + date row should be one focus stop, not three. Don't over-merge rows that contain separate actions. Expose secondary actions (bookmark, delete) as **custom actions** instead of nested buttons. [Compose merging](https://developer.android.com/develop/ui/compose/accessibility/merging-clearing), [Android principles](https://developer.android.com/guide/topics/ui/accessibility/principles)
- **Mark headings and give screens titles** (heading trait / `heading()` / `header: true`). Screen reader users jump between headings, and the title is the first thing they hear. *SC 2.4.2, 2.4.6.* [Apple VoiceOver HIG](https://developer.apple.com/design/human-interface-guidelines/voiceover), [Compose semantics](https://developer.android.com/develop/ui/compose/accessibility/semantics)
- **Reading order must follow the visual order.** Fix it with grouping (iOS) or traversal groups (Compose) rather than reshuffling the layout. *SC 1.3.2, 2.4.3, A.* [Compose traversal](https://developer.android.com/develop/ui/compose/accessibility/traversal), [W3C](https://www.w3.org/TR/WCAG22/#focus-order)
- **Status messages** ("Saved", "3 results", errors) must be announced **without moving focus**. *SC 4.1.3, AA.* WCAG2ICT says native apps meet this through platform accessibility services. Use live regions or announcements sparingly. [W3C](https://www.w3.org/TR/WCAG22/#status-messages), [WCAG2ICT](https://www.w3.org/TR/wcag2ict-22/)
- **Modals and sheets:** trap screen reader focus inside, give the sheet a title or pane title, and return focus when it closes. [Compose semantics (paneTitle)](https://developer.android.com/develop/ui/compose/accessibility/semantics), [RN accessibilityViewIsModal](https://reactnative.dev/docs/accessibility)

## 7. iOS specifics (SwiftUI first, UIKit equivalents)

- **Core modifiers:**
  - `.accessibilityLabel`, `.accessibilityValue` (e.g. "50 percent") and `.accessibilityHint`.
  - Traits via `.accessibilityAddTraits(.isButton / .isHeader / .isSelected)` (UIKit: `accessibilityTraits`).
  - `.accessibilityHidden(true)` for decoration.
  - [SwiftUI AccessibilityTraits](https://developer.apple.com/documentation/swiftui/accessibilitytraits)
- **Grouping:** `.accessibilityElement(children: .combine)` merges the children. `.ignore` hides them so you can supply your own label. `.contain` keeps them as children. The UIKit equivalent is `shouldGroupAccessibilityChildren`. Use `.accessibilityRepresentation` to make a custom control read like a standard one. [SwiftUI](https://developer.apple.com/documentation/swiftui/view/accessibilityelement(children:)), [Apple VoiceOver HIG](https://developer.apple.com/design/human-interface-guidelines/voiceover)
- **Announce layout or screen changes** with `AccessibilityNotification` (UIKit `UIAccessibility.post`). **Expose rotor entries** for long content (`AccessibilityRotorEntry`). [Apple VoiceOver HIG](https://developer.apple.com/design/human-interface-guidelines/voiceover)
- **System settings to respect** (SwiftUI environment values):
  - `accessibilityReduceMotion`
  - `accessibilityReduceTransparency`: make backgrounds opaque.
  - `colorSchemeContrast == .increased` (Increase Contrast): use higher-contrast colors. Asset Catalog high-contrast variants are preferred.
  - `legibilityWeight == .bold` (Bold Text)
  - `accessibilityDifferentiateWithoutColor`: add shapes or glyphs.
  - `dynamicTypeSize`
  - [SwiftUI env values](https://developer.apple.com/documentation/swiftui/environmentvalues/colorschemecontrast), [legibilityWeight](https://developer.apple.com/documentation/swiftui/environmentvalues/legibilityweight), [differentiateWithoutColor](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilitydifferentiatewithoutcolor)
- **Voice Control:** visible labels must match accessible names (2.5.3). Add `.accessibilityInputLabels([...])` for alternative spoken names, most important first. [SwiftUI](https://developer.apple.com/documentation/swiftui/view/accessibilityinputlabels(_:))
- **Switch Control, Full Keyboard Access, AssistiveTouch:**
  - Every action must be reachable without gestures.
  - Don't override system keyboard shortcuts.
  - Test with each feature on.
  - [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Cognitive:**
  - Avoid views that dismiss on a timer.
  - Optimize for **Assistive Access**: one task per screen, and confirm twice before hard-to-undo actions.
  - [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Testing:**
  - **Accessibility Inspector**: Xcode › Open Developer Tool. Use Inspection and Audit.
  - **XCUITest `XCUIApplication.performAccessibilityAudit(for:_:)`** (iOS 17+). Audit types: `contrast`, `dynamicType`, `elementDetection`, `hitRegion`, `sufficientElementDescription`, `textClipped`, `trait`, `action`, `parentChild`, `all`.
  - Then do a manual pass with VoiceOver on a **real device**. The simulator has no VoiceOver.
  - [Apple performAccessibilityAudit](https://developer.apple.com/documentation/xcuiautomation/xcuiapplication/performaccessibilityaudit(for:_:)), [XCUIAccessibilityAuditType](https://developer.apple.com/documentation/xcuiautomation/xcuiaccessibilityaudittype), [RN testing notes](https://reactnative.dev/docs/accessibility)
- **App Store:** fill in Accessibility Nutrition Labels only for features that really work across your common tasks. They cover VoiceOver, Voice Control, Larger Text, Dark Interface, Differentiate Without Color Alone, Sufficient Contrast, Reduced Motion, Captions and Audio Descriptions. [Apple](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels)

## 8. Android specifics (Compose first, Views equivalents)

- **Labels:**
  - Use `contentDescription` on `Icon`/`Image`. Pass `null` when decorative.
  - Don't add a description to `Text`; TalkBack reads the text.
  - Don't put the role in the label ("Submit", not "Submit button"). Use `Role.Button` / `Role.Switch` instead.
  - Views: `android:contentDescription`, `labelFor`, `importantForAccessibility`.
  - [Android](https://developer.android.com/guide/topics/ui/accessibility/apps)
- **Semantics toolkit** [Compose semantics](https://developer.android.com/develop/ui/compose/accessibility/semantics), [merging/clearing](https://developer.android.com/develop/ui/compose/accessibility/merging-clearing):
  - `Modifier.semantics(mergeDescendants = true)` makes one focus stop. Clickable, toggleable and Material components already merge their children.
  - `clearAndSetSemantics { … }` fully replaces semantics. Use it sparingly, because it wipes data for all consumers, including tests and AI agents.
  - `hideFromAccessibility()` hides decoration but keeps it testable.
  - `heading()`, `stateDescription`, `role`, `paneTitle`, `error("…")`, `progressBarRangeInfo`.
  - `liveRegion = LiveRegionMode.Polite`. Use `Assertive` rarely, and never for countdowns.
- **Actions:**
  - Give clear action labels: `clickable(onClickLabel = "Open article")`, `combinedClickable(onLongClickLabel = …)`.
  - Expose swipe or drag actions as `customActions = listOf(CustomAccessibilityAction("Remove article") { … })`. That way TalkBack, Switch Access and Voice Access users can reach them.
  - [Android principles](https://developer.android.com/guide/topics/ui/accessibility/principles)
- **Traversal:** set `isTraversalGroup = true` on the container, and only then `traversalIndex` on children. [Compose traversal](https://developer.android.com/develop/ui/compose/accessibility/traversal)
- **Android 16 announcements** [Android 16](https://developer.android.com/about/versions/16/behavior-changes-all):
  - Stop using `announceForAccessibility`.
  - Use window or pane titles for big changes, live regions for critical updates, and `setError` / Compose `error()` for errors.
- **Text and colors:**
  - Use `sp` for text and line height (see §3).
  - Text contrast should be **4.5:1** (3:1 for large text).
  - Users may run **color correction**, **color inversion** or **outline text** (Android 16). Don't rely on color, and don't draw text yourself in a way that bypasses system text layout.
  - [Android](https://developer.android.com/guide/topics/ui/accessibility/apps), [Google color correction](https://support.google.com/accessibility/android/answer/6151850), [Android 16](https://developer.android.com/about/versions/16/features)
- **Edge-to-edge (forced at API 36):** apply window insets so content, buttons and focused items aren't hidden under system bars or the keyboard. This also supports SC 2.4.11. [Android API 36](https://developer.android.com/about/versions/16/behavior-changes-16)
- **Timeouts:** for anything that auto-dismisses, ask the system for the user's preferred time with `AccessibilityManager.getRecommendedTimeoutMillis()` (RN: `AccessibilityInfo.getRecommendedTimeoutMillis`). [RN AccessibilityInfo](https://reactnative.dev/docs/accessibilityinfo) (the Android API itself was not re-checked this session)
- **Testing** [Android testing](https://developer.android.com/guide/topics/ui/accessibility/testing), [Compose testing](https://developer.android.com/develop/ui/compose/accessibility/testing), [Espresso](https://developer.android.com/training/testing/espresso/accessibility-checking):
  - Manual passes with **TalkBack**, **Switch Access** and **Voice Access**.
  - The **Accessibility Scanner** app.
  - **Compose UI Check** in Android Studio (contrast, plus color-blindness previews).
  - Compose tests: `composeTestRule.enableAccessibilityChecks()` + `tryPerformAccessibilityChecks()` (Compose 1.8+).
  - Espresso: `AccessibilityChecks.enable().setRunChecksFromRootView(true)`.
  - The Play Console **pre-launch report** (touch targets, contrast, labels).

## 9. React Native essentials

- **Core props** [RN](https://reactnative.dev/docs/accessibility):
  - `accessible`, `accessibilityLabel` (or `aria-label`), `accessibilityHint`.
  - `role` (takes precedence over `accessibilityRole`).
  - `accessibilityState` / `aria-checked|disabled|expanded|selected|busy`.
  - `accessibilityValue` / `aria-valuemin|max|now|text`.
  - `aria-live` / `accessibilityLiveRegion` (Android).
  - `accessibilityViewIsModal` / `aria-modal` (iOS).
  - Hiding: `importantForAccessibility="no-hide-descendants"` (Android) and `accessibilityElementsHidden` (iOS), or `aria-hidden`.
- **Default naming:** Touchables are accessible by default. Their label defaults to the joined child text. Set an explicit label when the touchable contains icons only. [RN](https://reactnative.dev/docs/accessibility)
- **Custom actions:** `accessibilityActions=[{name:'delete', label:'Delete message'}]` + `onAccessibilityAction`. Standard action names are `activate`, `increment`, `decrement`, `longpress`, `magicTap`, `escape`, `expand`, `collapse`. [RN](https://reactnative.dev/docs/accessibility)
- **Read user settings** with `AccessibilityInfo`: `isScreenReaderEnabled`, `isReduceMotionEnabled`, `isReduceTransparencyEnabled`, `isBoldTextEnabled`, `isGrayscaleEnabled`, `isInvertColorsEnabled`, `isHighTextContrastEnabled`, `isDarkerSystemColorsEnabled`, `prefersCrossFadeTransitions`, `getRecommendedTimeoutMillis`. Announce with `announceForAccessibility`, but on Android 16+ prefer live regions. [RN AccessibilityInfo](https://reactnative.dev/docs/accessibilityinfo)
- **Text scaling:** keep `allowFontScaling` at its default (true). Use `maxFontSizeMultiplier` only on chrome that can't grow. [RN Text](https://reactnative.dev/docs/text)
- **Focus order:** `experimental_accessibilityOrder` is **experimental**. Don't ship with it; fix the layout order instead. [RN](https://reactnative.dev/docs/accessibility)

## 10. Flutter essentials

- **Built-in widgets first:** Material and Cupertino widgets already provide semantics. For custom widgets, wrap them in `Semantics(label:, button: true, header: true, value:, hint:, onTap: …)`. Use `MergeSemantics` to make one focus stop and `ExcludeSemantics` for decoration. [Flutter Semantics](https://api.flutter.dev/flutter/widgets/Semantics-class.html)
- **User settings (`MediaQuery`):** `textScaler`, `boldText`, `highContrast`, `disableAnimations` (maps to Android "Remove animations"; **not** set by iOS Reduce Motion), `invertColors`, `accessibleNavigation`, `onOffSwitchLabels`. For iOS Reduce Motion, read `PlatformDispatcher…accessibilityFeatures.reduceMotion`. [MediaQueryData](https://api.flutter.dev/flutter/widgets/MediaQueryData-class.html), [AccessibilityFeatures](https://api.flutter.dev/flutter/dart-ui/AccessibilityFeatures-class.html)
- **Announcements:** `SemanticsService.announce` / `sendAnnouncement(view, …)`. [Flutter](https://api.flutter.dev/flutter/semantics/SemanticsService-class.html)
- **Flutter's release checklist:**
  - Every button does something.
  - Contrast **≥4.5:1**.
  - Targets **≥48×48**.
  - No context change while typing.
  - Undo for important actions.
  - Works in colorblind and grayscale modes.
  - Usable at very large text scale.
  - [Flutter](https://docs.flutter.dev/ui/accessibility)
- **Tests:**
  - `meetsGuideline(androidTapTargetGuideline)` checks 48×48.
  - `iOSTapTargetGuideline` checks 44×44.
  - `labeledTapTargetGuideline` checks tap targets have labels.
  - `textContrastGuideline` checks text contrast.
  - Call `tester.ensureSemantics()` first. On device, also run Accessibility Scanner (Android) and the Accessibility Inspector audit (iOS).
  - [Flutter testing](https://docs.flutter.dev/ui/accessibility/accessibility-testing)

## 11. Forms, errors, sign-in, help, timing

- **Labels:** every input needs a **visible label**. Placeholder text alone isn't enough, because it disappears. *SC 3.3.2, A.* Headings and labels must describe their purpose (*SC 2.4.6, AA*). [W3C](https://www.w3.org/TR/WCAG22/#labels-or-instructions), [Android principles](https://developer.android.com/guide/topics/ui/accessibility/principles)
- **Error identification:** when an error is detected, say **which field** is wrong and **describe the error in text**, not just with a red outline. *SC 3.3.1, A.* Announce it (Compose `error()`, Android `setError`, iOS announcement). [W3C](https://www.w3.org/TR/WCAG22/#error-identification), [Android 16](https://developer.android.com/about/versions/16/behavior-changes-all)
- **Error suggestion:** if you know how to fix it, say so ("Use format MM/YY"), unless that would weaken security. *SC 3.3.3, AA.* [W3C](https://www.w3.org/TR/WCAG22/#error-suggestion)
- **Legal, financial and data submissions** must be reversible, checked, or have a review step before final submit. *SC 3.3.4, AA.* [W3C](https://www.w3.org/TR/WCAG22/)
- **Redundant entry:** don't make people re-type information they already gave **in the same flow**. Auto-fill it or let them pick it (e.g. a "Billing same as shipping" checkbox). Exceptions: security, essential re-entry, or the old data is no longer valid. *SC 3.3.7, A, new.* [W3C](https://www.w3.org/TR/WCAG22/#redundant-entry)
- **Accessible authentication** (*SC 3.3.8, AA, new*):
  - **No memory or puzzle test** in any login step unless there's an alternative or helper.
  - Allow **password managers and autofill**, and allow **paste** into password and one-time-code fields. Don't split a code into one box per digit unless pasting fills all of them.
  - Biometrics, passkeys and magic links are compliant alternatives.
  - Recognizing objects or the user's own photos is allowed at AA (not at AAA, 3.3.9).
  - A "show password" toggle helps.
  - WCAG2ICT applies this directly to native apps.
  - [W3C](https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum), [Understanding](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html), [WCAG2ICT](https://www.w3.org/TR/wcag2ict-22/)
- **Identify input purpose:** tag fields that collect user data so the system can autofill them. Use iOS `textContentType` (`.username`, `.password`, `.oneTimeCode`, `.emailAddress`…), Android `autofillHints` / Compose `contentType`, and RN `autoComplete` / `textContentType`. *SC 1.3.5, AA.* This also supports 3.3.7 and 3.3.8. Set the right keyboard type (email, number, phone). [W3C](https://www.w3.org/TR/WCAG22/#identify-input-purpose), [W3C mobile mapping §5.1](https://www.w3.org/TR/mobile-accessibility-mapping/) (the platform API names come from my own knowledge and were not re-checked this session)
- **Consistent help:** if help (contact details, chat, FAQ, support bot) appears on several screens, keep it **in the same relative place** every time. It doesn't have to appear on every screen. *SC 3.2.6, A, new.* WCAG2ICT applies it within a "set of software programs". [W3C](https://www.w3.org/TR/WCAG22/#consistent-help), [WCAG2ICT](https://www.w3.org/TR/wcag2ict-22/)
- **No surprise context changes:** changing a control (picker, toggle, typing) must not navigate away or submit by itself unless the user was told first. *SC 3.2.2, A.* [W3C](https://www.w3.org/TR/WCAG22/#on-input), [Flutter checklist](https://docs.flutter.dev/ui/accessibility)
- **Timing:** for every time limit the app sets, the user must be able to turn it off, adjust it to **≥10× the default**, or extend it. Extending means a warning plus **≥20 s** to respond with a simple action, at least **10 times**. Exceptions: real-time events (auctions), essential limits, and limits over **20 hours**. Toasts or snackbars with actions should stay until dismissed, or use the recommended timeout. *SC 2.2.1, A.* [W3C](https://www.w3.org/TR/WCAG22/#timing-adjustable), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)

## 12. Keyboard, switch, voice and focus

- **Everything must work through a keyboard interface.** On mobile that means a hardware keyboard, Switch Control / Switch Access, or Full Keyboard Access. No timing-dependent key presses. *SC 2.1.1, A.* [W3C](https://www.w3.org/TR/WCAG22/#keyboard), [W3C mobile mapping §3.1](https://www.w3.org/TR/mobile-accessibility-mapping/)
- **Focus must be visible** (*2.4.7, AA*) and move in a logical order (*2.4.3, A*). [W3C](https://www.w3.org/TR/WCAG22/#focus-visible)
- **Focus not obscured:** a focused element must not be **completely** hidden by your own content. Common culprits are sticky bottom bars, floating action buttons, cookie or promo banners, mini-players and non-modal sheets. Fix it with scroll padding or insets, or make the overlay modal. *SC 2.4.11, AA, new.* [W3C](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum), [Understanding](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- **Reachable placement:** put key actions where they can be reached in different grips. Don't assume right-handed thumb use. [W3C mobile mapping §3.5](https://www.w3.org/TR/mobile-accessibility-mapping/)

## 13. Cognitive and inclusive basics

- **Plain language:**
  - Use clear, literal words and short sentences.
  - Avoid double negatives.
  - Use one instruction per line.
  - Use familiar units.
  - [W3C COGA (Group Note 2021)](https://www.w3.org/TR/coga-usable/)
- **Familiar design:**
  - Use familiar, consistent patterns and system gestures. Make it obvious what can be tapped: a button shape, a conventional icon *with* a label, underlined links.
  - Show one main task per screen and clear steps in multi-step flows.
  - Let users go back.
  - [W3C COGA](https://www.w3.org/TR/coga-usable/), [W3C mobile mapping §4.5](https://www.w3.org/TR/mobile-accessibility-mapping/), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Don't depend on memory.** Show what users need instead of making them recall it. Save input and avoid timeouts that lose data. Give feedback after every action. [W3C COGA](https://www.w3.org/TR/coga-usable/)
- **Limit interruptions.** Avoid surprise pop-ups and autoplay. Give audio and video start/stop controls. Captions and transcripts are required for prerecorded media with speech (*1.2.x*). [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility), [W3C](https://www.w3.org/TR/WCAG22/)
- **Don't rely on a single sense.** Pair sounds with haptics or visuals, and color with shape or text. [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)

## 14. Pre-ship checklist (agent can run through this)

1. Contrast:
   - All text ≥4.5:1 (≥3:1 only if ≥24pt/dp, or ≥19pt/dp bold).
   - Icons, borders, states and focus indicators ≥3:1.
   - Checked in light, dark, increased contrast, and over images or glass.
2. Nothing is conveyed by color alone (errors, status, charts, links, selected tabs).
3. Max text size works (iOS AX5, Android 200%, plus display size): no clipped or overlapping text, layouts stack, only vertical scrolling.
4. Every tappable thing is ≥44pt / 48dp, or at the very least 24pt/dp with the spacing exception.
5. Every gesture, drag and shake has a single-tap control. Actions fire on lift.
6. Screen reader pass:
   - Every control has a short label with no role word.
   - Visible text appears in the name.
   - Correct role and state; headings marked.
   - Sensible order and grouping; decoration hidden.
   - Custom actions for swipe actions; modals trap focus; status and errors announced.
7. Reduce Motion / Remove animations turns off slides, parallax and auto-play. Nothing flashes more than 3×/s.
8. Rotation works (unless essential). Insets are respected; no sticky bar covers a focused field.
9. Forms:
   - Visible labels, text errors with suggested fixes.
   - Autofill tags set; paste allowed in password and code fields; no re-typing.
   - Biometric or passkey sign-in where possible.
10. Help is in the same place on every screen. Time limits can be extended. No surprise navigation.
11. Automated:
    - iOS: `performAccessibilityAudit`.
    - Android: Compose `enableAccessibilityChecks()` / Espresso `AccessibilityChecks`, plus Scanner.
    - Flutter: `meetsGuideline(...)` ×4.
    - Then manual VoiceOver, TalkBack, Switch Control/Access and Voice Control on real devices.

## 15. Legal context (short)

- **US, state and local government** (ADA Title II, DOJ rule of Apr 2024):
  - Requires **WCAG 2.1 AA** for web content **and mobile apps**.
  - An Interim Final Rule on **20 Apr 2026** moved the deadlines to **26 Apr 2027** (entities with ≥50,000 people) and **26 Apr 2028** (smaller entities and special districts).
  - [ADA.gov](https://www.ada.gov/resources/2024-03-08-web-rule/)
- **US federal agencies** (Section 508): the Revised 508 Standards include **WCAG 2.0 A/AA** by reference for electronic content *and* software. "Software" explicitly includes applications. [Access Board](https://www.access-board.gov/ict/)
- **EU** (European Accessibility Act, Directive 2019/882):
  - Has applied since **28 June 2025** to products and services such as e-commerce, banking, e-books and passenger transport, including their websites and apps. [AccessibleEU (EC)](https://accessible-eu-centre.ec.europa.eu/content-corner/news/eaa-comes-effect-june-2025-are-you-ready-2025-01-31_en), [EC](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en)
  - Organizations mostly use **EN 301 549** to comply. W3C states "the 2026 version of EN 301 549 uses WCAG 2.2". [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/)
  - `[Secondary]` EN 301 549 **V4.1.1** was published around **2 Sep 2026**. Until the EU formally cites it in the Official Journal, the legal "presumption of conformity" baseline may still be V3.2.1 (WCAG 2.1). [Deque](https://www.deque.com/de/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/), [DWT](https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update)
- **Practical takeaway:** **WCAG 2.2 AA** covers all three regimes' technical baselines.

---

## Common mistakes (what agents and designers get wrong most often)

- **Gray placeholder text or light gray body text.** #999 on white is ~2.8:1 and fails. Placeholder text must meet 4.5:1 too.
- **Brand blue or red text on white.** Classic iOS #007AFF on white is 4.02:1 and fails for small text. Either darken it or use it only for large or bold text and icons.
- **Icon-only buttons with no label, or labels like "btn_close_24", "Image", or "Close button".**
- **Label doesn't contain the visible text** (shows "Buy", named "Purchase item"), so Voice Control fails.
- **Hints that name gestures** ("Double tap to open") or repeat the label.
- **Fixed-height rows, buttons and cards** that clip text at AX sizes or 200%. Single-line `lineLimit(1)` / `maxLines = 1` on important text.
- **Using `dp` for text** or `sp` for padding on Android. Disabling font scaling in RN or Flutter "to protect the design".
- **Tiny targets:** 24dp icon buttons packed edge to edge in toolbars, close "×" buttons in corners, and small checkboxes with no padding.
- **Swipe-only actions** (swipe to delete or archive) and drag-only reorder with no button or custom accessibility action.
- **Actions that fire on touch-down;** long-press as the only way to do something.
- **Orientation locked to portrait** with no real need.
- **Red/green status dots, colored chart lines or a red border** as the only sign of an error.
- **Ignoring Reduce Motion:** parallax headers, big spring or zoom transitions, auto-playing hero videos and carousels with no pause.
- **Every element of a list cell read separately** (avatar, name, time, preview = four swipes), or the reverse: merging a row so its inner buttons can't be reached.
- **Toasts or snackbars with actions that disappear after 3–4 s.** Session timeouts with no warning or extension.
- **OTP split into 6 boxes that block paste;** password fields that block paste or autofill; CAPTCHAs with no alternative.
- **Asking for the same address or email twice in one checkout.**
- **Help or contact link that moves around** between screens.
- **Sticky bottom CTA or mini-player covering the focused field;** content under system bars after the edge-to-edge change.
- **Error shown only as color,** or not announced to screen readers; `announceForAccessibility` used for everything (deprecated on Android 16).
- **Relying on automated scanners alone.** They miss reading order, label quality and gesture alternatives. Always do a manual screen reader pass.

## Gaps / could not verify

- **EAA microenterprise exemption** for services (Directive Art. 4(5)): EUR-Lex wouldn't load, so this isn't confirmed here. Check before stating it.
- **EN 301 549 V4.1.1** (Sep 2026, WCAG 2.2): only secondary sources plus W3C's one-line statement. ETSI blocked direct access, and citation in the Official Journal is unconfirmed.
- **Apple Nutrition Labels:** no mandatory date has been published.
- **Platform API names not re-read this session:** Android `getRecommendedTimeoutMillis`, the `ValueAnimator`/"Remove animations" mapping for native Android, iOS `textContentType`, Android `autofillHints`, and Compose `contentType`.
- **WCAG2Mobile** is a draft and gives little extra mobile guidance yet. Re-check for a newer draft.
- **Android 48dp + 8dp spacing** comes from Google's Android Accessibility Help (support.google.com), not developer.android.com.

## Sources

**W3C:**
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [WCAG overview / status / ISO / EN 301 549 note](https://www.w3.org/WAI/standards-guidelines/wcag/) · [Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Understanding 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [Understanding 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) · [Understanding 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) · [Understanding 2.5.4](https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation.html) · [Understanding 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) · [Understanding 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) · [Understanding 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) · [WCAG2ICT (Group Note, 11 Dec 2025)](https://www.w3.org/TR/wcag2ict-22/) · [WCAG2Mobile (Group Draft Note, 6 May 2025)](https://www.w3.org/TR/wcag2mobile-22/) · [Mobile Accessibility mapping (FPWD 2015)](https://www.w3.org/TR/mobile-accessibility-mapping/) · [WCAG 3 Working Draft (10 Sep 2026)](https://www.w3.org/TR/wcag-3.0/) · [WCAG 3 intro](https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/) · [COGA "Making Content Usable"](https://www.w3.org/TR/coga-usable/)

**Apple:**
- [HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) · [HIG VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover) · [HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography) · [HIG Color](https://developer.apple.com/design/human-interface-guidelines/color) · [HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials) · [HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion) · [Accessibility Programming Guide (archived; labels and hints)](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/iPhoneAccessibility/Making_Application_Accessible/Making_Application_Accessible.html) · [SwiftUI accessibility APIs (`accessibilityElement(children:)`, `accessibilityHint`, `accessibilityInputLabels`, `AccessibilityTraits`, `DynamicTypeSize`, `ScaledMetric`, and the environment values `accessibilityReduceMotion`, `accessibilityReduceTransparency`, `colorSchemeContrast`, `legibilityWeight`, `accessibilityDifferentiateWithoutColor`)](https://developer.apple.com/documentation/swiftui) · [performAccessibilityAudit](https://developer.apple.com/documentation/xcuiautomation/xcuiapplication/performaccessibilityaudit(for:_:)) · [XCUIAccessibilityAuditType](https://developer.apple.com/documentation/xcuiautomation/xcuiaccessibilityaudittype) · [Accessibility Nutrition Labels](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels)

**Android:**
- [Make apps accessible](https://developer.android.com/guide/topics/ui/accessibility/apps) · [Principles](https://developer.android.com/guide/topics/ui/accessibility/principles) · [Testing](https://developer.android.com/guide/topics/ui/accessibility/testing) · [Compose semantics](https://developer.android.com/develop/ui/compose/accessibility/semantics) · [Compose merging/clearing](https://developer.android.com/develop/ui/compose/accessibility/merging-clearing) · [Compose traversal](https://developer.android.com/develop/ui/compose/accessibility/traversal) · [Compose API defaults](https://developer.android.com/develop/ui/compose/accessibility/api-defaults) · [Compose a11y testing](https://developer.android.com/develop/ui/compose/accessibility/testing) · [Espresso a11y checks](https://developer.android.com/training/testing/espresso/accessibility-checking) · [Android 14 features](https://developer.android.com/about/versions/14/features) · [Android 16 features](https://developer.android.com/about/versions/16/features) · [Android 16 changes (all apps)](https://developer.android.com/about/versions/16/behavior-changes-all) · [Android 16 changes (API 36)](https://developer.android.com/about/versions/16/behavior-changes-16) · [Android 17 changes (API 37)](https://developer.android.com/about/versions/17/behavior-changes-17) · [Google Android Accessibility Help, touch targets](https://support.google.com/accessibility/android/answer/7101858) · [Google Android Accessibility Help, contrast](https://support.google.com/accessibility/android/answer/7158390) · [Google Android Accessibility Help, color correction](https://support.google.com/accessibility/android/answer/6151850)

**React Native:**
- [Accessibility](https://reactnative.dev/docs/accessibility) · [AccessibilityInfo](https://reactnative.dev/docs/accessibilityinfo) · [Text](https://reactnative.dev/docs/text)

**Flutter:**
- [Accessibility](https://docs.flutter.dev/ui/accessibility) · [Accessibility testing](https://docs.flutter.dev/ui/accessibility/accessibility-testing) · [Semantics](https://api.flutter.dev/flutter/widgets/Semantics-class.html) · [MediaQueryData](https://api.flutter.dev/flutter/widgets/MediaQueryData-class.html) · [AccessibilityFeatures](https://api.flutter.dev/flutter/dart-ui/AccessibilityFeatures-class.html) · [MediaQuery](https://api.flutter.dev/flutter/widgets/MediaQuery-class.html) · [SemanticsService](https://api.flutter.dev/flutter/semantics/SemanticsService-class.html)

**Legal:**
- [ADA.gov Title II web rule](https://www.ada.gov/resources/2024-03-08-web-rule/) · [US Access Board ICT (Section 508)](https://www.access-board.gov/ict/) · [AccessibleEU (European Commission)](https://accessible-eu-centre.ec.europa.eu/content-corner/news/eaa-comes-effect-june-2025-are-you-ready-2025-01-31_en) · [European Commission EAA page](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en)

**Secondary:**
- [Deque on EN 301 549 V4.1.1](https://www.deque.com/de/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/) · [DWT, EAA ICT standards update](https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update) · [Android Developers Blog, Android 16 Beta 3 (outline text)](https://android-developers.googleblog.com/2025/03/the-third-beta-of-android-16.html)
