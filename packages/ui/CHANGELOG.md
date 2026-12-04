# Changelog

Versions follow [semver](https://semver.org/). Through `0.x`, breaking changes may land in a
**minor** release; each one is listed below under "Breaking", together with how to move across it.

> 🇹🇷 Türkçe için [tamga.org.tr/tr](https://tamga.org.tr/tr).

## Unreleased

> The phone field says when a number does not fit its country, and offers the country it does fit.

### Added

- **`PhoneField` checks the number against the country.** Each country's possible national
  lengths now ship with the kit (`UZUNLUKLAR` in `phone-data.ts`, generated from Google's
  libphonenumber v9.0.45 by `scripts/uret-telefon-uzunluk.mjs`; nothing new at runtime). A number
  too short or too long for the chosen country turns the box invalid and shows an error line; the
  check runs on leaving the box or on paste, never while typing. The new `labels.tooShort`,
  `labels.tooLong` and `labels.errorPrefix` are optional: without them the field looks as before.
  `onCheck` reports `"ok"`, `"short"` or `"long"` on every change so a form can hold the save;
  an empty number is `"ok"`; the `PhoneCheck` type names the three states.
- **`PhoneField` suggests the country a number does fit.** Digits typed without a "+" that do not
  fit the chosen country but read as another country's number (90 + 10 digits) get a question and
  a button under the error, `labels.suggest` and `labels.switchTo`; the button switches the
  country and keeps the national part. The field never switches on its own. Both labels optional.

### Fixed

- **A field's error line keeps its glyph on the first line.** When the error wrapped to two or
  three lines under a narrow box, the warning glyph was centred on the block and sat beside the
  middle line; it now aligns with the first line.

## 0.29.3

> A phone number pasted with its country code no longer gets the code twice.

### Fixed

- **`PhoneField` no longer doubles the country code.** A number typed or pasted with a "+" or
  "00" ("+90 555 123 45 67") was read as a national number, so the field put the country's code in
  front of it a second time and stored `+90905551234567`; the box looked right while typing, and
  the wrong number showed only on the next visit. Such a number is now read as international: the
  country list switches to its country, the box keeps the national part, and spaces, dashes and
  brackets are dropped. Typing by hand, "+49" stays in the box; with the first digit after the
  code the country moves to the list and that digit stays in the box. Where countries share a code
  (+1), the selected country comes first, then `defaultCountry`, then the code's owner. Plain
  digits without a "+" or "00" are still a national number; there is no guessing from a leading
  905.

## 0.29.2

> The site header's current-page line sits under the word, not at the foot of the link.

### Fixed

- **`SiteHeader` current-page indicator.** The 3px mark-coloured line was drawn at the bottom of
  the link's box, 11px below the text, belonging to neither the word nor the header's edge. It now
  sits 6px under the text.

## 0.29.1

> A site's own section rhythm wins: the `--site-sec-*` defaults moved to the root.

### Fixed

- **`--site-sec-sm`, `--site-sec-md`, `--site-sec-lg` can be overridden from `:root`.** 0.29.0
  declared the defaults on `.tamga-site-section` itself, so a site's `:root` value lost to the
  element's own declaration and the documented override did nothing. The defaults now sit on
  `:where(:root)`, at zero specificity inside the kit's layer; the component only reads them, and
  the site's `:root` wins in every setup. A gate test holds the tokens off the element.

## 0.29.0

> A section's padding is fluid and set per side; it can be linked to and named; its divider can run below or on both sides.

### Added

- **`Section` `padTop`, `padBottom`, `pad="none"`** · one side's padding on its own, or none: under a
  hero that already carries the space, around a legal page's own rhythm. The three sizes are now
  fluid tokens, `--site-sec-sm`, `--site-sec-md` (48 to 72px) and `--site-sec-lg` (72 to 112px),
  that a site overrides to set its own rhythm.
- **`Section` `divider="bottom"` and `"both"`** · the ink line below, or above and below for a
  band; `true` is still the line above.
- **`Section` `id`, `aria-label`, `aria-labelledby`, `style`** · a section can be the target of an
  in-page link and name its region without a wrapper; `style` reaches the ground, for a custom
  colour or a background image.

## 0.28.0

> A second layer, for websites: `tamga-ui/site` and `tamga-ui/site.css`, 39 pieces and a palette generator, on the same tokens as the product layer. Documented under "Web Siteleri" at tamga.org.tr; the reasoning in `docs/adr/0005-brand-katmani.md`.

### Added

- **The site layer, `tamga-ui/site`** · components for the public faces of a product (a marketing
  site, a portal, a status page), set apart from the product layer by one law: a selection fills
  with the brand's **mark colour** and sits, where the product layer draws a selection as an edge.
  Styles in `tamga-ui/site.css`, classes `.tamga-site-*`; the product layer never reads the mark
  colour, and a product screen never uses this layer. The first pieces:
  - **`makeBrandPalette`** and **`brandPaletteCss`** · a two-theme token set from a site's few
    colours (action, mark, ground, swatches), measured; a colour is nudged only when the text on
    it would not read, and the `notes` say so.
  - **`SiteHeader`** · the site's header: logo, pages, a mega menu (`HoverMenu`), a language menu
    and the phone menu; `tone` page or accent.
  - **`SiteFooter`** · the site's footer in columns, with the mark and the small print.
  - **`Hero`** · the page's opening on the brand ground: the one `h1`, a lead, the main
    interaction; `layout` centred or split with `art`.
  - **`SectionIntro`** · a section's heading and lead, centred or at the start.
  - **`CTABanner`** · the page's closing band on the brand ground: a last heading, a sentence,
    the actions, a sticker beside them.
  - **`Panel`** · the layer's heavy surface: a 2px edge and a 6px hard shadow in one colour;
    `edge="mark"` for an information surface, `tail` for a speech bubble.
  - **`Tile`** · a tilted icon tile with an edge and a hard shadow; straightens on hover.
  - **`Sticker`** · a mascot's die-cut sticker: an open edge on four sides, an ink shadow.
  - **`LabelSticker`** · a small tilted label, "Idea of the week"; tones accent, warn, mark.
  - **`Highlight`** · the highlighter band behind one word of a heading, in the mark colour.
  - **`HeadingStop`** · the square stop at a heading's end, the page's signature.
  - **`Eyebrow`** · a small monospaced label over a heading or beside a value.
  - **`MarkTabs`** · tabs or a segment where the chosen one fills with the mark colour.
  - **`MarkChip`** · a filter chip that fills with the mark colour when pressed.
  - **`MarkThumb`** · picking one of several thumbnails; the chosen one ringed in the mark.
  - **`ChoiceList`** · a vertical choice with an icon tile and a count per row.
  - **`CountToggle`** · a toggle with a count (support, like, join) that celebrates once, only
    on the person's own action, and never under reduced motion.
  - **`StageMeter`** · how many steps of a process are done, as boxes, and which one it is at.
  - **`StageTrack`** · the stages in full, one cell each with its name and date.
  - **`PromptBar`** · one box with an icon, the text and the action inside the same frame.
  - **`HoverMenu`** · a panel that opens on hover or on focus within, for a mega menu.
  - **`BeforeAfter`** · before and after, with a slider.
- **`River`** (site layer) · a picture and a paragraph side by side, the spine of a marketing page.
  `media` is the caller's (a photo, a sticker, a screen); `title`, `text`, an optional `eyebrow`
  and `action`. `align` picks the picture's side (`start` · `end`), rivers on a page alternate;
  `ratio` `half` or `wide`; `ground` `page` or the brand's `wash`; `frame` off for a sticker.
  Picture first in the DOM on every side, so a screen reader hears each river in the same order.
- **`Pillar`** (site layer) · a feature's short card: an `icon` (a `Tile` or an `Icon`, decoration),
  a `title`, a sentence or two of `text`, an optional `action`. Set in rows of three or four; the
  grid is the caller's. `frame` adds an edge and a hard shadow for pillars that stand alone on a
  page; `align` follows the intro above it.
- **`FAQ`** (site layer) · questions answered like a chat: numbered question cards in a tab list
  on the left, a window on the right where the chosen question is a bubble and its answer comes
  back beside the one who answers (`avatar`, a mascot or a person). A string answer is typed out,
  never under reduced motion. `labels.window` and `labels.status` fill the window's bar. On a
  narrow screen there is no window: the cards fold open one at a time.
- **`PricingOptions`** (site layer) · plan cards side by side: name, a line under it, a picture in
  a framed box, the price with its period, the included rows with a filled check, and the plan's
  action. `featured` lifts one card on the accent ground with a deeper shadow; `badge` pins a
  sticker on its corner. Cards sit on one baseline, so the lifted one reads as lifted.
- **`Testimonial`** (site layer) · someone's words: a large opening quote mark in the accent, the
  quote in the display face, under it who said it (`name`, `role`, an `avatar` in a tilted tile,
  a `logo` at the end). A card with an edge and a hard shadow (`frame`), `size="lg"` for one that
  stands alone as a section, `align="center"` under a centred intro.
- **`Statistic`** (site layer) · a big figure and what it counts: `value` in the display face with
  tabular figures, `label` under it, a small `note` for where it comes from. `size="lg"` for a
  figure that carries a section alone, `tone="accent"` for the one figure a row leads with,
  `frame` for a card with an edge and a hard shadow.
- **`LogoSuite`** (site layer) · a short `title` and a row of logos at one height, the logos the
  caller's, grey until hovered. `flow` drifts the row right to left, pausing under the pointer and
  still under reduced motion: the one written exception to ADR-0005's "nothing moves by itself".
  `size="lg"` for a row that is a section of its own, `divider` for an ink line above and below.
- **`Bento`** (site layer) · a grid of boxes of different sizes, six columns wide: each box a
  `title`, a sentence of `text`, a `visual` clipped to the box's corners and an optional `action`.
  `span` (2, 3, 4 or 6) and `rows` (1 or 2) set the box's size, `ground` its surface (page, wash,
  accent, ink), `layout="side"` puts the visual beside the text on a wide box. One column on a
  narrow screen.
- **`ComparisonTable`** (site layer) · the plans' features side by side, a real table: rows are
  features, columns plans; `true` draws a filled check, `false` a faint dash, anything else as
  given. `featured` tints one column, an `action` per column sits in the foot. Scrolls inside
  its own box on a narrow screen.
- **`CTAForm`** (site layer) · a one-line form: a labelled input and the one button, a `note`
  under them, the submit's result in a `status` line read aloud. For a newsletter or a waiting
  list; the sending is the caller's.
- **`BreakoutBanner`** (site layer) · a full-width band between two sections: an `eyebrow`, a
  heading, a sentence, one or two `actions` and, on the end side, an `art`. On the brand's
  `wash` or the `page` ground with an ink line above and below; the CTA banner's lighter cousin.
- **`Timeline`** (site layer) · a vertical timeline for a roadmap or a "what happened" page:
  each stop a monospaced `date`, a heading, a sentence and an optional `media`. Square marks on
  an ink line; `state` `done`, `current` (filled in the mark colour, `aria-current`) or `todo`
  (faint). The product layer's `TimelineStrip` stays the one-row strip.
- **`AnchorNav`** (site layer) · a sticky strip that jumps to a long page's sections: the page's
  `title` at the start, the section links, one `action` at the end. The link of the section in
  view fills in the mark colour (`aria-current`), found with an `IntersectionObserver`; `offset`
  is where it sticks under a sticky header.
- **`Footnotes`** (site layer) · the notes at the page's foot, numbered, each with a way back to
  its reference in the text; the reference itself is a link the caller writes with
  `tamga-site-footnote-ref`.
- **`Section`** (site layer) · a page section: a full-width `ground` (page, wash, accent, ink) with
  the content in the site's column (`--site-wrap`, the kit's gutter) and three sizes of vertical
  `pad`. Every site was writing the same page-wrap utility by hand.
- **`Prose`** (site layer) · the body of written text: a changelog entry, an article, a legal
  page. Dresses the headings, paragraphs, lists (square bullets), quotes, links and code inside
  it in the kit's measure; `size="lg"` for an article read on its own, `measure` the line length.
  An HTML string from an editor goes in as `html`, so its elements are the body's direct children.
- **`ColorLabel`** (site layer) · a label whose `color` comes from data, a category or a team:
  the ground is the colour's light tint, the ink and edge the colour darkened with ink, so a
  light yellow still reads. An `icon` before the text; `sm` inside a list row.
- **`Hero` `eyebrow`** (site layer) · a short monospaced line above the title, the way the kit's
  `PageBand` carries one.
- **`SortableBoard`** · a board of columns: a card sorts inside its column and moves across columns,
  `SortableList`'s sibling with the same handle, the same lifted row and the same announcements. Up
  and down reorder, left and right change column, on the keyboard too; the board is controlled, and
  a move not applied through `onMove` snaps back.
- **`Table` `narrow`** · what a table does in a box narrower than 600px (the box, a container query,
  not the screen): `scroll` keeps the columns and scrolls sideways; `list` turns every row into a
  list row, the `data-cell="primary"` cell first with its status and action, the rest on a grey
  line below, a cell's unit in `data-unit` so a bare number reads.
- **`AvatarStack` `look`** · `solid` the accent, `soft` its wash, for a quiet row of supporters next
  to a primary action.
- **`AppShell` phone menu** · below 768px the rail leaves the screen and the menu opens in a sheet
  from the start edge; `labels.openMenu` and `labels.closeMenu` name its button and close control.

### Changed

- **Esc closes only the topmost layer.** One listener on the document decides; a calendar or a
  list open inside a dialog closes first, the dialog on the next Esc. A tooltip closes on Esc too,
  since keyboard focus stays on its trigger. The focus trap skips `tabindex="-1"` and copes with
  focus resting outside its list.
- **`SettingsTemplate` on a phone** · the order is title, a sideways-scrolling section strip, then
  the panels; the strip no longer pushes the panels down.
- **`EmptyState`** · the action sits under the text, not beside it; side by side the title broke
  into three lines on half a card.
- **`ListTemplate`** · the filter card's children cannot overflow it on a phone.
- **`SortableList`** · pointer drags are tracked on the window, and the page's text is no longer
  selected while dragging.
- **The mark colour on a dark page** opens up, so it does not sink into the ground (ADR-0005).

## 0.27.0

> A time-only field; a settings panel can carry a title band and a save strip; a linked card can be named; a nav entry can show a picture.

### Added

- **`TimeField`** · a wall-clock time, `HH:MM`, picked in two boxes (hour, minute; AM/PM in
  12-hour locales), not typed. `step` (15 by default), `min` and `max` inclusive. In place of the
  browser's `type="time"`, whose picker never opens in Safari or Firefox. Not one long list: the
  kit's list focuses its first option on open, and a day in 15-minute steps is 96 rows.
- **`SettingsPanel` `look` and `footer`** · `band` puts the title on a tinted strip with a line
  under it; `plain`, the default, is unchanged. `footer` is the panel's save strip, laid out to
  the end: a sunk strip edge to edge with `band`, a ruled row with `plain`.
- **`Card` `aria-label`, `aria-labelledby`, `aria-describedby`** · a linked card was read out as
  everything inside it. Reach the anchor, the button or the element; a name not given is not
  written, so the markup of every existing card is unchanged.
- **`NavEntry` `image`** · a picture in the icon's place (a project's logo, an avatar), 20px
  square. `icon` stays required.

## 0.26.0

> A collapsible row's arrow can point down; a score ring can be thin, for a row of rings inside a card.

### Added

- **`Collapsible` `caret`** · which way the arrow points while closed. `side` (›, turning down
  when open) for a section of a page, the default and unchanged. `down` (⌄, turning up) for a
  row in a long list, where the arrow says "more below this row", the way a report's audit rows
  read. One glyph per direction; the arrow still turns, it does not swap.
- **`ScoreRing` `look`** · `raised` is the kit's ring, an edged and shadowed disc, the default and
  unchanged. `thin` is a fine arc round a hole tinted in the tone, with no edge and no shadow,
  for rings set side by side inside a card (a report's category scores): five raised discs read
  as five buttons.

## 0.25.0

> A dialog can carry the product's band above its title; a detail page's title can be drawn as the product marks it.

### Added

- **`Dialog` `hero`** · a slot above the title, edge to edge and outside the scrolling body: a
  filled strip, a picture, the product's own mark on its offer window. Not a second title; the
  question stays in the title, and the band stays put when the body scrolls. Left out, nothing
  is drawn. A gate test holds the band above the title and outside the scroll area.
- **`DetailTemplate` `titleMark`** · the title as the product marks it: a sign before the name,
  the name in its own colour. Drawn in the `h1` instead of `title`; `title` stays the plain text
  and is still required.

## 0.24.1

> Tab stays in the window opened from a drawer; a page section's heading sits under the page's.

### Fixed

- **A focus trap leaves Tab to the layer that has focus.** Since 0.24.0 a dialog opened from a
  sheet is portalled to the body, outside the sheet's DOM; the sheet's trap took focus to be
  "outside" and pulled it to its close button on every Tab. Now a trap stays out when focus sits
  in another open layer; it takes over again once that layer closes. A gate test holds a dialog
  inside a sheet.
- **`SectionHead size="lg"` is a step under the page title.** It was `--text-display` (30px),
  bigger than `PageBand`'s `--text-display-sm` (24px) `h1` above it; it is `--text-title` (18px)
  now, still in the display face and extrabold, above a card's 16px strip.

## 0.24.0

> A capacity bar has an empty share; page sections are real sections; a dialog stays put inside a lifted card.

### Added

- **`Progress` `split` share `empty`** · the unfilled capacity: drawn in the track's own ground,
  not a colour, and left out of the legend. A capacity bar had to paint its empty part as a grey
  "neutral" share, which read as full.
- **`SectionHead` `id` and `level`** · `id` goes to the heading element, so a
  `<section aria-labelledby>` can name itself by it; `level` sets the heading to 2, 3 or 4.
  `size="lg"` is now an `h2` by default (it was an `h3`): a page's section under the band's
  `h1` skipped a level. `base` stays an `h3`, `sub` stays a non-heading. No product used `lg`.
- **`Select` `id`** · the trigger's id, for a `Field`'s `htmlFor`: the label names the select
  and a click on it focuses the trigger. The default width stays `w-56` (a select standing
  alone); the comment that said otherwise now says what the code does: in a grid or a drawer
  give `w-full`.
- **`Popover` `open` and `onOpenChange`** · controlled use: the product holds whether the panel is
  open and hears every change (trigger, Escape, click away, close control), so a panel can
  close when one of its rows is picked. Uncontrolled use is unchanged.
- **`ListRow` `linkComponent`** · the router's link for `href`, the same contract as `Link` and
  `Card`: an in-app row no longer reloads the page.
- **`RadioGroup` option `disabled` has a look** · the mark takes the group's disabled drawing
  (dashed edge, sunk ground, no shadow) and the label fades; the button was already closed but
  drew like an open one.
- **`AuthTemplate width="wide"`.** The form column at 32rem instead of 24rem, for a form whose
  answers sit side by side.
- **`Collapsible printOpen`.** On paper the body prints open even when the section is closed on
  screen, for a report's folded groups.

### Changed

- **`DetailTemplate`'s `subtitle` takes a node, not only a string.** A part of the identity line
  can now be a link, such as a property's address opening the site in a new tab. A string works
  as before.
- **`WizardTemplate`'s step title is extrabold.** Headings read heavier than the copy under them.
- **An inline `Alert`'s title is `--text-subhead` (16px) and semibold.** At body size and weight, title and
  text read as one paragraph.

### Fixed

- **`Dialog`, `ConfirmDialog` and `Sheet` render in `document.body`.** A full-screen layer is
  `fixed`, and a `fixed` element is placed against an ancestor that has a `transform`. Opened
  inside a card that lifts on hover (`tamga-card-live`), the dialog fell into the card; moving the
  pointer onto it dropped the card and threw the dialog back to the screen, so it flickered open and
  shut. The layer is now portalled to the body wherever it is written; it is drawn only once the
  component is mounted, so a dialog open on the first paint hydrates without a mismatch.
- **`Progress look="blocks"` paints every filled cell in one colour and takes `tone`.** The last
  filled cell was a pastel; a capacity of one in three read as a single washed-out cell. `data-son`
  stays as a hook.

## 0.23.4

> A detail page's identity line can hold a link.

### Changed

- **`DetailTemplate`'s `subtitle` takes a node, not only a string.** A part of the identity line
  can now be a link, such as a property's address opening the site in a new tab. A string works
  as before.

## 0.23.3

> A link styled as a button reads like the button.

### Fixed

- **A `Link` with `buttonVariants` takes the button's colour and weight.** `.tamga-link` comes
  after the button rules in the kit's CSS and weighs the same, so a link styled as a button
  kept the link's colour, weight and hover underline. On a primary button that was accent text
  on an accent ground: with a pale brand colour in the dark theme, a contrast of 1.35. The link
  rules now leave `tamga-btn`, `tamga-icon-btn` and `tamga-mini-btn` alone, without weighing
  more, so `-quiet`, `-standalone` and `-marked` keep working as before. A test holds the rule.

## 0.23.2

> A disabled icon button looks disabled.

### Fixed

- **`IconButton` and `MiniButton` have a disabled look.** Only `Button` had one: a sunk ground,
  a dashed edge, faint ink and no shadow. A disabled `IconButton` or `MiniButton` drew exactly
  like an enabled one, so a locked action read as a broken one. Both now take the same look as
  `Button`. A `MiniButton` inside a field (`data-inset`) stays flat, as it is when enabled.
  `check-physics` now fails when a pressable family has no disabled state.

## 0.23.1

> A checkbox inside a label unticks in Safari.

### Fixed

- **`Checkbox` inside a `<label>` toggles once in Safari.** The box is a `<button>`; when the
  press landed on its square or on the check glyph, Safari sent the click to the button and
  then, through the label, to the button again, so the box flipped twice and stayed put. Only a
  press on the button's own edge worked. The square and the glyph no longer take the pointer;
  the button is always the target, and no browser re-dispatches a click whose target is the
  labelled control itself.

## 0.23.0

> An option can carry its own picture.

### Added

- **`Select` and `Combobox` option `media`** · a picture before the label, the thing's own mark
  (an `<img>` of a brand's logo, a flag, a kit `Icon`), drawn as it is in a frameless 20px slot.
  In the list and, for the chosen option, in the closed box; in a `Combobox` it takes the search
  glyph's place while nothing is typed. On a `disabled` option it fades with the row. Not
  `icon`, which names the list; `media` names the option.

## 0.22.2

> Escape closes the topmost layer only; the calendar finds the side with room.

### Fixed

- **Escape belongs to the topmost layer.** An open calendar, select, combobox, multi-select or
  the rich-text link box inside a dialog or sheet consumes Escape; the dialog closes only on
  the next press. Before, one Escape closed both and the form being typed was lost.
  `useDismiss` consumes it on the box itself and, when focus is outside, at the document's
  capture phase; `Dialog` and `Sheet` ignore a consumed Escape.
- **The calendar opens on the side with room.** Below if it fits, else above; if it fits
  neither, on the roomier side with its height capped and its inside scrolling; in a window
  too short for either it is pinned inside the viewport. On a 720px screen the time pickers
  of a `DateTimePicker` in a dialog used to fall off the screen.
- **`DateTimePicker`'s time row is the calendar's width**: the selects no longer carry
  `Select`'s fixed width, which widened the box and left the grid on the left.
- **`Toast` breaks a long unbroken value** (a request id) inside the box instead of running
  past its edge.

## 0.22.1

> The calendar is no longer clipped by a dialog.

### Fixed

- **`DatePicker` and `DateTimePicker` calendars are positioned `fixed`**, measured against the
  trigger, as `Select` and `DropdownMenu` are: a dialog's scrolling body used to cut the
  calendar in half. It aligns to the trigger's right edge when it would run past the window,
  opens upward when there is no room below, follows the trigger on scroll, and never exceeds the
  viewport width on a narrow screen.

## 0.22.0

> A combobox that searches a server says what it is doing; a select no dialog can clip.

### Added

- **`Combobox` states and structure** · `loading` (the answer is still coming, said instead of
  "no results"), `minQuery` with `labels.short`, `empty` (a way forward where there are no
  results), `header` (where this search looks, over the list), `labels.count` (how many results,
  read by a screen reader). Options take `group` (a heading where the group changes) and `tone`
  (the state square, as in `Select`). Arrows wrap around; Escape closes the list first and clears
  the query second. Only the active row carries `data-active`.
- **`AuthTemplate` `peek`** · a figure looking over the card's top edge from behind it, single
  column only.
- **`OverviewTemplate` `title` is a node**, so a dashboard can make its state the heading and
  colour the word that carries it.

### Changed

- **`Select`'s list is positioned `fixed`**, measured on open, as `DropdownMenu` and `Combobox`
  are: a dialog's scrolling body used to clip it. It opens upward when there is no room below,
  follows the trigger when the page scrolls and closes once the trigger leaves the screen.
- **`SectionHead` is bold**, not semibold: at semibold a card's head read lighter than the rows
  under it.
- **`AuthTemplate` split screen's title is a page heading** (display face, extrabold) with a
  body-size subtitle; in a card it stays the quiet line it was.
- **`OverviewTemplate`'s body sits 8px under the band**, not 24px: the band already ends in its
  own spacing and the gap under the title was twice the one above it.

### Fixed

- **`cn` knows the kit's type sizes.** tailwind-merge took an unknown `text-*` for a colour, so
  `cn("text-body", "text-ink-faint")` dropped the size: a disabled `RadioGroup` option, a
  disabled `Checkbox` and the split `AuthTemplate` subtitle lost their size silently. The ten
  `--text-*` tokens are now a size group of their own.

## 0.21.0

> Steps can fill their row; a menu row can say where it leads.

### Added

- **`Steps` `stretch`** · spreads the steps across the whole width, the lines between them
  growing to fill it, for a dialog or a card whose steps head the body. Off by default: the
  steps keep their own size and wrap.
- **`DropdownMenu` item `description` and `external`** · a quieter second line under the label
  for a menu people open to find their way (help, resources), and a small arrow on a row that
  leaves the product (a new tab, another site), said before the click.

## 0.20.0

> The account menu says whose it is and picks a theme in place; the page's one search gets a key.

### Added

- **`DropdownMenu` `header` and `choice` rows** · `header` is who the menu belongs to (a name
  and, under it, an address), not a command and not focusable. `choice` is a setting picked in
  place, as icons on one line (theme: light · dark · system); picking does not close the menu,
  up and down reach the chosen icon, left and right move the choice. An account menu example on
  the docs page.
- **`Combobox` `look="search"`, `shortcut`, `footer`** · a box to type into and go rather than a
  field that keeps a choice: no caret, the list opens only once something is typed, a pick does
  not stay in the box. `shortcut="k"` focuses it from anywhere with ⌘K (Ctrl K off a Mac) and
  draws the key in the box; `footer` is a line pinned under the list, inside the panel.
- **`IconButton` `tooltip`** · shows the button's name on hover and on keyboard focus; the name
  stays the accessible name, nothing is read twice. Off by default.

### Fixed

- **`AccountButton` is the strip's size** (`--control`, the same as the icon buttons beside it)
  with the button's corner; it was a fixed 38px and sat 1.4px above the squares next to it
  because it was an inline box in a block wrapper.

## 0.19.0

> A phone field that knows countries; drop-down lists that no clipping box can cut.

### Added

- **`PhoneField`** · a country list and a number box; the value is E.164 ("+905551234567") or
  empty, the person never types the "+" or the code. The list names countries in the page's
  language (`Intl.DisplayNames`) and is searchable by name or code. A stored number resolves its
  own country (the longest code wins; a shared code like +1 prefers the field's own country);
  `defaultCountry` is the first guess, usually from the time zone through
  `countryForTimeZone("Europe/Istanbul")`. Country codes from react-phone-input-2 (MIT), zones
  from the IANA tz database.
- **`Combobox` `clearable`** · `false` for a field that always holds a value (a time zone, a
  country): no × that does nothing.
- **`LogoTile` `edge`** · `soft` is a hairline in the page's line colour for a third-party mark
  in a row of many (an integrations catalogue); `strong` (default) stays the kit's dark edge.

### Changed

- **`Combobox` and `MultiSelect` lists are positioned `fixed`**, measured on open, the way
  `DropdownMenu` is since 0.18.0: a scrolling container (a sheet's body, a dialog) used to clip
  them. With no room below and room above the list opens upward; it follows the box when the page
  scrolls.

## 0.18.3

> Choosing from a menu inside a form no longer submits the form.

### Fixed

- **`DropdownMenu` items and `Select` options are `type="button"`.** Both lists are drawn in
  place, without a portal; inside a `<form>` an untyped `<button>` submits it, so picking "move
  to group" in a single-record editor saved the form before the move was applied and lost it.

## 0.18.2

> A row menu inside a table stays open.

### Fixed

- **`DropdownMenu` no longer closes itself the moment it opens inside a table.** 0.18.0 closed
  the menu on any scroll outside the panel; opening moves focus to the first item, the browser
  scrolls the table's box to show it, and that counted as a scroll. The menu now follows its
  trigger when the page or a container scrolls and closes only once the trigger leaves the
  screen. Row menus in tables (events, status pages, properties) were affected.

## 0.18.1

> The switch sits by its question; the colour field's undo keeps its place.

### Fixed

- **`Switch` with `showLabel` sits right after its question, centred on it**, not at the end of
  the line: on a wide card it stood a screen away from what it answered.
- **`ColorField` reserves the undo button's place** even while there is nothing to undo, so the
  code field no longer shrinks and grows as a colour is written and cleared, and stacked fields
  stay aligned.

## 0.18.0

> A list that can be reordered by hand or by keyboard; the settings screen's controls grow up.

### Added

- **`SortableList`** · rows reordered by drag or by keyboard. The grip is a button: Space picks
  up, arrows move, Space drops, Escape cancels; every step is announced. Pointer events, not
  HTML5 drag and drop, so it works on touch; `onReorder` fires once, on drop, with every key in
  the new order. `disabled` draws the rows without grips.
- **`ColorField`** · one colour by picker or by code, with the default it falls back to: the
  square wears the written colour (or the default, dashed), the code field takes the default as
  its placeholder, an undo button appears only once a colour is written. Wires a `Field`'s help
  line through `id`, `aria-describedby` and `aria-invalid`.
- **`Switch` `showLabel` and `description`** · the question on the left, the switch at the end
  of the line, the consequence under the question; the label is a `<label>` that flips the
  switch, the description is read with it. `id` for something outside pointing at it.
- **`Segmented`, `ThemeCards`, `RailCards` `disabled`** · shown, not offered: the chosen option
  stays readable, nothing can be picked, the well's edge goes dashed.
- **`NumberInput` `id`, `placeholder`, `aria-describedby`, `aria-invalid`** · a `Field`'s label
  names the text field and its help or error line reaches it; before, the label named nothing.
- **`Select` option `description`** · a sentence under the label ("Only whether it works") for
  options that must say what they do; `hint` stays the quiet value beside it.
- **`DetailTemplate` tab `error`** · a warning mark after a tab's label and the sentence a screen
  reader hears ("2 fields have an error"); a form split over tabs showed its error only on the
  open tab.
- **`SettingsPanel` `aside`** · a mark at the far end of the title row saying what the whole
  panel is set for ("☀ Light theme"); not an action.

### Changed

- **`DropdownMenu` is positioned `fixed` and measured on open.** A table's horizontal scroll
  container used to clip it (half the menu missing in a one-row table), and no z-index escapes
  a clip. With no room below and room above it opens upward; it stays 16px inside the window's
  edges; a scroll outside the panel closes it, a scroll inside a long menu does not.

## 0.17.0

> Back brings the content back where it was; a table row can be its own link.

### Added

- **`AppShell` keeps the content's place across back and forward** (`restoreScroll`, on by
  default). The content scrolls inside the shell, not the window, so the browser's own
  restoration never reached it: going back from a record sent a long list to its top. The place
  is kept per address for the session and comes back only on back/forward; a new link still opens
  at the top. Content that loads after the route is waited for a few frames; scrolling by hand
  stops the wait.
- **`LinkRow`** · a table row that is its link. The link stays a real `<a>` inside the row
  (keyboard, screen reader, Cmd or middle button for a new tab); a press anywhere else on the row
  is handed to it, the row's own buttons and links keep their job, selecting text does not open
  it. The row's cursor says it. Mark the row's link `data-row-link` when it holds more than one.

## 0.16.0

> The meter takes the product's own scale; the inline alert's tile sits in its title.

### Changed

- **`Alert` (inline): the tone's tile is small and sits in the title line.** A 28px tile beside a
  one-line title stood in the air above the body; now a 20px tile leads the title and the body
  starts under the title's text. `look="banner"` keeps its 44px tile.

### Added

- **`ScoreMeter` `scale`** · the product's own bands in place of the kit's five even ones: each
  band ends at `to`, widths follow the ranges (a letter grade's F 0–39 is wider than its A+),
  every band its tone's pastel, the value's band edged in its tone's ink and its name with it.
  With `display` (the number as the product says it, "66,3"), `head={false}` (the page says
  name and number itself) and `markLabel` (the number over the mark). A band's `short` name ("F") stands under the
  bands the value is not in once the meter is narrow.
- **`Progress` `soft`** · with a `tone`, the tone's pastel as a flat fill instead of its striped
  full mark: bars that sit under a score drawn in the same pastels read as one scale, not as alarms.
- **`softTint(tone)` · `faintTint(tone)`** · the tone's pastel and a lighter one: the value's band
  and the bars draw with the first, the other bands with the second.

## 0.15.0

> The shell takes a strip above everything; the caution gets its own button.

### Added

- **`Button` and `MiniButton` `variant="caution"`** · the step that clears a caution (verify an
  address, renew a card), drawn like `success` and `danger`: the caution's ink as edge, text and
  base, its soft tone on hover.
- **`AppShell` `banner`** · a strip above the whole shell, the rail and the top bar included, for
  an account-wide condition the product will not let the reader overlook. The screen stays one
  viewport tall.

## 0.14.1

> The score ring says the exact score; a banner's tile sits on the middle of its text.

### Added

- **`ScoreRing` `display`** · the text inside the ring when the product says more than the whole
  number ("66,3"). The arc still follows `value`; a text longer than "100" is set a step
  smaller so it does not crowd the hole.

### Fixed

- **`Alert look="banner"`: the tile and the action sit on the middle of the text block.** Lined
  up with the title, the tile stood above a two-line banner's text.

## 0.14.0

> A detail page's header reads as one block: the state beside the title, the actions beside the
> block, a count on a tab.

### Added

- **`DetailTemplate` `titleAside`** · a place beside the title, on its line, for the object's
  one-word state (a `StatusChip`). The product's, like `status`; the template keeps the place.
- **`Alert` `actionAlign="center"`** · the action on the middle of the title-and-body block,
  for a button that closes a paragraph. `start` stays the default (the title's first line).
- **`DetailTab` `count`** · the number beside a tab's label ("Events 2"), drawn with the same
  counter as `Tabs`.

### Changed

- **`Progress` with a `tone` keeps its stripes** · the md bar draws the tone's two shades, as
  the accent bar does; a flat toned fill read as another kit beside it. `sm` stays flat.

- **`elevated`'s mark is orange** (`#e5761f`, was the terracotta `#c8664a`): between caution's
  amber and critical's red it read as brown. Text and wash are unchanged.
- **`TimelineStrip` says a bucket on hover with the kit's tooltip**, at once, instead of the
  browser's `title` (late, unstyled, easy to miss). `Tooltip` takes a `className` for its wrapper
  so a cell can keep its share of the row.
- **The breadcrumb stands on its own line, 12px above the title** (it was 6px, inside the
  title's block). **The actions are centred on the title block** (title, identity line,
  status line) instead of sitting on the breadcrumb's line.

## 0.13.0

> The tooltip can carry a sentence, stays on the screen, and opens on a tap; a detail page
> can say its object's state under the title.

### Added

- **`DetailTemplate` `status`** · a place under the identity line, before the tabs, for the
  object's state right now ("running", "shipped", "overdue"). The template keeps only the
  place and the 8px above it; what goes in is the product's (a `StatusChip`, a short line, a
  link). It stands on every tab, because the header does. Without it nothing is drawn.

- **`Tooltip` `wrap`** · breaks a sentence into lines at 288px (the Popover's width) instead
  of one line across the screen. Off by default: a tooltip is still a one-line label.

### Fixed

- **`Tooltip` stays inside the viewport.** Near the screen's edge the bubble slides in until
  16px is left; the arrow keeps pointing at the trigger.
- **`Tooltip` opens on a tap.** On a touch screen a tap opens it and a tap elsewhere closes
  it. Before, the `pointerleave` at the end of a tap closed it before it opened, and iOS
  Safari does not focus a tapped button, so on a phone it could not be opened at all.

## 0.12.0

> The detail page's title is the page title; the alert has a page-level look.

### Added

- **`Alert` `look="banner"`** · the page-level status box at the top of an object's page
  ("the store is down", "running", "in maintenance"): the card's 1.5px strong edge and
  4px hard shadow, a 44px tile with the `md` glyph, a display-face title (`--text-display-sm`,
  extrabold), body copy at `--text-body`, 18/20px padding. The action and the dismiss sit on
  the tile's centre. At 390px the action drops under the text (the text column keeps at least
  9rem) instead of squeezing the title into a five-letter column. `inline` stays the default and is unchanged: without `look` the markup
  and the CSS are what they were. Shown in six tones on the docs page.

### Changed

- **`DetailTemplate` draws its title as `PageBand` does**: an `h1` in the display face
  (`--text-display-sm`, extrabold), the breadcrumb 6px above, the subtitle 6px below at body
  size in the soft ink. It was an `h2` at `--text-title` semibold with a small faint subtitle,
  so a list page's title was big and bold and an object's name small and thin; a detail page
  had no `h1` at all. This enlarges every detail title in every product using the template,
  on purpose: they all carried the same inconsistency. A long title (a hostname) breaks
  inside the box at 390px.

## 0.11.0

> Group controls carry their own error line; the breadcrumb is a label line.

### Added

- **`RadioGroup` and `Checkbox` take `description`, `error` and `errorPrefix`.** The line
  under the options (or under the box and its label) is the same drawing as `Field`'s: one
  inner component, no copies. The root `role="radiogroup"` element (or the checkbox button)
  gets `aria-describedby` pointing at the line and `aria-invalid="true"` while there is an
  error; the description is hidden while the error shows. `errorPrefix` is an invisible word
  before the error ("Error:") that only screen readers hear; the caller writes it, the kit
  does not translate. `Field` takes `errorPrefix` too. Reason: neither control can sit inside
  `Field`, and products were copying its error line by hand.
- **`RadioGroup` `showLabel`** draws `label` as a visible heading above the options, in
  `Field`'s label size, weight and 8px gap, wired with `aria-labelledby`. Off by default.
- **`Select` passes `aria-describedby` and `aria-invalid` to its trigger**, so `Field`'s error
  actually reaches it; an invalid trigger wears the same critical edge, wash and offset as an
  invalid input. Both attributes used to be swallowed.
- **`AvatarStack` `names` accepts `{ name, src }`** for a person with a photo, beside plain
  names.

### Changed

- **Calendar's "today" is no longer an empty frame.** It competed with the selected day's
  fill. Following Primer's date picker (primer/react #1582), today is a bold accent-coloured
  number with a 2px accent bar under it; when today is the selected day the bar turns to the
  fill's ink. A disabled today carries no mark.
- **`Select` lists are at most 256px tall and scroll** (Primer's Overlay "small"); on open the
  list itself is scrolled so the selected option sits in its middle. Only the list moves, not
  the page. A 24-hour list used to run to the bottom of the page.
- **Calendar hover no longer washes out the selected day**; the fill stays under the pointer.
- **The calendar box aligns to the trigger's right edge when it would overflow** its clipping
  container or the window (`data-align="end"`); inside a drawer half of it used to be cut off.
- **`AvatarStack` is one layer.** The overlap is an eighth of the size, not a quarter (a
  quarter hid half a face); the separating ring takes the tile's own corner radius (a smaller
  radius read as a second layer behind the tile); tiles in a stack carry no base; the "+N"
  tile is the same shell as its neighbours, with no base of its own. A photo `Avatar` sits on
  the shell colour, not the accent: the accent is the ground for initials, and behind a
  picture it only leaked through the transparent corners.
- **`Breadcrumb` is a label line.** The trail is in the table header's voice (uppercase
  caption, letter-spaced, faint; ink on hover), stops are separated by a 5px square, and the
  current page is ink at body size with no box. The chip-and-box version competed with the
  page title in a panel. Markup is unchanged apart from the separator (a span instead of a
  caret glyph).

### Fixed

- **`Alert` tile, action and dismiss sit on the title's first line**, whatever the row
  count and with or without a body. They used to sit 4 to 5px below a one-line title, and an
  intermediate fix centred a title-only alert as a block, which put the tile 22px under the
  first line of a three-line title at 390px. Now the box is top-aligned and the title itself
  takes `margin-top: calc((28px - 1lh) / 2)` from its own line height; the `size="sm"` action
  and the dismiss button are pulled up 2px and 1px to the same centre. With a body the tile
  sits 2px lower than the geometric centre: beside a two-line block the eye reads it as
  high. Measured at 1280px and
  390px, including a title that wraps to three lines (`pnpm olc:uyari`). The title also
  breaks anywhere now: an address with no spaces used to run out of the box.
- **`Accordion` open card no longer turns its edge black or grows a shadow**; the open
  section is told by the washed head and the caret. In `look="list"` a row is a row again: no
  edge, no corner, no shadow of its own, a single line between neighbours. The card rules had
  leaked into the list and the rows looked like touching cards. The body has 14px above as
  well as below; it used to sit flush under the washed head.
- **`RadioGroup` card is a step shorter**: vertical padding 16px to 12px (horizontal stays 16),
  a one-line card goes from 54px to 46px.
- **The success tile's glyph read as black**: the positive tone's mark ink was the inverse
  navy. A new token, `--color-resolved-mark-ink` (#f0f7f2, a pale mint lighter than the green
  it sits on, 3.2:1 on the mark, the same in both themes), carries the glyph; the mark colour
  and the filled check-circle glyph are unchanged.

## 0.10.1

> The field label is the input's size.

### Changed

- **`Field` label 13px to 14.5px** (`text-body`, still bold), and the gap between label and
  control 6px to 8px; the gap between the control and the help or error line stays 6px: the
  help belongs to the box, the label is the field's heading. The quiet note at the right of the
  label line stays `text-caption`. Reason (2026-10-26): with more space between fields the
  13px label read too small beside the 14.5px input text. The same size and gap on
  `FilterBar`'s field labels (top row and sheet). Measured at 390px and 1280px: the label stays
  on one line, the info glyph and the note sit on its baseline (`pnpm olc:alan`).

## 0.10.0

> The busy spinner picks its shape and sits in the centre; the radio mark stays put when chosen.

### Added

- **`Button` `busyLook`** · the spinner's shape while busy, per button: `bars` (default,
  unchanged) or `Spinner`'s `dots`, `pixels`, `ring`, `square`. No app-wide setting.

### Fixed

- **`Button` busy spinner sits in the exact centre** of the button in every browser: it was an
  absolutely positioned child with no offsets, so its place depended on the browser's
  static-position rule for flex children. `inset: 0; margin: auto; width: fit-content; height: fit-content` now centres the spinner's own box, whatever its look; the invisible
  label still keeps the width. Measured for sm/base/lg and primary/soft/ghost/danger
  (`pnpm olc:dugme`). The five looks are measured, by their painted parts.
- **`RadioGroup` mark and selected card** · the mark's top offset is computed from its own size
  (radio 20px, checkbox 22px) instead of a single 18px, so it sits centred on the first line
  and a single-line option no longer looks a pixel or two low. The selected card's wash is
  a lighter mix of `--color-accent-bg` (the selected menu row's) and the shell, with the page ink; `--color-accent-soft` made
  the chosen card read as a heavy button beside its neighbours. The checked radio no longer shifts 2px down and right: the pressed-in look is
  carried by the dropped shadow alone, so the mark stays centred on its line in both states.

## 0.9.0

> An equal grid for the filter row, and a box-shaped panel for the searchable field. Both opt-in; a bar that gives neither renders as before, locked by test.

### Added

- **`FilterBar` `grid`** (`look="fields"`) · a CSS grid decided by the bar's own width, not the
  screen's. Wide: one line, a fixed 16rem search box and equal columns for the top fields,
  chosen when every field can have about 9rem (the threshold per field count is written as
  `@container` rules for 1 to 8 fields, a date range counting as two; a drawer button or
  `extra` adds a tail column). Narrower: two equal lines, the search spanning two columns,
  `ceil((fields + 2) / 2)` columns. Below the narrow threshold the 0.8.1 behaviour. No field
  grows past the others any more (six fields had one stretching alone to 320px on the second
  line). A long value is clipped in its box and kept whole in `title`; `Select` gains a
  `title` prop for it.
- **`FilterBar` `searchableAs="panel"`** · a `searchable` field is drawn as a `SelectPanel` in
  the new `look="field"`: a box-shaped button the size and edge of the inputs beside it,
  showing the value or `labels.all` with a caret; the panel is titled `panelTitle ?? label`,
  starts with a search box (`searchPlaceholder ?? labels.searchIn(label) ?? label`) and
  `labels.all` as the first option; keyboard as in `SelectPanel`. The default, `combobox`, is
  today's text box. Applies on top, in the drawer and in the narrow sheet.
- **`SelectPanel` `look="field"`** · the trigger as a form box (`.tamga-select`), full width,
  `title` carrying the whole value when set; the same caret glyph and text colour as `Select`
  (an empty "All" reads as a value, not a faint placeholder), the same strong edge when set.
- **`FilterBar` `look="fields"` on a narrow bar** · the sheet is titled
  `labels.filter ?? labels.allFilters` in both layouts; the search box's visible label stays for
  screen readers only; the search box keeps at least 7.5rem and the "Filter · N" button drops
  under it when the bar is too narrow for both; an applied chip is one line, a long value
  clipped with its whole text in `title`.

## 0.8.1

> Five things the chip layout showed on a real page.

### Fixed

- **`FilterBar` `look="chips"`** · the search box's visible label is gone (it stays for screen
  readers), the box is the chips' size and sits on their line, centred with them. "Clear all"
  is a plain link at the end of the chip row, on the same line. A set chip is one object: the
  edge and shadow belong to the chip, the trigger inside and the remove square carry none, the
  remove stays a separate button named `labels.remove(label)`. In the narrow-screen sheet the
  panels show only the value; the field's name is already above each. On a narrow screen the
  scrolling row of set chips and "Clear all" stay inside the card. All of it in kit classes;
  `pnpm olc:filtre` measures each point at 1280 and 390.
- **The narrow layout keys off the bar's own width, not the screen's.** With the app's sidebar
  open on a phone the card is 210px wide while the viewport is 390; a viewport media query
  could not see that, so the fixed search box and the "Filter · N" button overflowed the card.
  `.tamga-filter-bar` is now an inline-size container and the narrow/wide rules are
  `@container` queries; every flex ancestor down to the chip has `min-width: 0`, the search
  shrinks (`flex: 1 1 0`), the button never does (`flex-shrink: 0`), the set-chip row scrolls
  inside the card, and the chips in it never shrink (`flex-shrink: 0`, one line of text): with
  three filters set they were squashed to 24px and the row did not scroll. `pnpm olc:filtre`
  also measures a 210px card on a 1280px screen, with three set chips. Applies to
  `look="fields"` too.
- **A chip panel's search box showed the bar's own search text** ("Search by name or
  address" inside the Tags panel). It now reads the field's `searchPlaceholder`, else
  `labels.searchIn(label)`, else the field's label.

## 0.8.0

> A choice panel opened from a button, and a filter bar made of chips.

### Added

- **`SelectPanel`** · a choice panel opened from an ordinary button, like GitHub Primer's: the
  trigger shows the chosen value or the placeholder with a caret (`aria-haspopup="listbox"`,
  `aria-expanded`, the given `aria-label`); the panel has a `title`, an optional search box
  (`searchable`: focus lands there on open, the list filters as you type, `labels.noMatch` when
  nothing matches, the down arrow enters the list), the options with a check beside the chosen
  one and an optional tone square. `allLabel` adds a first "All" option worth the empty value,
  checked when the value is empty, kept at the top while searching. Arrows move, Enter chooses,
  Esc closes and focus returns to the trigger. `multiple` takes an array, shows a summary like
  "Atlas Lojistik +2" and keeps the panel open, with `labels.clear` under the list. `prefix`
  ("Status:"), `caret`, `variant` and `size` shape the trigger for a filter chip. `Combobox`'s
  trigger is a text box and people expected to type into it.
- **`FilterBar` `look="chips"`** · one line: a fixed search box (17.5rem), then a chip-button
  per top field that always reads name and value together: "Status: All" empty (outlined,
  small, the value faint), "Status: Critical" set (soft) with its own remove button named
  `labels.remove(label)`. Each chip opens a `SelectPanel` whose first option is `labels.all`;
  `searchable` fields search in the panel; `panelTitle` names the panel, else the label.
  `labels.clearAll` closes the row once a filter is set. No separate applied-filters row: the
  chip is the summary. Text and date-range fields keep their boxes. On a narrow screen the
  0.7.3 behaviour holds: search and "Filter · N", the sheet with every field (as panels,
  "All" when empty, titled `labels.filter`), and the set chips in a horizontally scrolling row.
  `fields` is the default and unchanged. The drawer's "+ Filter" chip is left for later.

### Fixed

- **`SortHeader`'s unsorted glyph carried a grey square**: `Icon` defaults to `duotone`, and
  Phosphor's two-way arrow puts a 20% filled rectangle behind the down arrow in that weight.
  The glyph is drawn `regular`.
- **A table's header row inside an open card painted over the card's rounded corners**
  (`ListTemplate`'s list card is `tamga-card-open`, so nothing is clipped): the first and last
  header cells now take the card's corner radius. The selector is a descendant one, so a
  `ScrollX` or scroll wrapper around the table is fine; it assumes the table is the card's first
  content.

## 0.7.3

> What the first real consumer found: the filter bar's names, its phone layout, its option values, a thin progress bar, one card instead of two.

### Added

- **`FilterBar` on a narrow screen** (below `sm`) collapses to the search box and a "Filter · N"
  button beside it; N counts the applied filters other than the search, and is omitted at zero.
  The button opens the existing sheet, where the top fields come first as an untitled group,
  then the drawer groups, with the same "Clear" and "Apply" in the footer. Applied chips and
  "Clear all" stay visible. With an empty drawer the button is still drawn on narrow screens,
  since it is the only way to the top fields. The switch is a CSS breakpoint, both views are in
  the DOM and one is hidden, so the server's output matches the browser's. The kit writes no
  word: `labels.filter` is optional and falls back to `allFilters`. The row's parts are kit
  classes (`.tamga-filter-ara`, `.tamga-filter-alan`), not utilities: a utility's `display` would
  beat the component layer's `display: none`, as it did in the first cut, measured in Chrome at
  390px (`pnpm olc:filtre` repeats the measurement).
- **`FilterBar` options with a value and a label** · `options` and `optionSource` take
  `{ value, label }` pairs beside plain strings. `values` holds the value, the box and the chip
  show the label, `tones` is keyed by the value. Plain `string[]` works as before.
- **`Progress` `size="sm"`** · a 4px line for a table cell: no edge, no shadow, no stripes, no
  label line; width from `className`; `role="progressbar"`, value and `ariaLabel` unchanged.
  `tone` colours the fill from the kit's roles, else the accent. `md` is today's bar, locked
  pixel for pixel by test.
- **`aria-label`** on `Combobox`, `MultiSelect`, `DatePicker` and `DateTimePicker`, for a box
  with no bound visible label.

### Fixed

- **`FilterBar` fields had no accessible name**: the label was a `<span>` beside the control,
  so a screen reader read every box as "All" (WCAG 4.1.2, 2.5.3) and tests could not find a
  field by role. Every control carries `aria-label={field.label}`; the date range's two boxes
  are "<label> <rangeStart>" and "<label> <rangeEnd>", on top and in the drawer.

- **`FilterBar` inside `ListTemplate` drew a card inside the template's card** and, in the slot's
  flex row, shrank to its content. The bar's box is now a kit class, `.tamga-filter-bar` (the
  same 16px padding and 14px gap as before, so a bar on its own is pixel-identical);
  `[data-filters] > .tamga-filter-bar` drops border, ground, shadow and padding and takes
  `flex: 1 1 100%`. The padding moved from a Tailwind utility to the class on purpose: the
  utilities layer comes after the components layer, so `padding: 0` could never have beaten
  `p-4`.

## 0.7.2

> The current rail item is drawn whole.

### Fixed

- **`AppShell` rail: the current item's lift, shadow and focus ring were clipped.** Every entry
  sits inside the group body's inner box, which carries `overflow: hidden` for the 0fr/1fr
  open-close animation, and the box was exactly the content's size: the lifted item lost its
  top and left edge, the 3px shadow its right end, and a keyboard focus ring its sides (WCAG
  2.4.7 / 2.4.11). The inner box now has `--offset-room-ring` (4px: 1px lift plus the 1px ring
  at 2px offset) of padding with the same negative margin, so the layout does not move but the
  clip edge sits outside the painted area; the rail's own scroll padding grows from 3px to 4px
  for the same reason. A closed group is hidden with `visibility: hidden` once the animation
  ends (the padding would otherwise leak the first pixels), shown again without delay on open;
  `inert` is unchanged. Plain CSS, works in Safari; no `overflow-clip-margin`. Measured in Chrome
  on the docs site's real-size shell: `pnpm olc:ray` (needs Chrome and the docs server) checks
  that the painted area of the current and of a focused item stays inside the nearest clipping
  ancestor and that a closed group leaks nothing.

## 0.7.1

> An empty calendar opens where something can be picked.

### Fixed

- **`Calendar` / `DatePicker` / `DateTimePicker` opened on today's month even when `min` sat
  months ahead.** Every visible day was disabled and no cell carried `tabindex="0"`, so the
  keyboard could not enter the grid and the mouse had to press "next month" for years (a
  maintenance window whose end is bounded by a start in 2031 opened in 2026). The first month
  is now the value's; without a value, today's if today is inside `[min, max]`, else the month
  of `min` (of `max` when today is past it). The tab stop lands on the selected day or the first
  open day of that month, as before. Only the first render decides: an open calendar does not
  jump when `min`/`max` change from outside, the next opening follows the new bounds.

## 0.7.0

> A calendar can say no and carry the hour; a section can be told whether it is open; a label can
> carry the user's colour; the settings page has a bottom; the image field can talk to a server.

### Added

- **`DatePicker` / `Calendar` `min` and `max`** (`DateISO`). Days outside the range are disabled
  and announced as such, the arrow keys skip them, and a month button closes when the whole
  month is out of reach. A product had fallen back to `<input type="date" min=…>` for "not before
  today"; that field looks different in every browser and lets the user type a date the kit had
  decided should only be picked.
- **Calendar keyboard and grid semantics.** One day is in the tab order; the arrows move between
  days (±1, ±7) across month edges, `Home`/`End` to the week's edges, `PageUp`/`PageDown` across
  months; disabled days are skipped and the stop never lands on one (it follows the selected
  day, else the first open day, and moves with an external `value`). `role="grid"` with rows
  and `gridcell`s, every day named with its full date, `aria-selected` on the chosen day, native
  `disabled` only.
- **`DateTimePicker`.** Date plus time, picked not typed: a calendar and hour/minute selects
  (AM/PM only in 12-hour locales; the words from `Intl`, else `labels.am`/`labels.pm`, never
  the kit's own English). The value is `DateTimeISO`, an instant written with the offset of the
  picker's `timeZone` at that instant, `2026-04-15T14:30:00+03:00`; send
  `new Date(v).toISOString()` to the server. A separate component rather than a prop: the
  value's shape is different, and an `onChange` whose type depends on a prop is a trap.
  `labels` adds `hour`, `minute`, `period`.
  - `timeZone` (IANA) on `Calendar`, `DatePicker` and `DateTimePicker`. Wall clock and instant
    meet through `Intl`; "today", `min`/`max`, the field's text and the emitted offset all use
    that zone, never the browser's. Give it explicitly in a server-rendered app. DST: an hour
    inside a spring gap is not offered and a wall time in it is pushed forward; an autumn
    ambiguous hour is written with the later, standard offset, while a value coming from
    outside keeps its own offset, also when only its minute changes. Checked against an
    independent oracle over the 2026 transitions of 418 zones.
  - Every emitted value is inside `[min, max]`: day, hour, minute and AM/PM changes are clamped
    to the nearest valid time and the selects follow; hours with no valid minute are not
    offered. A stored minute off the `minuteStep` grid, or a stored value outside the range, is
    shown as it is rather than rounded or hidden: the field never lies about a stored value.
    The hour boxes stay locked until a day is picked, so an hour alone never emits today.
    `minuteStep` below 1 reads as 1.
  - `id` and `invalid` on both pickers, like `Input`. An invalid `timeZone` falls back to the
    browser's and an unparseable `value` / `min` / `max` reads as empty, with a console warning
    in development, instead of a `RangeError`.
- **`Collapsible` controlled mode** · `open` + `onOpenChange(open)`. With `open` the product
  holds the state and a click only reports; without it the section keeps its own, as before.
  Both given, `open` wins and `defaultOpen` is ignored (React's contract). A product had rewritten
  the row by hand because it needed to know when a row opened: it fetches on open.
  - **`title` takes a node.** "Accessibility · /pricing" with the path faint; the accessible
    name is `title` and `meta` together.
  - **`note`** · a quiet line that stays visible while the section is closed, between head and
    body, inside the same frame, bound to the head with `aria-describedby`: why a measurement
    did not count, when it last ran.
  - **`unmountOnClose`** · off by default (the body stays in the DOM, `hidden`); on, a heavy body
    is not rendered while closed and `aria-controls` is omitted meanwhile.
  - The caret's turn honours `prefers-reduced-motion`.
- **`Tag` `swatch`** · the user's own colour as a small mark before the text, `aria-hidden`.
  Hex only (`#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`); anything else draws no mark, so user data
  reaches `style` only as a validated value. This is the one **written** exception to Law 3
  ("colour is for deviation and interaction"): the colour is the user's data, an identity mark,
  never a ground or a text colour, never status. The ring around the mark derives from the ink
  (from the page colour inside `look="solid"`), so a near-white or near-black choice stays
  visible in both themes. Written into the physics page and `docs/gerekce/06`, so nobody deletes
  it as a violation or cites it as a precedent. Without `swatch` the output is unchanged.
  - **`ColorMark`** · the mark on its own, on the kit's `tamga-mark` family, for a clickable
    suggestion inside a `Button`.
  - **`ColorSwatches` `noneLabel`** · a "no colour" option; an empty value selects it instead
    of lighting the custom box.
- **`DangerZone` block** (`tamga-ui/blocks`) · the irreversible actions at the bottom of a
  settings page. A title, an optional description and one or more action rows: an optional
  name, one sentence, a `danger` button. `disabledReason` closes a row and shows the reason as
  **visible text** bound to the button with `aria-describedby` · a disabled button is not a
  reason, and a tooltip on one is invisible to most browsers, the keyboard and touch. `warning`
  takes the kit's `Alert` when a precondition stopped the action; `busy` + `busyLabel` keep the
  button named while it runs. The block never opens a confirm dialog: the click is the caller's,
  the product builds `ConfirmDialog`. Edge and glyph tile in the critical tone, not the whole
  card; the heading and the warning glyph say "danger" without colour. `data-action` sits on the
  button, `data-key` on the row; every row takes `data-*`. A product had hand-written this zone
  three ways on three pages.
- **`ImageField` upload path** · `onUpload(file) => Promise<string | false>` and
  `onRemove() => Promise<boolean | void>`. Given `onUpload`, the field no longer converts to a
  data URL: it hands the `File` to the caller and carries the states. Waiting: the input and
  every button lock, the button is named by `labels.uploading` / `labels.removing`. Failure: the
  rejected reason (a string, an `Error`, or `{ message }`) under the field in a `role="alert"`
  region, shown as it is, so map a raw network error to your own words first; an empty reason
  shows the new `labels.errorUpload`. The chosen file and its preview stay, "confirm" retries.
  Resolving `onUpload` with `false` keeps the kit silent, for a caller that already handled the
  value or the error (a plan-wall dialog); any other non-string result warns in development,
  because a forgotten `return` must never read as "uploaded". `onRemove` resolving `false` is
  silent the same way. Success: the returned address goes to `onChange`, and a quiet inline
  `role="status"` line (`labels.uploaded` / `labels.removed`). Both live regions are in the DOM
  from the start, only their text changes. `confirm` previews the pick and waits for a click
  (for a logo); the default uploads on pick (for an avatar). `accept` and `maxBytes` are
  checked on both paths before anything else runs, an empty file is refused with
  `errorUnreadable`; `disabled` + `lockedNote` show the reason as visible text wired to the
  buttons with `aria-describedby`. The preview is an object URL, revoked on cancel, on a new
  pick, on success, when `value` changes from outside, and on unmount; a result arriving after
  unmount or after an outside `value` change is dropped, while the caller's own `onChange` with
  the same result (a cache update inside `onUpload`) is not "outside". `maxEdge` is optional in
  the type: not used with `onUpload`, and without either the image is kept at its own size.
  `labels.empty` takes a `ReactNode`. The pre-existing synchronous path (no `onUpload`) renders
  the same markup, locked by test; its only change is that a file outside `accept` is refused
  before `prepareImage` (the input's own list said so already). A product had written this
  field four times.
- **`LogoTile` `surface`** · `"auto" | "light" | "dark"`, default `auto` (today's behaviour,
  follows the page). `dark` draws the dark theme's ground even on a light page, for a logo drawn
  for dark; `light` the reverse. Ground, edge and initial come as a fixed trio of tokens
  (`--color-logo-ground/edge/ink-light|dark`), identical in both themes, so the tile reads the
  same at night. Measured: initial 6.6:1 on light, 5.9:1 on dark; edge 3.9:1 on dark
  (WCAG 1.4.11). A product that had been wrapping the tile in a local `.dark` class to get this
  can drop the wrapper · note the ground differs by one step: the new dark surface is the dark
  theme's **card** (`#16233a`), the old wrapper with `bg-page` gave the dark **page** (`#101a2c`).
  Not pixel-identical; the card is what a tile sits on.
- **`Select` `disabled`** · locks the trigger, and looks locked (sunk ground, dashed edge, faint
  ink).
- `check-item-hooks` also reads `actions` lists, and no longer mistakes `=>` for a closing
  bracket (it was cutting item types short before their `Record<string, unknown>`).

### Changed

- The calendar's keyboard model: one tab stop and arrow keys instead of a tab stop on every day.
  A `DatePicker` without `min`/`max` renders the same, but Tab now leaves the grid after one
  stop; the arrows move inside it.

### Fixed

- **`DatePicker` `disabled`** left the clear and open buttons live: a locked date could be
  cleared. Both buttons are disabled with the field.
- **`Button` busy without `busyLabel`** had no accessible name: the label was `invisible` and
  `aria-hidden`. The button's own text now stays in the tree as sr-only, as the docs claimed.
- **Props tables on the docs site** · `ErrorState` lacked `onRetry` / `retryLabel` (a
  parenthesised union was not read), `Button` lacked `busy` / `busyLabel` and `Input` `leading`
  (an alias body was cut at its first `;`), and tables carried rows from types named inside a
  prop (`AppShell` showed `NavEntry`'s fields). Only top-level intersections expand now, and a
  row type such as `DangerAction` gets its own table.

## 0.6.0

> Sections fold; the one you are in never does.

### Added

- **`AppShell` section headers fold.** In the wide rail every section header is now a button:
  click it and the section's entries slide shut; click again and they return. A customer with
  eight sections asked for exactly this — the rail had become a wall. Three rules keep it honest:
  the open page's section never folds (you can always read where you are), a route that lands
  inside a folded section finds it open, and the narrow rail is untouched (nothing to fold when
  there are no headers). New props: `collapsibleSections` (default `true`), `collapsedSections`
  for a controlled rail, `onSectionToggle(section, open)`. Where the preference lives — browser,
  account, device — is the product's call; the shell never writes storage.

### Breaking

- Section headers in the wide rail are `<button aria-expanded>` elements instead of `<p>`, and
  each section's links now sit inside a `.tamga-rail-group-body` wrapper rather than directly
  under `<nav>`. A selector written as `nav > .tamga-rail-link` or a test that read the header
  as a paragraph needs updating; `data-nav` on every link is unchanged and is the supported hook.
  Pass `collapsibleSections={false}` to keep plain headers (the wrapper stays either way).

## 0.5.9

> The hook lands on the root, in every branch.

### Fixed

- **`data-*` reaches the root element in every render branch.** `ListRow` forwarded it only as a
  link; as a button or a plain row it was dropped, and products had to wrap rows in an extra
  `div` just to carry a selector. The same defect turned up in thirteen more components once the
  gate started checking branches: `Dialog` (the hook sat on the title strip, not on the
  `role="dialog"` element), `ConfirmDialog` (did not accept it at all), `SquarePicker`, `Kpi`,
  `Badge`, `Tabs`, `TreeSelect` (every node carried the hook), `LineChart`, `StackedBarChart`,
  `EmptyState` (the hook was on the `<h3>`), `Avatar` with a status mark, `AccountButton`,
  `ThemeToggle` and `LocaleSwitcher`. A test or a product selector written against any of these
  now finds the component, not one of its parts.
- **`SettingsTemplate` content column can shrink** (`min-w-0`). A wide table inside it used to
  push the page sideways instead of scrolling inside the table.
- **`.tamga-segment` wraps on narrow screens.** The well keeps the control height on one line
  (`min-height: var(--control)`) and grows when the options need a second row; the items carry
  their own height so a single row still measures exactly `--control`.

### Gate

- `check-data-props` now has a second rule: a component that spreads `dataProps(rest)` must do
  so on the first tag of every `return` — the component's own and its `if` branches. Accepting
  the hook was never the hard part; forwarding it in every branch was.

## 0.5.8

> A ticked checkbox stays down.

### Added

- **`ListTemplate.footer`** · the strip at the foot of the list surface, for the pagination or a
  total. The rows are flush with the card's edge, so anything passed after them as a child landed
  on that edge with no room; the footer sits inside the card, divided by a line and given its own
  padding, and it is not drawn while the list is empty.

### Changed

- **A rail row is square on a narrow rail.** It was 52 by 40, written so the row would fill the
  column, and a rectangle around a single icon framed the space rather than the icon: the selected
  row read as a wide box with a glyph adrift in it. It is now 40 by 40, centred in the column; a
  wide rail still takes its own width.

- **`ListTemplate` puts the filters and the list on surfaces of their own.** They sat on the page
  ground, one bare row above another, and the two read as a single strip: where the list began, and
  which control filtered which, had to be worked out rather than seen. The kit's own list-screen
  example and every panel built from it already used cards, so the template was arguing with its own
  documentation. Both surfaces keep their overflow open, so the filters' dropdowns and the rows'
  menus are not cut at the card's edge.

### Fixed

- **Hover undid the selected state of a `Segmented` option too.** The chosen option rests 1px up
  with a 2px shadow; hovering it grew the shadow to 3px and left the object where it was, which is
  the one thing Law 1 forbids: a shadow that grows while nothing rises makes the height a lie. The
  option now ignores the pointer, the way the rail, the pagination and the checkbox already did.
  A new gate (`check:durum-hover`) compares every hover rule against the selected-state rule it
  could outrank, because this same mistake has now been found by eye three times.

- **Hover undid the checked state of a `Checkbox` and a `Radio`.** The ticked box is drawn as a key
  that has been pressed home: it sits 2px down and loses its shadow. The hover rule, written to
  invite a click, was more specific than that, so a box ticked under the pointer sprang back up and
  only settled once the pointer left. Someone ticking a row saw nothing happen. The rail already
  carried the same decision in writing, that a current row has no hover of its own; the checkbox
  did not.

## 0.5.7

> A multi select can be used in Safari.

### Changed

- **`MultiSelect` stops growing at three rows.** The box held four chips before collapsing the rest
  into `+N`, which was written to keep it under two rows, and with long labels four chips were
  already three rows: the box grew and pushed the fields under it down the page. It now caps at
  three rows and scrolls, and the magnifier moved out of the scrolling area so it stays put while
  the chips move.

### Fixed

- **`MultiSelect` dropped every click in Safari.** The list closes when focus leaves the box, which
  is right: a list that only watches for outside clicks never sees the person who left with the
  keyboard. Safari, however, does not focus a button when you press it, so the input lost focus,
  the list closed, and the option was removed from the page before its click could finish. Nothing
  was selectable, and only in that browser. Pressing an option, or a chip's remove button, now
  keeps the focus where it was.

## 0.5.6

> A calendar can be closed, a chosen file reaches the screen that asked for it, and the rail
> answers the mouse.

### Added

- **`FilterBar.onFile`** · the file itself, and `null` when it is removed. The drawer's file
  section let someone pick a file and then dropped it: `values` holds strings, so only the NAME
  was ever written, and the thing the screen has to parse or upload existed nowhere. One product
  had already moved its import button out of the drawer because of this. The name still lands in
  `values[fileSearchKey]`, so the chip is unchanged.

### Changed

- **`FilterBar` no longer names file formats; `fileAccept` does.** The picker hardcoded
  `.xlsx,.xls,.csv`, which is one product's vocabulary living in a library: the same drawer may
  want a photo or a PDF. Pass `fileAccept` to get the old behaviour back.

### Fixed

- **`DatePicker` closes on an outside click and on Escape.** The only way out of an open calendar
  was to pick a date: someone who opened it by accident either chose a date they did not want or
  discovered that clicking the field again closed it. The kit already had the dismissal the other
  overlays use, and this one component never called it.

- **A click inside the calendar no longer escapes to the page.** Wrap the field in a `<label>`, the
  way a form usually is, and every click on the calendar's own padding was forwarded by the browser
  to the labelled input, which toggled the calendar underneath the pointer. The kit's own `Field`
  points at its control rather than wrapping it, so this only ever bit hand written markup, and it
  bit it silently.

- **A rail row without an address now shows a pointer.** `.tamga-rail-link` left the cursor to the
  browser: a row carrying `href` is an `<a>` and gets the pointing hand for free, while the same row
  in a shell whose screens are state is a `<button>` and kept the arrow. One control, two cursors,
  and every such product patched it from the outside.

- **A narrow rail shows where one group ends and the next begins.** `NavEntry.section` drew its
  heading only on a wide rail, which is right — a heading is unreadable in a 40px box — but nothing
  took its place, so a rail that narrowed turned "start" and the three tools into one undivided
  column. The group change is now a line, the same divider the brand mark already sits above.

## 0.5.5

> A page title finds its size, a shell can be driven by state instead of addresses, and the
> current rail row stands on the brand.

### Added

- **`AppShell` entries can carry an action instead of an address.** `NavEntry.href` was required and
  the active row was found by comparing paths, which is right for a web panel and wrong for a
  desktop app, where a screen is state and there is no URL. An entry may now give `onSelect`, and
  `activePath` is then matched against its `key`. One of the two is required; nothing changes for an
  entry that has a path.

- **`AppShell.mainClassName`** — a state class on the content surface, for something the shell
  cannot know: a window-wide drop target marking its edge, say. Layout stays the kit's; without it
  a product had to draw the whole shell by hand to reach that one edge.

### Changed

- **A page title is 24px, not 40px.** `PageBand` drew its heading at `--text-display-lg`, which is
  the reference design's own size for a marketing-width page. In a dense panel — a table under the
  title, a filter bar above it — it took the room the data needed and read as a banner rather than a
  heading. The scale now reads 16 section · 18 dialog · 24 page · 30 KPI, and the two token comments
  that still called 18px "page titles" and 30px "KPI numbers only" were corrected with it.

## 0.5.4

> An empty filter drawer no longer advertises itself, and a tile's icon reads as a glyph.

### Changed

- **`Kpi` draws its tile icon bold, not duotone.** The kit's default weight paints a second
  translucent layer, which is the cheapest brand lever on a large surface and a muddy glyph inside a
  40px bordered tile: the tile is already its own box, so the icon has nothing to gain from a second
  layer. Six tiles in a row now read as six glyphs rather than six smudges.

### Fixed

- **`FilterBar` drew the "all filters" button with nothing behind it.** The drawer button rendered
  whether or not `drawer` carried a field, so a screen whose filters all fit on the top row still
  offered a button that opened an empty sheet — and the person who opened it assumed the filter they
  wanted had been removed. No groups, no button.

## 0.5.3

> A page title can carry its own marks.

### Changed

- **`PageBand.title` takes a node, not a string.** A detail page's title usually carries a mark that
  belongs inside it: the record number, a status chip, a blocked flag. They are part of the title,
  not an action, so `actions` (the band's other edge) was the wrong home and products were drawing
  the whole band by hand to get them. The title line now wraps its children with a gap, so a name
  and two chips sit on one baseline and wrap together.

## 0.5.2

> A light palette takes the brand's hue, and two things a pointer could feel: a checkbox
> that flickered under hover and a two-line label that centred itself.

### Changed

- **A light palette now carries the brand's hue.** `makePalette` fixed every light surface at hue
  90 — `page`, `shell`, `rail`, `hover`, `sunk`, `line`, `div` were the same warm paper whatever the
  brand, while the dark half breathed in the brand's hue. Only the HUE moves: the lightness steps
  and the chroma ceiling are untouched, so the contrast that makes a panel comfortable to read is
  the same number it was (measured: ink over page stays above 15). The warm-brand guard still holds
  a red or orange brand at the paper hue, because a surface pulled toward those reads as dirty
  rather than tinted.

### Fixed

- **`Checkbox` no longer centres a two-line label.** It renders a `<button>`, and a browser centres
  button text; every other choice surface in the kit already neutralises that (`RadioGroup`'s list
  look, `.tamga-choice-card`), this one did not. A one-word label never showed it; a label with a
  description under it did.
- **A hovered checkbox no longer flickers.** The box lifts a pixel on hover, and the hover target
  was the box itself: a pointer resting on its lower or right edge lost the box as it moved, the
  hover ended, the box came back, the hover started again — a loop that does not stop, because the
  pointer never moved. Hover now belongs to the wrapping control, which does not move. The label
  lights the box too, which is where a checkbox's hit area always was.

## 0.5.1

> Three corrections the 0.5.0 port left behind: a menu that stole the page's scroll, and the
> rail's hover, lift and press.

### Changed

- **The rail's hover is a wash again, and the current row lifts.** Hovering a row had it grow a
  border and a base, turning every row into its own button: a rail is a list of eight, and eight
  controls under the pointer is not navigation. Hover is now only the wash the kit already had a
  token for (`--color-nav-hover-bg`), and the current row — which never takes that wash — lifts by
  a pixel over its 3px base, so "you are here" is the one thing standing up. Law 2 is untouched:
  it binds the FILL to an action, not the height, and the current row still speaks with an
  outline. The pressed row travels 2px, which is the 3px of its base measured from where it
  actually rests.

- **A pressed segment no longer sinks below its own ground.** The selected tab rests a pixel up so
  its shadow has room, which puts its ground at 1px; it was travelling 2px. The physics gate could
  not see this because it measured the ARRIVAL, not the travel, and every family with a shadow
  used to rest flat — that is fixed too, and the gate found this the moment it could.

### Fixed

- **A menu that starts open no longer steals the focus.** `DropdownMenu` with `defaultOpen`
  focused its first option on mount, and the browser scrolls whatever it focuses into view: a page
  carrying such a menu opened thousands of pixels down, past its own heading. The rule is no
  longer "is it open" but "was it just opened" — the focus belongs to whoever performed the
  opening. A menu the visitor opens still focuses its first option, so the arrow keys have
  somewhere to start. Covered by a test.

## 0.5.0

> The Soft Neo Brutalism port: every component, every token and the physics behind them. The
> renames are under "Breaking", each with the line that moves you across.

### Removed

- **A dead layer of unprefixed classes is gone.** `theme.css` still carried `.press-surface`,
  `.seated-surface`, `.card-surface`, `.sunk-surface`, `.app-surface`, `.gutter`, `.rail-link` and
  a second copy of the skeleton and beacon keyframes (`.animate-skeleton-breath`,
  `.animate-beacon-breath`). All of it predates the `tamga-` rename: the real physics lives in
  `kit.css` as the `.tamga-*` family, and nothing in the kit, the docs site or either consuming
  panel referenced a single one of these. One comment beside them even claimed a block had been
  deleted while the block sat eight lines below it. 210 lines.

- **27 token names the kit itself never read.** `--shadow-raised`, `--shadow-pressed`,
  `--shadow-seated-pressed`, `--shadow-overlay`, `--shadow-ambient`, `--shadow-rim`, the ten
  `-foreground` pairs, `--primary`, `--secondary`, `--muted`, `--popover`, `--beacon`, `--input`,
  `--duration-instant`, `--table-min-wide`, `--table-min-widest`, `--color-danger-solid` and
  `--radius-lg`. They were printed on the token page, so a consumer could reasonably read them as
  part of the kit's vocabulary, and the vocabulary was stale: the page listed `--shadow-raised` as
  `2px 2px 0 0 var(--shadow-color)` while the kit actually paints
  `2px 2px 0 var(--color-edge-strong)`. A name the kit does not read is a name nothing keeps
  honest. The token page goes from 162 entries to 136, and every entry left is one the kit uses.

  Migration: each has an equivalent in the kit's own family, and in most cases the same value
  (`--primary-foreground` and `--color-accent-ink` were both `#fdfcfa` light / `#12245c` dark).
  Kept: the raw brand ramp (`--color-brand-50/100/400/600`), which is documented as raw material
  that the semantic tokens derive from rather than something the interface consumes.

- **19 `@theme inline` bridges nobody could reach.** `--color-background`, `--color-foreground`,
  `--color-primary`, `--color-muted`, `--color-popover`, `--color-border`, `--color-input`, the
  `-foreground` pairs and the rest of the shadcn-compat naming existed only to generate Tailwind
  utilities (`bg-background`, `text-muted-foreground`, …). Nothing used them, and they were not on
  the token page either, so they were not an offering to consumers, just weight: **266 fewer
  generated utilities** (1401 → 1135). The raw tokens behind them are untouched, so a product that
  writes `var(--primary)` in its own CSS still works.

  Kept on purpose: `--font-sans`. No rule in the kit reads it, but Tailwind's preflight does, so
  removing it would have quietly changed the typeface of every consumer.

### Added

- **`DropdownMenu` takes `defaultOpen`.** A documentation surface has to be able to show the open
  panel; until now the only way was a click, so a menu on a poster page was an empty button. Not
  for a product screen: a menu that is open before anyone asked for it covers what is under it.

### Changed

- **`FileUpload`'s drop zone is no longer squared paper.** It reused `.tamga-art-well`, a ground
  designed for ILLUSTRATIONS ("an instrument on paper"); behind a sentence and two lines of hint
  text the 8px ruling competes with the words. The well now has its own class
  (`.tamga-drop-well`): a dashed edge on the accent's palest ground, which is the quietest way to
  say "you can drop something here". `.tamga-art-well` is unchanged and still draws illustrations.

### Fixed

- **`Calendar` now opens on the month of its `value`.** It always opened on the current month, so
  a date handed to it from another month left the grid showing today with no selection anywhere in
  sight: the caller had given a date and the calendar appeared to have ignored it. With no `value`
  it still opens on today.

### Changed

- **`ColorSwatches`: the free-colour square now carries an eyedropper.** Its empty state was a
  checkered ground and nothing else. The ground says "no colour here" but not what the square is
  FOR, and this square does something none of the other six do: it opens a colour picker. The
  glyph says that. Once a free colour is chosen the eyedropper gives way to the check mark the
  presets use, so the "which one is selected" reading stays the same across all seven.

- **The chart family now matches the design reference.** Eight components changed, all of them
  visual: the bar chart's rows fade to 0.4 around the one you point at (a painted row background
  turned five rows into five boxes), the pie's first series takes the accent instead of the
  categorical palette's olive, the score ring is a filled arc rather than a 32-segment dial, the
  score meter became a five-band scale with a pointer rather than a filling bar, and progress
  moved its label and number above the track and dropped the ticks that used to stand in for the
  number.

  Two rules came out of it and they hold across the family: **the first series is the accent**
  (`seriRenk`), because most charts have one series and it is the page's real information; and
  **emphasis is opacity, never a painted ground**.

  The sparkline lost its area fill and baseline: both gave an axis-less line the look of an axis,
  promising a scale it cannot deliver. It also lost its end marker by default (`mark` turns it
  back on), because in a column of sparklines it repeats on every row.

- **The form family now matches the design reference.** Nine components, and each change answers a
  complaint someone actually had: the combobox now **bolds the matched letters** in each option, so
  a long list shows you why a row is in it; the date picker's cells are a 36px grid with a framed
  today instead of text in a table; multi select shows **four chips and then `+N`**, because a field
  holding eleven selections used to grow taller than the form; tags input asks twice before
  destroying — the first Backspace marks the last tag, the second removes it; and tree select draws
  a **mixed** parent when only some children are picked, instead of an unchecked one that lies.

  Two of them are rebuilds rather than edits. **Rich text's active button is a wash, not a fill**:
  three formats can be on at once, and three filled buttons broke the one-primary-action rule and
  made the toolbar read like a warning. **Schedule input** is described under Breaking.

  Number input keeps its own rule: while the field has focus it shows **what you typed**, and
  formats only on blur. Formatting mid-keystroke moves the caret out from under the cursor, which is
  how "1.500" becomes "1.5001" — measured, not imagined.

- **The table and list family now matches the design reference.** `SortHeader` draws a neutral
  two-way glyph on sortable columns that are not sorted, and keeps the **direction** arrow for the
  sorted one, now in the accent colour. Before this, an unsorted header carried nothing at all, so
  nothing on screen said the header was clickable and sorting was found by accident.

  `SelectAll` stopped drawing its own box. It was a `role="checkbox"` span that painted a plain
  square when checked, while the row boxes beside it painted `Checkbox`'s tick: two different
  marks in one column, visible only when everything was selected. It is a `Checkbox` with
  `indeterminate` now — same component, same size, same keyboard.

  `ListRow` highlights on `--color-hover`, the token the table already used (it was on
  `--color-sunk`, so a list beside a table showed two different greys), and it takes `min-height`
  rather than `height`, because a row with a title *and* a sub-line was overflowing its box.

  `LogView` gained level badges and dashed row rules: 13px mono at a 1.7 line height, a fixed
  78px timestamp column, and a badge whose **slot** is fixed width while the badge hugs its text,
  so the message column starts at the same place on every line.

- **The overlay family now matches the design reference.** `Dialog` enters instead of appearing:
  160ms, opacity plus a scale from .98 (it settles, it does not grow), with the scrim fading
  alongside it, and `prefers-reduced-motion` turning both off while leaving the dialog open.

  **The scrim is the ink at 45%**, not a warm brown at 32%. The dialog page states the rule —
  everything behind it becomes unreachable — and at 32% the page behind stayed comfortably
  readable, so the dialog read as a card rather than as a gate. Same hue as the ink, so the dim
  is one colour deepening rather than a second colour cast over the page.

  `Popover` grew an arrow, drawn as two stacked triangles (edge colour under, surface colour 2px
  down), aligned 22px from the trigger's side rather than centred on the 288px panel, because an
  arrow leaving the middle points at empty space instead of at what opened it. `Tooltip` keeps
  its own arrow: that bubble is `fixed` and measured in JS, so it is detached from the trigger's
  box and the arrow is its only tie.

  `Tooltip` also waits now: **400ms on hover, nothing on keyboard focus**, `Esc` closes it, and
  the label is bound with `aria-describedby` to a copy that is always in the DOM — a screen
  reader reads the description the moment focus lands, while the bubble may not be open yet.

- **The shell family now matches the design reference.** `Tabs` underlines the active tab with
  **3px** sitting on the strip's own rule rather than a 1px line the same weight as it. The rail's
  active row takes an accent **wash**: hover and active were both the surface colour, so the only
  thing separating them was 3px of shadow against 4px, which the eye does not read. It is still a
  wash and not a fill, so "you are here" is still not painted as an action.

  `LogoTile`'s letter is the display face at its heaviest, in the accent colour. Drawn in muted
  mono it read as a *code* rather than as a brand, and this tile stands in for an image.

  **Keyboard, and it is a promise.** `role="tablist"` and `role="radiogroup"` announce "move with
  the arrows"; while the arrows did nothing, that role was a lie. Both strips now move with ←/→,
  jump with Home/End, carry focus along with the selection, skip disabled tabs, and expose a
  **single tab stop** — an eight-tab strip used to cost eight presses to get past.

  **`Segmented` is a radio group**, not a group of pressed buttons: as buttons, a screen reader
  did not say how many choices there were or which one was chosen, because pressed buttons count
  as independent of each other. `RadioGroup` stays a separate component for a separate job — it
  is a form field, with a label, help text and an error line; this is a toolbar control.

- **The design's own kit was read section by section — all 96 of them.** Six reference files
  (actions, form, data, feedback, layout, extras), each section compared against its page and its
  component. What came out of it is in the entries above and below; the ones that changed
  behaviour rather than measurements are marked as such.

  The appearance screen's five parts (`ColorSwatches`, `ThemeCards`, `RailCards`, `ImageField`,
  `SquarePicker`) were documented in prose with no live example on the page — the one thing a
  screen built out of **pictures instead of words** cannot be explained without. Its page opens
  with the real thing now.

- **An accordion is a stack of cards, and the open one rises.** Every section used to be a row
  inside one surface, separated by rules, and which one was open could only be read from the
  direction of its caret. Each is its own card now (1.5px edge, r7); open, it takes a 3px base
  and a washed head, and its body indents to the title's text column.

  `SectionHead` grew a second size. `base` stays the card's own strip; **`lg` is a section of a
  PAGE** — a 30px title, an eyebrow above it **in the accent** (in a quiet grey it read as a
  separate line rather than part of the title), a line under it, and no closing rule, because
  the container sets the page's rhythm.

- **Avatars are brand tiles now.** They were grey-on-grey with one 3px corner at every size. The
  **corner grows with the size** (4 · 5 · 7 · 8) — at 24px an 8px corner turns the square towards
  a circle, and at 56 a 4px corner leaves it sharp — the edge is 1.5px like every other pressed
  thing, and **only the large ones (40 up) carry a base**, because a 24px tile lives inside a row
  and a base there crowds it. Two fills, `solid` and `soft`; not a palette, because an avatar is
  not a status.

  `ErrorState` is **centred** and its retry is the primary button: the block replaces a section
  rather than being pinned to its left edge, and in that state the screen offers nothing else.

- **`Code` is the dark block it was drawn as.** It was a light surface with a copy button parked
  in its corner, over the first line. It is now the inverse surface in both themes, with a strip
  carrying the **filename** and the copy button, and **line numbers** that cannot be selected —
  someone dragging to copy the code was taking the numbers with it. The reference puts an accent
  shadow under it; Law 1 says the edge and the offset are one colour, and the law comes first.

  `Alert` carries the **tone's glyph in its own tile** (the four feedback marks derive from the
  tone, so the same tone cannot be a triangle on one screen and a circle on the next). Its 3px
  left border is gone: the comment above it had said "the tone is the wash, not the left rule"
  for a long time while the rule kept drawing it.

- **The form family, the same way.** A failing field is **washed**, not only outlined: with four
  fields in a form the eye was hunting for the bad one along the edges. Its error line carries a
  filled warning glyph, because colour alone is not a mark. And **disabled is a different object,
  not a faded one** — a dashed edge on a sunk ground, the rule already written for buttons and
  applied only there; checkbox, radio and switch were fading to 45% opacity instead.

  `Select` options can carry a `hint`, the quiet second value on the right of a row ("2-3 days",
  "₺49"): under the label it doubles the list's height, and what is being read is still one
  choice.

- **The action family went through the reference one section at a time.** `IconButton` has three
  sizes — 30, 40 and 50 — and **the corner grows with the size** (5 · 7 · 8), because one radius
  across three sizes makes the small one look round and the large one sharp; its base is 3px, not
  2, which had left it sitting at the same height as the mini button beside it. `MiniButton` is
  28px, the reference's own measure.

  Both gained the fills they were missing (`primary`, `soft`, `danger`, `ghost` / `quiet`), and
  **`ghost` is not an object at rest**: no edge, no base, it appears under the pointer. Thirty
  rows each carrying a three-dot button would otherwise be thirty objects.

  `Steps` marks the current step with a **light accent fill** rather than an outline: the done
  ones are filled dark, and an outlined current step read as one of the empty ones ahead of it.
  `Kbd` is layered now (1.5px edge, 2px base) — in this kit depth is the mark of what can be
  pressed, and a shortcut describes something to press.

- **Measured against the reference, component by component.** `Segmented` is 7px around the well
  and 5px around each button (it was 6 and 4), pads 6×14, and keeps **full ink on the unselected
  options**: a faded option read as *disabled*, while what separates them is the seat. It also
  gained the **6px gap between a glyph and its word** that it never had, which is why every
  icon-bearing segment glued the two together.

  `Tabs` underlines the **body** of a tab, not the word: 4px between tabs with 8×12 padding
  inside each, rather than 24px between bare words. `Kpi` follows the reference's two shapes (see
  Added), and `StackedBarChart` draws its slices in **one hue's ramp** instead of the categorical
  palette: stacked slices are parts of ONE measure, and in four different colours each slice
  reads as a measure of its own while the total disappears. Each slice keeps a 1px edge with no
  bottom border, so two slices share one line.

  **`KpiGrid` asks its container, not the screen.** The rule was three media queries plus a count
  of the tiles, and the measured failure was this: on a 1494px screen, inside a 790px column, it
  opened four columns, each tile fell to 190px and the number was clipped. It is now
  `auto-fit` with a 210px floor. `SkeletonKpi`'s bars gained `max-w-full` for the same reason: a
  skeleton that overflows its card is not carrying the geometry it stands in for.

  **The slider's handle sits on its rail.** WebKit aligns the thumb to the TOP of a track with an
  explicit height rather than centring it, so the square hung below the rail by half its height.

- **The default brand is `#1E4FD8`.** The palette generator's reference brand was already this
  blue, but the default theme still shipped the older, greyer `#2069c9` — so a product that picked
  the very colour the kit is built around got a different palette than the kit's own default. The
  accent family moves with it in both themes; in dark the hue shifts to match while every value
  keeps its lightness, because each of those lightness numbers has a written argument beside it.

  The selected-row ground moves with it and this one is worth saying out loud: `#ecedf3` had a
  chroma of 0.008 — all but colourless — so a selected row sat one step lighter than a hovered one
  and the two did not read apart. It is `#dce9fb` now: what separates them is hue, not lightness.
  White ink on the primary fill goes from 5.22:1 to 6.47:1.

### Added

- **`Announcement`, the strip across the top of a page.** The design's `page-band` section is an
  announcement strip; this kit's `PageBand` is the page's own title block (eyebrow, `h1`,
  subtitle, actions). Two different things under one name, so the strip became its own component.
  Two looks, and the difference is a sentence rather than a style: `loud` is the filled accent and
  it LIFTS, because the reader is meant to act on it and in this kit a fill already means action;
  `quiet` is a wash with no base, because a standing condition ("you are in test mode") only asks
  to be read. Its ink is `--color-accent-ink` in both themes rather than the design's light blue:
  `--color-accent-soft` is fixed across themes while `--color-accent` lightens at night, and the
  pair measures 4.03 in light but **1.61** in dark. Hierarchy comes from size and weight instead.

- **`Spinner` gained the two looks the design shows and the kit was missing:** `dots`, three equal
  squares blinking in turn for the side of a line of text, and `square`, a raised box turning on
  its own axis with its shadow, for a wait that owns the view. `bars`, `pixels` and `ring` are
  unchanged, and `bars` stays the default.

- **`Avatar` takes a `status` mark.** A square in the tile's bottom-right corner in the tone's own
  colour, with a ring in the ground behind it. It is the one place colour is allowed on an avatar:
  the tile stays monochrome because identity is text, and this mark is not identity but health.
  No default · a mark on every avatar would be a legend nobody wrote.

- **`Dot` takes a `size`** (`sm` · `base` · `lg`). The large one carries an edge and a base,
  because at 14px a flat square reads as a swatch rather than a status; the small one drops them,
  because at 6px an edge swallows the square.

- **`RichText` takes `hint`**, the quiet mono note at the end of the toolbar saying what the
  editor accepts ("Markdown supported"). The toolbar also moved onto the header strip's ground
  and took the box's own edge weight under it: on the sunk ground it read as a second box inside
  the editor.

- **`TimelineStrip` takes `steps`**, the second shape of the same question. The buckets measure a
  RUN (24 hours, one health each); the steps name the STATIONS (an order's history): icon tiles
  on a line, with the line drawn twice · a quiet one end to end and an accent one up to where it
  stands now. Only the steps that happened are raised, because a base under something that has
  not happened read as if it had.

- **`ThemeToggle variant="segmented"` can offer two.** It demanded all three labels and threw
  otherwise. The three-way stays the recommendation and the reason stands (see `preference`:
  "system" is the absence of a choice, not a third shade), but offering two is a legitimate
  product decision, so the step now follows the label: no `system` label, no `system` step. With
  two the labels are visible; with three only the glyph is, because three words stretch the
  control past any toolbar.

- **`TimelineStrip` takes `className`**, like every other surface in the kit.

- **`Progress` takes two more looks.** `blocks` is a row of cells for a COUNTABLE capacity, where
  the real sentence is "7 of 10" and a smooth bar would claim a precision that does not exist;
  the last filled cell takes the light tone, the one mark that says where we are. `split` is one
  track cut into shares, for a distribution that adds up to a whole, with its legend underneath.
  The caller writes the legend line · the kit formats no percentages, because the sign and its
  place are a locale.

- **`PasswordInput` takes `strength`**, the meter under the field: so many bars lit out of four,
  and a line saying what is still missing. The kit LIGHTS the bars and does not judge the
  password: what counts as strong is a policy, and a policy belongs to the product.

- **`NumberInput` takes `look="quantity"`**, the joined control with the buttons flanking the
  value, for a count that is CLICKED into place. The value there is not an editable field: with
  two buttons doing the whole job, a typed invalid value has nothing to gain. `field` (the text
  field with the stepper on its edge) stays the default, for numbers that are typed.

- **`LogView` takes `filters`**, the level bar over the stream. The kit draws the bar and marks
  the chosen one; which levels exist, what they are called and the filtering itself stay with the
  caller · a log view that filtered its own lines would have to know what a level means.

- **`FileUpload` takes `files`**, the transfer rows under the well: one going up (a bar and a
  percentage), one that arrived (its size, written by the caller · the kit formats no bytes), one
  refused (the row turns critical and carries the reason beside the file name, not under it).
  `labels.hint` adds the quiet line about accepted types, and the well's glyph now sits in a
  raised tile: a bare glyph in the middle of a dashed area sinks into it.

- **`EmptyNote` takes `icon`**, and with it the note collapses to a single line: a card that is
  empty inside an otherwise full screen deserves a sentence, not a picture.

- **`EmptyTile` takes `icon`**, which turns the tile into the grid's empty cell · dashed and
  groundless while it waits, solid and raised under the pointer. The dashed edge says "not
  content yet", the lift says "this is a control".

- **`Label` takes `look="section"`**, the heading over a group of fields: letter-spaced and
  heavier, because it names a region rather than annotating a number.

- **`Select` options take a `label`**, for when the stored value is not the text to show: a locale
  is kept as `tr` and read as "Türkçe".

- **`StatusChip` takes a `look`.** `wash` (the default, unchanged) has no edge, because in a
  table of thirty rows an edge on every chip turns the status column into a column of boxes.
  `outline` carries the tone as a line on the surface, for a chip standing alone. `solid` is the
  tone's plate with its own ink, for a TERMINAL state that ends the row's story ("delivered",
  "returned"); it stands in tension with Law 2, a fill means action, which is exactly why it is
  opt-in and not the default.

- **`Beacon` takes `edged`**, for a mark that sits ON a control: it grows a step (12 → 14) and
  takes the pressed edge, and its fill turns into the tone's wash. A solid square touching a
  button's own edge reads as part of that edge. The beacon's own size also went from 8px to 12px
  · 8 is the measure of a dot beside a line of text, not of a mark that has to be found across a
  screen.

- **`Beacon` takes `look="ping"` and a `state`.** `pulse` (the existing breath) says a STATE: it
  is live, it is streaming. `ping`, a ring expanding out of the mark and fading, says a CALL:
  "there is something new here" · which is what the design attaches to a control's corner. The
  core stays under the ring, otherwise the mark disappears at the faint end of the beat.

- **`Badge` takes `dot`**, a mark with no number, for when the answer is "there is something new"
  rather than "there are four". `count` is now optional, since a dot has none to show.

- **`Separator` takes `look` and `label`.** `plain` is the quiet rule, `dashed` a provisional one,
  `strong` the one that separates two SECTIONS and therefore takes the edge colour rather than the
  line colour, and `label` carries a word in the middle ("or"), which turns the separator into a
  choice rather than a break.

- **`SectionHead` takes `size="sub"`**, the row that opens a sub-section INSIDE a card: no band
  behind it, a rule under it, and `meta` becomes a count chip beside the title instead of a label.

- **`Button` takes `size="lg"`** (52px, one step up the shadow ladder at 5px). A screen's single
  action: an empty state's call, a wizard's next.

- **`Alert` takes `onDismiss` and `dismissLabel`.** Without them an alert is a standing condition
  the reader cannot clear; with them, a message they have finished with. The control is a ghost
  icon button: inside a washed box, a second bordered object competes with the message itself.

- **A tone now carries `markInk`, the glyph that reads ON its `mark`** · and it is not one colour
  for all six. See Fixed below for what it repairs.

### Fixed

- **`LineChart`'s hover marker rendered as a pill, and the chart showed a stray tooltip.** Two
  costs of the same decision: the `viewBox` is 100×100 with `preserveAspectRatio="none"` so that
  coordinates behave like percentages. A `<rect width={14} height={14}>` drawn inside it measured
  **252 × 22 px** on a 1800×160 chart, and the comment beside it claimed `vectorEffect` kept the
  size — that property preserves stroke width, not geometry. The marker now sits in the HTML layer
  (`.tamga-chart-mark`), positioned in percentages and sized in pixels, so it is square at every
  width. Separately, the accessible name was given with `<title>`, which browsers render as a
  native tooltip: hovering the chart popped a box reading "Kayıt: 14" — with the wrong number, as
  the title always names the LAST value rather than the hovered one. The name is now `aria-label`:
  same sentence for a screen reader, no bubble on screen.

- **Eight tokens were declared but never published.** `--font-sans`, `--font-display`,
  `--font-mono`, `--tracking-label` and four radii (`-sm`, `-md`, `-xl`, `-full`) all exist in
  `theme.css`, all are used, and all generate Tailwind utilities — and none of them appeared in the
  token reference. They sit in the bridge `@theme inline` block, which the extractor read only for
  `var(--x)` aliases. The typography page describes three faces; the token page's typography group
  did not carry their names. For a consumer, a name that is not published does not exist. A gate
  now diffs every declaration in a `:root`/`@theme` body against the published list.

- **Twenty-two tokens carried no rationale at all**, and the cause was a pattern rather than
  twenty-two oversights: one comment sits above a RUN of declarations (the six `--color-*-inverse`,
  `--chart-2..5`, `--mark-dot` and its radius) and the parser correctly binds it to the first name
  only. All twenty-two are written; the extractor now stops on a token with no rationale. Every one
  of the 145 tokens carries a bilingual one.

- **Three token comments described a kit that no longer exists**, and they are published: the
  token page is generated from them. `--font-display` said "headings are the same face, heavier:
  never a separate display cut" while the token itself reads `"Red Hat Display"`, two lines under
  a `--font-sans` comment that already describes three faces. `--font-mono` said "Mono is the same
  face too" and went on to explain that Red Hat Mono was *not* taken "because it would make the kit
  a two-family system" — the token reads `"JetBrains Mono"` and the kit has been a three-family
  system since the port. `--radius-full` said "avatars and the live dot ONLY"; it is read by the
  score ring alone, and fully round lives in three places (`check:yuvarlak` says so in its own
  output). All three rewritten to what the code does.

- **`Segmented` was two pixels taller than every control beside it.** `--control` is 40px and the
  input, the button, the select and the icon button all read it; the segment took its height from
  padding and measured 42. On a toolbar the input and the button lined up and the segment did not,
  which is exactly what the measure page promises cannot happen. A fixed height had been tried once
  and rolled back for a good reason: it was given to the button INSIDE the well, and the well then
  added its own 3px padding and 1px edge on top of it and came out at 46. The height belongs to the
  well itself, with the items stretching into it. `-sm` and the icon segment take `height: auto` and
  are unchanged, because standing under 40px on a toolbar is their whole reason to exist. Found by
  the measure page's own rhythm demo; held by a new gate, `check:olcu-hizasi`, which requires all
  eight base controls to declare `height: var(--control)`.

- **Every number input turned into an 18px chip.** A class rename landed on a name that was
  already taken: the tab counter became `.tamga-sayi`, which is what `NumberInput` uses for the
  numeral's FACE. Two definitions of the same class, the later one winning, and the field
  inherited the chip's box · 18px tall, chip padding, chip background. Nothing errored: both
  names were defined, so the class-name gate passed too. The counter is `.tamga-sayac` now, and
  `check-css` gained the question that catches this shape: is this class defined twice in the
  same context? It immediately found four more, all real:

  - `.tamga-collapsible-head` and `-body` existed twice (a row-shaped port and a card-shaped one)
    and the later pair had quietly dropped the header's `font-weight` and its background
    transition. The design writes 700; the accordion had been shipping unbolded headers.
  - `.tamga-sheet-end` was split across two blocks (mirrored shadow in one, animation in the
    other); they are one block now.
  - `.tamga-eyebrow` was pasted twice, identically.
  - the docs' `.docs-search-btn` carried its radius and height in a second block below itself.

- **The popover was drawn as a card, and it showed.** It carried a header strip with its own
  background, a rule under it, a second rule over the footer and a boxed close button · three
  horizontal lines inside a 288px panel, so the eye read the box instead of what was in it. The
  design's popover is one padded surface: a bold title line, the content, a right-aligned footer,
  and nothing else. `closeLabel` is optional now and draws a quiet corner control when given:
  a popover is dismissed with Escape or by clicking away, and the thing that must be closed
  deliberately is a dialog.

- **`SecretField` hid its actions inside the field.** Two mini buttons crammed against the right
  edge made copying look like trim. A secret is read, not typed: the value now sits in a sunk
  read-only plate with a key glyph, and reveal and copy are two real buttons beside it, the copy
  one carrying its label as the design writes it.

- **A selected radio card only changed its edge.** The design fills it with the soft accent, and
  the note that said "selection by edge, not by the accent colour" was about a different token
  (`--color-accent-line`, which collapses into `--color-edge` on a light brand).
  `--color-accent-soft` is fixed in both themes and carries its own ink, so the wash joins the
  edge and the lift rather than replacing them. `look="card"` also stopped forcing a three-column
  grid: three priced shipping options read down a column, and the container's layout is the
  caller's decision.

- **A rising sparkline was grey.** `positive` fell into the muted stroke, which contradicted the
  decision already written on the `Delta` chip: good news is the accent, not green, because a
  rising trend is a movement rather than a state. Neutral stays quiet; a trend line only takes a
  colour when it is carrying good or bad news.

- **The number input's operator glyphs were duotone.** `Icon`'s default weight is duotone, which
  is right for an icon that carries the brand and wrong for a control's operator: duotone draws
  its second layer quieter, and a single-stroke mark like a plus or a minus turns into a faded
  sketch of itself. The plus, the minus and the two stepper carets are `bold` now, which is what
  the design writes for them.

- **`LocaleSwitcher` drew the browser's `<select>`, not the kit's.** Above two locales it fell
  back to a native control: the OS arrow, the OS dropdown, and none of the kit's rules. It uses
  the kit's `Select` now.

- **The separator family was drawn one step off, because the design's token names collide with
  this kit's.** In the design's own file `--edge` is `#0A1F3D`, a near-black navy · this kit's
  `--color-edge` is `#c3c9d3`, a pale grey, and the near-black one is `--color-edge-strong`. Its
  `--line` is our `--color-edge`, and its `--dash` is our `--color-line`. Read as if the names
  matched, the ladder came out flat: the section rule was drawn in pale grey where the design
  asks for near-black. The four rules now sit where they belong · plain `--color-div`, dashed
  `--color-line`, strong `--color-edge-strong` at 1.5px, vertical `--color-edge`. The same
  mis-mapping had reached three more places from this cycle, all corrected: the announcement
  strip's border and base, the spinner's `square`, and the large `Dot`.

- **The announcement strip's title was navy on blue.** The kit's base layer paints every
  `strong` with `--color-ink`, which is right for page copy and wrong on a surface carrying its
  own ink: the title measured about 1.9 against the accent ground while the line under it was
  readable. Inside the strip, `strong` inherits now (6.47).

- **The `+N` tile in an `AvatarStack` was raised in a different colour from the faces beside
  it.** The avatar tiles lift with `--color-edge-strong`; the summary tile had a pale base, so
  it read as being made of another material.

- **In dark, the glyph inside an alert's tile sank into its own plate.** The tile is painted in
  the tone's `mark`, which is a fixed plate in both themes, and the glyph was `--color-page`,
  which is not: near-white in light, near-black at night. On critical it measured **2.96**, under
  the 3.0 floor that applies to a graphical object. One ink cannot fix six plates, so each tone
  now carries its own, picked by measurement: critical takes white (5.89), `info` follows the page
  (7.38 / 8.61) because its plate is the one that flips too, and the rest take the fixed dark
  plate (4.27-7.59). `check-token-contrast` measures these six pairs at the 3.0 glyph floor, and
  it reads the pairs out of `tone.ts` rather than from a list of its own: written by hand, the
  gate passed a deliberate sabotage of the mapping, because what it measured was its own list.

- **The `+N` tile in an `AvatarStack` now carries its own base.** It is the one tile in the row
  that is not a person but a summary, and the offset is what steps it out of the row of faces.

- **The dropdown menu's group heading was a row-sized label.** It is the name of a GROUP, not of a
  row: caption size, heavy, letter-spaced, with the tighter padding the design gives it (10px
  rather than 16px, which had left a second misalignment down the menu's left edge). Casing stays
  with the caller · the kit does not touch text, and `text-transform` would hand Turkish's i/İ to
  the browser.

### Breaking

- **`ScoreMatrix` is a density grid now, not a waffle of one score.** The design's 03.15 is a
  two-dimensional heatmap · rows for one band (a weekday), columns for the other (an hour), and a
  cell's colour reporting the amount at their crossing. What stood under that name here was a
  10×10 waffle rendering a single 0-100 score, which `ScoreRing` and `ScoreMeter` already answer.
  The new props are `rows`, `columns`, `levels`, `legend` and `cellTitle`; colour comes from the
  brand ramp rather than the tone family, because a cell reports an AMOUNT and not a state, and
  the step is computed against the grid's own maximum · an absolute threshold would make one grid
  impossible to compare with another week's numbers.

- **`.tamga-tab-sayi` is now `.tamga-sayac`.** The count chip stopped belonging to tabs when
  `SectionHead size="sub"` started carrying one beside its title, and a class named after tabs in
  that position would have made the name a lie. It was briefly `.tamga-sayi`, which was already
  taken by the numeral face `NumberInput` wears · see the Fixed entry. The `count` prop on `Tabs`
  is unchanged; only a consumer styling the kit's internals by class name is affected.

- **In dark, a sunk surface was the page.** `--color-sunk` is the ground for content that sits *in*
  the page rather than on it: filter bars, table headers, code blocks, sub-panels, skeleton
  placeholders. In light it sits ΔL* 7.3 under the page; in dark it sat **1.1** under it, which is
  to say nowhere. The skeleton made it visible: its base is `--color-sunk` and the bar you actually
  see is a breathing `::after` (opacity 0.78 ↔ 0.06), so at the bottom of every breath only the
  base was left, and against the page it measured a ratio of 1.02. The placeholder vanished and
  came back, once per breath. Dark cannot fix this by going lighter (`--color-band` carries that
  measurement: lightening dark surfaces collapsed the card to ΔL* 0.4), so sunk went down instead,
  `#0e1829` → `#020c21`, ΔL* 5.8 under the page. The number is the ramp's own compression, not a
  taste call: dark holds every other surface pair at ~0.8 of light's separation, and 7.3 × 0.79 =
  5.8. Chroma does not drop with it (14.5 against the page's 13.7, same 280° hue).

- **`makePalette` generated the same invisible surface for every brand.** The kit's dark half is
  written by hand and the generator runs its own ladder, and the generated ladder had the same
  missing rung: dark `sunk` sat at `l 0.209`, ΔL* 1.0 under the `l 0.218` page it is supposed to sit
  under, and it is now `l 0.168`.
  A product generating a palette from its own brand colour inherited the invisible filter bar. The
  rung now sits below the rail, which is also its order in light, and measures ΔL* 4.9–5.2 across
  the ten brand colours the suite covers.

- **Two gates were silent on it, so both now measure it.** Surface separation was only ever asked
  of `--color-edge` and `--color-line` (`check-token-contrast`) and of `navHoverBg · rail`
  (`measurePalette`). Both now carry the sunk/page and sunk/shell pairs against the same 2.0 floor
  that already stood for "a second ground on top of a ground must read as changed". Verified by
  putting the old value back: the gate names ΔL* 1.1 and fails.

- **The danger icon button's glyph nearly disappeared in dark.** `.tamga-icon-btn-danger` fills with
  `--color-critical-mark`, which is the same wine red in both themes, and painted its glyph with
  `--color-page`, which is not: near-white in light (5.26) and near-black in dark (2.96). The design
  writes this pair as fixed (`#fff` on `#9E2A3A`), and the ink is now `--color-inverse-ink`, white in
  both themes, 5.89 on the plate either way. The pair is measured by `check-token-contrast` now.

- **A new gate measures the whole class: a theme-fixed ground under a theme-flipping ink.**
  `check-tema-cifti` resolves every kit rule that sets both `background` and `color` down to hex in
  both themes, and fails when exactly one side is theme-fixed and either theme falls under AA. This
  same shape had already been fixed three times by hand this cycle (the selection bar, the marked
  link at 1.36, and the danger icon button), each time without anything to stop the fourth. It
  measures 12 mixed pairs today. What it deliberately does not see: a ground and an ink split across
  two rules, which needs real CSS resolution rather than a per-rule read.

- **A comment claimed `--color-hover` was sunk's value; it is not, in either theme.** Light hover
  is `#f7f5ef` and sunk `#e1ddd3`; dark hover is `#1a2842` and sunk `#020c21`. The two had drifted
  apart long before, on both sides, and the comment was still asserting the old identity.

- **A tall `Dialog` cut off its own close button.** The panel had no bound: content taller than the
  window made a `wide` dialog 1014px tall inside a 783px viewport, and since the shell centres its
  child, 116px was clipped off the top and 116px off the bottom. The title and the close control
  live in that top 116px. Escape still worked; the mouse had no way out. The body scroll that
  fixes this had been written for `size="full"` only, and the other three sizes overflowed in
  silence. The panel is now bounded and the body scrolls, with the header and footer held in
  place.

- **Nine things the port had skipped.** Comparing `kit.css` class by class against the last commit
  turned up 58 untouched classes; most are layout utilities and the mascot's furniture and were
  right to leave alone, but nine were still speaking the old language:

  - `Button size="sm"` carried the full-size 4px layer and 4px press, so the only thing "small"
    about it was its width. It now steps down to 3px, like every other reduced control.
  - A selected `RadioGroup` card or chip was marked with the accent colour and a 2px layer, while
    every other selection in the kit — swatch, theme card, rail row, segment — is marked with the
    edge and a lift. On a light brand the accent and the edge fall close enough together that the
    selection disappeared.
  - An invalid field sat at 2px while focus moved to 3px, so clicking into a field with an error
    RAISED it.
  - `Progress` had a 1px edge and a flat ink fill. It takes the 1.5px edge, a 3px layer, and a
    striped accent fill with a hard right edge, so where the fill stops is exact at any brand.
  - `Slider` was round — both the track and the thumb — against the kit's own written rule that
    only the radio, the score ring and the ring spinner are circles. The thumb is now a 24px
    square that can actually be grabbed.
  - `RichText`'s toolbar buttons were flat, and an active one filled with plain ink, a colour the
    kit uses nowhere else. They are boxed now, and an active one fills with the accent and sits on
    its own base.
  - `ImageField` was a thin 1px box; empty, it was a dashed rectangle with a normal surface
    inside, so a filled field and an empty one read at the same weight. Empty is now hatched, the
    same hatch the custom colour swatch uses.
  - `LogoTile` took the 1.5px edge and the button radius.
  - `Surface` drew its edge with `--color-edge`, the colour reserved for an object's own rule, so
    the screen's ground read as heavily as the cards standing on it. It uses `--color-line`.

### Added

- **A gate for the roundness rule** (`check:yuvarlak`). The rule was written down in two places
  and enforced nowhere, which is why the slider stayed round for months without anyone noticing —
  on its own it does not look wrong; what is wrong is that it disagrees with everything beside it.
  The gate reads `kit.css` and allows `border-radius: 50%` only on a named list of selectors, so
  adding a circle is now a decision someone has to write down.

### Breaking

- **`LogView` takes a `labels` object.** New required prop: `labels={{ newLines: (n) => … }}`,
  the text of the button described under Added. It is required rather than optional because a kit
  that silently drops a behaviour when a string is missing is worse than one that asks for the
  string.

- **Two names went back to the design's vocabulary.** The kit had invented both, and in the
  design each name belongs to a different component:

  `Rise` was a block sliding in from below; in the design it is **the number climbing from zero
  to its target**. The animation is now **`Reveal`** (class `.tamga-rise` → `.tamga-reveal`), and
  `Rise` is the change indicator. Our own docs page for it opened with "the name may be
  misleading", which was the warning.

  `SaysBubble` was the bubble over an empty state's drawing; in the design it is **the
  conversation bubble** (a customer message, our reply, an assistant's suggestion). The drawing's
  bubble is now **`ArtSays`**, which `EmptyState` uses internally, and `SaysBubble` is the chat
  bubble. With both under one name, whoever looked for an empty state and whoever looked for a
  chat found the wrong component.

- **`Delta` is a chip, not an inline percentage.** A trend glyph plus the value, filled with the
  tone's own ink: beside a KPI the old outline version was too quiet to read. Good news takes the
  **accent**, not green — green is a STATE colour ("resolved") while a rising revenue is a
  movement — bad news stays red, and a flat change has no colour at all. `mono` is gone; the chip
  sets its own numerals.

- **`ScheduleInput` is now a weekly schedule, not an interval `<select>`.** It used to take
  `value` (minutes), `onChange` and an `options` list and render a single `<select>` — a native
  select wearing a component name, which is the one thing a kit should not ship. It now takes
  `days` (0 Sunday to 6 Saturday), `from`, `to`, their change handlers, a `labels` object and a
  ready `summary` sentence, and it draws seven day buttons over an hour range.

  Migration: for choosing an interval use `Select` with your own options — that is literally what
  the old component was. For a weekly window, the new props are on the
  [Schedule input](https://tamga.org.tr/docs/schedule-input) page; the summary line is the
  caller's sentence, because "Every weekday" and "Her hafta içi" are not a translation the kit can
  make.

- **`FileUpload.onReorder` takes a target index, not a direction.** `(id, -1 | 1)` became
  `(id, target)`. The first signature was enough for the two arrow buttons; dragging broke it,
  because moving the fourth image to the front is not a step. Two callbacks would have told one
  story from two places, so there is one meaning left: *put this item at this index*.

  Migration: the arrow buttons now send `i - 1` / `i + 1`, so a handler that swapped two entries
  keeps working for them — but for dragging it must **splice**, not swap, or making the fourth
  image the cover flings the cover into fourth place. The docs page shows the splice form.

- **`SettingsPanel` no longer takes `accent`.** The brand-coloured left edge existed for one
  screen — the appearance screen — and that screen stopped stacking panels (see below), so the
  prop had no caller left and its documented reason no longer described anything. Drop the prop;
  nothing replaces it. A product that wants a coloured edge on a panel is describing a different
  component, not a variant of this one.

- **`AppearanceLabels.brand` gained four required strings** — `customName`, `preview`,
  `previewAction` and `lightNote` — because the brand row now names the chosen colour, prints its
  hex, and shows a sample of it. The kit does not write text, so all four come from the caller.

### Added

- **`Accordion.look`** — `cards` (the default) or `list`. The design draws both: sections as
  their own raised cards, and the quiet stack inside one surface. The container decides, because
  a prop on every section is the same decision taken again at every call site.

- **`ScrollX.controls` and `ScrollX.title`** — the two arrow buttons at the head of a strip, as
  the design draws them. A click moves the strip by **one visible width** (90% of it, so the card
  at the edge is not swallowed), never by "one card": that would need the strip to know what a
  card is. The arrows do not replace the keyboard; the strip is focusable and scrolls with the
  arrow keys already.

- **`Collapsible.icon`** — the glyph at the head of the row, in the accent: it says what kind of
  section this is before the words are read.

- **`EmptyState` has a fourth layout, `plain`** — the dashed card the design draws: an icon tile
  (`icon`, `tone`), a line and the first step, with no mascot. `art` is optional now. It is the
  shape most screens need, and the dashed edge is the kit's own word for "not real content yet":
  filled, the same place holds a solid card.

- **`Tag`** — the label badge: BETA, NEW, PRO. A sibling of `Badge` but not the same thing: a
  counter carries a QUANTITY and disappears once read, a tag carries a STATE and stays. Three
  looks — `dashed` for what is not real yet (a dashed edge says exactly that everywhere in the
  kit), `solid` for what is new right now, `outline` for the quiet standing fact. The product
  writes the word, the kit gives the shape.

- **`Spinner.look`** — `bars` (the default, the inline one that fits inside a control), `pixels`
  (the mark's own 3×3 grid, pulsing along the diagonal, for a panel waiting on its first data)
  and `ring` (the familiar circle, for a whole screen). The kit had only the bars, so every
  screen-level wait borrowed a control-sized spinner.

- **`Descriptions.split`** — breaks the list into as many columns as fit (280px floor). At page
  width a six-row list was leaving the right half empty; split, it reads as two short lists. Each
  column keeps its own label column, so the values still line up.

- **`Code.filename`** — the name on the strip. Without it the strip still stands and holds the
  copy button.

- **`InputGroup`** — the prefix/suffix box: a currency, a domain, a unit, a search glyph, a
  shortcut key. The class for it had been in the kit with no component to draw it. A prefix is a
  **piece**, not a string, so an `<Icon />` fits where "₺" fits, and the focus ring wraps the
  whole box: one object, not two.

- **`Field.required`, `Field.note`, `Field.info` and `Field.count`.** The asterisk is a glyph
  rather than a word (a word is a translation, and the kit makes none), `note` is the caller's
  quiet word at the far end of the label row, `info` a mark that sits outside the `<label>` so
  clicking it does not focus the control, and `count` the character counter under the control —
  on the FIELD, because a textarea knows how many characters it holds, not how many it is
  allowed.

- **`Button.variant="soft"`** — a step between primary and secondary, filled in the accent's
  light tone. The action that says "you can also do this" without competing with the page's one
  filled button.

- **`Link.look`** — `inline` (the default), `standalone` with an arrow that steps forward under
  the pointer, `quiet` for a footer where twenty links cannot all be in the accent, and `marked`
  for the one address in a paragraph that has to be found.

- **`Kbd.inline`** — the quieter key for a row in a shortcut list, where twenty layered boxes
  would turn the list into a keypad.

- **`Card` can lead somewhere.** `href` (with `linkComponent`) or `onClick` makes the card a real
  `<a>` or `<button>` and gives it the raised physics: it lifts under the pointer and presses
  flat. A product card was being hand-rolled as a clickable `div`, which is invisible to the
  keyboard and silent to a screen reader.

- **`SaysBubble`** — the conversation bubble, in three sides: `them` (left, quiet surface),
  `me` (right, accent fill with a base) and `assistant` (a dashed, washed suggestion). The corner
  facing the speaker is the small one; there is no tail, because a tail means a rotated square
  and the kit has none. Time and delivery state live inside the bubble, where they do not break
  the rhythm of a long thread.

- **`Kpi.look`** — `tile` (the default) is what a KPI grid is built from: a 40px icon box on the
  left, the label over the number. `detail` is the taller card for a number that carries a curve
  beside it and a change under it, the delta now drawn as a chip rather than an inline
  percentage. The two are separate because of room: a card that fits a curve is taller than a
  tile four of which stand side by side.

- **`Tabs.look="folder"` and `TabPanel`.** The design has two kinds of tab and the kit had one.
  The line separates views of the page; the folder separates sections of one surface, sitting ON
  its panel — the active tab's bottom edge is transparent and the tab drops by the panel's 1.5px
  border, so the two read as one body.

- **`Segmented.size="sm"`** — the strip that lives in a toolbar. At the base size a segment
  stands taller than the row it sits in; the docs example box's bar was 55px against the
  reference's 45.

- **`yiginRenk` / `yiginRenkleri`** (from `tamga-ui/tone`) — the brand ramp a stacked chart's
  slices step through, beside `seriRenk` for separate measures. Two names, so the two cases
  cannot be confused.

- **`RailLink.badge`** (with `badgeLabel`) — how many things wait behind an entry. On a wide rail
  it is the number; on a narrow one only a square, because a two-digit number sits on top of the
  icon in a 40px box, and an unreadable number says no more than "there is something". The number
  itself goes to the screen reader through `badgeLabel`, which is why that one is required.

- **`TabItem.count`** — the mono chip beside a tab's label: how many rows are in that tab. Mono,
  because it is a number compared with the other tabs' numbers rather than a word to be read.

- **`Tooltip.bind`** — turns off the `aria-describedby` tie. On for everything except a trigger
  whose accessible name is already the tooltip's text: a narrow rail item is labelled
  "Orders" and its tip says "Orders", and a screen reader read it twice.

- **`Toast` has its own lifetime.** "It comes, and it goes" was the component's one sentence and
  the going was left to the caller: every product wrote its own `setTimeout`, and the ones that
  did not left notifications on screen. It is **5 seconds now, 8 with an `action`** ("Undo" has
  to be readable *and* reachable before it leaves), `duration={0}` keeps it until dismissed, and
  **the timer pauses while the pointer or keyboard focus is on it** — the hand reaching for
  "Undo" travels straight across the toast.

  `role` follows the tone: **`alert` only for `danger`**, because an assertive region cuts into
  the sentence a screen reader is reading. Everything else stays `status`.

- **`MenuItem.shortcut`** — the keyboard shortcut drawn on the right of a menu row as a `Kbd`. It
  does not bind the key: a menu that binds a global shortcut would fight the page that already
  has one.

- **`LogView` says how many lines you missed.** Following only when you are already at the bottom
  is the right behaviour, but it has a price: a line that arrives while you are reading further up
  is out of sight, and without a word about it the stream looks stopped. A "↓ 12 new lines" button
  now appears in that case and takes you down; the counter resets the moment you reach the bottom.

- **`LogLine.level`** — the level badge's word ("INFO", "WARN", "UYARI"). The kit draws the badge
  and colours it from `tone`; the product writes the word, because a log level is not a string the
  kit can translate.

- **`FileUpload` reorders by dragging** as well as with the arrow buttons. The dragged card fades
  to 0.45 (lower reads as deleted) and the card it would land on takes the accent edge — the kit's
  existing "this is the target" mark, not a new line invented for it. The arrows stay, because
  drag-and-drop does not exist for someone on a keyboard.

- **`Checkbox.indeterminate`** — renders `aria-checked="mixed"` with a minus glyph. A parent row
  whose children are partly selected had to be drawn either checked or unchecked, and both were
  false; `TreeSelect` and any "select all" header need this third state.

- **`NumberInput.locale`** — which thousands separator and decimal mark to draw. It was hardcoded
  to the browser's locale, so a Turkish panel viewed in an English browser showed `1,500.50` in a
  form that submits `1.500,50`.

- **`RailCards`.** The sidebar width was a three-word `Segmented`: "Always narrow · Always wide ·
  Let the user choose". On the same screen the theme was asked with pictures and this with words,
  and how much room a menu takes is something you see rather than read. Three miniatures now, and
  the third carries a collapse button at the foot of the rail because that is where it sits in the
  panel.

- **`ThemeCards` takes a one-line note under each name** (`lightNote`, `darkNote`, `systemNote`),
  and "System" is drawn as one panel cut on a diagonal rather than two rectangles side by side.
  Two rectangles say "there are two themes"; the diagonal says "same panel, the device decides".

- **`PageBand` takes an `eyebrow`.** A short line above the title, for the question a title leaves
  open — whether a setting applies to everyone or only to the person reading it.

### Changed

- **The appearance screen is one card with dashed rows, not five stacked cards.** Five cards said
  "a new subject starts here" five times, for five parts of one subject; and with the title above
  the control in each, the eye zigzagged down the screen. Titles now sit in one column and
  controls in another, split by the card's own width rather than the viewport, so the breakpoint
  is right whether the rail is open or shut.

- **A colour swatch is the colour.** It was a white box holding a 20px square, with the check mark
  deliberately left out because "its contrast changes with the chosen colour and disappears on a
  light one". The reason was right and the remedy was not: the ink is now taken from the palette
  that colour generates, so a light swatch gets dark ink and a dark one white. The square is 44px
  and the check sits inside it.

  The swatch no longer lifts on hover or sits on press. Its resting height is two different
  numbers (0 unselected, 4 selected) and one hover ladder cannot serve both — tuned for the
  unselected box, hover LOWERED the selected one. Law 1 · E and F caught it.

## 0.4.4

### Added

- **A fifth tone: `info`.** The scale answered one question — is something wrong — in four ways:
  solved, heading there, broken, or not reporting. A product that only wants to SAY something had
  to choose between a grey that reads as "not reporting" and a green that reads as "solved". Both
  are a lie about the same sentence. `info` is blue because blue is the one hue this palette has
  never attached urgency to, and like the other three it never decorates. It never pulses either:
  "worth knowing" and "look here, now" are not the same sentence, and the pulse stays with the
  second.

  New tokens: `--color-info` and `--color-info-bg`, in both themes. The dark value leans toward
  cyan rather than the brand's navy, for the same reason the other statuses stay warm there — a
  navy signal sinks into a navy ground.

### Changed

- **`Toast` takes its tone as the surface, not as a mark on its edge.** It was a white box with a
  ten-pixel square in the corner. A toast is on screen for about two seconds, and what gets read in
  that time is the colour of the box, not a square beside the text. The wash was already designed
  for this — `--color-*-bg` is documented as "a tint, not a fill" — so the tone now paints the
  surface and the square stays as the secondary cue. `neutral` is unchanged and stays uncoloured,
  which is its whole job on this scale.

  The edge and the drop stay neutral on purpose: painting them in the tone as well put a hard frame
  around a soft wash, and the box ended up shouting in the exact way the wash exists to prevent.

  **This changes how every existing toast looks without any change at the call site.** Nothing to
  migrate; if a product wants the old white box, `tone="neutral"` is it.

### Fixed

- **A toast no longer overflows a container narrower than itself.** Its width was fixed at 320px,
  so a narrow parent got a toast hanging out of it, and a 360px phone got one hanging off the
  screen (320 plus two 24px gutters does not fit). The measurement moved to `ToastViewport`, which
  is the thing that knows how much room there is: the column is 20rem and shrinks by the gutters
  when the screen is narrower.

- **The contrast gate now measures a status colour on its own wash.** It only ever checked
  `critical` against the shell, so the pair that a chip, a row and a toast actually put on screen
  was never measured — and a new tone could be added without anything looking. The five pairs are
  gated now, including `silent` on `chart-fill`, which had already failed once and was recorded in
  a comment rather than a gate.

## 0.4.3

### Fixed

- **`AppShell` marks the most specific entry, not every entry above it.** The rule was "an entry
  owns its subtree, except `/`, which matches exactly". That holds only when the root really is
  `/`. In a panel mounted under `/panel`, the root entry swallowed every route beneath it: on an
  order's detail page both "Dashboard" and "Orders" showed as current. The wrong answer was the
  sneaky kind, because the right entry was lit too, so nothing looked missing.

  Which path is the root is the product's knowledge, not the library's, so this did not become a
  new prop. The rule was generalised instead: of the entries containing the path, the longest one
  wins. `/` is now an instance of that rule rather than an exception to it, and the special case is
  gone.

### Added

- **Every list-taking component now passes per-item attributes.** Anything an item object carries
  beyond its known fields lands on that item's own element: `Tabs`, `Combobox`, `MultiSelect`,
  `ColorSwatches`, `FileUpload`, `Descriptions`, `ScheduleInput`. Three components already did;
  these seven did not.

  This is not a convenience. Without the hook a caller leaves the component and hand-writes the
  class, and leaves the role, the keyboard and the wrapper behind with it. The asymmetry was found
  three separate times and cost three separate releases, each time because the fix was applied to
  the one component that hurt rather than to the family. A gate now asks the question when a new
  list-taking component is added.

  The three chart series are exempt with a reason: their items are drawn marks rather than elements,
  and those props already carry data arrays, where a free-form key would be ambiguous.

### Fixed

- **`Descriptions` put the caller's `data-*` on every row instead of on the list.** The spread sat
  inside the item loop, so one hook became N copies and the `<dl>` itself carried none. The gate that
  checks a component accepts `data-*` had passed it, because that gate asks whether the attribute is
  accepted, not where it lands.

- **`AppShell`'s content surface is positioned.** It scrolls, and it was not `relative`, so any
  absolutely positioned element inside it — `sr-only` text is exactly that — looked for its
  containing block on `html`, landed in document coordinates and stretched the document. The page
  itself then scrolled despite `h-dvh overflow-hidden`, leaving an empty band under the body.

  A consumer hit this twice and found it by eye both times; in neither case was the first suspect
  the right one, because at rest nothing looks wrong. Positioning the surface closes the whole class:
  an escaping element can now travel no further than the surface it lives in.

Two gaps that products had been paying for, both found by a gate that asks a product not to
hand-write a kit class. Each one had pushed a caller off the component entirely.

### Added

- **An accessibility invariant suite.** Twenty-three renders, three invariants: every interactive
  element has an accessible name, no `aria-hidden` subtree hides something focusable, and role pairs
  are complete (`radio` inside `radiogroup`, `tab` inside `tablist`, `option` inside `listbox`).

  This is not an axe sweep and does not claim to be. The previous sweep ran over a consuming
  product's stories and disappeared with them, which was the wrong home for it: a promise the
  library makes has to be measured in the library. What is not covered is written at the top of the
  file — contrast (a separate gate already measures it), focus order, live-region behaviour, and any
  component the suite does not render.

- **`RadioGroup` options carry their own attributes.** Anything beyond `value` and `label` lands on
  that option's button. The sibling components for picking one of several things had carried
  per-option hooks since 0.3.1 and 0.4.0; this one had not, so a caller who needed to point at a
  single choice left the component behind and hand-wrote the class, which meant leaving the role and
  the keyboard behind with it. The kit's own attributes are written after the caller's, so a hook
  cannot overwrite `aria-checked`.

- **`AppShell` draws section headings.** `NavEntry` takes an optional `section`; the rail groups
  consecutive entries by it and draws a heading when the group changes. Wide rails only: in a 40px
  box a heading does not read, and there grouping is carried by spacing.

  A panel whose menu is split into seven named groups could not express that, so it drew its own
  rail and left behind everything the template brings. The field is flat rather than a nested list
  of groups, for two reasons: nesting would have been a breaking change, and a nested shape makes an
  empty group possible. Here a heading exists only if an entry has one.

**A step now has an identity of its own.** `Steps` took a plain `readonly string[]`, so a step was
nothing but its translated label. Two consequences followed, and both were silent.

The React key was the label. Change the language and every step becomes, to React, a different
element: the old node is torn down and a new one built in its place. Nothing looks wrong, but
anything holding on to that node goes with it. Two steps sharing a label collided the same way.

And there was no way to reach a single step. A caller who needed to point at one, to test it or to
style it, had nothing to point with; the only thing in the DOM that told steps apart was the
translated text, which is the one thing that changes underneath a test. The sibling component for
picking one of several options had carried per-option hooks since 0.3.1. The step strip had not,
and a gate exemption recorded that gap as though it were a decision.

### Breaking

- **`Steps.steps`** is now `readonly Step[]` instead of `readonly string[]`, where
  `Step = { key: string; label: string } & Record<string, unknown>`. Anything beyond `key` and
  `label` lands on that step's `<li>`.

  ```diff
  - <Steps steps={["Details", "Connection", "Done"]} current={1} />
  + <Steps
  +   steps={[
  +     { key: "details", label: "Details" },
  +     { key: "connection", label: "Connection" },
  +     { key: "done", label: "Done" },
  +   ]}
  +   current={1}
  + />
  ```

  The key is an identifier, so it is not translated; the label is. A caller that already had keys
  for its steps passes them straight through.

- **`WizardStep` is now an alias of `Step`.** It was a second declaration of the same shape, and
  the template flattened it to labels before drawing the strip, which is exactly where the identity
  was being dropped. Code that already builds `{ key, label }` objects needs no change.

### Added

- **`RadioGroup.look`** — `list` (default), `chip` or `card`. Only the shell changes: the role, the
  mark, the keyboard behaviour and `aria-checked` are identical in all three, and the selected shell
  takes an outline and a hard offset rather than a fill.

  The card shape was missing, so a product that wanted "one of N, drawn as cards" built it from a
  stack of bare buttons. The picture came out right and the meaning did not: a screen reader
  announced three separate buttons instead of one choice among three. Rebuilding the role and the
  keyboard at every call site is work, and it is done incompletely every time.

  A second line goes inside `label`, which is already a `ReactNode`. There is no separate `hint`
  field, because a prop that means something in only one shell is a lie told to everyone reading the
  props table.

- **`PasswordInput.invalid`** — the sibling text field had it, this one did not, so a caller marking
  a wrong password had to write the kit's class by hand. The class is only half of it: the hand-written
  route never carried `aria-invalid`, so the error was visible and never announced.

### Fixed

- The step strip no longer remounts its list items when labels change.

- **`PasswordInput` now reads the kit's own class table** instead of writing `tamga-input` by hand.
  A rule added to the table reached every text field except this one, which is the same defect the
  library asks its consumers not to introduce.

## 0.3.2

**Every component that draws a host element now accepts `data-*`.** 98 of them; before this, 79 did
not.

A `data-*` attribute is inert: it binds to no behaviour, it only carries a hook for a test, a style
or an analytics reader. Refusing it cannot protect a component from anything. What it does instead
is push the caller off the component entirely — a hook is needed, the component will not take it,
so the class goes on a hand-written element and every guard that came with the component stays
behind: the clip that keeps a menu whole inside a card, the wrapper that lets a table scroll on a
narrow screen, the button that a keyboard can reach. None of it errors. The attribute is simply
absent, and so is the behaviour.

`aria-*` is deliberately not in this passthrough. It is not inert: an `aria-label` from outside
silently overrides the accessible name a component computed for itself. Accessibility is asked for
by an explicit prop.

`Segmented` and `Steps` are the two exceptions, and the reason is written into the gate: their hooks
belong to the individual option, not the wrapper, and `options[]` already carries them.

### Added

- **`Card.as`** — `div` (default), `section`, `article` or `ul`. A card is usually a *section*, and
  the element is document structure rather than a presentation choice.

### Internal

- **`check-data-props`** — a 17th gate. It reads every exported component that renders a host
  element and fails if it cannot take `data-*`. The five fixes that preceded this release were five
  separate discoveries of one defect, found one call site at a time; this gate finds all of them in
  one pass.

## 0.3.1

Three components refused something a consumer legitimately needed, and in each case the way out was
to drop the component and write its class by hand. A class without its component is the same paint
with none of the behaviour, so this release is about closing the reasons to reach for it.

### Added

- **`Link.linkComponent`** — the router's link, so an in-app link does not reload the page. Without
  it the component could only draw a plain `<a>`, and anything with client-side routing had to hand
  write `tamga-link` on its own link, taking the class and leaving behind the `rel="noopener
  noreferrer"` that `external` brings. `RailLink` and `AppShell` already solved this the same way;
  `Link` was the one that had not.
- **`Card.as`** — `div` (default), `section`, `article` or `ul`. A card is usually a *section*, and
  a component that refuses the element pushes the caller to write `tamga-card` by hand. That trade
  is worse than it looks: the hand-written version also loses `overflow="visible"`, which is the
  guard against a menu or a calendar being clipped at the card's edge. Nothing errors when that
  happens; the panel is simply half invisible and the first suspect is z-index, which cannot fix it.
- **`Segmented` options carry their own attributes.** Anything beyond `value` and `label` now lands
  on that option's button, so a filter strip can tag each choice with the hook a test or a style
  needs. Without it the whole control had to be hand-rolled, losing `aria-pressed` and the keyboard
  behaviour with it.

## 0.3.0

### Breaking

- **The Turkish aliases in `tamga-ui/palette` and the colour helpers are gone.** They were
  `@deprecated` through 0.2.x with the removal booked for this release; the mapping is the table
  under 0.2.0. Nothing in the two products that consume this kit still used them, and the kit's own
  documentation site did — which is the whole reason a deprecation window has an end.
  **Migration:** `paletUret` → `makePalette`, `paletStili` → `paletteVars`, `gecerliHex` → `isHex`,
  and so on down that table.

### Added

- **`ThemeToggle` can be driven from outside.** New optional `dark` and `onChange`. With them the
  control stops owning the preference: it writes no storage, touches no class, only shows and
  reports. Without them nothing changes.

  **You were affected if** your app already tracks the theme itself and also mounts this control.
  Two writers then fight over one `.dark` class: whichever runs last wins, and the two can disagree
  — token-driven colour saying one thing, `dark:`-driven utilities saying the other. Nothing errors.
  Pass `dark` and `onChange` and the control stops being the second writer.

### Fixed

- **`RailLink` dropped every extra prop.** `AppShell` passes `data-nav` to each rail entry and the
  attribute never reached the DOM — the passing side thought it had passed it, the receiving side
  never drew it, and nothing errored. Anyone hanging a test or a style on `[data-nav]` was hanging
  it on nothing. `RailLink` now spreads what it is given.
- **`ThemeToggle`'s icon variant no longer flashes the wrong glyph.** Which icon shows is decided
  by CSS rather than React state, so the first frame is right without waiting for hydration.
- **A checked checkbox drew its edge in its own fill colour**, so a filled control had no base under
  it. Filled accent objects follow the button's contract everywhere now: `accent` fill,
  `accent-shadow` edge, `accent-ink` ink.
- **An image tile's hover turned its border to the accent and left its shadow neutral**, which
  detaches the height from the object. Law 1 asks for one colour on both.

### Internal

- **`check-physics`** — a 16th gate. It reads `kit.css` and holds Law 1 against its written form:
  blur zero, offset diagonal, offset on the ladder (0 · 1 · 2 · 3 · 4 · 6), edge and shadow the same
  colour, a press that travels exactly the resting offset, a hover that rises exactly one step. It
  covers 61 elevations across 37 families.

  The law is the kit's, so its proof belongs here too. It used to be measured downstream, against a
  gallery the kit does not own.
- **The pattern layer has tests.** 35 of them. Until now the kit had 32 tests and not one of them
  rendered a component, while every consumer of `tamga-ui/patterns` depended on that layer.

## 0.2.1

### Added

- **`AppearanceTemplate`** (`tamga-ui/patterns`) — the whole appearance screen: logo, mark, brand
  colour, theme and sidebar width. This screen had been built twice, by hand, in two products, and
  the second one came out bare: a hex field instead of swatches, three words instead of three
  pictures, no logo area at all. Handing over the parts and saying "arrange them yourself" is what
  let them drift; that is the job the pattern layer exists for (ADR-0004).

  It stores NOTHING and applies NOTHING. `value` in, `onChange` and `onSave` out, every word from
  `labels`. Where the preference lives (session, account, browser) is a product decision, and
  turning the chosen colour into tokens stays the product's call too, because the root element is
  its own.

- **`ColorSwatches`, `ThemeCards`, `ImageField`** — the parts, for a screen that needs a different
  arrangement. `ThemeCards` draws a miniature of each option rather than naming it; a theme is not
  chosen by a word, it is chosen by seeing the result.
- **`SquarePicker`** — dragging a square over an uploaded logo to cut a mark out of it. A mark
  cannot be derived automatically, and this is the honest alternative: the human says where it is.
- **`prepareImage` and `cropSquare`** (`tamga-ui`) — resize and square-crop an uploaded file, with
  no library: a `<canvas>`. The ratio is kept and nothing is cropped silently; SVG passes through
  untouched, because baking a vector into a 512px PNG stops it being sharp.
- **`SettingsPanel.accent`** — a coloured left edge on a section block.

### Fixed

- **Completed steps were darker than everything else on the screen.** `StepStrip` filled them with
  `--color-accent-line`, which is the accent's TEXT variant: it is derived by SEARCHING for 4.5
  contrast against the page, so it is always darker than the face. Every button and badge on the
  same screen used `--color-accent`, and the gap widened with each new brand colour. The ink on top
  was measured against `accent`, never against `accent-line`, so that pairing was never checked at
  all. Filled accent objects now follow the button's contract everywhere: `accent` for the fill,
  `accent-shadow` for the edge, `accent-ink` for the ink.

  Nothing errored here: the colours were valid and the contrast gates passed. `check-css` now
  refuses `--color-accent-line` as a fill, so this class of mistake cannot pass silently again.

## 0.2.0

Most of this release came out of gaps found by two people using the kit **from the outside**:
one rewriting a photo application on top of it, another building an e-commerce panel from scratch.

### Breaking

- **`ErrorSlot` and `Busy` are no longer exported from `tamga-ui/patterns`.** They were the
  templates' internal machinery; templates already draw their own error and loading states, and
  offering these separately was an invitation to draw the same state two different ways.
  **Migration:** if you want that treatment, use the template (`ListTemplate`, `DetailTemplate`,
  `WizardTemplate`); all three draw the same slot from their `state` and `error` props.

- **`Kpi.accent` and `Kpi.attention` were removed.** Both let the tile change itself per screen:
  `accent` drew the data's own colour down the left edge, `attention` painted the number in the
  critical colour. Their only consumer rejected both — the colour was already on the badge in the
  list, and with three of five tiles red none of them led. The tile now looks the same on every
  screen.
  **Migration:** to say a number is bad, use `delta` (a change with a direction and a meaning) or
  the screen the tile opens.

### Renamed (the old names still work for one more version)

The names in `tamga-ui/palette` and the colour helpers were in Turkish; ADR-0001 says names are
English, and we wrote that rule. The old names remain as `@deprecated` aliases and **will be
removed in 0.3.0**.

| old | new |
| --- | --- |
| `gecerliHex` | `isHex` |
| `hexRgb` · `rgbHex` | `hexToRgb` · `rgbToHex` |
| `parlaklik` · `oran` · `acikligi` · `dL` | `luminance` · `contrast` · `lightness` · `deltaL` |
| `hexOklch` · `oklchHex` | `hexToOklch` · `oklchToHex` |
| `oranaGoreAcikligi` | `lightnessForContrast` |
| `paletUret` · `paletiOlc` | `makePalette` · `measurePalette` |
| `paletStili` · `paletCss` | `paletteVars` · `paletteCss` |
| `Palet` · `PaletCifti` · `Olcum` | `Palette` · `PalettePair` · `Measurement` |
| `{ ad, tur, deger, esik, gecti }` | `{ name, kind, value, threshold, passed }` |

### Added

- **`AppShell.rail`** — `narrow` (default) or `wide`. The rail could only ever be narrow before,
  and whoever installed the kit had no way to discover otherwise. On a narrow rail the labels now
  appear in the kit's own `Tooltip` rather than the browser's delayed `title` bubble.
- **`AppShell.railFooter`** — a control at the foot of the rail, an expand/collapse button say.
- **`AccountButton`** — the account control at the right end of the top bar. It fits the avatar to
  `--control` (40px), exactly the height of the theme toggle. Two panels had built this by hand.
- **`Sheet.side`** — `end` (default) for detail, `start` for navigation. The panel slides in from
  the edge it belongs to; with `prefers-reduced-motion` the slide is dropped.
- **`ThemeToggle variant="select"`** — for when its neighbour is a select box. This variant takes
  STATE words as `labels` (`{ light, dark }`), not action words, and the type enforces it.
- **`aria-label` on `Select`** — a select standing alone in a toolbar was announced as just
  "button".
- **`Kpi`** can now be pressed (`href` makes it a link, `onClick`/`pressed` a filter button) and
  takes an icon; **`KpiGrid`** derives its column count from how many children it has.
- **`paletteVars`** — turns a palette into a map of CSS variables, for applying it to a single box
  or to the root at runtime.

### Fixed

- The open section in a `SettingsTemplate` menu was never painted: the template writes
  `data-active` while the CSS only had a rule for `data-selected`.
- `WizardTemplate` drew its own step strip while the `Steps` component drew the same idea
  differently. The strip now lives in one place.
- `WizardTemplate`'s footer is sticky: on a long step form "Next" slid off the bottom of the
  screen.
- `.tamga-link` now carries `cursor: pointer`. An `<a>` without `href`, or a `<span>` styled as a
  link, was leaving the cursor at `auto`.

### Docs

- **The nine patterns and fourteen blocks now have prop tables.** The extractor only looked at
  `components/`, so the kit's highest-level API was invisible on the docs site. 103 → 117
  components, 439 → 612 props.
- The README said the package was not published yet. Installing is one line: `npm install tamga-ui`.

## 0.1.1

- The package homepage points at `tamga.org.tr`.

## 0.1.0

First release.
