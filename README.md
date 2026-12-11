# Getting Somewhere: website

The marketing site for [Getting Somewhere](https://github.com/joypauls/getting-somewhere), an
iOS app for longitudinal personal health analytics.

One page plus a 404, built with Astro 7 and Tailwind CSS v4. No framework and no bundled
JavaScript: the page ships about 650 bytes of inline script, for the scroll entrances and for
closing the mobile menu. The step accordion is `<details>`, the mobile menu is a popover. The
phones, panels and charts are drawn in HTML, CSS and SVG, so there are no screenshots to keep
up to date, and no photos, fonts or scripts are loaded from anywhere at runtime.

## Requirements

- Node.js >=22.23.4
- npm (ships with Node.js)

`package.json` pins `@astrojs/vite-plugin-astro` to 0.1.4 through `overrides`: with 0.1.5 the
production build cannot resolve the built path of a client script and fails while prerendering
("Cannot find the built path for …").

## Quick start

```bash
npm install
npm run dev     # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at http://localhost:4321 |
| `npm run check` | Type-check `.astro` and `.ts` files (`astro check`) |
| `npm run build` | `astro check`, then build the static site into `dist/` |
| `npm run build:only` | Build without the type check |
| `npm run preview` | Serve the built `dist/` locally |

A `Makefile` wraps the same commands: `make install`, `make dev`, `make check`, `make build`,
`make serve` (build, then serve `dist/`) and `make clean`.

## Structure

```
astro.config.mjs        site URL, static output, Tailwind plugin
public/                 favicon.svg, robots.txt
src/data/site.ts        brand, logo, menu, header button, footer, repository URL
src/content/            page copy, one typed file per page
src/lib/nav.ts          builds the header and footer props from src/data/site.ts
src/styles/theme.css    design tokens (colours, fonts, radii)
src/styles/global.css   Tailwind, fonts, tokens, base layer, scroll-entrance and <details> styles
src/layouts/            BaseLayout.astro (document shell, scroll-entrance script) and
                        SiteLayout.astro (header, footer)
src/components/         SeoHead.astro (title, description, canonical, Open Graph, JSON-LD)
src/sections/<name>/    the page sections, one folder each
src/pages/              index.astro and 404.astro
```

The page is composed in `src/pages/index.astro` from sections; every word of it lives in
`src/content/home.ts`, and each object there is checked against its section's props
(`satisfies ComponentProps<typeof Section>`), so `npm run check` catches a misspelled field.

## The page

| Section | What it says |
| --- | --- |
| `hero-phone` | The headline, and a phone showing the Movement screen |
| `feature-trio` (`#what`) | Baselines, long horizons, honest gaps |
| `mockup-split` | Movement read properly, beside a 90-day summary panel |
| `stats-band` | No accounts, on-device, two years of history |
| `steps-accordion` (`#how`) | Health access, baselines, exploring the change |
| `feature-trio` (`#principles`) | Three product principles from the app's `VISION.md` |
| `quote-single` | The closing line of the vision |
| `cta-band` | Built in the open, linking to the repository |

## Customize

| To change | Edit |
| --- | --- |
| Name, tagline, SEO description, repository URL | `src/data/site.ts` (and `public/favicon.svg`) |
| Header menu and header button | `src/data/site.ts` → `nav` and `headerCta` |
| Footer columns, blurb, copyright, social links | `src/data/site.ts` |
| Page copy | `src/content/home.ts` |
| Order of the sections | `src/pages/index.astro` |
| Colours, fonts and radii | `src/styles/theme.css` |
| Figures inside the mockups | `mockup.ts` next to each mockup component |

Mockup text lives in `src/sections/hero-phone/mockup.ts`,
`src/sections/steps-accordion/mockup.ts` and inside
`src/sections/mockup-split/mockups/SummaryPanel.astro`. The figures there are invented sample
data, and the drawings are hidden from screen readers.

## Deploy

Set `site` in `astro.config.mjs` to the production URL first: it is used for canonical links and
absolute Open Graph URLs. Then `npm run build` writes a static site to `dist/`, which any static
host can serve. There is no social image yet (`site.ogImage` is `null`); add one to `public/`
and point `ogImage` at it.

## Licence

Code is MIT (see [LICENSE](LICENSE)); fonts keep their own licences, listed in
[LICENSES.md](LICENSES.md). The site is built on the free
[Zippy](https://aymu.dev/templates/zippy) Astro template by Aymu.
