# Evidence-based mobile UX patterns (cross-platform)

Read this when designing flows and behavior rather than pixels: navigation structure, forms, sign-in, onboarding, permissions, loading/empty/error states, gestures, notifications, search and filters, checkout, or cross-platform decisions. Researched 2026-10-31 from NN/g, Baymard, Hoober, Wroblewski, W3C, NIST, Google and peer-reviewed HCI work. Platform specifics live in `ios.md` / `android.md`.

**Contents:** 1 Grip & touch · 2 Targets & Fitts · 3 Navigation · 4 Content & scrolling · 5 Forms · 6 Passwords & sign-in · 7 Onboarding & guest flows · 8 Permissions · 9 Loading & speed · 10 Offline · 11 Empty/error/success, undo vs confirm · 12 Gestures · 13 Notifications · 14 Search & filters · 15 Checkout · 16 Deceptive patterns · 17 Fitts/Hick/Jakob · 18 Cross-platform · 19 Behavioral design, used honestly · Common mistakes · Gaps · Sources

**How to read each rule:** the rule, then any number, then *why* (the finding behind it), then evidence strength and source.

**Evidence strength tags**
- **[Strong]**: converging studies, large samples, or a formal standard (WCAG, NIST).
- **[Moderate]**: one solid usability study or benchmark from a reputable lab (NN/g, Baymard), often qualitative or one study.
- **[Expert]**: reasoned guidance from a reputable source, with no published data behind it.
- **[Standard]**: a W3C/NIST requirement. Treat it as a hard floor, not a goal.

---

## 1. How people hold and touch phones

- **Design for grip changes, not one fixed grip.** In 780 observed touch users: 49% one-handed, 36% cradled (one hand holds, the other taps), 15% two-handed. People changed grip "sometimes every few seconds," often when they switched tasks (one-handed scrolling, then two hands for typing). *Why:* no single "thumb map" matches real use. [Moderate: field observation, 1,333 people, 2013, phones up to ~5.5"] https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php
- **About 75% of touches come from one thumb, but fewer than 50% of people hold the phone in one hand.** *Why:* "one thumb" does not mean "one hand"; many people cradle and steady the phone with the other hand. [Moderate] https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php
- **Put the main content in the center of the screen.** People prefer to look at and touch the center, and they scroll content toward the middle before acting on it. [Moderate: Hoober's large touch dataset; method not fully published] https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php
- **Put secondary actions (tabs, search, compose) along the top and bottom edges. Put tertiary functions in menus opened from a corner.** [Expert, based on Hoober's data] https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php
- **Treat the "thumb zone" heatmap carefully.** Hoober calls the well-known thumb-sweep chart "well-known, but incorrect." In a 2017 note he said his own 2013 reach drawings were inaccurate and should be ignored. People shift their grip to reach far targets, and they regularly use a Back button in the top corner. **Supported:** frequent actions near the bottom are comfortable, and edges and corners are less accurate. **Myth:** the top of the screen is "unreachable," so it is a dead zone. [Moderate] https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php
- **Reach depends on the person and the phone.** A peer-reviewed model shows the area the thumb can reach depends on screen size, hand size and where the index finger sits on the back of the phone. A single universal zone diagram does not exist. [Strong: peer-reviewed model, 20 participants, high fit] https://doi.org/10.1145/2556288.2557354
- **Keep dangerous actions away from frequent ones.** Example: never put formatting controls next to Send. If you can't separate them, provide undo. *Why:* no one in Hoober's study hit the exact center of a target, and some missed it entirely. [Moderate] https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php
- **Support left-handed and two-handed use.** Don't put the only copy of a key action in one corner because "most people are right-handed." 33% of one-handed users used their left thumb. [Moderate] https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php

## 2. Touch targets and Fitts's law on touch

- **Make tap targets at least about 1 cm × 1 cm in physical size.** *Why:* Parhi et al. (2006) found 9.2 mm (single taps) and 9.6 mm (taps in a sequence) were enough for one-handed thumb use, with no gain at 11.5 mm. Fingertips average 1.6–2 cm wide. [Strong: several studies agree] https://www.nngroup.com/articles/touch-target-size/
- **Make targets near edges and corners larger than targets in the center.** Accuracy is about 7 mm in the center and about 12 mm in corners. List rows at screen edges should be at least 9–10 mm tall. [Moderate] https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php
- **Expect sharp error increases below about 8–10 mm, and worse while walking.** Henze et al. (2011): error rate "jumps to over 40% for targets smaller than 8 mm." Schildbach & Rukzio (2010): 6.74 mm buttons had up to 23% errors while walking; about 20 mm buttons "solve almost all problems." Holding a bag cuts accuracy further. [Strong: multiple studies, summarized by Hoober] https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php
- **The legal floor is 24 × 24 CSS px (WCAG 2.2 SC 2.5.8, Level AA), or enough spacing that a 24 px circle around each small target doesn't overlap another.** This is a minimum, not a goal. Platform sizes (44 pt / 48 dp) are in the platform research. [Standard] https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- **Make the whole row, card or label tappable, not just the icon or text.** [Expert, consistent with Fitts's law] https://www.nngroup.com/articles/fitts-law/
- **Spacing can't rescue tiny targets.** About 2 mm between targets is the often-cited minimum, but it's not enough when the targets themselves are small. Size first, then spacing. [Expert] https://www.nngroup.com/articles/touch-target-size/
- **Pad edge controls inward.** Curved screens, bezels and cases make the outer edge hard to hit. Unlike a mouse, touch screen edges are *not* "infinite" targets: Avrahami found edge targets were *slower* to hit on touch. [Moderate] https://www.nngroup.com/articles/fitts-law/
- **Size everything about 20% larger than your first instinct** to cover scaling, glare, motion and poor eyesight. [Expert] https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php

## 3. Navigation

- **Show top-level navigation; don't hide it behind a hamburger when you can avoid it.** On phones, hidden navigation was used in 57% of cases, against 86% for combined visible + hidden ("combo") navigation. Tasks took 15% longer. Across devices, how easily people found content dropped by more than 20% with hidden navigation. [Moderate–Strong: 179 users, 6 sites, numbers measured, 2016] https://www.nngroup.com/articles/hamburger-menus/
- **Use a visible tab bar for 3–5 top-level destinations.** With more than 5 it's hard to keep good tap target sizes. Hoober suggests at most 4 items on smaller phones and 5 on the largest. [Moderate/Expert] https://www.nngroup.com/articles/mobile-navigation-patterns/ · https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php
- **Hamburger or drawer menus fit content-heavy, browse-mostly apps with many sections.** If you use one: label it ("Menu"), make it look tappable, and add other routes (visible links to top tasks, cross-links in content). *Why:* the hidden menu is the "least discoverable" option, and many users never open it. [Moderate] https://www.nngroup.com/articles/mobile-navigation-patterns/ · https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/
- **Put text labels on navigation icons.** Only a few icons are universally understood: home, print, search (magnifying glass). Hearts and stars mean different things in different apps. 5-second rule: if it takes you more than 5 seconds to think of an icon for something, the icon won't communicate it. [Moderate] https://www.nngroup.com/articles/icon-usability/
- **Highlight where the user is in the navigation.** 94% of mobile e-commerce sites don't, and users lose their bearings in the hierarchy. [Moderate: Baymard benchmark] https://baymard.com/blog/mobile-ux-ecommerce
- **Back should go back one step to the exact previous state.** Users bring web habits to apps and expect Back to step back, not to jump "up" the app's structure. [Moderate; quote seen in a search excerpt of NN/g's free tablet usability report, full report not read] https://media.nngroup.com/media/reports/free/Tablet_Website_and_Application_UX.pdf
- **Keep the user's scroll position when they return to a list within the same session (about 30–60 minutes).** Reset it when the content is live or updates often, and show the reset visibly, for example by animating to the newest item. 13% of e-commerce sites don't return users to the same spot in a product list. [Moderate] https://www.nngroup.com/articles/saving-scroll-position/ · https://baymard.com/blog/return-same-place
- **The system Back button or gesture must close overlays and bottom sheets, and they also need a visible Close button.** Don't rely on swipe-down alone. Avoid stacking overlays, because one swipe can close the whole stack and lose the user's selections. [Moderate: NN/g qualitative testing, 2022] https://www.nngroup.com/articles/accidental-overlay-dismissal/
- **Offer "View all" at every category level.** Phones have no hover, so users get stuck in narrow subcategories. 42% of sites don't offer it. [Moderate] https://baymard.com/blog/mobile-ux-ecommerce

## 4. Content priority, density, scrolling and paging

- **Cut and prioritize content for mobile, but keep feature and content parity.** Reading comprehension on phones was about equal to desktop for normal articles (+3 points on mobile, n=276). Difficult text was slower to read on mobile (about 30 ms more per word). Brevity "is still critical." [Strong for reading; Moderate for advice] https://www.nngroup.com/articles/mobile-content/
- **Don't remove features from mobile.** Aim for "content and feature parity," but design the interface for each device. [Expert] https://www.nngroup.com/articles/mobile-first-not-mobile-only/
- **Put the most important information and the primary action in the first screenful.** 57% of viewing time is above the fold, and 74% is within the first two screenfuls. *Caveat:* this is desktop eye-tracking data (120 people, 2018), so treat it as directional for phones. [Moderate] https://www.nngroup.com/articles/scrolling-and-attention/
- **Avoid "false floors."** Let content visibly run off the bottom edge (for example, cut-off text or images) so people know they can scroll. [Moderate] https://www.nngroup.com/articles/scrolling-and-attention/
- **Use progressive disclosure:** frequently needed options first, advanced options one tap away behind a clearly labeled control. **Max 2 levels.** Three or more levels confuse users. [Strong: long-established, widely confirmed] https://www.nngroup.com/articles/progressive-disclosure/
- **Use step-by-step flows (wizards) only for linear tasks whose steps don't depend on each other.** Keep things that people compare together on one screen. In NN/g's hotel example, two screens beat both one and five. [Expert] https://www.nngroup.com/articles/progressive-disclosure/
- **Infinite scroll is for endless, flat feeds browsed for fun. Don't use it for goal-directed finding or comparing.** It breaks the scroll bar, makes it hard to find items again, and hides the footer. [Moderate] https://www.nngroup.com/articles/infinite-scrolling/
- **For product or result lists, prefer a "Load more" button with lazy-loading.** In Baymard's testing, "Load more" worked best on desktop and mobile. Pagination "can work okay" if done carefully (2024 update). Either way, return users to their place after Back. [Moderate] https://baymard.com/blog/product-finding-2024-launch · https://baymard.com/blog/2021-telco-benchmark
- **Carousels: users should reach the last item in 3–4 swipes, and most people stop after 3–4 items.** Put the best item first. Show partly visible next items as the "there's more" cue (dots are rarely noticed and hard to tap). Never make a carousel the only route to important content. [Moderate] https://www.nngroup.com/articles/mobile-carousels/

## 5. Mobile forms and input

**Labels and layout**
- **Every field needs a visible label above it. Never use placeholder text as the label.** Placeholders disappear while typing (users forget what the field was for), make answers hard to review before submitting, look like already-filled fields, often have low contrast, and some screen readers skip them. [Strong: consistent across NN/g, W3C, web.dev] https://www.nngroup.com/articles/form-design-placeholders/
- **Floating labels are better than placeholder-only fields but worse than labels outside the field.** Use outside labels when space allows. [Expert] https://www.nngroup.com/articles/form-design-placeholders/
- **Put labels above fields.** Eye-tracking: moving from label to field took about 50 ms with top labels, against about 500 ms for left-aligned labels beside the field. [Moderate: small 2006 eye-tracking study] https://www.uxmatters.com/mt/archives/2006/07/label-placement-in-forms.php
- **Use a single column.** Multi-column forms caused skipped fields, misread fields and errors in Baymard's checkout testing. Exception: 2–3 inputs that belong to one thing can share a row (expiry + CVC; city/state/ZIP). [Moderate] https://baymard.com/blog/avoid-multi-column-forms
- **Mark both required and optional fields.** When only optional fields were marked, 32% of participants missed a required field. 61% of sites don't mark both. [Moderate: Baymard 2025] https://baymard.com/research-articles/current-state-of-checkout-ux

**Fewer fields**
- **Cut every field you can.** Baymard's ideal checkout: 12–14 form elements (7–8 fields). The average US checkout shows 23.48 elements (14.88 fields). 17% of shoppers abandoned because checkout was "too long / complicated." [Moderate–Strong: large benchmark plus survey] https://baymard.com/lists/cart-abandonment-rate
- **Hide rarely used fields (Address line 2, company, coupon) behind a link.** [Moderate] https://baymard.com/research-articles/current-state-of-checkout-ux
- **Explain why you need sensitive data.** Over 70% of shoppers hesitate to give a phone number. When the requirement isn't explained, people enter fake data or abandon. 49% of sites require a phone number without saying why. [Moderate] https://baymard.com/research-articles/current-state-of-checkout-ux
- **Never ask for the same information twice in one process.** Pre-fill it, or let the user pick it (for example, billing address = shipping address by default). [Standard: WCAG 2.2 SC 3.3.7 Redundant Entry, Level A] https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- **Use one field for name, card number and phone. Don't split them into several boxes.** One name field "enables cut-and-paste, and makes autofill simpler." [Moderate/Expert] https://web.dev/articles/payment-and-address-form-best-practices · https://baymard.com/blog/mobile-form-usability-single-input-fields

**Keyboards and autofill**
- **Match the keyboard to the data:** `type="email"`, `type="tel"`, `inputmode="numeric"` for card numbers, PINs and codes. **Don't use `type="number"` for card or ID numbers** (it adds +/- arrows). Native apps use the platform equivalents. [Expert: Google] https://web.dev/articles/sign-in-form-best-practices · https://web.dev/articles/payment-and-address-form-best-practices
- **Tag every field for autofill** (`name`, `email`, `tel`, `street-address`/`address-line1`, `postal-code`, `cc-number`, `cc-exp`, `cc-csc`, `username`, `current-password`, `new-password`, `one-time-code`). Labeling field purpose for personal data is required by WCAG 2.1+ SC 1.3.5 (AA). Custom select widgets for dates can break autofill. [Standard + Expert] https://web.dev/articles/payment-and-address-form-best-practices
- **Avoid long dropdowns.** Use type-to-filter for country or state, and a numeric field for birth year. In Baymard's 2015 mobile benchmark, 80% of sites lacked autocomplete for country/state. [Moderate] https://baymard.com/research-articles/mobile-ecommerce-checkout-forms
- **Accept the formats people actually type** (spaces in card numbers, card lengths of about 14–20 digits, non-Latin letters in names). Detect the card type from the number instead of asking for it (30% of sites asked in 2015). [Expert/Moderate] https://web.dev/articles/payment-and-address-form-best-practices · https://baymard.com/research-articles/mobile-ecommerce-checkout-forms
- **Don't let the keyboard or sticky bars cover the focused field or the submit button.** [Standard: WCAG 2.2 SC 2.4.11 Focus Not Obscured, AA] https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- **Use an address lookup or validator, but always allow "use my address anyway."** On phones, small keyboards and autocorrect cause typos that make deliveries fail. 54% of sites don't validate addresses. [Moderate] https://baymard.com/blog/mobile-ux-ecommerce

**Validation and errors**
- **Validate a field after the user leaves it, not while they type the first time, and never before they type.** In the Wroblewski/Etre study the best inline-validation version gave +22% success, −22% errors, +31% satisfaction, −42% completion time and −47% eye fixations. Showing errors "before and while" typing performed worst. [Moderate: n=22, the authors call it "indicative"] https://alistapart.com/article/inline-validation-in-web-forms/
- **Use inline validation mainly on fields people often get wrong** (username, password, formatted codes). Show a success check only for complex fields. [Expert] https://www.nngroup.com/articles/errors-forms-design-guidelines/
- **Show each error right next to its field, in text, with color *and* an icon.** For long forms, also add a summary at the top. Never put errors in tooltips or toasts. [Expert/Moderate] https://www.nngroup.com/articles/errors-forms-design-guidelines/
- **Error messages must say exactly what's wrong and how to fix it.** Use plain words, no blame ("invalid"), no codes, and keep what the user typed. 94% of sites use generic messages that leave users stuck. [Moderate: Baymard 2025] https://www.nngroup.com/articles/error-message-guidelines/ · https://baymard.com/research-articles/current-state-of-checkout-ux
- **If users hit the same error 3 or more times, treat it as a design problem.** Offer more help and track it. [Expert] https://www.nngroup.com/articles/errors-forms-design-guidelines/
- **Don't disable the submit button while the form is incomplete.** Let people tap it and show what's missing. *Do* disable it right after a tap to prevent double submits. Label buttons with the outcome ("Continue to payment," not "Submit"). [Expert: Google] https://web.dev/articles/payment-and-address-form-best-practices
- **Put Submit right after the last field (or in a sticky bottom bar), not at the top.** Testing found a top Submit button "goes against the natural top–bottom workflow" and confused users. [Moderate] https://www.nngroup.com/articles/4-ios-rules-break/

## 6. Passwords and sign-in

- **Offer a show-password toggle.** NIST: verifiers "SHOULD offer an option to display the password." [Standard] https://pages.nist.gov/800-63-4/sp800-63b.html
- **Make the toggle explicit (an eye icon or "Show" button), and don't just show the password by default with no control.** In one test, 60% grew suspicious when passwords appeared in plain text by default. With a visible "Show password" checkbox, 100% noticed it and saw it as a feature. Yahoo reported "double digit improvements" from showing passwords. [Moderate: small studies and company reports] https://www.lukew.com/ff/entry.asp?1941
- **Allow paste, password managers and autofill. No "confirm password" field.** NIST: verifiers "SHALL allow the use of password managers and autofill." Login can't require memorizing or transcribing without a helper. [Standard: NIST 800-63B; WCAG 2.2 SC 3.3.8 AA] https://pages.nist.gov/800-63-4/sp800-63b.html · https://web.dev/articles/sign-in-form-best-practices
- **No composition rules ("1 symbol, 1 capital"), no forced periodic changes. Require length instead** (at least 15 characters for password-only login, at least 8 when the password is one of several factors). 65% of sites have overly complex rules, which caused up to 19% abandonment among returning users. [Standard + Moderate] https://pages.nist.gov/800-63-4/sp800-63b.html · https://baymard.com/research-articles/current-state-of-checkout-ux
- **Put sign-in fields at the top of the screen so the keyboard doesn't cover them.** Use `autocomplete="one-time-code"` so SMS codes fill in automatically. [Expert: Google] https://web.dev/articles/sign-in-form-best-practices

## 7. Onboarding, account creation and guest flows

- **Default to no tutorial. Fix the UI first, then test without onboarding, and add it only if users still struggle.** Swipe-through tutorials ("deck of cards") did not improve task performance in NN/g's research. Users skip them and forget them. [Moderate; NN/g gives no published numbers] https://www.nngroup.com/articles/mobile-app-onboarding/ · https://www.nngroup.com/articles/onboarding-tutorials/
- **Prefer contextual "pull" help (tips that appear when a feature becomes relevant, coach marks, empty-state hints) over "push" help (launch tutorials, "What's new" pop-ups).** Make help easy to dismiss and easy to find again. [Expert] https://www.nngroup.com/articles/onboarding-tutorials/
- **Onboarding is justified when** the app needs user data before it can work (for example, identity verification, current weight), or the interaction is genuinely new (for example, AR). Keep it short, skippable, one idea per screen. [Expert] https://www.nngroup.com/articles/mobile-app-onboarding/
- **Don't ask users to pick themes or visual settings during onboarding.** They can't judge them yet and tend to keep the defaults. Content choices (language, interests) are fine if they're brief and you explain why. [Expert] https://www.nngroup.com/articles/mobile-app-onboarding/
- **No login wall at launch unless the app is inherently personal (email, banking).** Let people browse or try first. Ask for an account at the point of commitment (buying, saving, messaging), and offer to create one *after* the task. [Moderate: qualitative] https://www.nngroup.com/articles/login-walls/
- **Make guest checkout or guest use the most prominent option.** 18% of shoppers abandoned an order because an account was required. 62% of sites don't make guest checkout the most prominent option. In a 2015 test, 60% of participants overlooked a poorly placed guest option. [Moderate–Strong] https://baymard.com/research-articles/current-state-of-checkout-ux · https://baymard.com/research-articles/mobile-ecommerce-checkout-forms
- **Never hide the "continue without account" path under sign-up prompts.** NN/g calls it deceptive. [Expert] https://www.nngroup.com/articles/login-walls/

## 8. Permission requests (camera, location, contacts, etc.)

- **Ask in context:** request a permission when the user taps the feature that needs it, not at first launch. At launch, ask only for permissions the core feature can't work without. Never ask for several at once, and never interrupt a task with an unrelated request. [Moderate/Expert] https://www.nngroup.com/articles/permission-requests/ · https://developer.android.com/training/permissions/requesting
- **Always give the reason and the benefit to the user.** Tan et al. (2014): users were 12% more likely to grant a permission when a reason was shown, even a weak one. The most convincing reason raised grant rates by 81% over the least convincing. Use the formula: "[App] needs your [resource] so you can [benefit]." Avoid vague reasons like "a better experience." [Moderate: controlled study] https://www.nngroup.com/articles/permission-requests/
- **A short explainer screen before the system dialog is fine, but it must not imitate the system dialog.** The platforms differ on its buttons: **Android** guidance expects a "Not now"/decline choice; **Apple's HIG** says a pre-prompt screen has exactly one button labeled "Continue" or "Next" (never "Allow") and no close/cancel, and App Review rejects tracking pre-prompts with rewards or fake alerts (see `ios.md` §14). Follow each platform. [Expert: Google; Apple HIG Privacy] https://developer.android.com/training/permissions/requesting
- **After a denial, keep the app usable.** Say *which* feature is unavailable, show that message where the result would have appeared, and offer a link straight to the right settings screen *when the user tries the feature again*. Don't nag. On Android, two denials make the denial permanent, so a poorly timed ask can lock a feature off for good. [Expert: Google, NN/g] https://developer.android.com/training/permissions/requesting · https://www.nngroup.com/articles/permission-requests/
- **Avoid permission deceptive patterns:** disguising the request as an info message, labeling only "Allow" as "Recommended," hiding the decline option behind "Learn more," or asking again and again. [Expert] https://www.nngroup.com/articles/permission-requests/

## 9. System status: speed, loading and progress

- **Response-time limits:** **0.1 s** feels instant, so the result itself is the feedback. **1 s** keeps the user's flow of thought. **10 s** is the limit of attention, so show progress and offer cancel. [Strong: decades of replication] https://www.nngroup.com/articles/response-times-3-important-limits/
- **Every tap needs visible feedback (pressed state, change) within about 0.1 s.** For web views, Google's INP (Interaction to Next Paint) metric counts ≤200 ms as "good." Without visible feedback, users assume the tap failed and tap again. [Strong + Standard-like] https://www.nngroup.com/articles/progress-indicators/ · https://web.dev/articles/inp
- **Under about 1 s: show no spinner (it flashes and feels jarring).** About 2–10 s: show a spinner for one part of the screen, or a skeleton for a full-screen load. Over 10 s: show a percent-done bar, a time estimate (overestimate a little), and a way to cancel. [Moderate/Expert] https://www.nngroup.com/articles/skeleton-screens/ · https://www.nngroup.com/articles/progress-indicators/
- **Progress indicators make waiting more tolerable.** In a University of Nebraska study, people who saw an animated progress bar were willing to wait about 3× longer and were more satisfied. [Moderate] https://www.nngroup.com/articles/progress-indicators/
- **Skeleton screens:** use simple gray blocks that match the final layout. Avoid heavy shimmer (distracting and an accessibility risk). Never use a "frame-only" skeleton (just header and footer). Don't use skeletons for uploads, downloads or conversions; use a progress bar for those. [Expert] https://www.nngroup.com/articles/skeleton-screens/
- **Don't use static "Loading…" text or "Don't tap again" warnings.** Show that the first tap was accepted and disable the control. [Expert] https://www.nngroup.com/articles/progress-indicators/
- **Optimistic UI (update the screen first, confirm with the server after) for low-risk, usually-successful actions** (like, save, toggle, reorder). If it fails, roll back visibly with a clear message and Retry. Don't use it for payments, sends to other people, or destructive actions. *Why:* it keeps you inside the 0.1 s limit. [Expert/practitioner: I found no controlled usability study; this follows from the response-time limits] https://www.nngroup.com/articles/response-times-3-important-limits/

## 10. Offline and poor connection

- **Say clearly when the user is offline, what still works, and what happens next** ("Saved. Will sync when you're back online."). Make clear whether the problem is the user's connection or your service. [Expert: Google] https://web.dev/articles/offline-ux-design-guidelines
- **Don't block the screen with a full-screen loader while offline.** Queue actions, let people keep working, sync automatically and show the sync status. Disable only features that truly need a connection (for example, payment). [Expert] https://web.dev/articles/offline-ux-design-guidelines
- **Show "last updated" times on cached, time-sensitive data.** Don't gray out the whole interface to signal offline (it reads as "broken"). Use text plus an icon, never color alone. [Expert] https://web.dev/articles/offline-ux-design-guidelines
- **Ask before large downloads and show the size,** since many users pay for mobile data. [Expert] https://web.dev/articles/offline-ux-design-guidelines

## 11. Empty states, errors, success feedback, undo vs confirmation

- **Never show a blank screen.** An empty screen makes people wonder if it's loading, broken or wrongly filtered. Every empty state should: (1) say why it's empty, (2) teach what goes here, (3) give a direct action button. [Moderate] https://www.nngroup.com/articles/empty-state-interface-design/
- **Separate the three kinds of "empty":** first use (no data yet), no results (filters or search), and failed to load. **Never show "No items" while data is still loading.** People stop trusting the app when items appear later. [Moderate] https://www.nngroup.com/articles/empty-state-interface-design/
- **Match how loud the message is to how serious it is.** Field errors go inline, page-level problems go in a banner, and blocking or serious errors go in a dialog. **Never put errors in a toast.** In one test a user waited five minutes because she missed a toast error. [Moderate] https://www.nngroup.com/articles/indicators-validations-notifications/ · https://www.nngroup.com/articles/error-message-guidelines/
- **Keep success feedback quiet and non-blocking for routine actions** (inline change, small non-modal message). Don't make users dismiss a "Saved!" dialog. [Moderate] https://www.nngroup.com/articles/indicators-validations-notifications/
- **Screen readers must announce status messages** (errors, "added to cart") without moving focus (WCAG SC 4.1.3, AA). If a toast holds anything important, it can't vanish before people can read it (WCAG SC 2.2.1). [Standard] https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- **Prefer undo over confirmation for routine destructive actions** (delete a message, archive). Make the undo control prominent. Confirmation dialogs used for everything get clicked through automatically ("cry wolf"). [Moderate/Expert] https://www.nngroup.com/articles/confirmation-dialog/
- **Confirm only severe or irreversible actions** (permanent delete, payment). Restate exactly what will happen, label buttons with verbs ("Delete 3 photos" / "Keep"), and have no default "Yes." Save typing-to-confirm for the rarest, most dangerous actions. [Expert] https://www.nngroup.com/articles/confirmation-dialog/
- **Use as few overlays as possible.** Prefer partial sheets for short content, and make overlays look clearly different from full pages. [Moderate] https://www.nngroup.com/articles/accidental-overlay-dismissal/
- **If a sheet or overlay holds typed input, ask before discarding it on swipe-down or tap-outside.** [Inference from the NN/g lost-work findings; no direct study found] https://www.nngroup.com/articles/accidental-overlay-dismissal/

## 12. Gestures

- **Every gesture needs a visible alternative (a button or menu).** Gestures are shortcuts for experienced users, and they are hard to discover. Anything done with a multi-finger or path gesture must also work with a single tap (WCAG SC 2.5.1, Level A). Anything done by dragging needs a non-drag option (SC 2.5.7, AA). [Standard + Moderate] https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html · https://www.nngroup.com/articles/contextual-menus/
- **Swipe-on-item actions: use them mainly for expected destructive actions (delete, archive), keep them consistent across the app, and never make them the only path to a key action.** Add a prominent undo if there's no confirmation step. [Moderate] https://www.nngroup.com/articles/contextual-swipe/
- **Don't give one gesture different meanings on the same screen, and don't fight system edge gestures** (back swipe, home bar). Leave padding at the edges. [Expert] https://www.nngroup.com/articles/contextual-swipe/ · https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php
- **Hint that a gesture exists:** partly visible next items, a short demo animation the first time, or an empty-state tip. [Moderate] https://www.nngroup.com/articles/mobile-carousels/

## 13. Notifications

- **Ask for notification permission after the user has seen value, tied to a moment where it helps** (for example, after a first order: "Want delivery updates?"). Never ask at first launch. Both iOS and Android 13+ require opt-in, so a bad first ask is costly. [Moderate/Expert] https://www.nngroup.com/articles/push-notification/
- **Before the system prompt, tell people what they'll get and how often.** [Expert] https://www.nngroup.com/articles/push-notification/
- **Send only what's relevant to *this* user and timely.** Combine bursts: if more than 5 would go out at once, send one summary. Users already get about 56–64 notifications a day. [Moderate: 15-person in-situ study, 63.5/day; larger 2016 study, 56/day] https://doi.org/10.1145/2628363.2628364 · https://www.nngroup.com/articles/push-notification/
- **Offer digest or batched delivery for non-urgent alerts.** In a randomized field experiment (n=237, two weeks), batching notifications 3× a day made people feel more attentive, productive and in control. Hourly batching helped little. Receiving *no* notifications raised anxiety and fear of missing out. [Moderate: randomized controlled, one country] https://doi.org/10.1016/j.chb.2019.07.016
- **Whether people welcome a notification depends on who it's from, what it's about and how it's shown.** So make the sender and the content clear in the first line. [Moderate: in-situ study, 20 users, 10,372 notifications; I read only the abstract and summaries, not the detailed results] https://discovery.ucl.ac.uk/1502364/1/CHI16.pdf
- **Provide detailed per-type notification settings *inside the app*, with easy opt-out.** Hiding opt-out is deceptive and erodes trust. Keep defaults restrained, because most people never change them. [Expert] https://www.nngroup.com/articles/push-notification/

## 14. Search, filters and sorting

- **Search-centric apps: show a real search field. Other apps: a magnifying-glass icon is acceptable on phones.** The icon is one of the few universally understood ones. [Moderate] https://www.nngroup.com/articles/magnifying-glass-icon/ · https://www.nngroup.com/articles/icon-usability/
- **Add a visible search submit button next to the field.** Some users miss the keyboard's submit key. 27% of sites lack one. [Moderate] https://baymard.com/blog/mobile-ux-ecommerce
- **Offer plain-text autosuggestions that tolerate misspellings.** Users rely heavily on basic suggestions; image-heavy "enriched" suggestions get ignored. 28% of sites drop suggestions for misspelled queries, which leaves users at a dead end. [Moderate] https://www.nngroup.com/articles/enriched-site-search-suggestions/ · https://baymard.com/blog/mobile-ux-ecommerce
- **Show applied filters as removable chips above the results.** Without that overview, mobile users lose track of what they're looking at. 66% of sites don't do it. [Moderate] https://baymard.com/blog/mobile-ux-ecommerce · https://baymard.com/research-articles/how-to-design-applied-filters
- **On mobile, apply filters in one batch with a "Show N results" button rather than reloading after every tap.** Keep the Filter/Sort button visible while scrolling, and put the 2–3 most important filters directly above the list. [Moderate] https://baymard.com/research-articles/how-to-design-applied-filters
- **"No results" must never be a dead end:** keep the query, suggest corrections, offer to loosen filters. [Inference from NN/g empty-state and Baymard misspelling findings] https://www.nngroup.com/articles/empty-state-interface-design/

## 15. Mobile checkout and commerce (Baymard, short)

- Average cart abandonment is **70.22%** (50 studies, updated 2025). Main checkout reasons: extra costs 40%, slow delivery 20%, didn't trust the site with card details 19%, account required 18%, too long/complicated 17%, errors/crashes 17%, total cost not shown upfront 12%. https://baymard.com/lists/cart-abandonment-rate
- **Show the full total (shipping, tax, fees) before asking for card details.** **Make guest checkout the most prominent option.** **Aim for 7–8 fields.** https://baymard.com/lists/cart-abandonment-rate · https://baymard.com/research-articles/current-state-of-checkout-ux
- **Show delivery *dates*, not "3–5 business days"** (48% show only speed, which makes shoppers work out the date). **Show a countdown for order cutoffs, not a static time** (83% use static times). https://baymard.com/research-articles/current-state-of-checkout-ux
- **Use specific error messages** (94% generic), **explain the phone field** (49% don't), **keep password rules simple** (65% too complex). https://baymard.com/research-articles/current-state-of-checkout-ux
- Benchmark context: 63% of mobile sites and 46% of apps rate "mediocre" or worse on checkout UX (Baymard 2025). https://baymard.com/research-articles/current-state-of-checkout-ux

## 16. Deceptive patterns: never use them

- **Avoid these patterns:** obstruction (easy sign-up, hard cancel), nagging (re-asking after "no"), confirmshaming ("No thanks, I hate saving money"), sneaking or pre-ticked add-ons, disguised ads or disguised permission dialogs, fake urgency (countdown timers that reset), and visual tricks (a far-away or low-contrast close button, double negatives). [Expert taxonomy] https://www.nngroup.com/articles/deceptive-patterns/
- **They are common:** at least one deceptive pattern on about 11.1% of about 11,000 shopping sites, and outright deceptive messages (for example, fake countdowns) on 183 of them. A 2019 Zurich study (cited by NN/g) found them in 95% of 240 popular free Android apps. [Strong: large-scale crawls] https://arxiv.org/abs/1907.07032 · https://www.nngroup.com/articles/deceptive-patterns/
- **Why they hurt:** mild patterns more than doubled sign-ups for a dubious service, and aggressive ones nearly quadrupled them. Aggressive ones caused "a powerful backlash," while mild ones went unnoticed, and less-educated users were more susceptible. So the trust damage shows up mainly with aggressive patterns; mild ones quietly harm the most vulnerable users. [Strong: large experiments] https://academic.oup.com/jla/article/13/1/43/6180579
- **Regulators act on them** (US FTC's 2022 report; the EU Digital Services Act, Art. 25, bans them on online platforms). Treat them as legal risk as well as a UX problem. https://www.ftc.gov/reports/bringing-dark-patterns-light · https://eur-lex.europa.eu/eli/reg/2022/2065/oj
- **Agent rule:** "No" must be as easy as "Yes" (same size, same number of taps). Cancelling must be as easy as signing up. Nothing is pre-selected that costs money or shares data.

## 17. Fitts's, Hick's and Jakob's laws on mobile (short notes)

- **Fitts's law:** the time to hit a target grows with distance and shrinks with target size. Mobile use: big targets, place controls used in sequence near each other (Submit right below the last field; a menu opens next to its trigger, not in a far-away sheet). Unlike desktop, screen edges are *not* easier to hit on touch. https://www.nngroup.com/articles/fitts-law/
- **Hick's law:** decision time grows (logarithmically) with the number of equally likely choices. Use: few top-level choices, good defaults, grouped or ordered long lists. Limit: it doesn't mean "always fewer options." Well-organized menus with more than 7 items work fine, and alphabetical order helps long lists. https://www.nngroup.com/videos/hicks-law-long-menus/ · https://www.nngroup.com/articles/chunking/
- **Jakob's law:** "users prefer your site to work the same way as all the other sites they already know." On mobile, that means the other apps on *their* phone. Reuse familiar patterns (tab bar, system Back, standard icons, pull-to-refresh) and save novelty for content and brand. https://www.nngroup.com/articles/end-of-web-design/

## 18. Cross-platform apps: platform conventions vs one brand design

- **Be consistent in two ways:** within your app (internal) and with the platform (external). NN/g's usability heuristic requires both. [Expert] https://www.nngroup.com/articles/consistency-and-standards/
- **Keep these the same everywhere:** content, features, core workflows, information architecture, brand color, type, imagery and voice. [Expert] https://www.nngroup.com/articles/omnichannel-consistency/ · https://www.nngroup.com/articles/mobile-first-not-mobile-only/
- **Follow each platform for:** Back behavior, navigation mechanics, system controls (pickers, switches, share sheets), gestures, permission flows and notification settings. *Why:* users carry habits from the other apps on the same phone (Jakob's law). In NN/g's 2013 example, a copied iOS design gave Android users a redundant on-screen Back and a "clearly nonnative" tab bar. Bottom navigation has since become standard on Android, so check current platform guidance rather than old rules. [Moderate, dated] https://www.nngroup.com/articles/mobile-native-apps/
- **Platform convention is the default, not law.** Break it when testing shows it hurts the task. Example: NN/g recommends against the iOS convention of a top-right form Submit, because people fill forms top to bottom. [Moderate] https://www.nngroup.com/articles/4-ios-rules-break/

## 19. Behavioral design, used honestly

These principles come up in practitioner content (uxpeak, "The UX Psychology Behind Apps People Can't Stop Using", 2026) and have research behind them. They are fine to use when they help people do what *they* want, with true information. The line: if the person would feel tricked once they saw what you did, it's a deceptive pattern (§16).

- **Smart defaults:** pre-select the most common, lowest-risk choice so the task becomes "scan and adjust" (dates, quantities, plan). Default effects are well documented (Johnson & Goldstein 2003, organ donation). Never default to something that costs money, shares data, or opts into marketing. [Strong for the effect] https://doi.org/10.1126/science.1091721
- **Fewer choices at once — as a nudge, not a law.** The famous "24 vs 6 jams" study (Iyengar & Lepper 2000) is often quoted; a later meta-analysis found choice overload is inconsistent and depends on context (Scheibehenne et al. 2010). Group and order options well (§17 Hick's law) rather than hiding them. [Moderate] https://doi.org/10.1086/651235
- **Show real progress:** a progress indicator that starts with steps the person really completed (e.g. "Account created ✓ — 1 of 5") raises completion (endowed progress effect, Nunes & Drèze 2006). Never show fake progress. [Moderate] https://doi.org/10.1086/500480
- **Give value before asking:** show a useful result (a partial report, a first lesson, a browseable catalog) before asking for an account; ask to *save* what they made. Consistent with NN/g's login-wall findings (§7). [Moderate]
- **Let people invest first:** letting someone set preferences or complete a first task before sign-up makes the account feel worth keeping (Duolingo pattern). Label the step "Continue", keep a visible way to leave, and keep the work if they leave. [Practitioner]
- **Truthful loss framing is fine; guilt-trip framing isn't.** "These 3 files will be deleted on Nov 30" is honest and useful. A dismiss button like "I'll risk it" or "No thanks, I hate saving money" is confirmshaming; countdowns that reset are fake urgency (§16). Dismiss labels stay neutral: "Not now", "No thanks". [Expert: NN/g, FTC 2022]
- **Price in context:** showing an add-on's price next to the main purchase ("+$49, 2.6% of your order") is fine when the numbers are accurate and the add-on isn't pre-selected. [Practitioner]
- **Emotional design / mascots** add personality and help retention, but guilt-tripping reminders and widgets cross into manipulation. Keep them encouraging, never shaming. [Practitioner]

---

## Common mistakes (checklist for the agent)

1. Main navigation hidden behind a hamburger when 5 or fewer sections would fit in a visible tab bar.
2. Icon-only tabs or buttons with no text labels (except home, search and similar).
3. Placeholder text used as the field label, or labels that vanish on focus.
4. Wrong keyboard (text keyboard for phone or code), or missing `autocomplete` / content-type hints, so autofill fails.
5. Errors shown while the user is still typing, or before they've typed anything; generic "Invalid input" messages; errors in toasts.
6. Submit button disabled with no explanation of what's missing, or placed at the top of the form.
7. Password field with no show toggle, paste blocked, a "confirm password" field, or symbol/capital rules.
8. Login wall or swipe-through tutorial at first launch; guest option hidden or missing.
9. All permissions requested on first launch, with no reason; the app breaks or nags after "Don't allow."
10. Notification permission requested before the user has seen any value; no in-app notification settings.
11. Blank screens: no empty-state message, or "No items" flashing before data loads.
12. Spinner for everything: spinners on sub-second loads, spinners with no progress or cancel for 10+ second tasks, shimmering skeletons that don't match the real layout.
13. No feedback within 0.1 s of a tap, so users tap twice and double-submit.
14. Key actions available only through a swipe or long-press, with no visible button.
15. Confirmation dialogs on routine actions (users learn to tap "Yes" blindly) and no undo.
16. Tiny targets in corners and at edges; delete and send placed next to frequent actions.
17. Back resets scroll position and filters, or closes a whole stack of sheets; overlays with no visible Close.
18. Infinite scroll for goal-directed lists (products, results) with no way back to the same spot.
19. Filters that reload results after every tap, with no visible summary of applied filters.
20. Copying one platform's navigation to the other (iOS-style back caret on Android, Android patterns on iOS).
21. Deceptive patterns: confirmshaming, pre-ticked add-ons, fake timers, hard-to-find cancel, repeated permission nagging.
22. Treating "thumb zone" heatmaps as law: banning the top of the screen, or cramming everything into the bottom third.

## Gaps and claims I could not verify

- **"Autofill makes forms about 30% faster" (often attributed to Google):** only found in secondary sources; not used as a rule.
- **Optimistic UI:** no controlled usability study found. The rule is practitioner guidance derived from the response-time limits.
- **Scroll-depth numbers (57% / 74%) come from desktop eye-tracking.** I found no newer phone-specific equivalent.
- **Hoober's touch-accuracy figures** come from a large dataset whose method is not fully published. The grip data is from 2013 (phones up to ~5.5"). Direction is reliable; exact percentages on today's 6.7" phones are unknown.
- **NN/g's tutorial findings** ("didn't improve performance") are stated without published numbers.
- **Baymard percentages change between yearly editions.** Figures here are from the 2025 checkout benchmark and the "Mobile UX Trends 2026" article; older 2015 mobile-forms numbers are marked.
- **Permission-request numbers (12%, 81%)** come from Tan et al. 2014 as reported by NN/g. I did not read the original paper.
- **iOS rules on pre-permission screens** (whether a "Not now" button is allowed before the system prompt) are left to the platform research.

## Sources

**Touch, grip, targets**
- Hoober, "How Do Users Really Hold Mobile Devices?" (UXmatters, 2013): https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php
- Hoober, "Design for Fingers, Touch, and People, Part 1" (2017): https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php
- Hoober, "Design for Fingers, Touch, and People, Part 3" (2017): https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php
- Bergstrom-Lehtovirta & Oulasvirta, "Modeling the Functional Area of the Thumb…" (CHI 2014): https://doi.org/10.1145/2556288.2557354
- NN/g, "Touch Targets on Touchscreens" (2019): https://www.nngroup.com/articles/touch-target-size/
- NN/g, "Fitts's Law and Its Applications in UX" (2022): https://www.nngroup.com/articles/fitts-law/
- W3C, WCAG 2.2 SC 2.5.8 Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- W3C, What's New in WCAG 2.2: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- W3C, SC 2.5.1 Pointer Gestures: https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html

**Navigation and content**
- NN/g, "Hamburger Menus and Hidden Navigation Hurt UX Metrics" (2016): https://www.nngroup.com/articles/hamburger-menus/
- NN/g, "Mobile navigation study" (2016): https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/
- NN/g, "Basic Patterns for Mobile Navigation" (2015): https://www.nngroup.com/articles/mobile-navigation-patterns/
- NN/g, "Icon Usability" (2014): https://www.nngroup.com/articles/icon-usability/
- NN/g, "When to Save a User's Place" (2025): https://www.nngroup.com/articles/saving-scroll-position/
- NN/g, "Accidental Dismissal of Overlays" (2022): https://www.nngroup.com/articles/accidental-overlay-dismissal/
- NN/g, "Reading Content on Mobile Devices" (2016): https://www.nngroup.com/articles/mobile-content/
- NN/g, "Scrolling and Attention" (2018): https://www.nngroup.com/articles/scrolling-and-attention/
- NN/g, "Progressive Disclosure" (2006): https://www.nngroup.com/articles/progressive-disclosure/
- NN/g, "Infinite Scrolling Is Not for Every Website" (2014): https://www.nngroup.com/articles/infinite-scrolling/
- NN/g, "Carousels on Mobile Devices" (2018): https://www.nngroup.com/articles/mobile-carousels/
- NN/g, "Mobile First Is NOT Mobile Only" (2016): https://www.nngroup.com/articles/mobile-first-not-mobile-only/

**Forms, sign-in, checkout**
- NN/g, "Placeholders in Form Fields Are Harmful" (2014): https://www.nngroup.com/articles/form-design-placeholders/
- Penzo, "Label Placement in Forms" (UXmatters, 2006): https://www.uxmatters.com/mt/archives/2006/07/label-placement-in-forms.php
- Wroblewski, "Inline Validation in Web Forms" (A List Apart, 2009): https://alistapart.com/article/inline-validation-in-web-forms/
- NN/g, "10 Design Guidelines for Reporting Errors in Forms" (2019): https://www.nngroup.com/articles/errors-forms-design-guidelines/
- NN/g, "Error-Message Guidelines" (2023): https://www.nngroup.com/articles/error-message-guidelines/
- Google web.dev, "Payment and address form best practices": https://web.dev/articles/payment-and-address-form-best-practices
- Google web.dev, "Sign-in form best practices": https://web.dev/articles/sign-in-form-best-practices
- Wroblewski, "Showing Passwords on Log-In Screens" (2015): https://www.lukew.com/ff/entry.asp?1941
- NIST SP 800-63B (800-63-4 series): https://pages.nist.gov/800-63-4/sp800-63b.html
- Baymard, Cart Abandonment Rate (2025): https://baymard.com/lists/cart-abandonment-rate
- Baymard, Checkout UX Best Practices 2025: https://baymard.com/research-articles/current-state-of-checkout-ux
- Baymard, State of Mobile Checkout & Form Usability (2015): https://baymard.com/research-articles/mobile-ecommerce-checkout-forms
- Baymard, Mobile UX Trends 2026: https://baymard.com/blog/mobile-ux-ecommerce
- Baymard, Avoid Multi-Column Forms: https://baymard.com/blog/avoid-multi-column-forms
- Baymard, Avoid Splitting Single Input Entities: https://baymard.com/blog/mobile-form-usability-single-input-fields
- Baymard, Applied Filters overview: https://baymard.com/research-articles/how-to-design-applied-filters
- Baymard, 2024 Product Finding update: https://baymard.com/blog/product-finding-2024-launch
- Baymard, 2021 Telco benchmark (Load More): https://baymard.com/blog/2021-telco-benchmark
- Baymard, Return Users to Same Place in List: https://baymard.com/blog/return-same-place

**Onboarding, permissions, notifications**
- NN/g, "Mobile-App Onboarding" (2020): https://www.nngroup.com/articles/mobile-app-onboarding/
- NN/g, "Onboarding Tutorials vs. Contextual Help" (2023): https://www.nngroup.com/articles/onboarding-tutorials/
- NN/g, "Login Walls Stop Users in Their Tracks" (2014): https://www.nngroup.com/articles/login-walls/
- NN/g, "3 Design Considerations for Effective Mobile-App Permission Requests" (2019): https://www.nngroup.com/articles/permission-requests/
- Android Developers, "Request runtime permissions": https://developer.android.com/training/permissions/requesting
- NN/g, "Five Mistakes in Designing Mobile Push Notifications" (2018): https://www.nngroup.com/articles/push-notification/
- Pielot et al., "An In-Situ Study of Mobile Phone Notifications" (MobileHCI 2014): https://doi.org/10.1145/2628363.2628364
- Fitz et al., "Batching smartphone notifications can improve well-being" (2019): https://doi.org/10.1016/j.chb.2019.07.016
- Mehrotra et al., "My Phone and Me" (CHI 2016): https://discovery.ucl.ac.uk/1502364/1/CHI16.pdf

**Status, states, gestures, search**
- NN/g, "Response Times: The 3 Important Limits": https://www.nngroup.com/articles/response-times-3-important-limits/
- NN/g, "Progress Indicators Make a Slow System Less Insufferable" (2014): https://www.nngroup.com/articles/progress-indicators/
- NN/g, "Skeleton Screens 101" (2023): https://www.nngroup.com/articles/skeleton-screens/
- Google web.dev, "Interaction to Next Paint": https://web.dev/articles/inp
- Google web.dev, "Offline UX design guidelines": https://web.dev/articles/offline-ux-design-guidelines
- NN/g, "Designing Empty States in Complex Applications" (2021): https://www.nngroup.com/articles/empty-state-interface-design/
- NN/g, "Indicators, Validations, and Notifications" (2024): https://www.nngroup.com/articles/indicators-validations-notifications/
- NN/g, "Confirmation Dialogs Can Prevent User Errors" (2018): https://www.nngroup.com/articles/confirmation-dialog/
- NN/g, "Using Swipe to Trigger Contextual Actions" (2017): https://www.nngroup.com/articles/contextual-swipe/
- NN/g, "Contextual Menus": https://www.nngroup.com/articles/contextual-menus/
- NN/g, "The Magnifying-Glass Icon in Search Design": https://www.nngroup.com/articles/magnifying-glass-icon/
- NN/g, "Enriched Site-Search Suggestions: Rarely Used": https://www.nngroup.com/articles/enriched-site-search-suggestions/

**Deceptive patterns, laws, cross-platform**
- NN/g, "Deceptive Patterns in UX" (2023): https://www.nngroup.com/articles/deceptive-patterns/
- Mathur et al., "Dark Patterns at Scale" (2019): https://arxiv.org/abs/1907.07032
- Luguri & Strahilevitz, "Shining a Light on Dark Patterns" (J. Legal Analysis, 2021): https://academic.oup.com/jla/article/13/1/43/6180579
- FTC, "Bringing Dark Patterns to Light" (2022): https://www.ftc.gov/reports/bringing-dark-patterns-light
- EU Digital Services Act (Reg. 2022/2065), Art. 25: https://eur-lex.europa.eu/eli/reg/2022/2065/oj
- NN/g, "Hick's Law: Designing Long Menu Lists" (video, 2018): https://www.nngroup.com/videos/hicks-law-long-menus/
- NN/g, "How Chunking Helps Content Processing": https://www.nngroup.com/articles/chunking/
- Nielsen, "Jakob's Law of Internet User Experience" (2000): https://www.nngroup.com/articles/end-of-web-design/
- NN/g, "Consistency and Standards (Heuristic #4)": https://www.nngroup.com/articles/consistency-and-standards/
- NN/g, "Consistency in the Omnichannel Experience": https://www.nngroup.com/articles/omnichannel-consistency/
- NN/g, "Mobile: Native Apps, Web Apps, and Hybrid Apps" (2013): https://www.nngroup.com/articles/mobile-native-apps/
- NN/g, "4 iOS Rules to Break" (2015): https://www.nngroup.com/articles/4-ios-rules-break/
