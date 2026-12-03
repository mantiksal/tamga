<p align="center">
  <a href="https://tamga.org.tr">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="apps/docs/public/tamga-dark.svg">
      <img src="apps/docs/public/tamga-light.svg" alt="Tamga" height="64">
    </picture>
  </a>
</p>

<h1 align="center">An open-source design system for admin panels and the websites around them.</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/tamga-ui"><img src="https://img.shields.io/npm/v/tamga-ui?color=1E4FD8&label=npm" alt="npm"></a>
  <a href="https://github.com/mantiksal/tamga/actions/workflows/verify.yml"><img src="https://img.shields.io/github/actions/workflow/status/mantiksal/tamga/verify.yml?label=pnpm%20verify" alt="pnpm verify"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0A1F3D" alt="MIT"></a>
</p>

<p align="center">
  <a href="https://tamga.org.tr/en">Docs</a> ·
  <a href="https://tamga.org.tr/en/docs/installation">Installation</a> ·
  <a href="https://tamga.org.tr/en/docs/templates">Templates</a> ·
  <a href="https://tamga.org.tr/en/site">Websites</a> ·
  <a href="README.tr.md">Türkçe</a>
</p>

<p align="center">
  <a href="https://tamga.org.tr/en"><img src="https://tamga.org.tr/readme-panel.png" alt="An admin panel's overview screen built with Tamga" width="100%"></a>
</p>

Tamga is one visual language for the two faces of a product: the panel people work in every day, and the website that brings them there. Both are built on the same tokens, the same scale and the same shadow, so a product looks like itself everywhere.

## What's inside

- **Everything a panel needs.** Tables, forms, filters, date pickers, dialogs, toasts, charts. One scale, one edge, one shadow.
- **Ready-made screens.** List, detail, settings, sign-in, dashboard. Templates built from the components, ready to copy.
- **A layer for websites.** Hero, sections, pricing, FAQ, testimonials, logo suites, comparison tables, timelines, a site header and footer. Same tokens as the panel, one difference in the rules: on a website a selection fills with the brand's mark colour instead of being drawn as an edge.
- **A brand from one colour.** Give it your brand colour and both light and dark themes come out of it. No fork, one hex code.
- **Turkish and English.** Every docs page in both languages.
- **It checks itself.** Every release runs the same chain of gates before it ships: physics, contrast, theme parity, prop coverage, changelog, and more. If one gate fails, nothing goes to npm.

## Requirements

React 19 · Tailwind CSS v4 · Node 20+

## Install

```bash
npm install tamga-ui
```

Add three lines to your CSS:

```css
@import "tailwindcss";
@import "tamga-ui/styles.css";
@source "../../node_modules/tamga-ui/dist";
```

> Don't skip the `@source` line. Tailwind v4 does not scan `node_modules` on its own; without it the components render half-dressed.

## Usage

```tsx
import { Button, StatusChip } from "tamga-ui";

export default function Page() {
  return (
    <>
      <Button variant="primary">Save</Button>
      <StatusChip label="Live" state="positive" dot />
    </>
  );
}
```

More in the [docs](https://tamga.org.tr/en/docs/installation).

## Websites

<p align="center">
  <a href="https://tamga.org.tr/en/site"><img src="https://tamga.org.tr/readme-website.png" alt="A website's header and opening built with Tamga's site layer" width="100%"></a>
</p>

The site layer lives in its own entry, so a panel never pays for it. Import its stylesheet once:

```css
@import "tamga-ui/site.css";
```

```tsx
import { Hero, Section, Highlight } from "tamga-ui/site";

export default function Home() {
  return (
    <Section ground="wash" pad="lg">
      <Hero
        eyebrow="For small teams"
        title={<>Plan the week without <Highlight>five spreadsheets</Highlight>.</>}
        lead="One board, one calendar, one place to look."
      />
    </Section>
  );
}
```

All the pieces, with live examples: [tamga.org.tr/en/site](https://tamga.org.tr/en/site).

## Colours

You don't pick colours for every button, border and background. You give the kit your brand colour, and it works out the rest: the hover shade, the pressed shade, the soft tint behind a selected row, the colour of text on top of all of them, and the same set again for dark mode. Change the brand colour and everything follows.

**For a panel, that's one colour.**

```ts
import { makePalette } from "tamga-ui/palette";

const { light, dark } = makePalette("#E02938");
```

**A website takes a few, because a website has a mood a panel doesn't.** You name them by what they do, not by where they go:

- **Action** is the colour of the things you click: buttons, links, the primary call to action.
- **Mark** is the colour that says "this one": the selected tab, the active filter, the highlight behind a word in a headline.
- **Ground** is the page background, if you want one that isn't plain white. Leave it out and the kit derives a quiet neutral from the action colour.
- **Swatches** are any extra named colours you use for categories, tiles or labels, so they stay consistent across the site.

```ts
import { makeBrandPalette } from "tamga-ui/site";

const palette = makeBrandPalette({
  action: "#6D28D9",
  mark: "#14B8A6",
  ground: "#FAF7F2",
  swatches: { cafe: "#F59E0B", shop: "#3B82F6" },
});
```

Before any of these colours is used, the kit measures whether text on top of it is readable. If a shade falls short, it is nudged just enough to pass, and the result tells you which ones were moved and why. You never ship a button nobody can read.

## Contributing

The code is MIT licensed; use it however you like. We don't accept outside pull requests at the moment. For bugs or ideas, [open an issue](https://github.com/mantiksal/tamga/issues).

## License

[MIT](LICENSE) · [Mantıksal Yazılım A.Ş.](https://mantiksal.com)
