# AGENTS.md

The marketing site for **Getting Somewhere**, the iOS app in `../GettingSomewhere`. Read that
repo's `VISION.md` before writing any copy; the voice and the claims on this site have to match it.

## What this site is

One page plus a 404. Astro 7 static output and Tailwind CSS v4, with **no framework and no
bundled JavaScript**: the whole page ships about 650 bytes of inline script. It started as the
Zippy template and has been stripped down from 4,490 lines to ~2,400: no pricing, no case
studies, no testimonials, no contact form, no photos, no React.

Keep it that way. Before adding a dependency or a framework, check whether the platform does
it: the step accordion is `<details name>` (exclusive by itself), the mobile menu is a
`popover` (Escape, light dismiss, focus and the top layer come free), and the scroll entrances
are one 20-line script in `BaseLayout.astro` with the states in `global.css`.

## Copy rules

- No gamification language, no streaks, no scores, no "crush your goals".
- No invented social proof: no testimonials, user counts, ratings or logos. Figures on the page
  must be true of the app (0 accounts, on-device, and so on) or be clearly sample data inside a
  mockup.
- Analytical vocabulary: baselines, rolling means, coverage, period-over-period.
- The app is an early prototype. Say so; do not imply a shipped product or an App Store listing.

## Where things live

```
src/data/site.ts        brand, nav, header button, footer, repo URL — the one place for all of it
src/content/home.ts     every word of the page, one object per section, in page order
src/content/not-found.ts
src/pages/              index.astro composes sections; 404.astro
src/sections/<name>/    one folder per section: the .astro file, its sample defaults (content.ts)
                        and, where it has variants, the literal class maps (variants.ts)
src/layouts/BaseLayout.astro  document shell, and the one scroll-entrance script
src/styles/theme.css    colour, font and radius tokens — lavender-to-plum, clay as the one warm tone
src/styles/global.css   Tailwind, tokens, base layer, and the `data-enter` / `<details>` styles
```

Scroll entrances: put `data-enter` on an element to rise it in, `data-enter="left"` to slide it
in, `data-enter="fade"` to fade it. Nothing else is needed — no per-section wiring.

Mockups are hand-drawn HTML/SVG, not screenshots: `hero-phone/PhoneBalance.astro`,
`steps-accordion/PhoneExpenses.astro` and `mockup-split/mockups/SummaryPanel.astro`, with their
text in a sibling `mockup.ts`. Their figures are invented sample data and are `aria-hidden`.

Sections only import from their own folder, so one can be copied elsewhere. Keep it that way:
never import `src/data/site.ts` from a section.

## Commands

| Task | Command |
| --- | --- |
| Install | `make install` (`npm install`) |
| Dev server | `make dev` → http://localhost:4321 |
| Type check | `make check` (`astro check`) |
| Build | `make build` (check + static build into `dist/`) |
| Build and serve | `make serve` |

`package.json` pins `@astrojs/vite-plugin-astro` to 0.1.4 through `overrides`. With 0.1.5 the
production build cannot resolve the built path of a client script and dies while prerendering.
Verified again after React was removed: still broken, now on the header's inline script. Remove
the override only with a green `make build`.

## Verification

`make check` is the cheap, reliable check and catches most mistakes, since every object in
`src/content/` is typed against its section's props. Run it once at the end of a change.

**Do not take screenshots to review layout.** The agent's browser pane is a few hundred pixels
wide, so it shows a mobile layout nobody designed for, and a scroll-and-capture pass costs
several turns to learn very little. For anything visual — spacing, colour, a new section, a
mockup — make the edit, make sure `make dev` is running, and hand it back: say which section
changed and let the user look at it in their own browser. Take a screenshot only if asked.

That pane also produces **no animation frames** (`requestAnimationFrame` never ticks), so
IntersectionObserver callbacks never fire there. Scroll reveals and count-ups therefore always
look stuck and invisible in it, whatever the code does. Never diagnose motion from that pane;
reason from the code and ask the user what they see. Measuring layout boxes with
`getBoundingClientRect` through `eval` is still fine, except around the `zoom` on the mockups,
which Chrome reports inconsistently.
