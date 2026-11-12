# The tells

What a model draws by default, what to put there instead, and why. Every
row comes from a real app that went through this, and from what its owner
rejected along the way.

A tell being reasonable is not a defense. Keep one only when you can say
what this product loses without it.

## Hard fails

A screen with any of these is not done, whatever else is good about it.
Give this list to judges word for word.

- A fact said twice on one screen.
- A screen's name said twice (top bar and page title).
- A screen made only of row cards that isn't truly a list.
- Decoration with no job: a texture, a wave, a banner, a mascot, a badge.
- Gradient blobs, glassy pills, emoji as icons, cards inside cards.
- A grey box around everything.
- Tiny all-caps labels with wide letter spacing.
- A sentence explaining the screen.
- Thin, even-weight outline icons, each in the same pale rounded square.
- A badge or chip on everything. Numbers shown for decoration.
- A different radius, icon style, or spacing for no reason.
- Motion that makes the person wait.

## Structure

| Tell | Instead | Why |
|---|---|---|
| A rounded card around every list, on a grey page | One page colour, flat rows split by hairlines. A card only for one thing. | A card is one thing you can pick up, not a frame around a list. |
| Every figure in its own box, boxes inside boxes | One row of figures split by hairlines. One surface level per region. | Boxes make everything the same weight, so nothing leads. |
| Every screen built from the same parts | Each screen shaped by its one job: a hero, tiles, or rows | If tabs can't be told apart blurred, the app reads as a settings page. |
| A coloured stripe down the left edge of a card | A time block, a dot, or nothing | The stripe is a model's favourite accent and says nothing. |
| The same weight whether something is happening now or in three days | Raised only while it matters now, one quiet line otherwise | The layout should show urgency before the words do. |
| A dashboard of equal tiles on the home screen | The one answer first, top left, then the detail | "What do I do now" has one answer. |
| The profile hidden in a corner avatar or an oddly named tab | Where this platform's best apps put it | People bring habits. Use them. |
| A stock avatar circle with initials | The person's real details, or no avatar | An initials circle is a placeholder that shipped. |
| Search as a small icon | A search bar where people expect it, when search is a main job | An icon hides the main way in. |
| A feed sorted newest first, for things people look up by place | The grouping they already know (course → week → file) | They should not have to relearn where things live. |
| Buttons that don't fill their row, uneven sizes side by side | One width rule per kind of control | Uneven sizing reads as unfinished. |
| A dialog far bigger than its content | Sized to what it holds | Empty space in a dialog reads as a template. |
| The system title bar above the app's own top bar | One bar, with the system's buttons inside it | Two bars is the default nobody removed. |

## Icons and marks

| Tell | Instead | Why |
|---|---|---|
| Lucide, Heroicons, Feather, or Phosphor thin outlines, used as shipped | A family chosen for this product and platform, each icon drawn for the size it shows at | The default sets are the look of every generated app. |
| Every icon in the same pale rounded square or circle | Bare glyphs for actions. A solid tile only where the icon is a destination. | The pale square is the single strongest tell. |
| One glyph meaning two things, two glyphs for one thing | One glyph, one meaning, checked across the app | Icons are words. Synonyms confuse. |
| Emoji as icons | Real icons, or nothing | Emoji render differently everywhere and read as a draft. |
| A letter in a coloured square standing in for a logo | The real logo of the real thing | A fake logo makes the product look fake. |
| An app icon made of text on a gradient | A drawn mark, made for every size | It is the first thing people see. |
| A filled icon that changed meaning when filled | Check each filled icon still says the same thing | An empty ring is "not started". Filled, it reads as "done". |
| Arrows from the set that look stretched beside text | Arrows drawn to sit with the type | Found only in pictures, never in code. |
| Mixed icon styles on one screen | One family, one weight, filled only for "you are here" | Mixed styles show nobody chose. |

## Colour

| Tell | Instead | Why |
|---|---|---|
| Purple or indigo gradients, a blue-to-violet hero | The product's own colour, flat | It is the house colour of generated UI. |
| Gradient text | Solid text | Decoration that hurts reading. |
| Every tile the same pale tint | A solid colour per destination on the main screen, the rest one quiet colour | People find a service by its colour. |
| A different hue on everything | Colour only where it carries meaning | A rainbow has no hierarchy. |
| Red or amber used for identity or emphasis | Red only for loss and danger, amber only for "needs you soon", green for done and live | Otherwise red shows up where nothing is wrong. |
| Identity colours that collide with status colours | Identity hues kept clear of red, amber, green, and grey | A thing should never look in danger or switched off because of its colour. |
| Grey for a real, active thing | Grey only for "not yet" and "not applicable" | Grey reads as switched off. |
| A disabled primary button in pale brand colour | Grey when it can't be pressed | A faded blue reads as either. |
| An outlined button beside a filled one, for two real actions | Both filled when both are primary paths | The outlined one reads as disabled. |
| Colour as the only signal | A glyph and a word beside it | Some people can't see the colour. |
| Boxes in dark mode where light mode is flat | The same layout in both themes | Dark mode is not a second design. |

## Type and space

| Tell | Instead | Why |
|---|---|---|
| Inter, Poppins, or a web font nobody picked | The system font, or one face chosen for a reason | The system font feels native and loads instantly. |
| Hand-typed sizes (`text-[13px]`), one-off radii | A named scale for size, radius, layer, and duration | Polish only lasts if new code uses the tokens. |
| Spaced-out capitals for section labels | Sentence case, normal spacing | It is the label style of every template. |
| Heavy black headings on everything | One page title. The rest stays quiet. | When everything shouts, nothing leads. |
| Large rounded corners on every element | Radius by what the corner belongs to, growing with it | Uniform big radius is the default card. |
| Text clipped in a field, awkward wrapping in a narrow space | Fit the longest language at the narrowest width | Check it in the picture. |

## Depth and effects

| Tell | Instead | Why |
|---|---|---|
| A shadow on every card | A 1 px edge. Shadows only for what floats: menus, dialogs, toasts. | Shadow means "above the page". Cards are on it. |
| Glow shadows, coloured shadows | None | Glow carries no information. |
| Backdrop blur behind dialogs and bars | A solid surface, or the platform's own material | Blur costs frames and reads as a template. |
| Glass pills | A plain control | Same. |
| Dotted textures, waves, blobs in headers | Nothing, or a picture of the real product | Ornament is what fills space when nobody chose. |
| A pill or badge on every row | A tag only on the row that is the exception | A mark on everything marks nothing. |
| Several source tags per row | The source only where it changes what to do | Tag soup. |

## Words

| Tell | Instead | Why |
|---|---|---|
| An explaining sentence under every title and beside every row | The fact once. A bar or dot with one word. The why behind an info button. | Reading a screen should not feel like reading a page. |
| The same fact three ways (a bar, a time, a countdown) | One picture and one short label | Saying it twice is a hard fail. |
| A stat tile showing "0" | A check and a word, or no tile | A zero is not news. |
| Labels that name the mechanism ("Maximum GPA") | Labels that name what is inside ("Highest GPA still possible") | The label should answer, not describe. |
| Codes as titles | The name people say, whole | Nobody knows a thing by its code. |
| Heavy use of ":" and ";", em dashes, "Oops", "Welcome back!" | See `ui-copywriting` | These read as machine-written. |
| A new idea explained in a paragraph | A small key built from the real thing, shown once | Teach by showing. |

## Motion

| Tell | Instead | Why |
|---|---|---|
| Screens fading in, rows staggering in | Instant. A row moves only when the person's own action removes it. | Entrances make people wait for something they asked for. |
| An animated command palette or search | There and gone at once | It is opened many times a day. |
| Hover lift and scale on cards | An instant hover colour. A button presses to 97%. | Lift is decoration. Press is feedback. |
| Things growing from nothing | From 98%, and out the way they came, a little quicker | Zero to full reads as a toy. |
| `transition: all` | Name the properties. Move only transform and opacity. | `all` animates layout and stutters. |
| A dot pulsing forever, a number glowing when it changes | A few pulses, then rest. A changed number counts to its value. | Loops pull the eye from the task. |
| A dialog that jumps or overshoots | 200 ms in from 98%, 150 ms out | Overshoot belongs to one signature moment at most. |
| A button's label swapping with a jump | The control changes size smoothly to fit the new words | The jump reads as a glitch. |
| A spinner that just stops when a step succeeds | A clear moment: a check, a word, then move on | People need to see that it worked. |
| Animation on every screen | One loud, earned moment, usually the first run | Delight spread thin is noise. |

## States

| Tell | Instead | Why |
|---|---|---|
| A lone spinner on a blank page | Placeholders in the shape of what is coming | The shape tells them what to expect. |
| A loader beside content that is already there | The loader goes when the content arrives | It looks stuck. |
| Offline that looks the same as online | A banner on every screen, with the time of the last data and the one fix | Old data must never look live. |
| The raw error from the code, or an error only in a toast | What went wrong in plain words and the way out, where the person is looking | A toast is gone before they read it. |
| An empty state with a sad illustration | What shows here, and when | Small and kind. |
| Actions hidden until hover | Always there, faint until the row is hovered or focused | Nobody should hunt. |
| Alerts with no way to dismiss them | A way to put each one away, and to bring it back | People should not have to keep looking at it. |

## First run and flow

| Tell | Instead | Why |
|---|---|---|
| A three-slide onboarding deck | No slides. Put the show where the person already waits, like the first load. | Slides delay the product. |
| A welcome card with a list of features | One scene: one line, one sentence, one button, and the real product coming into view | A list says nothing about how it feels. |
| A tour that points at menu items | A tour that goes into each screen and lights its real parts | Labels teach nothing. |
| Asking for notifications on the first screen | Ask late, once, at the moment it helps | Asked first, it reads as a promo. |
| A card and the arrow on it going to different places | One card, one target | Use the app. This is only found by tapping. |
| A custom gesture or sheet where the platform has one | The platform's own back, sheets, and menus | Native parts feel right for free. |
| Two parts doing the same job with different words, colours, and icons | One part, used everywhere | One name per thing. |
| A layout from another kind of app (a to-do app's shape on a school system) | The mental model people already have | Start from what they know. |
| A feature that exists because it could | Cut it, or make it clearly easier than the path it replaces | It has to earn its own screen. |

## What to leave alone

Not everything a reference app does is worth taking, and not every rule
of thumb survives contact with the real screen.

- Shuffling "recommended" rows, a raised centre tab, icon-only tabs.
- Another product's signature look. It reads as a copy.
- Cutting words is not enough. A screen cut to its budget with no colour,
  focal number, or mark put back reads as plain.
- A plain list often beats a grid of pastel cards. Try both in pictures.
- Haptics and sound belong to finished actions and the first run only.
