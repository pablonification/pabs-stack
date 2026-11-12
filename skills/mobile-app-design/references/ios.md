# iOS & iPadOS: Apple HIG rules you can check (as of 2026-10-31)

Read this when the app runs on iPhone or iPad — native (SwiftUI/UIKit) or cross-platform (React Native, Flutter, Expo) shipping to iOS. Built from Apple primary sources only: HIG pages (last-update dates in the Sources list), WWDC25/WWDC26 session transcripts, and Apple developer docs.

Each bullet gives the rule, any number, a short *why*, and a source tag (full URLs at the bottom). Tags: **[26]** = came in with Liquid Glass (iOS 26, June 2025). **[27]** = iOS 27 / WWDC26 (June 2026) or later. **[DUO]** = iPhone Duo, the folding iPhone (Sept 2026). **[UNVERIFIED]** = not confirmed in a primary source.

If the project targets an older iOS (check the deployment target), skip [26]/[27] features or gate them with `if #available`. The older flat-bar look is still fine there; the principles, numbers and patterns below mostly hold.

**Contents:** 0 What changed recently · 1 Principles · 2 Liquid Glass · 3 Layout · 4 Navigation (tab bars, push vs modal, sheets) · 5 Buttons, alerts, menus · 6 Typography (text-style table) · 7 Color & Dark Mode · 8 Touch targets · 9 Gestures · 10 Feedback, loading, motion · 11 Lists, search, empty states, input · 12 SF Symbols · 13 App icons · 14 Onboarding, permissions, notifications · 15 SwiftUI snippets · 16 Common mistakes · 17 Unconfirmed · Sources

---

## 0. What changed recently (read this first)

- **iOS 26 (June 2025): Liquid Glass.** Controls and navigation now float in their own glass layer above the content. Tab bars float at the bottom. Sidebars are inset and made of glass. A "scroll edge effect" replaces bar backgrounds and divider lines. System colors were retuned. Text in alerts and onboarding is bolder and left-aligned. Shapes are concentric (nested corners share a center). App icons are layered (Icon Composer) and come in default, dark, clear, and tinted versions. [meet-glass] [new-design]
- **Dec 2025:** HIG tightened the Liquid Glass rules for color, buttons, toolbars, and tab bars. The Dynamic Type tables gained an "emphasized weight" column. [whats-new]
- **Mar 2026:** In sheets, Cancel goes on the leading side and Done on the trailing side of the top toolbar. [sheets]
- **WWDC26 / iOS 27 (June 2026): Liquid Glass stays, with a refined look.** Apps get the new look with no code changes. People can now adjust how tinted the glass looks with a system setting, so test with it. [swiftui-27]
  - **iPhone apps are fully resizable** (iPhone Mirroring on Mac, iPhone apps on iPad). Base layout on size class or the space you're given, never on device type or orientation. The UIScene lifecycle is now required when building with the latest SDK. Without it, the app won't launch. [uikit-27]
  - **New bar APIs:** a "prominent" tab role (one special tab at the bottom trailing edge, like a shopping cart), toolbar item visibility priority, `ToolbarOverflowMenu`, `topBarPinnedTrailing`, navigation bars that shrink away on scroll, and iPhone apps can opt into a sidebar. The `.automatic` scroll edge style now has its own look, so re-check any `.soft` override. [swiftui-27] [uikit-27]
  - **HIG:** "Design principles" page is back (8 principles). Search guidance was rewritten, and tab bars, sidebars, menus, scroll edge effects, and app icons were updated. SF Symbols 8 beta and Icon Composer 2 beta shipped. [whats-new] [principles]
- **Sept 2026: iPhone Duo (folding iPhone).** New HIG page. On the outer display, toolbars and tab bars move to the side edge. The Layout page was rewritten: its iOS-specific section is now empty, and it points to Xcode's Device Hub for testing. [duo] [layout]
- **Oct 2026:** App icons can be a bitmap or an Icon Composer file. Gestures page added touch input on Mac. [app-icons] [gestures]

## 1. Core principles (reintroduced June 2026), as checks

- **Purpose:** every feature costs people time, attention, and trust. Cut what doesn't serve the main job. [principles] [wwdc26-250]
- **Agency:** don't lock people into flows. Any guided flow, like onboarding, must be easy to skip or exit. Make actions undoable, and confirm only the big, hard-to-reverse ones. [principles]
- **Responsibility:** ask for personal data only when it's needed, and say why. For AI features, plan for wrong output and add safeguards (previews, confirmations, disclaimers), or drop the feature if the risk is too high. [principles] [wwdc26-250]
- **Familiarity:** things that look the same must act the same. Use standard metaphors for standard actions (a trash can means delete, nothing else). Keep actions in the same place across screens. [principles] [wwdc26-250]
- **Flexibility:** support Dynamic Type, Dark Mode, VoiceOver, keyboard, voice, and every window size. [principles]
- **Simplicity:** "Simplicity isn't minimalism." Hiding everything in one menu isn't simple. Use plain words and clear hierarchy, so the most important thing is the most obvious one. [principles]
- **Craft:** taps respond right away, scrolling is smooth, icons line up, and the layout survives rotation and resizing. [wwdc26-250]
- **Delight:** "Don't mistake delight for decoration." Pick the emotion you want people to feel; don't add confetti for its own sake. [principles]

## 2. Liquid Glass: the current design language

- **Two layers.** The content layer holds your stuff. The Liquid Glass layer holds controls and navigation (tab bars, toolbars, sidebars, sheets, menus, alerts) and floats on top. *Why:* content gets the whole screen and controls stay readable. [materials]
- **No glass in the content layer.** Don't put it on list rows, cards, or backgrounds; use standard materials there (ultra-thin, thin, regular, thick). The one exception: sliders and toggles briefly turn to glass while touched. [materials] [meet-glass]
- **Never stack glass on glass.** Things sitting on glass use fills, transparency, or vibrancy, not a second glass layer. [meet-glass]
- **Use glass sparingly on custom controls.** Limit it to the most important ones. Standard components get glass automatically. *Why:* too much glass distracts from content. [materials]
- **Regular vs clear glass.** Use regular for almost everything, including anything with lots of text (alerts, sidebars, popovers). Use clear only over photos or video, when what sits on it is bold and bright. If the background is bright, add a dark dimming layer at about **35% opacity**. Never mix the two in one view. [materials] [meet-glass]
- **Color on glass.** Glass has no color of its own. Tint only the primary action or a status indicator, and tint the background, not the label. Don't tint several controls. Put brand color in the content layer, where it scrolls under the glass. [color] [branding] [meet-glass]
- **Colorful content means plain bar labels.** If your content is bright and colorful, leave tab bar and toolbar labels in their default single color. [tab-bars] [toolbars] [color]
- **Remove custom bar backgrounds, borders, and solid fills behind controls.** Separate controls from content with the scroll edge effect, and show hierarchy through grouping. [toolbars] [new-design] [layout]
- **Scroll edge effect:** use it only where scrolling content passes under floating controls, one per view. Prefer `.automatic`. It's not decoration. [scroll-views]
- **Go edge to edge.** Full-screen backgrounds extend under tab bars, toolbars, and sidebars. To mirror artwork under a sidebar, use the background extension effect, and keep text and controls out of the mirrored area. [layout] [sidebars] [new-design]
- **Check the resting state.** At the top of a screen, at launch, busy or same-colored content must not sit behind controls. [color] [meet-glass]
- **Concentric shapes.** There are 3 shape types: fixed radius, capsule (radius = half the height), and concentric (radius = parent radius minus padding). Nested corners must be concentric. On iPhone, a button near the screen edge should be a capsule with extra margin. [new-design]
- **Supply both light and dark colors even if your app only ships one appearance.** Glass flips between light and dark based on what's behind it. [color]
- **Test with accessibility settings.** Reduce Transparency makes glass frostier; Increase Contrast makes it black or white with a border; Reduce Motion removes the stretchy effects. System glass handles all three automatically, custom glass may not. [meet-glass]

## 3. Layout and adaptivity

- **Lay out by size class** (compact or regular, width and height), not by device type or orientation. In iOS 27, orientation is only a preference and device type means nothing for layout. *Why:* an app can be any size now. [layout] [uikit-27]
- **Plan for every size class combination**, and avoid fixed widths. In iOS 27 an iPhone app can sit in a freely resizable window. [layout] [uikit-27] [duo]
- **Keep features the same at every size.** Change only how much is visible, for example tab bar on narrow screens and sidebar on wide ones, or items moving into an overflow menu. [layout]
- **Respect safe areas.** They keep content clear of the Dynamic Island, status bar, home indicator, bars, and on iPhone Duo the camera and fold. Only backgrounds should extend past them. [layout] [duo]
- **Use system layout margins and the readable content guide** instead of hard-coded padding. The readable guide caps line length for text. Apple doesn't publish the margin numbers in the current HIG. 16 pt (compact) and 20 pt (regular) are commonly seen defaults **[UNVERIFIED]**. [margins] [readable]
- **Visual order:** most important at the top and leading side. Align things so they're easy to scan, indent to show hierarchy, group related items, and reveal detail progressively. [layout]
- **Dynamic Type layout:** at large sizes, side-by-side items stack vertically, rows grow taller, text wraps instead of truncating, and columns reduce. [typography] [layout]
- **Test the extremes first:** smallest and largest layouts, then other languages and text sizes. Xcode 27 Device Hub and Previews have a resize mode. [layout] [uikit-27]
- **Full-screen artwork:** scale it to fill. Don't change its aspect ratio. [layout]
- **Resizing must be undoable.** When the size goes back, the layout goes back to how it was. [ipad-25]
- **iPad windows:** in windowed mode, window controls sit at the leading edge of the toolbar, so move leading toolbar buttons inward when they appear. Don't build custom window frames. Support multiple windows. [windows]
- **Home indicator:** it auto-hides, and one swipe exits. Keep that. Only full-screen games should defer system gestures (needing two swipes). [full-screen]
- **[DUO] iPhone Duo:**
  - Build to resize. A compact-width layout (outer display) plus a regular-width one (inner display) covers every pose. Don't redesign per pose. [duo]
  - Leave the system's side placement of toolbars and tab bars alone. Give every toolbar item both a title and a symbol, prefer symbols over text buttons, and set a visibility priority on frequent items. [duo]
  - Use the system overflow menu, and use the ellipsis symbol only for overflow. Grids should have an even number of columns. Keep layout changes small as the device folds. Use `ReservedRegion` to keep custom content off the fold and camera. [duo]

## 4. Navigation

### Tab bars
- **Tabs are for top-level sections, not actions.** For actions, use a toolbar. [tab-bars]
- **Keep the tab bar visible on every section screen.** The only exception is a modal covering it. *Why:* people lose track of where they are. [tab-bars]
- **Count: 5 or fewer on iPhone.** With 6 or more, iPhone shows 4 plus a "More" tab, which hides content, so avoid it. On iPad, if people can customize tabs, start with 5 or fewer. [tab-bars] [uitabbar]
- **Never disable or hide a tab.** If a section is empty, explain why inside it. [tab-bars]
- **Label every tab,** ideally with one word, and use filled SF Symbols. [tab-bars] [sf-symbols]
- **Badges only for critical info.** [tab-bars]
- **iOS:** the tab bar floats over content at the bottom on glass. It can shrink on scroll when there's an accessory, like a mini player. Search can be its own tab at the trailing end. [tab-bars]
- **Bottom accessory is for app-wide features only** (like a media player), not for screen-specific actions like Checkout. [new-design]
- **[27] Prominent tab:** only one tab gets the special look (set apart at the bottom trailing edge). If none is set, a search tab may get it. [tabrole-prominent] [swiftui-27]
- **iPad:** the tab bar sits near the top and can turn into a sidebar. If unsure, start with a tab bar. [tab-bars] [ipad-25]

### Push navigation and toolbars ("navigation bar" now lives on the Toolbars page)
- **Push to drill into a hierarchy.** Use the standard Back button (a chevron, never the word "Back") and keep the swipe-from-edge to go back. A custom gesture can add to the Back button but never replace it. [toolbars] [gestures] [ios]
- **Title every screen.** Keep it short (under **15 characters**) and never the app name. Use a large title on top-level scrolling screens; it shrinks as people scroll. [toolbars]
- **Toolbar groups:** at most **3**. Group by function and how often it's used, with navigation on the leading side and the primary action on the trailing side. Don't put a text button in the same group as a symbol button, because they look like one button. [toolbars] [new-design]
- **One primary action** (Done, Submit), using the prominent style, on the trailing side. On iOS this is usually a tinted checkmark. [toolbars] [new-design]
- **Prefer plain system symbols without borders.** Use text only when no symbol is clear (Edit, Select). [toolbars] [new-design]
- **Extra actions go in a More (ellipsis) menu.** Don't add your own overflow menu where the system already makes one. [toolbars]
- **[27]** Give frequent items high visibility priority, pin must-keep items with `topBarPinnedTrailing`, and put rarely used ones in `ToolbarOverflowMenu`. [swiftui-27] [pinned] [overflow]
- **In lists:** a chevron (disclosure indicator) means "drill in." An info button only shows details and never navigates. [lists]

### Sidebars and split views
- **iPad:** try a tab bar first. Use a sidebar for complex apps. The `sidebarAdaptable` style lets people switch between the two; for a sidebar only, use `NavigationSplitView`. [sidebars]
- **No more than 2 levels in a sidebar.** For deeper content, use a 3-column split view. People can hide the sidebar (edge swipe), but don't hide it by default. [sidebars]
- **Split views only in regular width.** Highlight the current selection in each pane. [split-views]
- **[27] iPhone sidebar (opt-in):** it shows only when there's room, with no toggle. When it can't show, reach nested content another way. [uikit-27]

### Push or modal?
- **Push** when the screen is part of the hierarchy. **Modal** only for a short, self-contained task that benefits from focus (compose, edit, pick something) or for critical information. [modality]
- **A modal needs an obvious exit:** a button in the top toolbar plus swipe down. [modality] [sheets]
- **Confirm before losing work.** If dismissing would throw away what someone wrote, show an action sheet with save and discard options. [modality] [sheets]
- **One modal at a time.** Close the first sheet before opening another. Only an alert may sit on top, and never two alerts at once. [modality] [sheets]
- **Don't build an app inside a modal.** If a modal needs subviews, give it a single path, with no buttons that could be mistaken for dismiss. Title the modal with its task. [modality]
- **Sheet buttons:** Cancel on the leading side, Done on the trailing side. Always pair Done with Cancel or Back, and never show all three. [sheets]
- **Sheet heights:** large is full and medium is about half. Add medium for progressive disclosure (like the share sheet); use only full height for writing (like Mail compose). Show a grabber on resizable sheets. [sheets]
- **Full-screen modal** for media, camera, and multi-step editing. [sheets] [modality]
- **iPad:** use form or page sheets. Popovers only in regular width; in compact width, use a sheet. [sheets] [popovers]
- **Nonmodal sheet** for tools that change the screen behind while open (like Notes formatting). [sheets]
- **Popovers:** one at a time, never for warnings, and save work if they close automatically. [popovers]

## 5. Buttons, alerts, action sheets, menus

- **Hit area at least 44×44 pt.** Custom buttons need a pressed state. [buttons] [a11y]
- **1 or 2 prominent buttons per view, max.** Mark the preferred option by style, not size. [buttons]
- **Button text:** starts with a verb, title case ("Add to Cart"). [buttons]
- **Roles:** primary uses the accent color, destructive uses red, plus cancel. Never make a destructive button the primary one. [buttons]
- **Slow action:** show a spinner inside the button and change its label ("Checkout" becomes "Checking out…"). [buttons]
- **Alerts** are rare and only for critical, actionable info.
  - Not for plain information, not for common undoable actions, never at launch. [alerts]
  - Title: specific (not "Error"), at most 2 lines. Up to **3** buttons with 1–2 word verb titles. Use "OK" only for purely informational alerts, and always name the cancel button "Cancel". [alerts]
  - Default button goes on the trailing side or top; Cancel on the leading side or bottom. Use the destructive style only for destruction people didn't intend. Avoid alerts long enough to scroll. [alerts]
- **Action sheet / confirmation dialog:** for choices tied to an action someone just started (like discard or save a draft). Destructive option at the top, Cancel at the bottom, short one-line title, no scrolling. In iOS 26 it grows out of the button that opened it, so anchor it there. [action-sheets] [new-design]
- **Menus:**
  - Labels start with a verb, use title case, and drop "a/an/the". Most-used items first. Group with separators. Add "…" when more input follows. [menus]
  - Submenus only 1 level deep, with about 5 items or fewer. Dim unavailable items instead of removing them. Give icons to every item in a group or none. [menus]
  - **[27]** Menu-bar menus on iPad and Mac show few icons by default. [uikit-27]
- **Context menus:**
  - Keep them short, with about 3 groups max. Hide unavailable items (don't dim them). Destructive items go last, styled red. [context-menus]
  - Every item must also be reachable elsewhere in the UI. Don't give one item both a context menu and an edit menu. [context-menus]
- **Action sheet vs menu:** an action sheet appears because of something the person did; a menu appears because they chose to open it. [action-sheets]
- **Segmented control:** about **5** segments max on iPhone. Use text or icons, not both. Labels are nouns. [segmented]
- **Switch:** only inside list rows. Elsewhere, use a button that toggles. [toggles]

## 6. Typography

- **System fonts:** SF Pro (sans serif) and New York (serif). Don't bundle system fonts; use `Font.Design`. [typography]
- **iOS/iPadOS default size 17 pt, minimum 11 pt.** Avoid Ultralight, Thin, and Light weights. [typography] [a11y]
- **Use the built-in text styles** so Dynamic Type works for free. Default ("Large") sizes:

| Style | Weight | Size / leading (pt) | Emphasized |
|---|---|---|---|
| Large Title | Regular | 34 / 41 | Bold |
| Title 1 | Regular | 28 / 34 | Bold |
| Title 2 | Regular | 22 / 28 | Bold |
| Title 3 | Regular | 20 / 25 | Semibold |
| Headline | Semibold | 17 / 22 | Semibold |
| Body | Regular | 17 / 22 | Semibold |
| Callout | Regular | 16 / 21 | Semibold |
| Subhead | Regular | 15 / 20 | Semibold |
| Footnote | Regular | 13 / 18 | Semibold |
| Caption 1 | Regular | 12 / 16 | Semibold |
| Caption 2 | Regular | 11 / 13 | Semibold |

- **Plan for huge text.** At the largest accessibility size (AX5), Body is **53 pt** and Large Title is 60 pt. Support at least **200%** text enlargement. [typography] [a11y]
- **At large sizes:** keep truncation to a minimum (show as much at AX sizes as at the largest standard size), grow icons with the text, keep the hierarchy stable, and stack instead of squeeze. [typography]
- **Use few typefaces.** Custom fonts must support Dynamic Type and Bold Text. A custom headline font with the system font for body text works well. [typography] [branding]
- **Text of 3 or more lines:** avoid tight line spacing. [typography]
- **[26]** System type is bolder and left-aligned in alerts and onboarding. Follow suit. [new-design]

## 7. Color, Dark Mode, materials, contrast

- **Use semantic system colors:**
  - Text: `label`, `secondaryLabel`, `tertiaryLabel`, `quaternaryLabel`, `placeholderText`, `link`.
  - Backgrounds: `systemBackground` (primary, secondary, tertiary). For grouped lists, use `systemGroupedBackground` (primary, secondary, tertiary). Primary is the whole view, secondary groups inside it, tertiary groups inside those.
  - Lines: `separator`, `opaqueSeparator`. [color]
- **Never hard-code system color values** (Apple changes them between releases), and don't repurpose them (no separator color for text). [color]
- **Custom colors need light, dark, and increased-contrast versions** (an asset catalog color set). [color] [dark]
- **Follow the system appearance.** No in-app light/dark switch; always-dark is OK only for media apps. [dark]
- **Dark Mode has base and elevated backgrounds.** Custom backgrounds break this layering. [dark]
- **Contrast:** at least **4.5:1** for text up to 17 pt; at least **3:1** for 18 pt and up or bold. Aim for **7:1** with custom colors, especially small text. Check light, dark, and Increase Contrast. [a11y] [dark]
- **System grays aren't automatically AA.** Measured with `scripts/contrast.py`: `secondaryLabel` (#3C3C43 at 60%) on white is about **3.4:1**, and `systemGray` #8E8E93 on white is **3.3:1** — fine for large or supplementary text, below 4.5:1 for small essential text. Use `label` for anything people must read, and keep secondary styles for metadata.
- **Never use color alone** to carry meaning. Add a shape, icon, or label. [color] [a11y]
- **One color, one meaning.** Don't use your tint color on text that isn't interactive. [color]
- **Accent color sparingly:** primary actions, status, the selected tab. [branding]
- **Standard materials:** 4 thicknesses (ultra-thin, thin, regular, thick). Use vibrant label colors on them, and no quaternary label on thin or ultra-thin. [materials]
- **Dark Mode images:** slightly darken white backgrounds in images so they don't glow. [dark]

## 8. Touch targets and spacing

- **Controls: 44×44 pt by default, 28×28 pt absolute minimum** on iOS/iPadOS. [a11y] [buttons]
- **Spacing:** about **12 pt** around controls with a visible border or background, about **24 pt** around borderless ones. *Why:* fewer wrong taps. [a11y]
- **Grow the tap area, not the visuals.** [gestures]
- **Reach:** frequent controls belong in the middle or bottom of the screen. Put search at the bottom when there's room. [ios] [search-fields]

## 9. Gestures

- **Standard gestures keep their standard meaning:** tap selects or activates, swipe reveals actions, dismisses, or scrolls, drag moves, touch and hold reveals more (context menu), double tap zooms, pinch zooms, rotate rotates. Don't reuse them for actions unique to your app. [gestures]
- **iOS system gestures you must not clash with:** 3-finger swipe (undo/redo), 3-finger pinch (copy/paste), shake (undo), 4-finger swipe on iPad (switch apps), plus the screen-edge swipes (Home, Control Center, back). [gestures] [full-screen]
- **Custom gestures** only for frequent, specialized tasks. They must be easy to discover and never the only way to do something. Always offer an on-screen button too. [gestures] [a11y]
- **Show when a gesture is unavailable** (locked item, disabled button), so people don't think the app froze. [gestures]
- **No scroll view inside another scroll view going the same direction.** Horizontal inside vertical is fine. [scroll-views]

## 10. Feedback: haptics, progress, loading, motion

- **Haptics have fixed meanings:**
  - Notification: success, warning, error.
  - Impact: light, medium, heavy, rigid, soft.
  - Selection: a value is changing.
  - Standard controls (switches, sliders, pickers) already play them. Keep haptics short, consistent, optional, and paired with something visual. Don't overuse them. [haptics]
- **Progress:**
  - Use a determinate bar (shows how far along) when you can, and pace it honestly. Keep it moving. Don't switch between a spinner and a bar. [progress]
  - Skip vague words like "Loading". Offer Cancel when it's safe, and Pause too if canceling loses work. [progress]
- **Pull to refresh** plus automatic updates. Add a refresh title only if it says something useful (like the last update time). [progress]
- **Loading:** show something right away (placeholders), and let people do other things meanwhile. [loading]
- **Launch screen:** nearly identical to the first screen. No text, logo, or ads. Match the current orientation and appearance. On relaunch, restore where people left off. [launching]
- **Status belongs inline,** not in alerts. Confirm only important completions (like a payment). Warn only about unexpected, irreversible loss. Explain why something can't be done. [feedback]
- **Motion:**
  - Purposeful, brief, and interruptible. Don't animate frequent interactions. [motion]
  - Respect Reduce Motion: fades instead of slides, less bounce, no zooming or blurring transitions. [motion] [a11y]
- **No auto-dismissing views on a timer,** and no autoplaying media without controls. [a11y]

## 11. Lists, search, empty states, text input

- **Lists** for text; collections (grids) for images or items of varied size. Grouped style uses headers and footers. [lists]
- **Selection:** a row that navigates stays highlighted (in split views); a row that sets an option flashes, then shows a checkmark. [lists]
- **No A–Z index** if rows have chevrons on the trailing side (they'd collide). Keep row text short; truncate in the middle when names differ at the end. [lists]
- **Search placement on iOS:**
  - A tab: standard style for browsing, or button style for jumping straight into typing.
  - A bottom toolbar: preferred when there's room.
  - A top toolbar: when the bottom is busy, like Wallet's passes.
  - Inline above the list it filters. [search-fields] [search-26]
- **Search behavior:** one main place for search. Results update as people type. Show recent searches and suggestions. Make it clear what's being searched. Scope bars start broad. Let people clear their search history. [searching] [search-fields]
- **Empty states:** say why it's empty and what to do next, with a button if possible. Never remove the tab. In SwiftUI, use `ContentUnavailableView` (it has a ready-made `.search` version). [writing] [tab-bars] [cuv]
- **Errors:** show them next to the problem, without blame, and say how to fix it ("Choose a password with at least 8 characters"). No "oops", no "we". [writing]
- **Text fields:** placeholder text plus a separate label. Secure fields for passwords. The right keyboard type. A Clear button. Prefer choosing from a list over typing. [text-fields]
- **Pickers** appear next to the field being edited, not on a new screen. **Page controls:** about **10** dots max, centered at the bottom. [pickers] [page-controls]

## 12. SF Symbols and interface icons

- **Use SF Symbols for interface icons.** They scale with Dynamic Type and match text weight (9 weights, 3 scales). Don't use them in app icons or logos. [sf-symbols]
- **Filled symbols in tab bars, outlines in toolbars** (the system often picks for you). [sf-symbols]
- **Standard symbols for common actions:** share `square.and.arrow.up`, delete `trash`, done `checkmark`, cancel/close `xmark`, more `ellipsis`, add `plus`, compose `square.and.pencil`, search `magnifyingglass`, filter `line.3.horizontal.decrease`, undo `arrow.uturn.backward`. [icons]
- **Text beats an unclear icon.** A pencil might read as "edit" or "annotate", so label Select or Edit with text. Within a related group, show the icon once and let text do the rest. [new-design]
- **Variable color** shows change (signal strength), not depth. Animate symbols only with a clear purpose. [sf-symbols]
- **Custom symbols:** start from Apple's template and give them accessibility labels. [sf-symbols]

## 13. App icons

- **1024×1024 px square, with unmasked layers** (the system rounds the corners). Icon Composer's layered format is preferred; a plain bitmap gets split into layers automatically. [app-icons]
- **Appearances:** default, dark, clear (light/dark), tinted (light/dark). The system generates any you skip. Keep the core look the same in all of them. [app-icons]
- **Keep it simple:** few shapes, centered. Text only if it's essential. No photos or UI screenshots, no hand-made shadows, blurs, or highlights (the system adds those), no Apple hardware. [app-icons]
- **Alternate icons** need their own dark, clear, and tinted versions. [app-icons]

## 14. Launch, onboarding, permissions, notifications

- **Onboarding:**
  - Optional, short, and hands-on. Prefer small tips in context (TipKit) over a long tour. [onboarding]
  - If someone skips it, don't show it again, but keep it findable. No license text. Postpone setup steps. [onboarding]
  - Ask for ratings or purchases only after people have used the app. [onboarding]
- **Permission timing:** ask when the feature is first used, not at launch, unless the app can't work without it (like location for a navigation app). [privacy] [onboarding]
- **Purpose string** (for example `NSCameraUsageDescription`): one specific, active sentence in sentence case, ending with a period. Good: "The app records during the night to detect snoring sounds." Bad: "Microphone access is needed for a better experience." [privacy] [camera-key]
- **Screen before the system permission prompt:** exactly one button labeled "Continue" or "Next" (never "Allow"), and no close or cancel. For tracking requests: no rewards and no fake alerts, or App Review will reject the app. [privacy]
- **Location button** for one-time location use. **Sign-in:** passkeys or Sign in with Apple; store secrets in the keychain. [privacy]
- **Notifications:**
  - Marketing notifications need explicit opt-in plus an in-app setting to change it. [managing-notif]
  - "Time Sensitive" is only for events happening now or within an hour, and never for marketing. [managing-notif]
  - No duplicate notifications, no sensitive info, no app name in the text. Show errors in alerts, not notifications. [notifications]

## 15. SwiftUI pointers that make the rules easy

```swift
// Type and color: Dynamic Type and Dark Mode for free
Text("Title").font(.headline)                 // text styles, never fixed sizes
Text("Detail").foregroundStyle(.secondary)    // semantic colors
@ScaledMetric var iconSize = 24.0             // custom sizes that follow Dynamic Type
@Environment(\.horizontalSizeClass) var hSize // layout by size class, not device type
@Environment(\.accessibilityReduceMotion) var reduceMotion

// Navigation
TabView {
    Tab("Home", systemImage: "house.fill") { HomeView() }
    Tab(role: .search) { SearchView() }            // dedicated search tab
}
.tabViewStyle(.sidebarAdaptable)                   // iPad: tab bar <-> sidebar
.tabBarMinimizeBehavior(.onScrollDown)             // [26]
.tabViewBottomAccessory { MiniPlayer() }           // app-wide features only

// Sheet with standard buttons
.sheet(isPresented: $showEditor) {
    NavigationStack { Editor()
        .toolbar {
            Button(role: .close) { dismiss() }     // system xmark
            Button(role: .confirm) { save() }      // tinted checkmark, trailing
        }
    }
    .presentationDetents([.medium, .large])
    .presentationDragIndicator(.visible)
    .interactiveDismissDisabled(hasUnsavedChanges) // then confirm before discarding
}
.confirmationDialog("Discard draft?", isPresented: $ask) {
    Button("Discard", role: .destructive) { discard() }
}

// Feedback, empty states, targets
.sensoryFeedback(.success, trigger: savedCount)
ContentUnavailableView.search                      // "no results" state
Button { } label: { Image(systemName: "plus") }
    .frame(minWidth: 44, minHeight: 44).contentShape(.rect)
    .accessibilityLabel("Add item")                // icon-only needs a label

// Liquid Glass: only on custom controls in the control layer
.buttonStyle(.glassProminent)                      // primary action
myControl.glassEffect(.regular.interactive())      // group several in GlassEffectContainer
```

Notes:
- Let standard bars, sheets, and menus draw their own glass; don't add `.background` to them. [glass-doc] [toolbars]
- iOS 27 adds `Tab(role: .prominent)`, `ToolbarOverflowMenu`, and `.topBarPinnedTrailing`. Check availability before using them. [tabrole-prominent] [overflow] [pinned]

## 16. Common mistakes (check every screen for these)

1. Custom background colors or blur on tab bars and toolbars, which fights Liquid Glass. Delete them. [toolbars] [new-design]
2. Glass on list rows or cards, or glass stacked on glass. [materials] [meet-glass]
3. Every toolbar button tinted with the brand color. Tint only the one primary action. [color] [meet-glass]
4. Hard-coded font sizes (`.system(size: 15)`) that ignore Dynamic Type, or layouts that clip at AX sizes. [typography]
5. Hard-coded hex colors with no dark or high-contrast versions; white cards on a white background in Dark Mode. [color] [dark]
6. Layout decisions based on `UIDevice.current.userInterfaceIdiom`, screen bounds, or orientation. This breaks in iOS 27 resizable windows and on iPhone Duo. [uikit-27] [duo]
7. Ignoring safe areas: content under the Dynamic Island or home indicator. [layout]
8. Tap targets smaller than 44 pt (tiny "x" buttons, icon-only links). [a11y]
9. Hiding the tab bar on pushed screens, or more than 5 tabs on iPhone. [tab-bars] [uitabbar]
10. Using tabs for actions (a "+" tab) instead of a toolbar button. [tab-bars]
11. A "Back" text button, or a custom back button that breaks swipe-to-go-back. [toolbars] [gestures]
12. Sheets with no Cancel, Done with no Cancel, or swipe-down that silently throws away typed content. [sheets] [modality]
13. Sheet opening on top of a sheet, or a popover on iPhone (compact width). [sheets] [popovers]
14. Alerts for success messages, at launch, or titled "Error" with an "OK" button. [alerts]
15. Permission prompts at first launch, before people understand the app; vague purpose strings. [privacy]
16. Launch screen used as a branded splash with logo and text. [launching] [branding]
17. Spinner with no context for long tasks; blank screens while loading instead of placeholders. [progress] [loading]
18. Color as the only signal (red/green status with no icon or text). [color] [a11y]
19. Custom gestures with no button alternative, or edge swipes that clash with system gestures. [gestures]
20. Icon-only buttons with no accessibility label; custom icons where a standard SF Symbol exists. [icons] [sf-symbols]
21. Empty screens with no explanation or next step. [writing]
22. A text button sitting next to an icon button in one toolbar group (reads as one button). [toolbars]

## 17. Gaps and things I could not confirm

- **Standard margins:** the current HIG gives no numbers. The 16/20 pt figures are commonly observed, not stated by Apple. Use system margins instead.
- **iOS-specific layout rules** (like portrait/landscape advice and device size tables) were removed from the Layout page in Sept 2026. I couldn't find where, or whether, they moved. The device specs may now live only in Apple Design Resources.
- **iOS 27 visual details:** sessions confirm a "refined" Liquid Glass look and a user setting for glass tint, but no HIG page describes exactly what changed. The SwiftUI name `toolbarMinimizeBehavior` comes from the WWDC26 transcript only; its doc page wasn't found.
- **SF Symbols 8:** the beta shipped June 2026, but the HIG page still describes SF Symbols 7 (last updated July 2025).
- **Empty states:** no dedicated HIG page. The guidance comes from the Writing and Tab bars pages plus the `ContentUnavailableView` docs.
- **Tab count:** the HIG gives no hard max. "5 on iPhone" comes from UIKit's documented More-tab behavior (6 or more tabs means 4 plus More).
- **iPhone Duo** is a brand-new device (Sept 2026). Its rules come from one HIG page and haven't had real-world testing yet.

## Sources (fetched 2026-10-31; HIG "last updated" in parentheses)

HIG pages (base: https://developer.apple.com/design/human-interface-guidelines/):
[principles]: https://developer.apple.com/design/human-interface-guidelines/design-principles "Design principles (2026-06-08)"
[layout]: https://developer.apple.com/design/human-interface-guidelines/layout "Layout (2026-09-09)"
[duo]: https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo "Designing for iPhone Duo (2026-09-09)"
[ios]: https://developer.apple.com/design/human-interface-guidelines/designing-for-ios "Designing for iOS"
[materials]: https://developer.apple.com/design/human-interface-guidelines/materials "Materials (2025-09-09)"
[color]: https://developer.apple.com/design/human-interface-guidelines/color "Color (2025-12-16)"
[dark]: https://developer.apple.com/design/human-interface-guidelines/dark-mode "Dark Mode (2024-08-06)"
[typography]: https://developer.apple.com/design/human-interface-guidelines/typography "Typography (2025-12-16)"
[a11y]: https://developer.apple.com/design/human-interface-guidelines/accessibility "Accessibility (2025-06-09)"
[tab-bars]: https://developer.apple.com/design/human-interface-guidelines/tab-bars "Tab bars (2026-06-08)"
[toolbars]: https://developer.apple.com/design/human-interface-guidelines/toolbars "Toolbars (2025-12-16)"
[sidebars]: https://developer.apple.com/design/human-interface-guidelines/sidebars "Sidebars (2026-06-08)"
[split-views]: https://developer.apple.com/design/human-interface-guidelines/split-views "Split views (2025-06-09)"
[windows]: https://developer.apple.com/design/human-interface-guidelines/windows "Windows (2025-06-09)"
[sheets]: https://developer.apple.com/design/human-interface-guidelines/sheets "Sheets (2026-03-24)"
[modality]: https://developer.apple.com/design/human-interface-guidelines/modality "Modality (2023-12-05)"
[popovers]: https://developer.apple.com/design/human-interface-guidelines/popovers "Popovers"
[alerts]: https://developer.apple.com/design/human-interface-guidelines/alerts "Alerts (2024-02-02)"
[action-sheets]: https://developer.apple.com/design/human-interface-guidelines/action-sheets "Action sheets"
[menus]: https://developer.apple.com/design/human-interface-guidelines/menus "Menus (2026-06-08)"
[context-menus]: https://developer.apple.com/design/human-interface-guidelines/context-menus "Context menus (2023-12-05)"
[buttons]: https://developer.apple.com/design/human-interface-guidelines/buttons "Buttons (2025-12-16)"
[segmented]: https://developer.apple.com/design/human-interface-guidelines/segmented-controls "Segmented controls"
[toggles]: https://developer.apple.com/design/human-interface-guidelines/toggles "Toggles"
[gestures]: https://developer.apple.com/design/human-interface-guidelines/gestures "Gestures (2026-10-28)"
[full-screen]: https://developer.apple.com/design/human-interface-guidelines/going-full-screen "Going full screen (2025-06-09)"
[haptics]: https://developer.apple.com/design/human-interface-guidelines/playing-haptics "Playing haptics (2024-05-07)"
[progress]: https://developer.apple.com/design/human-interface-guidelines/progress-indicators "Progress indicators (2023-09-12)"
[loading]: https://developer.apple.com/design/human-interface-guidelines/loading "Loading (2025-06-09)"
[feedback]: https://developer.apple.com/design/human-interface-guidelines/feedback "Feedback"
[motion]: https://developer.apple.com/design/human-interface-guidelines/motion "Motion (2025-09-09)"
[scroll-views]: https://developer.apple.com/design/human-interface-guidelines/scroll-views "Scroll views (2026-06-08)"
[lists]: https://developer.apple.com/design/human-interface-guidelines/lists-and-tables "Lists and tables (2023-06-21)"
[searching]: https://developer.apple.com/design/human-interface-guidelines/searching "Searching (2026-06-08)"
[search-fields]: https://developer.apple.com/design/human-interface-guidelines/search-fields "Search fields (2026-06-08)"
[writing]: https://developer.apple.com/design/human-interface-guidelines/writing "Writing (2025-12-16)"
[text-fields]: https://developer.apple.com/design/human-interface-guidelines/text-fields "Text fields"
[pickers]: https://developer.apple.com/design/human-interface-guidelines/pickers "Pickers"
[page-controls]: https://developer.apple.com/design/human-interface-guidelines/page-controls "Page controls"
[sf-symbols]: https://developer.apple.com/design/human-interface-guidelines/sf-symbols "SF Symbols (2025-07-28)"
[icons]: https://developer.apple.com/design/human-interface-guidelines/icons "Icons, standard icons table (2025-06-09)"
[app-icons]: https://developer.apple.com/design/human-interface-guidelines/app-icons "App icons (2026-10-28)"
[branding]: https://developer.apple.com/design/human-interface-guidelines/branding "Branding (2026-09-09)"
[launching]: https://developer.apple.com/design/human-interface-guidelines/launching "Launching (2024-06-10)"
[onboarding]: https://developer.apple.com/design/human-interface-guidelines/onboarding "Onboarding (2024-06-10)"
[privacy]: https://developer.apple.com/design/human-interface-guidelines/privacy "Privacy (2023-06-21)"
[notifications]: https://developer.apple.com/design/human-interface-guidelines/notifications "Notifications"
[managing-notif]: https://developer.apple.com/design/human-interface-guidelines/managing-notifications "Managing notifications"
[whats-new]: https://developer.apple.com/design/whats-new/ "Design: What's new (change timeline)"

WWDC sessions (transcripts read):
[meet-glass]: https://developer.apple.com/videos/play/wwdc2025/219/ "Meet Liquid Glass (WWDC25)"
[new-design]: https://developer.apple.com/videos/play/wwdc2025/356/ "Get to know the new design system (WWDC25)"
[ipad-25]: https://developer.apple.com/videos/play/wwdc2025/208/ "Elevate the design of your iPad app (WWDC25)"
[wwdc26-250]: https://developer.apple.com/videos/play/wwdc2026/250/ "Principles of great design (WWDC26)"
[swiftui-27]: https://developer.apple.com/videos/play/wwdc2026/269/ "What's new in SwiftUI (WWDC26)"
[uikit-27]: https://developer.apple.com/videos/play/wwdc2026/278/ "Modernize your UIKit app (WWDC26)"
[search-26]: https://developer.apple.com/videos/play/wwdc2026/292/ "Design intuitive search experiences (WWDC26)"

Apple developer docs:
[glass-doc]: https://developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views "Applying Liquid Glass to custom views"
[uitabbar]: https://developer.apple.com/documentation/uikit/uitabbarcontroller "UITabBarController: More tab with 6+ items"
[margins]: https://developer.apple.com/documentation/uikit/uiviewcontroller/systemminimumlayoutmargins "systemMinimumLayoutMargins"
[readable]: https://developer.apple.com/documentation/uikit/uiview/readablecontentguide "readableContentGuide"
[cuv]: https://developer.apple.com/documentation/swiftui/contentunavailableview "ContentUnavailableView"
[tabrole-prominent]: https://developer.apple.com/documentation/swiftui/tabrole/prominent "TabRole.prominent (iOS 27)"
[overflow]: https://developer.apple.com/documentation/swiftui/toolbaroverflowmenu "ToolbarOverflowMenu (iOS 27)"
[pinned]: https://developer.apple.com/documentation/swiftui/toolbaritemplacement/topbarpinnedtrailing "topBarPinnedTrailing (iOS 27)"
[camera-key]: https://developer.apple.com/documentation/bundleresources/information-property-list/nscamerausagedescription "NSCameraUsageDescription"

- Design principles · Layout · Designing for iPhone Duo · Designing for iOS · Materials · Color · Dark Mode · Typography · Accessibility
- Tab bars · Toolbars · Sidebars · Split views · Windows · Sheets · Modality · Popovers · Alerts · Action sheets · Menus · Context menus
- Buttons · Segmented controls · Toggles · Gestures · Going full screen · Playing haptics · Progress indicators · Loading · Feedback · Motion
- Scroll views · Lists and tables · Searching · Search fields · Writing · Text fields · Pickers · Page controls
- SF Symbols · Icons · App icons · Branding · Launching · Onboarding · Privacy · Notifications · Managing notifications · What's new
- WWDC25: 219, 356, 208 · WWDC26: 250, 269, 278, 292 · Docs: Liquid Glass custom views, UITabBarController, layout margins, readable content guide, ContentUnavailableView, iOS 27 tab/toolbar APIs, NSCameraUsageDescription
