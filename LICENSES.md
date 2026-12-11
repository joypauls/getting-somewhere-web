# Licences

## Site source

This site is built on the [Zippy](https://aymu.dev/templates/zippy) Astro template by Aymu,
released under the MIT License (see LICENSE), and has been heavily rewritten for Getting
Somewhere. The Astro components, sections, styles, scripts and SVG drawings are original work
under the same licence.

Every image on the site is inline SVG or CSS in this repository. No photo is used, and nothing
is loaded from a third-party CDN at runtime.

## Fonts

Fonts are installed from npm and bundled into the build.

| Font | npm package | Version | Licence (SPDX) | Copyright / source |
| --- | --- | --- | --- | --- |
| Inter (variable) | `@fontsource-variable/inter` | 5.3.0 | OFL-1.1 | The Inter Project Authors, via Fontsource |

## Sample content

The figures inside the phone and panel mockups (step counts, medians, coverage, dates) are
invented sample data used as illustration. They are not anyone's health record.

## Build tooling

Astro (MIT), Tailwind CSS and `@tailwindcss/vite` (MIT), `@astrojs/check` (MIT) and
TypeScript (Apache-2.0) are development and build dependencies installed from npm under their
own licences. The site itself ships no third-party runtime code.
