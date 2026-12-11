/**
 * Sample content for the site footer. Pages pass the site's own values
 * (src/lib/nav.ts builds them from src/data/site.ts); these defaults only make
 * <SiteFooter /> render a complete footer on its own.
 */
import type { FooterColumn, Social } from './SiteFooter.astro';

export const defaultBlurb = 'An early prototype, built in the open. Your health data never leaves your phone.';

export const defaultColumns: FooterColumn[] = [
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
      { label: 'Repository', href: 'https://github.com/joypauls/getting-somewhere' },
      { label: 'Vision', href: 'https://github.com/joypauls/getting-somewhere/blob/main/VISION.md' },
    ],
  },
];

export const defaultSocials: Social[] = [{ label: 'GitHub', href: 'https://github.com/joypauls/getting-somewhere', icon: 'github' }];

export const defaultCopyright = '© 2026 Getting Somewhere. A personal project.';
