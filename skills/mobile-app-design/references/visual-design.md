# Visual design craft: making a mobile screen look professional

Read this when building or polishing the look of a screen — spacing, type, color, depth, components — or when a user says a screen "looks off", "looks amateur", or "make it look better".

Platform guides tell you *which* components to use; this file is about *how to compose them* so the result looks deliberate. Sources: Michal Malewicz's "FULL UI Design Mobile Apps Course" (2025) and uxpeak's product-page redesign (2026), cross-checked against Apple HIG, Material 3 and WCAG 2.2. Where the practitioners and the standards disagree, the standard wins and the note says so. Timestamps like `[0:45:16]` point into the course; `[uxpeak]` is the redesign video. Units: pt (iOS) = dp (Android) = px in design tools.

**Contents:** 1 Process · 2 Spacing & layout · 3 Hierarchy · 4 Typography · 5 Color · 6 Depth & shape · 7 Components · 8 Content & imagery · 9 Motion · 10 Polish pass

---

## 1. Process: constraints first, effects last

1. **Set constraints before drawing anything:** one font family, one accent color plus neutrals, one icon set, one corner-radius scale, one spacing scale. Most "amateur" looks come from having too many of each. [0:33:09] [uxpeak]
2. **Start from content and structure.** Block out the screen in plain rectangles at the right spacing; add color, shadows and imagery only once hierarchy works with grays alone. [0:13:04] [3:48:34]
3. **Perfect one unit, then repeat it.** Get one list row or card exactly right, then reuse it. In code, that means a component, not copy-paste. [1:41:42]
4. **Design the system, not the screenshot.** Every screen will hold long names, missing photos, bright and dark images, big text sizes, and empty data. Check those before calling it done. [uxpeak] [1:09:20]
5. **"UI is not art."** Aim for usable, readable, consistent. Decoration comes last and stays subtle. [0:34:09]

## 2. Spacing & layout

- **Use a 4-based spacing scale: 4, 8, 12, 16, 24, 32, 48 (64 for hero breaks).** Every gap on screen should be one of these. Material uses a 4dp grid; Apple's system spacing lands on the same values. In code, define them once as tokens. [0:13:04] [0:39:13]
- **Proximity is the most important layout rule:** space *inside* a group is smaller than space *between* groups. If a label sits as close to the field above as to its own field, people can't tell which it labels. [0:13:04] [0:45:16]
- **A typical ladder (tight → loose):**

| Gap | Use for |
|---|---|
| 4 | lines of a tight label pair, dots in an indicator |
| 8 | label → its field, title → subtitle, chip → chip, icon → its text in small UI |
| 12–16 | thumbnail → text in a row, padding inside cards, button → button |
| 24 | field → field, row → row in airy lists, card gutters |
| 32 | content → primary button, section → section |
| 48 | form block → unrelated block, logo → form |

- **Screen side margins: 16 (dense, data-heavy) to 20–24 (relaxed); 32 only for sparse, marketing-style screens.** Platform defaults are 16pt/16dp on phones, 24dp on medium-width windows. The course's 32 wastes width on dense screens. [0:40:15] ⚠️
- **Use system safe areas and layout margins, never hard-coded bar heights.** Status bars, nav bars and home indicators differ by device and OS version. [0:37:11] ⚠️
- **One alignment grid per screen.** If content starts 16 from the left, every block (text, icons, prices, buttons) starts there too. Misalignment reads as untrustworthy even when people can't say why. [uxpeak]
- **Align by what the eye sees:** text by its cap height/baseline, icons by their visible edge (not their invisible 44pt tap box). [0:31:09] [1:30:38]
- **Show that something scrolls:** let the last card or chip peek past the edge (a clear slice, not 2–3 px). On horizontal carousels, use a smaller gap so part of the next card shows. [1:53:51] [4:05:39]
- **Two-column card grid:** card width = (screen − 2×margin − gutter) / 2; use the same gutter horizontally and vertically. In code, use a grid/flex layout with equal weights, not fixed widths. [1:49:47]
- **Too much space is also a mistake:** related sections spread far apart feel disconnected. Tighten until the groups read as groups. [uxpeak]
- **When something ends up half a point off, round toward more space.** [0:59:20]

## 3. Visual hierarchy

- **One primary thing per screen.** Decide what the person came here to do; make that the most prominent element and the primary action the strongest button. Everything else steps down. (HIG: "the most important thing is the most obvious one.")
- **Build hierarchy with size, weight and color together** — title bold/semibold, body regular, secondary text smaller and lighter (but still passing contrast). [0:30:09]
- **Limit the variety on one screen:** about 3–4 text sizes and 2 weights. Long lists: drop titles from Bold to Semibold so the page doesn't feel heavy. [1:39:42] [2:07:54]
- **Put information where the decision happens.** Rating next to product title ("what is it / can I trust it"); price visible early; quantity next to the Add-to-cart button; total shown in the button. [uxpeak]
- **Strip redundant labels.** "$4.99" doesn't need a visible "Price:" label — but give it an accessibility label. Badges should read in a glance: "20% off", not "20% off discount" plus icon. [uxpeak]
- **Color is for meaning, not decoration.** If many elements are saturated, nothing stands out. Use the accent for the primary action, selection and key values; keep the rest neutral. [uxpeak] [1:58:52]
- **Titles describe the thing; choices live in controls.** Don't bake "1 kg" into a product title when the quantity is selectable. [uxpeak]

## 4. Typography

- **One font family.** Use the platform font (SF Pro / Roboto or the system default) unless the brand needs a custom one; then a custom display font for headings plus the system font for body works well. [0:07:02] [HIG Typography]
- **Use the platform type scale, not ad-hoc sizes** — iOS text styles (Body 17pt) or Material type scale (Body Large 16sp). That's what makes font scaling work. See the platform reference files for the tables.
- **Body text 16–17; secondary 13–15; never below 11 (iOS caption minimum) / 12 for most text.** Tab-bar labels (~10–11) and badge numbers are the only common exceptions. The course's 14pt body is small for main reading text. [0:08:02] ⚠️
- **No Thin/Ultralight/Light weights for UI text.** Regular for body, Medium/Semibold for labels, Semibold/Bold for titles. Extra Bold at large sizes often looks clumsy. [0:08:02] [1:06:20]
- **Line height:** body about 1.3–1.5× the font size (iOS Body 17/22, Material Body Medium 14/20). Large titles can be tighter (~1.1–1.2×). Don't fix container heights to the line height — WCAG 1.4.12 requires layouts to survive 1.5× line spacing and larger fonts. [2:48:12] ⚠️
- **Left-align paragraphs.** Center only short text (1–3 lines: empty states, short dialog messages, onboarding headlines). [3:12:20]
- **Small uppercase labels need a little letter spacing** (~+0.5–1pt); avoid ALL CAPS on buttons — it reads as shouting and is harder to read. [uxpeak]
- **Filled values look stronger than placeholders** (darker, slightly heavier), so people can tell entered data from hints. [1:10:21]
- **Plan for huge text.** iOS AX5 Body is 53pt; Android allows 200% font scale. Rows grow, side-by-side items stack, text wraps instead of truncating.

## 5. Color

- **Start with a small palette:** neutrals (background, surface, text, secondary text, divider), one accent, and semantic colors (error, success, warning). Add a second accent only when it has a job. [0:10:03]
- **Use semantic tokens, not raw hex in components:** iOS semantic colors (`label`, `secondaryLabel`, `systemBackground`…) or Material color roles (`primary`, `onPrimary`, `surface`, `onSurface`, `surfaceContainer*`…). They give you dark mode and high-contrast variants for free.
- **Give each color one meaning and keep it.** If yellow means "checkout", nothing else is yellow; the cart badge matches the checkout button so people link them. [1:59:52] [3:37:31]
- **Near-black text tinted with the accent hue** looks more cohesive than pure #000 (optional taste). [0:43:16] 💡
- **Every text/background pair must pass contrast: 4.5:1 for normal text, 3:1 for large text (≥ 24px regular / ≥ 18.7px bold), icons, input borders and focus rings.** Check with `scripts/contrast.py`. The usual failures: light gray secondary text (the course's "lightness 60" grays are 2.7–3:1), placeholder text that carries information, input borders, inactive tab labels, white text on mid-tone brand colors. [§10 of the course notes] ⚠️
- **White text on a brand color that fails contrast? Darken the fill (or switch to dark text).** Don't add a text shadow — contrast checkers and low-vision users don't benefit from it. `contrast.py FG BG --fix` suggests the nearest passing shade. ⚠️
- **Muted beats saturated for large areas.** Keep strong saturation for small accents; avoid "vibrating" pairs like saturated red on green/blue (also a color-blindness problem). Errors use a muted red, not pure #FF0000. [0:11:03] [1:14:22]
- **Never use color alone** for state (error, selected, online). Pair it with an icon, text, shape or size change — e.g. the selected map pin changes color *and* grows. [3:24:24]
- **Dark mode is its own palette, not an inversion.** Use the platform's dark backgrounds (iOS base/elevated backgrounds; Material tonal surfaces where higher surfaces get lighter), desaturate accents slightly, drop heavy shadows, and re-check every contrast pair. Dim pure-white images so they don't glow.
- **Photos that clash with the palette:** a low-opacity accent overlay can pull them in (avatars ~30%, maps ~5%). 💡 [2:40:07]

## 6. Depth & shape

- **Shadows: subtle, soft, and consistent.** Never ship a design tool's default shadow. If you use them: tint toward the accent (or neutral) instead of pure black, opacity low, blur ≥ 2× the Y offset, no X offset. Example sizes: button Y4/blur 8, card Y8/blur 16, floating sheet Y16/blur 32. [1:21:26] 💡
- **Platforms prefer little or no shadow:** Material 3 shows elevation mainly through tonal surface color; iOS separates layers with materials and (iOS 26+) Liquid Glass. Follow the platform first; shadows are a branding choice.
- **Pick border *or* shadow** for a card, not both — a light border plus a light shadow makes a fuzzy edge. [3:54:35]
- **Dividers: soft, or replaced by spacing.** Heavy dark lines chop the page into blocks. Adjacent list cells share one divider. [uxpeak] [1:48:47]
- **Corner-radius scale:** small for controls (e.g. 8), larger for cards/sheets (e.g. 12–16), full pill for chips and capsule buttons. Platform shapes: Material's shape scale (4/8/12/16/28dp); iOS 26 capsules and concentric corners.
- **Nested corners are concentric:** inner radius ≈ outer radius − padding, so the gap looks even around the curve. [0:22:07] [HIG new design system]
- **Pill-shaped text fields + top-aligned labels look misaligned** (the label has no straight edge to line up with). Use a modest radius for fields with labels above. [0:48:16] 💡
- **Gradients, if any, stay within a few lightness points of one hue.** Use dark gradients/scrims behind text or icons laid over photos. [0:24:08] [2:57:16]

## 7. Components

### Buttons
- **One primary button per view** (two at most), visibly stronger than secondary ones. Hierarchy: filled → tonal → outlined → text. Primary and secondary must not look alike. [0:55:19] [HIG Buttons]
- **Tap target ≥ 44×44pt (iOS) / 48×48dp (Android)**; visual height 44–56 for main buttons. A smaller visual button is fine only if its tap area is extended. [0:07:02] ⚠️
- **Labels say exactly what happens, starting with a verb:** "Send reset link", "Add to cart — $12.40", "Delete photo" — not "OK", "Submit", "Yes". [1:09:20] [uxpeak]
- **Labels truly centered;** comfortable side padding (about the width of two capital Ws). [0:09:03]
- **Primary action within thumb reach on phones:** a full-width button at the bottom of forms and a sticky bottom action bar on long product/detail pages keep the action available while people read. [uxpeak]
- **Show progress inside the button** for slow actions ("Saving…" + spinner) and prevent double taps. Disabled buttons should still explain why (helper text), or stay enabled and validate on tap.
- **Side-by-side buttons:** equal width; on iOS the preferred action sits on the trailing side (right). [3:44:32]

### Text fields & forms
- **Visible label above every field** (placeholder text is a hint, not a label). 8 between label and field, 16–24 between fields. [0:44:16] [0:45:16]
- **Field border or fill must hit 3:1 against the background** when it's the only thing showing where the field is. [0:42:16] ⚠️
- **Design every state:** empty, focused, filled, valid, error, disabled, loading. Errors: red border **plus** a message under the field saying how to fix it. Offer a way forward ("This email has an account — Log in instead"). [1:09:20]–[1:19:26]
- **Small links ("Forgot password?") need their own 44/48 tap area and must not crowd a field**, or people hit the field by accident. [0:46:16]

### Icons
- **One icon set, one style:** same stroke width, same corner rounding, all outlined or all filled (filled often marks the selected state). Mixing sets is instantly noticeable. [0:11:03] [uxpeak]
- **Icon ~20–24 inside a 44–48 tap area.** Prefer platform icons (SF Symbols / Material Symbols) — people already know them. [0:07:02]
- **Icons over photos or video need a backing** (a small circle/blur container or scrim) so they stay visible on bright, dark and busy images. [uxpeak]
- **Icon-only buttons need an accessibility label;** if the meaning isn't obvious, add a text label.

### Lists, cards, chips, badges
- **List row:** thumbnail (40–60) + 12–16 gap + title (semibold) over a lighter secondary line; drill-down rows get a trailing chevron on iOS. Full-width rows suit data-heavy apps; inset cards suit browsing. [1:36:40] [1:48:47]
- **Cards:** consistent padding (16), one radius, image first when browsing is visual, text aligned top when card titles have different line counts. [1:49:47] [3:07:20]
- **Chips:** 8 between chips, selected chip clearly different by fill (not only color tint), let the last chip peek to signal horizontal scroll. [1:56:52]
- **Badges and tags:** short text, not interactive, can be smaller than 44. [2:51:14]

### Navigation chrome
- **Follow the platform for bars:** iOS centers inline titles and keeps the tab bar visible on pushed screens; Material puts top-app-bar titles at the leading edge. The course departs from both. ⚠️
- **Never put content under the status bar or home indicator** unless it's a background. [0:37:11]
- **Long names don't fit nav bars:** put a short title in the bar and the full name as a large heading in content (or use a large title that collapses). [2:44:10]
- **Controls sit next to what they control** — the "locate me" button goes on the map, not in the nav bar. [3:34:29]
- **Put "Log out" and destructive items at the end, separated** from everyday items. [2:24:00]

## 8. Content & imagery

- **Never ship or demo with Lorem Ipsum.** Real copy exposes real layout problems. [1:42:42]
- **Sample data should vary:** different name lengths, prices, counts, missing avatars. Identical values look fake and hide wrapping bugs. [1:42:42] [3:03:19]
- **Product/catalog images follow one visual system** (background, lighting, framing) so a grid looks coherent; the product is the focal point. [uxpeak]
- **Text over images always gets a scrim/gradient** and must pass contrast against the lightest part it can sit on.
- **Write UI copy in plain, specific words:** say what happened and what to do next. Friendly is fine; vague ("Something went wrong") isn't.

## 9. Motion & micro-interactions

- **Every animation has a job:** feedback (a press, a toggle), continuity (where did this come from / go to), or status (loading, progress). Decorative motion on frequent actions gets tiresome. [HIG Motion]
- **Keep it short:** most UI transitions land around 150–300ms; small feedback faster, large screen transitions a bit slower. Use the platform's easing/spring defaults rather than linear timing. Material publishes duration/easing tokens and spring tokens; SwiftUI's default springs are a good starting point.
- **Interruptible and never blocking:** people shouldn't wait for an animation to finish before they can act.
- **Respect Reduce Motion / Remove animations:** swap slides, zooms and parallax for fades. [HIG Motion] [WCAG 2.3.3]
- **AI/streaming content:** stream text as it arrives, show skeletons or placeholders so something is visibly happening, and keep a visible stop/cancel control. [trends video]

## 10. Polish pass (do this before calling a screen done)

- [ ] Every gap is a spacing token; groups are tighter inside than between.
- [ ] One left edge; icons and text optically aligned.
- [ ] ≤ 4 text sizes, ≤ 2–3 weights, one font family, platform text styles.
- [ ] One accent color with a clear meaning; no decorative saturation.
- [ ] All text/icon/border contrast pairs pass (`scripts/contrast.py`), in light **and** dark mode.
- [ ] One primary action, visibly the strongest; labels are specific verbs.
- [ ] Tap targets ≥ 44pt / 48dp, including small icons and links.
- [ ] One icon set and style; icons over images have a backing.
- [ ] Shadows/borders/dividers subtle and consistent; nested corners concentric.
- [ ] Realistic content, long names, empty/loading/error states, largest font size — all checked.
