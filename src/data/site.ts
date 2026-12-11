/**
 * Site configuration: the ONE place for the brand, logo, navigation, the
 * header button, the footer and the links out to the project.
 * The layout, the SEO head, the header, the footer and the page content files
 * (src/content/) read from here, so a change in this file shows up on every
 * page.
 *
 * Sections never import this file (they must stay installable on their own);
 * pages pass these values to them as props (src/lib/nav.ts builds the header
 * and footer props).
 */

/** The app name, written once. Used in the header, footer, titles, SEO tags and page copy. */
const name = 'Getting Somewhere';

/** The app's repository: the only off-site destination the page links to. */
export const repo = 'https://github.com/joypauls/getting-somewhere';

export const site = {
  name,
  /** Short line used in the home page <title>; empty uses the name alone. */
  tagline: 'Longitudinal personal health analytics',
  description: `${name} is a local-first iOS app for understanding how your body is changing: personal baselines, trends over months and years, and figures that show the days they were computed from.`,
  /** BCP 47 language tag for <html lang> and og:locale. */
  locale: 'en',
  /** <meta name="theme-color">; keep it equal to --color-bg in src/styles/theme.css. */
  themeColor: '#ffffff',
  /** Default social image (1200×630) in public/, e.g. '/og-default.png'. null omits og:image. */
  ogImage: null as string | null,
  /** Where the logo links to. */
  homeHref: '/',
  /**
   * Logo. `src: null` draws the built-in mark (a plum tile with a rising bar
   * chart) next to the name. To use your own logo, put the file in public/ and
   * set e.g. src: '/logo.svg' (the name is then only read by screen readers).
   * Also replace public/favicon.svg.
   */
  logo: { src: null as string | null },
} as const;

export type Link = { label: string; href: string };

/** Header links: the sections of the one page, then the repository. */
export const nav: Link[] = [
  { label: 'What it does', href: '/#what' },
  { label: 'How it works', href: '/#how' },
  { label: 'Principles', href: '/#principles' },
];

/** Header button. Set to null to hide it. */
export const headerCta: Link | null = { label: 'View the code', href: repo };

/** Footer link columns. */
export const footerColumns: { title: string; links: Link[] }[] = [
  {
    title: 'The app',
    links: [
      { label: 'What it does', href: '/#what' },
      { label: 'How it works', href: '/#how' },
      { label: 'Principles', href: '/#principles' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Repository', href: repo },
      { label: 'Vision', href: `${repo}/blob/main/VISION.md` },
      { label: 'Architecture', href: `${repo}/blob/main/ARCHITECTURE.md` },
    ],
  },
];

/** Social profiles (footer icons). Remove a line to hide it. */
export const socials: (Link & { icon: 'github' })[] = [{ label: 'GitHub', href: repo, icon: 'github' }];

/** Footer: blurb under the logo, copyright line. */
export const footer = {
  blurb: `${name} is an early prototype, built in the open. Your health data never leaves your phone.`,
  copyright: `© ${new Date().getFullYear()} ${name}. A personal project.`,
};
